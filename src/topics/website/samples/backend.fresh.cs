var builder = WebApplication.CreateBuilder(args);
var app = builder.Build();

// A real shop keeps this in a database.
var orders = new Dictionary<int, string>
{
    [1] = "Packing",
    [2] = "On the way",
};

// The page with the links, from the Frontend tab, is wwwroot/index.html
app.UseDefaultFiles();
app.UseStaticFiles();

app.MapGet("/order/{id:int}", (int id) =>
{
    // Look up what this person asked for.
    if (!orders.TryGetValue(id, out var status))
        return Results.NotFound();

    // Make the page now, for this person.
    var page = $"<h1>Your order: {status}</h1>";
    return Results.Content(page, "text/html");
});

app.Run("http://0.0.0.0:3000");
