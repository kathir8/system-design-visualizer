using Npgsql; // dotnet add package Npgsql

var builder = WebApplication.CreateBuilder(args);
// If C# itself says no, for example to a size like "Big", the page gets 400 and a message.
builder.Services.Configure<RouteHandlerOptions>(o => o.ThrowOnBadRequest = false);
var app = builder.Build();
app.UseStatusCodePages(c => c.HttpContext.Response.WriteAsJsonAsync(new { message = "The order is not complete" }));

// The address comes from outside, for example: Host=localhost;Database=tailor;Username=tailor;Password=PASSWORD
var address = Environment.GetEnvironmentVariable("DATABASE") ?? "";
await using var db = NpgsqlDataSource.Create(address);

await using (var create = db.CreateCommand("""
    CREATE TABLE IF NOT EXISTS orders (
      no    integer GENERATED ALWAYS AS IDENTITY PRIMARY KEY,
      name  text NOT NULL CHECK (name <> ''),
      dress text NOT NULL CHECK (dress <> ''),
      size  integer NOT NULL CHECK (size > 0)
    )
    """)) await create.ExecuteNonQueryAsync();

async Task<List<Order>> Read(string query, object value)
{
    await using var command = db.CreateCommand(query);
    command.Parameters.AddWithValue(value);
    await using var rows = await command.ExecuteReaderAsync();
    var orders = new List<Order>();
    while (await rows.ReadAsync())
        orders.Add(new(rows.GetInt32(0), rows.GetString(1), rows.GetString(2), rows.GetInt32(3)));
    return orders;
}

app.MapPost("/api/orders", async (NewOrder order) =>
{
    await using var command = db.CreateCommand("INSERT INTO orders (name, dress, size) VALUES ($1, $2, $3) RETURNING no");
    foreach (var value in new object?[] { order.Name, order.Dress, order.Size })
        command.Parameters.AddWithValue(value ?? DBNull.Value);
    try
    {
        var no = (int)(await command.ExecuteScalarAsync())!;
        return Results.Created($"/api/orders/{no}", new { no });
    }
    catch (PostgresException problem) when (problem.SqlState.StartsWith("23")) // a rule of the table said no
    {
        return Results.BadRequest(new { message = "The order is not complete" });
    }
});

app.MapGet("/api/orders/{no:int}", async (int no) =>
    await Read("SELECT no, name, dress, size FROM orders WHERE no = $1", no) is [var order]
        ? Results.Ok(order)
        : Results.NotFound(new { message = "No order has this number" }));

app.MapGet("/api/orders", (string? name) =>
    Read("SELECT no, name, dress, size FROM orders WHERE name = $1 ORDER BY no", name ?? ""));

app.MapFallback("/{**path}", () => Results.NotFound(new { message = "Nothing is here" }));

app.Run("http://localhost:3000");

record NewOrder(string? Name, string? Dress, int? Size);
record Order(int No, string Name, string Dress, int Size);
