#:sdk Microsoft.NET.Sdk.Web
#:property PublishAot=false
// Nothing to install. Run it with: dotnet run backend.cs (.NET 10)
// .NET has no database inside, so here a small file shows how all or nothing works.
using System.Text.Json;

var app = WebApplication.CreateBuilder(args).Build();
var oneAtATime = new Lock();
if (!File.Exists("savings.json"))
    File.WriteAllText("savings.json", """{"Ravi":100,"Meena":100,"Devi":100,"Kumar":100,"Latha":100,"Mani":100}""");

app.MapPost("/api/payments", (Payment p) =>
{
    lock (oneAtATime)
    {
        // Change only a copy in the memory. The file is still as before.
        var copy = JsonSerializer.Deserialize<Dictionary<string, int>>(File.ReadAllText("savings.json"))!;
        var known = copy.ContainsKey(p.From) && copy.ContainsKey(p.To);
        if (!known || p.Amount < 1 || copy[p.From] < p.Amount)
            return Results.Conflict(new { error = "This payment is not possible" });
        copy[p.From] -= p.Amount;
        copy[p.To] += p.Amount;

        using (var file = File.Create("savings.new"))
        {
            JsonSerializer.Serialize(file, copy);
            file.Flush(flushToDisk: true);
        }
        File.Move("savings.new", "savings.json", overwrite: true);
        return Results.Ok(new { done = true });
    }
});

app.Run("http://localhost:3000");

record Payment(string From, string To, int Amount);
