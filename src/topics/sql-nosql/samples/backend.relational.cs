using Npgsql;

var app = WebApplication.CreateBuilder(args).Build();
// The address of the database comes from outside. Never write it in the code.
// Npgsql wants it like this: Host=...;Database=...;Username=...
var address = app.Configuration["DATABASE_URL"]!;
await using var db = NpgsqlDataSource.Create(address);

app.MapGet("/api/trips/{name}", async (string name) =>
{
    await using var ask = db.CreateCommand("""
        SELECT trips.name, buses.town, buses.leaves
        FROM trips
        JOIN buses ON buses.no = trips.bus
        WHERE trips.name = $1
        """);
    ask.Parameters.AddWithValue(name);
    await using var row = await ask.ExecuteReaderAsync();
    if (!await row.ReadAsync()) return Results.NotFound();
    return Results.Ok(new { name, bus = row.GetString(1), leaves = row.GetString(2) });
});

app.Run("http://0.0.0.0:3000");
