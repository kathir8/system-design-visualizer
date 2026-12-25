using Npgsql;

var app = WebApplication.CreateBuilder(args).Build();
// The address of the database comes from outside. Never write it in the code.
// Npgsql wants it like this: Host=...;Database=...;Username=...
var address = app.Configuration["DATABASE_URL"]!;
await using var db = NpgsqlDataSource.Create(address);

app.MapGet("/api/books", async (string writer, int upto) =>
{
    await using var ask = db.CreateCommand("""
        SELECT title, price FROM books
        WHERE writer = $1 AND price <= $2
        ORDER BY price
        """);
    ask.Parameters.AddWithValue(writer);
    ask.Parameters.AddWithValue(upto);

    var books = new List<object>();
    await using var row = await ask.ExecuteReaderAsync();
    while (await row.ReadAsync())
        books.Add(new { title = row.GetString(0), price = row.GetInt32(1) });
    return books;
});

app.Run("http://0.0.0.0:3000");
