#:sdk Microsoft.NET.Sdk.Web
#:property PublishAot=false
// Try it: curl.exe -X PUT -d "Maths is on Tuesday" localhost:3000/api/papers/timetable, then localhost:3000/api/papers/timetable (on a Mac: curl)
using System.Collections.Concurrent;

// This stands for a slow database. In a real app it is another machine.
var rows = new ConcurrentDictionary<string, string> { ["timetable"] = "Maths is on Monday", ["maths"] = "What is 2 + 2?", ["physics"] = "What is light?", ["english"] = "Write a letter" };
async Task<string?> ReadDatabase(string name) { await Task.Delay(300); return rows.GetValueOrDefault(name); }
async Task WriteDatabase(string name, string text) { await Task.Delay(300); rows[name] = text; }

var cache = new ConcurrentDictionary<string, string>();
var waiting = new ConcurrentDictionary<string, bool>(); // changes that the database does not have yet

async Task<string?> Read(string name)
{
    if (cache.TryGetValue(name, out var copy)) return copy;
    var text = await ReadDatabase(name);
    return text is null ? null : cache.GetOrAdd(name, text); // a newer one may have come while we waited
}

Task Change(string name, string text)
{
    cache[name] = text; // fast: the user hears "saved" at once
    waiting[name] = true;
    return Task.CompletedTask;
}

// Every 5 seconds the newest text of each changed paper goes to the database.
_ = Task.Run(async () =>
{
    using var timer = new PeriodicTimer(TimeSpan.FromSeconds(5));
    while (await timer.WaitForNextTickAsync())
        foreach (var name in waiting.Keys)
        {
            waiting.TryRemove(name, out _);
            try { await WriteDatabase(name, cache[name]); }
            catch { waiting[name] = true; } // try again next time
        }
});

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
