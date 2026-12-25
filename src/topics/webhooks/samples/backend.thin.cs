using System.Collections.Concurrent;
using System.Security.Cryptography;
using System.Text;
using System.Text.Json;

// Only the office and this shop know the secret. It never travels.
var secret = Environment.GetEnvironmentVariable("HOOK_SECRET") ?? throw new Exception("Set HOOK_SECRET first");
var office = Environment.GetEnvironmentVariable("OFFICE_URL"); // where we can ask

var app = WebApplication.Create(args);
var json = JsonSerializerOptions.Web;
var nail = new ConcurrentDictionary<string, bool>(); // lorries we must ask about
var lorries = new ConcurrentDictionary<string, int>(); // what the office told us

app.MapGet("/board", () => new { boxes = lorries.Values.Sum() });

app.MapPost("/hooks", async (HttpRequest request) =>
{
    var body = await new StreamReader(request.Body).ReadToEndAsync();
    if (!IsReal(request.Headers, body)) return Results.Unauthorized();

    nail[JsonSerializer.Deserialize<Note>(body, json)!.Data.Id] = true;
    return Results.Text("OK");
});

// After the OK, go and ask what is true now.
_ = Task.Run(async () =>
{
    using var http = new HttpClient { Timeout = TimeSpan.FromSeconds(5) };
    for (; ; await Task.Delay(1000))
        foreach (var id in nail.Keys)
        {
            nail.TryRemove(id, out var _);
            try
            {
                var lorry = await http.GetFromJsonAsync<Lorry>($"{office}/lorries/{Uri.EscapeDataString(id)}");
                lorries[id] = lorry!.Boxes; // the new number takes the place of the old one
            }
            catch { nail[id] = true; } // no answer. Ask again in the next round
        }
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

record Note(string Type, Lorry Data);
record Lorry(string Id, int Boxes);
