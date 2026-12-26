#:sdk Microsoft.NET.Sdk.Web
#:property PublishAot=false
// Try it: curl.exe localhost:3000/api/papers/timetable (on a Mac: curl), then maths, physics, timetable and english. Now timetable is fast, and maths is slow again.
using System.Collections.Concurrent;

// This stands for a slow database. In a real app it is another machine.
var rows = new ConcurrentDictionary<string, string> { ["timetable"] = "Maths is on Monday", ["maths"] = "What is 2 + 2?", ["physics"] = "What is light?", ["english"] = "Write a letter" };
async Task<string?> ReadDatabase(string name) { await Task.Delay(300); return rows.GetValueOrDefault(name); }
async Task WriteDatabase(string name, string text) { await Task.Delay(300); rows[name] = text; }

const int Places = 3;
var clock = 0L;
var cache = new Dictionary<string, (string Text, long Used)>();

async Task<string?> Read(string name)
{
    string? text = null;
    lock (cache) if (cache.TryGetValue(name, out var copy)) text = copy.Text;
    text ??= await ReadDatabase(name);
    if (text is null) return null;
    lock (cache)
    {
        cache[name] = (text, ++clock); // used just now, so it has the highest number
        if (cache.Count > Places) cache.Remove(cache.MinBy(one => one.Value.Used).Key);
    }
    return text;
}

async Task Change(string name, string text)
{
    await WriteDatabase(name, text);
    lock (cache) cache.Remove(name);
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
