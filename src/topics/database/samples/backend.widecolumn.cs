using System.Security.Cryptography;
using Cassandra; // dotnet add package CassandraCSharpDriver

var builder = WebApplication.CreateBuilder(args);
// If C# itself says no, for example to a size like "Big", the page gets 400 and a message.
builder.Services.Configure<RouteHandlerOptions>(o => o.ThrowOnBadRequest = false);
var app = builder.Build();
app.UseStatusCodePages(c => c.HttpContext.Response.WriteAsJsonAsync(new { message = "The order is not complete" }));

var address = Environment.GetEnvironmentVariable("DATABASE") ?? "localhost";
var db = await Cluster.Builder().AddContactPoint(address).Build().ConnectAsync();

await db.ExecuteAsync(new SimpleStatement("CREATE KEYSPACE IF NOT EXISTS tailor WITH replication = {'class': 'SimpleStrategy', 'replication_factor': 1}"));
// One table for each question. The first part of the key decides which machine has the row.
await db.ExecuteAsync(new SimpleStatement("CREATE TABLE IF NOT EXISTS tailor.by_no (no int PRIMARY KEY, name text, dress text, size int)"));
await db.ExecuteAsync(new SimpleStatement("CREATE TABLE IF NOT EXISTS tailor.by_name (name text, no int, dress text, size int, PRIMARY KEY (name, no))"));

var addByNo = await db.PrepareAsync("INSERT INTO tailor.by_no (no, name, dress, size) VALUES (?, ?, ?, ?) IF NOT EXISTS");
var addByName = await db.PrepareAsync("INSERT INTO tailor.by_name (name, no, dress, size) VALUES (?, ?, ?, ?)");
var oneByNo = await db.PrepareAsync("SELECT * FROM tailor.by_no WHERE no = ?");
var allByName = await db.PrepareAsync("SELECT * FROM tailor.by_name WHERE name = ?");

async Task<List<Order>> Read(IStatement query) => (await db.ExecuteAsync(query))
    .Select(r => new Order(r.GetValue<int>("no"), r.GetValue<string>("name"), r.GetValue<string>("dress"), r.GetValue<int>("size"))).ToList();

app.MapPost("/api/orders", async (NewOrder order) =>
{
    if (order is not { Name.Length: > 0, Dress.Length: > 0, Size: > 0 })
        return Results.BadRequest(new { message = "The order is not complete" });
    int no;
    RowSet first;
    do
    {
        no = RandomNumberGenerator.GetInt32(1, int.MaxValue);
        first = await db.ExecuteAsync(addByNo.Bind(no, order.Name, order.Dress, order.Size.Value));
    } while (!first.First().GetValue<bool>("[applied]")); // somebody already has this number
    await db.ExecuteAsync(addByName.Bind(order.Name, no, order.Dress, order.Size.Value));
    return Results.Created($"/api/orders/{no}", new { no });
});

app.MapGet("/api/orders/{no:int}", async (int no) =>
    await Read(oneByNo.Bind(no)) is [var order]
        ? Results.Ok(order)
        : Results.NotFound(new { message = "No order has this number" }));

// The name is the key here, and a key may not be empty.
app.MapGet("/api/orders", async (string? name) =>
    name is { Length: > 0 } ? await Read(allByName.Bind(name)) : []);

app.MapFallback("/{**path}", () => Results.NotFound(new { message = "Nothing is here" }));

app.Run("http://localhost:3000");

record NewOrder(string? Name, string? Dress, int? Size);
record Order(int No, string Name, string Dress, int Size);
