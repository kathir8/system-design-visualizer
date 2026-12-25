// One program for both sides: it sends the page, and it takes the orders.
using System.Collections.Concurrent;
using System.Text.Json;

var builder = WebApplication.CreateBuilder(args);
var app = builder.Build();

// The frontend lies in the same project, in the folder `wwwroot`.
app.UseDefaultFiles();
app.UseStaticFiles();

// The rules and the prices are only here, not on the phone of a customer.
var shoes = new Dictionary<string, Shoe>
{
    ["Boots"] = new(600, [6, 7, 8, 9]),
    ["Sandals"] = new(500, [7, 8, 9, 10]),
};
var orders = new ConcurrentDictionary<int, Done>();
var last = 0;

app.MapPost("/api/orders", async (HttpRequest request) =>
{
    Order? order = null;
    try { order = await request.ReadFromJsonAsync<Order>(); }
    catch (Exception e) when (e is JsonException or InvalidOperationException) { /* not readable */ }

    // The page has checked this already. Check it again: a request can come without our page.
    if (!shoes.TryGetValue(order?.Model ?? "", out var shoe) || !shoe.Sizes.Contains(order?.Size ?? 0))
    {
        return Results.BadRequest(new { message = "We do not have this size" });
    }

    // The price comes from our own list, whatever the request says.
    var done = new Done(Interlocked.Increment(ref last), order!.Model!, order.Size!.Value, shoe.Price);
    orders[done.No] = done;
    return Results.Json(done, statusCode: 201);
});

app.Run("http://0.0.0.0:3000");

record Shoe(int Price, int[] Sizes);
record Order(string? Model, int? Size);
record Done(int No, string Model, int Size, int Price);
