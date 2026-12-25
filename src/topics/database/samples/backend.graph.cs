using Neo4j.Driver; // dotnet add package Neo4j.Driver

var builder = WebApplication.CreateBuilder(args);
// If C# itself says no, for example to a size like "Big", the page gets 400 and a message.
builder.Services.Configure<RouteHandlerOptions>(o => o.ThrowOnBadRequest = false);
var app = builder.Build();
app.UseStatusCodePages(c => c.HttpContext.Response.WriteAsJsonAsync(new { message = "The order is not complete" }));

// The address and the password come from outside, for example: neo4j://localhost:7687
var address = Environment.GetEnvironmentVariable("DATABASE") ?? "neo4j://localhost:7687";
var password = Environment.GetEnvironmentVariable("PASSWORD") ?? "";
await using var db = GraphDatabase.Driver(address, AuthTokens.Basic("neo4j", password));

async Task<IReadOnlyList<IRecord>> Run(string query, object? values = null) =>
    (await db.ExecutableQuery(query).WithParameters(values ?? new { }).ExecuteAsync()).Result;

await Run("CREATE CONSTRAINT IF NOT EXISTS FOR (p:Person) REQUIRE p.name IS UNIQUE");
await Run("CREATE CONSTRAINT IF NOT EXISTS FOR (o:Order) REQUIRE o.no IS UNIQUE");
await Run("CREATE CONSTRAINT IF NOT EXISTS FOR (c:Counter) REQUIRE c.of IS UNIQUE");

async Task<List<Order>> Read(string match, object values) =>
    (await Run(match + " RETURN o.no AS no, p.name AS name, o.dress AS dress, o.size AS size ORDER BY no", values))
    .Select(r => new Order(r.Get<int>("no"), r.Get<string>("name"), r.Get<string>("dress"), r.Get<int>("size"))).ToList();

app.MapPost("/api/orders", async (NewOrder order) =>
{
    if (order is not { Name.Length: > 0, Dress.Length: > 0, Size: > 0 })
        return Results.BadRequest(new { message = "The order is not complete" });
    var saved = await Run("""
        MERGE (c:Counter {of: 'orders'})
        SET c.last = coalesce(c.last, 0) + 1
        MERGE (p:Person {name: $name})
        CREATE (p)-[:ORDERED]->(o:Order {no: c.last, dress: $dress, size: $size})
        RETURN o.no AS no
        """, new { name = order.Name, dress = order.Dress, size = order.Size });
    var no = saved[0].Get<int>("no");
    return Results.Created($"/api/orders/{no}", new { no });
});

app.MapGet("/api/orders/{no:int}", async (int no) =>
    await Read("MATCH (p:Person)-[:ORDERED]->(o:Order {no: $no})", new { no }) is [var order]
        ? Results.Ok(order)
        : Results.NotFound(new { message = "No order has this number" }));

app.MapGet("/api/orders", (string? name) =>
    Read("MATCH (p:Person {name: $name})-[:ORDERED]->(o:Order)", new { name = name ?? "" }));

app.MapFallback("/{**path}", () => Results.NotFound(new { message = "Nothing is here" }));

app.Run("http://localhost:3000");

record NewOrder(string? Name, string? Dress, int? Size);
record Order(int No, string Name, string Dress, int Size);
