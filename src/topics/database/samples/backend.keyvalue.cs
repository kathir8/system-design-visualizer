using StackExchange.Redis; // dotnet add package StackExchange.Redis

var builder = WebApplication.CreateBuilder(args);
// If C# itself says no, for example to a size like "Big", the page gets 400 and a message.
builder.Services.Configure<RouteHandlerOptions>(o => o.ThrowOnBadRequest = false);
var app = builder.Build();
app.UseStatusCodePages(c => c.HttpContext.Response.WriteAsJsonAsync(new { message = "The order is not complete" }));

// The address comes from outside, for example: localhost:6379
var address = Environment.GetEnvironmentVariable("DATABASE") ?? "localhost:6379";
var db = (await ConnectionMultiplexer.ConnectAsync(address)).GetDatabase();

async Task<Order?> One(long no)
{
    var parts = await db.HashGetAsync($"order:{no}", ["name", "dress", "size"]);
    return parts[0].IsNull ? null : new(no, parts[0]!, parts[1]!, (int)parts[2]);
}

app.MapPost("/api/orders", async (NewOrder order) =>
{
    if (order is not { Name.Length: > 0, Dress.Length: > 0, Size: > 0 })
        return Results.BadRequest(new { message = "The order is not complete" });
    var no = await db.StringIncrementAsync("last-order");
    var both = db.CreateTransaction();
    _ = both.HashSetAsync($"order:{no}", [new("name", order.Name), new("dress", order.Dress), new("size", order.Size.Value)]);
    _ = both.ListRightPushAsync($"orders-of:{order.Name}", no); // a second key, only to find them by name
    await both.ExecuteAsync();
    return Results.Created($"/api/orders/{no}", new { no });
});

app.MapGet("/api/orders/{no:long}", async (long no) =>
    await One(no) is { } order
        ? Results.Ok(order)
        : Results.NotFound(new { message = "No order has this number" }));

app.MapGet("/api/orders", async (string? name) =>
{
    var list = await db.ListRangeAsync($"orders-of:{name}");
    return await Task.WhenAll(list.Select(no => One((long)no)));
});

app.MapFallback("/{**path}", () => Results.NotFound(new { message = "Nothing is here" }));

app.Run("http://localhost:3000");

record NewOrder(string? Name, string? Dress, int? Size);
record Order(long No, string Name, string Dress, int Size);
