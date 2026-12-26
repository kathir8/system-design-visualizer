#:sdk Microsoft.NET.Sdk.Web
#:property PublishAot=false
// Try it: curl.exe -X POST -b jar -c jar localhost:3001/api/cart/tea, then with 3002, then /api/buy (on a Mac: curl)
using System.Buffers.Text;
using System.Security.Cryptography;
using System.Text;
using System.Text.Json;

var app = WebApplication.Create(args);
// Long and random, the same on every server, and never in the code.
var key = Encoding.UTF8.GetBytes(Environment.GetEnvironmentVariable("SIGN_KEY") ?? throw new Exception("Please set SIGN_KEY"));

app.MapPost("/api/cart/{item:regex(^\\w{{1,20}}$)}", (string item, HttpContext web) =>
{
    string[] cart = [.. Open(web), item];
    if (cart.Length > 50) return Results.NotFound(); // a cookie has room for about 4,000 letters
    Give(web, cart);
    return Results.Json(new { cart });
});

app.MapPost("/api/buy", (HttpContext web) =>
{
    var cart = Open(web);
    Give(web, []);
    return cart.Length > 0 ? Results.Json(new { bought = cart }) : Results.Json(new { problem = "The cart is empty" }, statusCode: 409);
});

app.Run($"http://*:{Environment.GetEnvironmentVariable("PORT") ?? "3000"}");

string Sign(string text) => Base64Url.EncodeToString(HMACSHA256.HashData(key, Encoding.UTF8.GetBytes(text)));

void Give(HttpContext web, string[] cart)
{
    var text = Base64Url.EncodeToString(JsonSerializer.SerializeToUtf8Bytes(new Note(cart, DateTimeOffset.UtcNow.AddHours(1))));
    web.Response.Cookies.Append("cart", $"{text}.{Sign(text)}", new() { HttpOnly = true, SameSite = SameSiteMode.Lax });
}

string[] Open(HttpContext web)
{
    if (web.Request.Cookies["cart"]?.Split('.') is not [var text, var stamp]) return [];
    if (!CryptographicOperations.FixedTimeEquals(Encoding.UTF8.GetBytes(stamp), Encoding.UTF8.GetBytes(Sign(text)))) return []; // somebody changed it
    var note = JsonSerializer.Deserialize<Note>(Base64Url.DecodeFromChars(text))!;
    return note.Until > DateTimeOffset.UtcNow ? note.Cart : []; // too old
}

record Note(string[] Cart, DateTimeOffset Until);
