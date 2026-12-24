var builder = WebApplication.CreateBuilder(args);
var app = builder.Build();

// The address / means index.html
app.UseDefaultFiles();

// Send the finished files in the wwwroot folder.
app.UseStaticFiles();

app.Run("http://0.0.0.0:3000");
