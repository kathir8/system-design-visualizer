// The helper for phones. The main backend is the one of the type before, and only helpers talk to it.
using System.Text;
using System.Text.Json;

var builder = WebApplication.CreateBuilder(args);
var app = builder.Build();

var main = Environment.GetEnvironmentVariable("BACKEND") ?? "http://127.0.0.1:3000";
var http = new HttpClient();

app.MapPost("/phone/orders", async (HttpRequest request) =>
{
    var text = await new StreamReader(request.Body).ReadToEndAsync();
    try
    {
        // No rule and no price here. They stay in the main backend, so they are written only once.
        using var reply = await http.PostAsync($"{main}/api/orders", new StringContent(text, Encoding.UTF8, "application/json"));
        var full = await reply.Content.ReadFromJsonAsync<JsonElement>();
        if (!reply.IsSuccessStatusCode) return Results.Json(full, statusCode: (int)reply.StatusCode);

        // A phone shows only these two. The helper for laptops would send more.
        return Results.Json(new { no = full.GetProperty("no"), price = full.GetProperty("price") }, statusCode: 201);
    }
    catch (Exception e) when (e is HttpRequestException or JsonException or TaskCanceledException)
    {
        return Results.Json(new { message = "Try again later" }, statusCode: 502);
    }
});

app.Run("http://0.0.0.0:4000");
