var builder = WebApplication.CreateBuilder(args);
var app = builder.Build();

var sets = new Dictionary<int, Book[]>
{
    [5] = [new("Maths 5", 90, 180), new("Tamil 5", 80, 160)],
    [6] = [new("Maths 6", 95, 200), new("Tamil 6", 85, 170)],
};

// One clear address for each thing: /books/5
app.MapGet("/books/{grade:int}", (int grade, HttpResponse response) =>
{
    if (!sets.TryGetValue(grade, out var books)) return Results.NotFound();

    // The set is the same for everyone, so a copy may be kept for 10 minutes.
    response.Headers.CacheControl = "public, max-age=600";
    // Always the full set. The server does not know which part the page will use.
    return Results.Json(books);
});

app.Run("http://0.0.0.0:3000");

record Book(string Name, int Price, int Pages);
