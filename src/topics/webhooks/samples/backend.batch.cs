using System.Collections.Concurrent;
using System.Security.Cryptography;
using System.Text;
using System.Text.Json;

// Only the office and this shop know the secret. It never travels.
var secret = Environment.GetEnvironmentVariable("HOOK_SECRET") ?? throw new Exception("Set HOOK_SECRET first");

var app = WebApplication.Create(args);
var json = JsonSerializerOptions.Web;
var seen = new HashSet<string>(); // a real app keeps them in its database
var nail = new ConcurrentQueue<Bag>(); // bags of notes that wait for the work
var boxes = 0;

app.MapGet("/board", () => new { boxes });

app.MapPost("/hooks", async (HttpRequest request) =>
{
    var body = await new StreamReader(request.Body).ReadToEndAsync();
    if (!IsReal(request.Headers, body)) return Results.Unauthorized();

    nail.Enqueue(JsonSerializer.Deserialize<Bag>(body, json)!);
    return Results.Text("OK");
});

// The work comes after the OK, one bag after the other.
_ = Task.Run(async () =>
{
    for (; ; await Task.Delay(500))
        if (nail.TryDequeue(out var bag))
            foreach (var note in bag.Data)
                if (seen.Add(note.Id)) boxes += note.Boxes;
});

app.Run("http://0.0.0.0:3000");

// Make the same mark with our own secret, and compare.
bool IsReal(IHeaderDictionary headers, string body)
{
    var (id, time) = (headers["webhook-id"].ToString(), headers["webhook-timestamp"].ToString());
    if (!long.TryParse(time, out var sent)) return false;
    if (Math.Abs(DateTimeOffset.UtcNow.ToUnixTimeSeconds() - sent) > 300) return false; // older than 5 minutes
    var key = Convert.FromBase64String(secret.Replace("whsec_", ""));
    var hash = HMACSHA256.HashData(key, Encoding.UTF8.GetBytes($"{id}.{time}.{body}"));
    var ours = Encoding.UTF8.GetBytes("v1," + Convert.ToBase64String(hash));
    return headers["webhook-signature"].ToString().Split(' ')
        .Any(mark => CryptographicOperations.FixedTimeEquals(Encoding.UTF8.GetBytes(mark), ours));
}

record Bag(string Type, Note[] Data);
record Note(string Id, int Boxes);
