#:sdk Microsoft.NET.Sdk.Web
#:property PublishAot=false
// Nothing to install. Run it with: dotnet run backend.cs (.NET 10)
// In a real project each of these three is a database on its own machine.
using System.Collections.Concurrent;

var app = WebApplication.CreateBuilder(args).Build();
var shards = new ConcurrentDictionary<int, string>[] { new(), new(), new() };
var last = 40;

ConcurrentDictionary<int, string> ShardFor(int number) => shards[(uint)number % shards.Length];

app.MapPost("/api/orders", async (HttpRequest request) =>
{
    var text = await new StreamReader(request.Body).ReadToEndAsync();
    var name = text == "" ? "Guest" : text[..Math.Min(20, text.Length)];
    var number = Interlocked.Increment(ref last);
    ShardFor(number)[number] = name;
    return Results.Json(new Order(number, name), statusCode: 201);
});

app.MapGet("/api/orders", (int? number, string? name) =>
{
    if (number is int n)
        return ShardFor(n).TryGetValue(n, out var who) ? [new Order(n, who)] : Array.Empty<Order>();

    return shards.SelectMany(shard => shard)
        .Where(row => row.Value == name)
        .Select(row => new Order(row.Key, row.Value))
        .ToArray();
});

app.Run("http://localhost:3000");

record Order(int Number, string Name);
