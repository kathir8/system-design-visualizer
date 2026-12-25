var app = WebApplication.Create(args);
var store = Environment.GetEnvironmentVariable("STORE"); // the address of the shared store, the "one book"
var http = new HttpClient();

// One C# program uses all cores by itself, so a bigger machine helps without extra code.
app.MapPost("/api/coupons/{user:int}", async (int user) =>
{
    // Nothing is kept in this server, so any other server can take the next request.
    var write = new HttpRequestMessage(HttpMethod.Put, $"{store}/coupons/{user}") { Content = new StringContent("used") };
    write.Headers.Add("If-None-Match", "*"); // write it only if it is not there yet
    try
    {
        var answer = await http.SendAsync(write);
        if ((int)answer.StatusCode == 412) return Results.StatusCode(409);
        return Results.StatusCode(answer.IsSuccessStatusCode ? 201 : 503);
    }
    catch (HttpRequestException)
    {
        return Results.StatusCode(503);
    }
});

app.Run("http://0.0.0.0:3000");
