var builder = WebApplication.CreateBuilder(args);

// When this server is stopped, ASP.NET Core takes nothing new
// and gives the running requests up to 25 seconds to finish.
builder.Services.Configure<HostOptions>(options =>
    options.ShutdownTimeout = TimeSpan.FromSeconds(25));

var app = builder.Build();
app.Urls.Add("http://0.0.0.0:3000");
var ready = false;

// Work is sent here only after this says yes.
app.MapGet("/ready", () =>
    ready ? Results.Text("Ready") : Results.StatusCode(503));

app.MapGet("/api/hello", async () =>
{
    await Task.Delay(2000); // the work of one request
    return $"Hello from {Environment.MachineName}";
});

await app.StartAsync();

// Load what your app needs. Here we only wait 3 seconds.
await Task.Delay(3000);
ready = true;

await app.WaitForShutdownAsync();
