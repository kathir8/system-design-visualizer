#:sdk Microsoft.NET.Sdk.Web
#:property PublishAot=false
// Try it: curl.exe localhost:3000/api/papers/timetable, two times (on a Mac: curl). The second answer comes at once.
using System.Collections.Concurrent;

// This stands for a slow database. In a real app it is another machine.
var rows = new ConcurrentDictionary<string, string> { ["timetable"] = "Maths is on Monday", ["maths"] = "What is 2 + 2?", ["physics"] = "What is light?", ["english"] = "Write a letter" };
async Task<string?> ReadDatabase(string name) { await Task.Delay(300); return rows.GetValueOrDefault(name); }
async Task WriteDatabase(string name, string text) { await Task.Delay(300); rows[name] = text; }

var cache = new Cache(ReadDatabase);
Task<string?> Read(string name) => cache.Get(name);

async Task Change(string name, string text)
{
    await WriteDatabase(name, text);
    cache.Forget(name);
}

var app = WebApplication.Create(args);

app.MapGet("/api/papers/{name}", async (string name) =>
    await Read(name) is { } text ? Results.Json(new { name, text }) : Results.Json(new { problem = "No such paper" }, statusCode: 404));

app.MapPut("/api/papers/{name:regex(^\\w{{1,20}}$)}", async (string name, HttpRequest request) =>
{
    var text = await new StreamReader(request.Body).ReadToEndAsync();
    await Change(name, text);
    return Results.Json(new { name, text });
});

app.Run($"http://*:{Environment.GetEnvironmentVariable("PORT") ?? "3000"}");

// This cache knows how to get what is missing. The rest of the app only asks the cache.
class Cache(Func<string, Task<string?>> load)
{
    readonly TimeSpan keep = TimeSpan.FromMinutes(1); // a copy may stay for one minute
    readonly Dictionary<string, (Task<string?> Text, DateTime Until)> copies = [];

    public async Task<string?> Get(string name)
    {
        Task<string?> text;
        lock (copies)
        {
            if (copies.TryGetValue(name, out var copy) && copy.Until > DateTime.UtcNow) text = copy.Text;
            else copies[name] = (text = load(name), DateTime.UtcNow + keep); // whoever asks now waits for the same answer
        }
        try
        {
            var found = await text;
            if (found is null) Forget(name);
            return found;
        }
        catch { Forget(name); throw; }
    }

    public void Forget(string name) { lock (copies) copies.Remove(name); }
}
