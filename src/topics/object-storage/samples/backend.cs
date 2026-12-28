using System.Collections.Concurrent;
using System.Security.Cryptography;
using System.Text;

var app = WebApplication.Create(args);
app.Urls.Add("http://0.0.0.0:3000");

var database = new ConcurrentDictionary<string, string>(); // key: one short line. Never the photo
var storage = new ConcurrentDictionary<string, StoredPhoto>(); // in a real app: Amazon S3 or Azure Blob Storage
var secret = RandomNumberGenerator.GetBytes(32); // only the server and the storage know it

string Sign(string method, string key, long until) => Convert.ToHexString(
    HMACSHA256.HashData(secret, Encoding.UTF8.GetBytes($"{method} {key} {until}")));

// A link for one key, for reading or for saving, and only for one minute.
string MakeLink(string method, string key)
{
    var until = DateTimeOffset.UtcNow.AddMinutes(1).ToUnixTimeMilliseconds();
    return $"/storage/{key}?until={until}&sign={Sign(method, key, until)}";
}

bool IsGood(string method, string key, long until, string sign) =>
    DateTimeOffset.UtcNow.ToUnixTimeMilliseconds() < until && CryptographicOperations.FixedTimeEquals(
        Encoding.UTF8.GetBytes(sign), Encoding.UTF8.GetBytes(Sign(method, key, until)));

// The app: only names and links. A real app first checks who is asking.
app.MapPost("/api/photos", (NewPhoto photo) =>
{
    var key = Guid.NewGuid().ToString();
    database[key] = photo.Name;
    return Results.Ok(new { key, saveLink = MakeLink("PUT", key) });
});
app.MapGet("/api/photos/{key}", (string key) =>
    database.ContainsKey(key) ? Results.Ok(new { link = MakeLink("GET", key) }) : Results.NotFound());

// The storage: whoever has a good link gets in. Nobody else does.
app.MapPut("/storage/{key}", async (string key, long until, string sign, HttpRequest request) =>
{
    if (!IsGood("PUT", key, until, sign)) return Results.StatusCode(403);
    if (request.ContentType is not ("image/png" or "image/jpeg")) return Results.StatusCode(415);
    using var photo = new MemoryStream();
    await request.Body.CopyToAsync(photo); // the whole photo, never a part
    storage[key] = new StoredPhoto(request.ContentType, photo.ToArray());
    return Results.Ok();
});
app.MapGet("/storage/{key}", (string key, long until, string sign) =>
{
    if (!IsGood("GET", key, until, sign)) return Results.StatusCode(403);
    return storage.TryGetValue(key, out var found) ? Results.Bytes(found.Photo, found.Type) : Results.NotFound();
});

app.Run();

record NewPhoto(string Name);
record StoredPhoto(string Type, byte[] Photo);
