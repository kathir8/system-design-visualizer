#:sdk Microsoft.NET.Sdk.Web
#:property PublishAot=false
// Try it: curl.exe -X PUT -d "Maths is on Tuesday" localhost:3000/api/papers/timetable, then localhost:3000/api/papers/timetable (on a Mac: curl)
using System.Collections.Concurrent;

// This stands for a slow database. In a real app it is another machine.
var rows = new ConcurrentDictionary<string, string> { ["timetable"] = "Maths is on Monday", ["maths"] = "What is 2 + 2?", ["physics"] = "What is light?", ["english"] = "Write a letter" };
async Task<string?> ReadDatabase(string name) { await Task.Delay(300); return rows.GetValueOrDefault(name); }
async Task WriteDatabase(string name, string text) { await Task.Delay(300); rows[name] = text; }

var keep = TimeSpan.FromMinutes(1); // a copy may stay for one minute
var cache = new ConcurrentDictionary<string, (string Text, DateTime Until)>();

async Task<string?> Read(string name)
{
    if (cache.TryGetValue(name, out var copy) && copy.Until > DateTime.UtcNow) return copy.Text;
    var text = await ReadDatabase(name);
    if (text is not null) cache[name] = (text, DateTime.UtcNow + keep); // only what somebody reads gets a place
    return text;
}

async Task Change(string name, string text)
{
    await WriteDatabase(name, text); // nobody tells the cache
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
