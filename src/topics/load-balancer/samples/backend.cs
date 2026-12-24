var builder = WebApplication.CreateBuilder(args);
var app = builder.Build();

// The load balancer asks: "Are you OK?"
app.MapGet("/health", () => "OK");

// The real work. The name shows which server answered.
app.MapGet("/api/hello", () =>
    $"Hello from {Environment.MachineName}");

app.Run("http://0.0.0.0:3000");
