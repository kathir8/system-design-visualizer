using System.Text.Json.Serialization;
using MongoDB.Bson.Serialization.Attributes;
using MongoDB.Driver; // dotnet add package MongoDB.Driver

var builder = WebApplication.CreateBuilder(args);
// If C# itself says no, for example to a size like "Big", the page gets 400 and a message.
builder.Services.Configure<RouteHandlerOptions>(o => o.ThrowOnBadRequest = false);
builder.Services.ConfigureHttpJsonOptions(o => o.SerializerOptions.DefaultIgnoreCondition = JsonIgnoreCondition.WhenWritingNull);
var app = builder.Build();
app.UseStatusCodePages(c => c.HttpContext.Response.WriteAsJsonAsync(new { message = "The order is not complete" }));

// The address comes from outside, for example: mongodb://tailor:PASSWORD@localhost:27017
var shop = new MongoClient(Environment.GetEnvironmentVariable("DATABASE")).GetDatabase("tailor");
var orders = shop.GetCollection<Order>("orders");
var counters = shop.GetCollection<Counter>("counters");
await orders.Indexes.CreateOneAsync(new CreateIndexModel<Order>(Builders<Order>.IndexKeys.Ascending(o => o.Name)));

app.MapPost("/api/orders", async (NewOrder order) =>
{
    if (order is not { Name.Length: > 0, Dress.Length: > 0, Size: > 0 })
        return Results.BadRequest(new { message = "The order is not complete" });
    var counter = await counters.FindOneAndUpdateAsync<Counter>(
        c => c.Id == "orders",
        Builders<Counter>.Update.Inc(c => c.Last, 1),
        new() { IsUpsert = true, ReturnDocument = ReturnDocument.After });
    var no = counter.Last;
    await orders.InsertOneAsync(new(no, order.Name, order.Dress, order.Size.Value, order.Extra));
    return Results.Created($"/api/orders/{no}", new { no });
});

app.MapGet("/api/orders/{no:int}", async (int no) =>
    await orders.Find(o => o.No == no).FirstOrDefaultAsync() is { } order
        ? Results.Ok(order)
        : Results.NotFound(new { message = "No order has this number" }));

app.MapGet("/api/orders", (string? name) =>
    orders.Find(o => o.Name == (name ?? "")).SortBy(o => o.No).ToListAsync());

app.MapFallback("/{**path}", () => Results.NotFound(new { message = "Nothing is here" }));

app.Run("http://localhost:3000");

record NewOrder(string? Name, string? Dress, int? Size, string? Extra);
// Extra can be lace or buttons. An order without it simply has no such field.
record Order([property: BsonId] int No, string Name, string Dress, int Size, [property: BsonIgnoreIfNull] string? Extra);
record Counter(string Id, int Last);
