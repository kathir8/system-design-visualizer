using System.Net;
using System.Net.Sockets;

var builder = WebApplication.CreateBuilder(args);
var app = builder.Build();

app.MapGet("/api/address", async (string? name) =>
{
    if (string.IsNullOrWhiteSpace(name)) return NoAddress();
    try
    {
        // Ask DNS: which IPv4 addresses does this name have?
        var addresses = await Dns.GetHostAddressesAsync(name, AddressFamily.InterNetwork);
        if (addresses.Length == 0) return NoAddress();
        return Results.Ok(new { name, address = addresses[0].ToString() });
    }
    catch (Exception problem) when (problem is SocketException or ArgumentException)
    {
        // The name has no number, or DNS did not answer.
        return NoAddress();
    }
});

app.Run("http://0.0.0.0:3000");

static IResult NoAddress() => Results.NotFound(new { message = "No address for this name" });
