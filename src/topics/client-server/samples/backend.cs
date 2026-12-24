var builder = WebApplication.CreateBuilder(args);
var app = builder.Build();

// The real prices stay on the server.
var prices = new Dictionary<string, int> { ["dosa"] = 60, ["idli"] = 40 };

app.MapPost("/api/orders", (Order order) =>
{
    // Never trust the client. Check with our own list.
    if (!prices.TryGetValue(order.Dish ?? "", out var price) || price != order.Price)
    {
        return Results.BadRequest(new { message = "This price is not right" });
    }
    return Results.Ok(new { message = $"Your {order.Dish} is coming" });
});

// Wait here until somebody asks.
app.Run("http://0.0.0.0:3000");

record Order(string? Dish, int Price);
