using Neo4j.Driver;

var app = WebApplication.CreateBuilder(args).Build();
// The address and the password come from outside. Never write them in the code.
var address = app.Configuration["DATABASE_URL"]!;
var login = AuthTokens.Basic("neo4j", app.Configuration["DATABASE_PASSWORD"]!);
await using var db = GraphDatabase.Driver(address, login);

app.MapGet("/api/trips/{name}", async (string name) =>
{
    var (rows, _) = await db.ExecutableQuery("""
        MATCH (me:Person {name: $name})-[:FRIEND]-()-[:FRIEND]-(other)
        WHERE other <> me AND NOT (me)-[:FRIEND]-(other)
        RETURN DISTINCT other.name AS friend
        """).WithParameters(new { name }).ExecuteAsync();
    var mayKnow = rows.Select(row => row["friend"].As<string>()).ToList();
    return mayKnow.Count == 0 ? Results.NotFound() : Results.Ok(new { name, mayKnow });
});

app.Run("http://0.0.0.0:3000");
