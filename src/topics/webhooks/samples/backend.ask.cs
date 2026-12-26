using System.Security.Cryptography;
using System.Text;
using System.Text.Json;

// Only the office and this shop know the secret. It never travels.
var secret = Environment.GetEnvironmentVariable("HOOK_SECRET") ?? throw new Exception("Set HOOK_SECRET first");

var app = WebApplication.Create(args);
var json = JsonSerializerOptions.Web;
var answers = new Dictionary<string, bool>(); // what we said to each question
const int Place = 50; // more boxes do not fit into the shop
var boxes = 0;

app.MapGet("/board", () => new { boxes });

app.MapPost("/hooks", async (HttpRequest request) =>
{
    var body = await new StreamReader(request.Body).ReadToEndAsync();
    if (!IsReal(request.Headers, body)) return Results.Unauthorized();

    var id = request.Headers["webhook-id"].ToString();
    lock (answers) // one question after the other, so two lorries never get the same place
    {
        if (!answers.TryGetValue(id, out var take))
        {
            var wanted = JsonSerializer.Deserialize<Question>(body, json)!.Data.Boxes;
            take = boxes + wanted <= Place; // quick, because somebody waits
            if (take) boxes += wanted;
            answers[id] = take;
        }
        return Results.Json(new { take });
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

record Question(string Type, Lorry Data);
record Lorry(int Boxes);
