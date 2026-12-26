// ASP.NET Core minimal API (.NET 8 or newer). Three dictionaries stand for three cache servers.
using System.Collections.Concurrent;
using System.Security.Cryptography;
using System.Text;

var app = WebApplication.CreateBuilder(args).Build();

string[] names = ["cache1", "cache2", "cache3"];
var caches = names.ToDictionary(name => name, _ => new ConcurrentDictionary<string, Photo>());

// Each server gets 100 places on the ring.
var ring = names
    .SelectMany(name => Enumerable.Range(0, 100).Select(i => (At: Hash($"{name}-{i}"), Name: name)))
    .OrderBy(place => place.At)
    .ToArray();

app.MapGet("/photos", (int id, string size, HttpResponse response) =>
{
    if (size is not ("small" or "large")) return Results.NotFound();
    var key = $"/photos?id={id}&size={size}";
    var name = Pick(key);
    var hit = caches[name].TryGetValue(key, out var photo);
    photo ??= caches[name][key] = ReadFromDatabase(key);
    response.Headers["X-Cache"] = $"{name} {(hit ? "hit" : "miss")}";
    return Results.Ok(photo);
});

app.Run("http://*:3000");

string Pick(string key)
{
    var at = Hash(key);
    foreach (var place in ring)
        if (place.At >= at) return place.Name;
    return ring[0].Name; // after the last place comes the first one again
}

static uint Hash(string text) => Convert.ToUInt32(Convert.ToHexString(MD5.HashData(Encoding.UTF8.GetBytes(text)))[..8], 16);

static Photo ReadFromDatabase(string key) => new(key, 12); // the slow part

record Photo([property: System.Text.Json.Serialization.JsonPropertyName("photo")] string Key, int Likes);
