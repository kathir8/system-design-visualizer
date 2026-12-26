#:sdk Microsoft.NET.Sdk.Web
#:property PublishAot=false
// Nothing to install. Run it with: dotnet run backend.cs (.NET 10)
// In a real project each of these three is a database on its own machine,
// and the primary itself sends its changes to the replicas.
using System.Collections.Concurrent;

var app = WebApplication.CreateBuilder(args).Build();
var primary = NewDatabase();
var replicas = new[] { NewDatabase(), NewDatabase() };
var turn = 0;

app.MapGet("/api/houses", (string? newest) =>
    newest != null ? primary : replicas[(uint)Interlocked.Increment(ref turn) % replicas.Length]);

app.MapPut("/api/houses/{house}", async (string house, HttpRequest request) =>
{
    if (!primary.ContainsKey(house)) return Results.NotFound(new { error = "Not found" });
    var text = await new StreamReader(request.Body).ReadToEndAsync();
    var tenant = text == "" ? "Free" : text[..Math.Min(20, text.Length)];

    primary[house] = tenant;
    foreach (var replica in replicas) _ = SendLater(replica, house, tenant);
    return Results.Ok(new { done = true });
});

app.Run("http://localhost:3000");

static async Task SendLater(ConcurrentDictionary<string, string> replica, string house, string tenant)
{
    await Task.Delay(2000);
    replica[house] = tenant;
}

static ConcurrentDictionary<string, string> NewDatabase() => new()
{
    ["1"] = "Free", ["2"] = "Latha", ["3"] = "Free", ["4"] = "Babu",
};
