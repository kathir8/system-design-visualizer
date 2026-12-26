#:sdk Microsoft.NET.Sdk.Web
#:property PublishAot=false
// A very small reverse proxy to learn from. It only passes on GET requests. Real websites use a ready one, such as NGINX.
// Try it: dotnet run backend.cs, then curl.exe -i localhost:3000/api/pages (on a Mac: curl).
using Microsoft.AspNetCore.Http.Extensions;

// Which server does which work. When a server moves, only this list changes.
var list = new Dictionary<string, string>
{
    ["/api/pages"] = "http://localhost:3001",
    ["/api/payments"] = "http://localhost:3002",
    ["/api/photos"] = "http://localhost:3003",
};
string[] oneWay = ["Connection", "Transfer-Encoding"]; // these are only for one part of the way

using var client = new HttpClient(new SocketsHttpHandler { UseProxy = false, UseCookies = false, AllowAutoRedirect = false });
var app = WebApplication.Create(args);

app.MapGet("/{**path}", async (HttpContext context) =>
{
    var request = context.Request;
    var response = context.Response;
    var server = list.FirstOrDefault(line => request.Path.StartsWithSegments(line.Key, StringComparison.Ordinal)).Value;
    if (server is null)
    {
        response.StatusCode = 404;
        await response.WriteAsJsonAsync(new { problem = "No such page" });
        return;
    }

    using var onward = new HttpRequestMessage(HttpMethod.Get, server + request.GetEncodedPathAndQuery());
    foreach (var (name, value) in request.Headers)
        if (!oneWay.Contains(name, StringComparer.OrdinalIgnoreCase)) onward.Headers.TryAddWithoutValidation(name, value.ToArray());
    onward.Headers.Remove("X-Forwarded-For");
    onward.Headers.TryAddWithoutValidation("X-Forwarded-For", context.Connection.RemoteIpAddress?.ToString());

    try
    {
        using var answer = await client.SendAsync(onward, HttpCompletionOption.ResponseHeadersRead, context.RequestAborted);
        response.StatusCode = (int)answer.StatusCode;
        foreach (var (name, value) in answer.Headers.Concat(answer.Content.Headers))
            if (!oneWay.Contains(name, StringComparer.OrdinalIgnoreCase)) response.Headers[name] = value.ToArray();
        await answer.Content.CopyToAsync(response.Body, context.RequestAborted); // passes the answer back, piece by piece
    }
    catch (HttpRequestException) when (!response.HasStarted)
    {
        response.Clear();
        response.StatusCode = 502;
        await response.WriteAsJsonAsync(new { problem = "The server behind the proxy does not answer" });
    }
});

// Three small servers behind it, only so that you can try it. In real life each one is its own program.
foreach (var (name, address) in list)
{
    var small = WebApplication.Create();
    small.MapGet("/{**path}", () => new { text = $"Hello from the server for {name}" });
    _ = small.RunAsync(address);
}

app.Run($"http://*:{Environment.GetEnvironmentVariable("PORT") ?? "3000"}");
