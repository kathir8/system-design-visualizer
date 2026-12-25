var app = WebApplication.CreateBuilder(args).Build();

var orders = new Dictionary<int, Order>(); // the order book
var last = 0;
var api = app.MapGroup("/api/orders");

api.MapPost("", (Order order) =>
{
    order = order with { No = ++last };
    orders[order.No] = order;
    return Results.Created($"/api/orders/{order.No}", order);
});

api.MapGet("/{no:int}", (int no) =>
    orders.TryGetValue(no, out var order) ? Results.Ok(order) : Results.NotFound());

// PUT writes the whole order again.
api.MapPut("/{no:int}", (int no, Order order) =>
    orders.ContainsKey(no) ? Results.Ok(orders[no] = order with { No = no }) : Results.NotFound());

// PATCH changes only what was sent.
api.MapPatch("/{no:int}", (int no, Order part) =>
    orders.TryGetValue(no, out var old)
        ? Results.Ok(orders[no] = old with { Rice = part.Rice ?? old.Rice, Sugar = part.Sugar ?? old.Sugar })
        : Results.NotFound());

api.MapDelete("/{no:int}", (int no) =>
    orders.Remove(no) ? Results.NoContent() : Results.NotFound());

app.Run("http://localhost:3000");

record Order(int No, int? Rice, int? Sugar);
