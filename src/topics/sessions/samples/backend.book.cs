#:sdk Microsoft.NET.Sdk.Web
#:property PublishAot=false
// Try it: curl.exe -X POST -b jar -c jar localhost:3001/api/cart/tea, then with 3002, then /api/buy (on a Mac: curl)
using System.Text.Json;

var app = WebApplication.Create(args);
// The shared store: here a folder that all servers can open, so there is nothing to install. Big apps often use Redis.
var store = Environment.GetEnvironmentVariable("STORE") ?? "./sessions";
Directory.CreateDirectory(store);

app.MapPost("/api/cart/{item:regex(^\\w{{1,20}}$)}", async (string item, HttpContext web) =>
{
    var (id, old) = await Read(web);
    string[] cart = [.. old, item];
    await Write(id, cart);
    return Results.Json(new { cart });
});

app.MapPost("/api/buy", async (HttpContext web) =>
{
    var (id, cart) = await Read(web);
    await Write(id, []);
    return cart.Length > 0 ? Results.Json(new { bought = cart }) : Results.Json(new { problem = "The cart is empty" }, statusCode: 409);
});

app.Run($"http://*:{Environment.GetEnvironmentVariable("PORT") ?? "3000"}");

string FileOf(Guid id) => Path.Combine(store, $"{id}.json");
Task Write(Guid id, string[] cart) => File.WriteAllTextAsync(FileOf(id), JsonSerializer.Serialize(cart));

async Task<(Guid, string[])> Read(HttpContext web)
{
    var known = Guid.TryParse(web.Request.Cookies["sid"], out var id) && File.Exists(FileOf(id));
    if (!known) id = Guid.NewGuid();
    web.Response.Cookies.Append("sid", id.ToString(), new() { HttpOnly = true, SameSite = SameSiteMode.Lax });
    return (id, known ? JsonSerializer.Deserialize<string[]>(await File.ReadAllTextAsync(FileOf(id)))! : []);
}
