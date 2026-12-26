#:sdk Microsoft.NET.Sdk.Web
#:property PublishAot=false
// Try it: curl.exe -X POST -b jar -c jar localhost:3001/api/cart/tea, then with 3002, then /api/buy (on a Mac: curl)
using System.Collections.Concurrent;

var app = WebApplication.Create(args);
// The same code as "In server memory". The load balancer must send each user back to the same server.
var carts = new ConcurrentDictionary<string, string[]>(); // session ID and cart, only in the memory of this server

app.MapPost("/api/cart/{item:regex(^\\w{{1,20}}$)}", (string item, HttpContext web) =>
{
    var id = SessionId(web);
    var cart = carts.AddOrUpdate(id, [item], (_, old) => [.. old, item]);
    return Results.Json(new { cart });
});

app.MapPost("/api/buy", (HttpContext web) =>
    carts.TryRemove(SessionId(web), out var cart)
        ? Results.Json(new { bought = cart })
        : Results.Json(new { problem = "The cart is empty" }, statusCode: 409));

app.Run($"http://*:{Environment.GetEnvironmentVariable("PORT") ?? "3000"}");

string SessionId(HttpContext web)
{
    var sent = web.Request.Cookies["sid"];
    var id = sent is not null && carts.ContainsKey(sent) ? sent : Guid.NewGuid().ToString();
    web.Response.Cookies.Append("sid", id, new() { HttpOnly = true, SameSite = SameSiteMode.Lax });
    return id;
}
