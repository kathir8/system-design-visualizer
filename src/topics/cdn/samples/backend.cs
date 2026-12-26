#:sdk Microsoft.NET.Sdk.Web
#:property PublishAot=false
// Try it: dotnet run backend.cs, then curl.exe -i localhost:3000/api/news (on a Mac: curl). Look at the line "Cache-Control".

var news = new SortedDictionary<int, string> { [1] = "India plays the final tonight", [2] = "India won the final" }; // every new News gets a new number

string[] read = ["GET", "HEAD"]; // HEAD is a GET without the text
var app = WebApplication.Create(args);

app.MapMethods("/files/news.{number:int}.txt", read, (int number, HttpResponse response) =>
{
    if (!news.TryGetValue(number, out var text)) return Missing(response);
    response.Headers.CacheControl = "public, max-age=31536000, immutable";
    return Results.Text(text);
});

app.MapMethods("/api/news", read, (HttpResponse response) =>
{
    response.Headers.CacheControl = "public, max-age=0, s-maxage=10";
    return Results.Json(new { file = $"/files/news.{news.Keys.Last()}.txt" });
});

app.MapMethods("/api/account", read, (HttpResponse response) =>
{
    response.Headers.CacheControl = "private, no-store";
    return Results.Json(new { text = "This page is only for you" }); // a real app checks who asks
});

app.MapFallback("{*path}", Missing);

app.Run($"http://*:{Environment.GetEnvironmentVariable("PORT") ?? "3000"}");

static IResult Missing(HttpResponse response)
{
    response.Headers.CacheControl = "no-store";
    return Results.Json(new { problem = "No such page" }, statusCode: 404);
}
