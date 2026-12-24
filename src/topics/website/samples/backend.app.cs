var builder = WebApplication.CreateBuilder(args);
var app = builder.Build();

// A real shop keeps this in a database.
var orders = new Dictionary<int, string>
{
    [1] = "Packing",
    [2] = "On the way",
};

// The frame, from the Frontend tab, is wwwroot/index.html
app.UseDefaultFiles();
app.UseStaticFiles();

app.MapGet("/api/order/{id:int}", (int id) =>
{
    if (!orders.TryGetValue(id, out var status))
        return Results.NotFound();

    // Send only the details, not a page.
    return Results.Ok(new { status });
});

app.Run("http://0.0.0.0:3000");
