using Cassandra;

var app = WebApplication.CreateBuilder(args).Build();
// The address of the database comes from outside. Never write it in the code.
var address = app.Configuration["DATABASE_HOST"]!;
var cluster = Cluster.Builder().AddContactPoint(address).Build();
var db = await cluster.ConnectAsync("travel");

// The table has PRIMARY KEY (name, at), and the newest stop comes first.
var ask = await db.PrepareAsync("SELECT stop FROM stops_by_trip WHERE name = ? LIMIT 3");

app.MapGet("/api/trips/{name}", async (string name) =>
{
    var rows = await db.ExecuteAsync(ask.Bind(name));
    var lastStops = rows.Select(row => row.GetValue<string>("stop")).ToList();
    return lastStops.Count == 0 ? Results.NotFound() : Results.Ok(new { name, lastStops });
});

app.Run("http://0.0.0.0:3000");
