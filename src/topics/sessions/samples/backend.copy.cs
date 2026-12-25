#:sdk Microsoft.NET.Sdk.Web
#:property PublishAot=false
// Try it: curl.exe -X POST -b jar -c jar localhost:3001/api/cart/tea, then with 3002, then /api/buy (on a Mac: curl)
using System.Collections.Concurrent;

var app = WebApplication.Create(args);
var carts = new ConcurrentDictionary<string, string[]>(); // the carts of this server, and copies from the others
var others = (Environment.GetEnvironmentVariable("OTHERS") ?? "").Split(',', StringSplitOptions.RemoveEmptyEntries); // such as http://localhost:3002
var http = new HttpClient { Timeout = TimeSpan.FromSeconds(2) };

app.MapPut("/copy/{id:guid}", (Guid id, string[] cart) => { carts[id.ToString()] = cart; }); // a copy from another server

app.MapPost("/api/cart/{item:regex(^\\w{{1,20}}$)}", async (string item, HttpContext web) =>
{
    var id = SessionId(web);
    var cart = carts.AddOrUpdate(id, [item], (_, old) => [.. old, item]);
    await TellOthers(id, cart);
    return Results.Json(new { cart });
});

app.MapPost("/api/buy", async (HttpContext web) =>
{
    var id = SessionId(web);
    var cart = carts.GetValueOrDefault(id, []);
    carts[id] = [];
    await TellOthers(id, []);
    return cart.Length > 0 ? Results.Json(new { bought = cart }) : Results.Json(new { problem = "The cart is empty" }, statusCode: 409);
});

app.Run($"http://*:{Environment.GetEnvironmentVariable("PORT") ?? "3000"}");

// Send the new cart to all other servers. One that has stopped must not hold us up.
Task TellOthers(string id, string[] cart) => Task.WhenAll(others.Select(async server =>
{
    try { await http.PutAsJsonAsync($"{server}/copy/{id}", cart); }
    catch (Exception problem) when (problem is HttpRequestException or TaskCanceledException) { }
}));

string SessionId(HttpContext web)
{
    var sent = web.Request.Cookies["sid"];
    var id = sent is not null && carts.ContainsKey(sent) ? sent : Guid.NewGuid().ToString();
    web.Response.Cookies.Append("sid", id, new() { HttpOnly = true, SameSite = SameSiteMode.Lax });
    return id;
}
