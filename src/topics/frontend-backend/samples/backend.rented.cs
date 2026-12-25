// You write no backend for the page. This small program is for the people who pack the shoes.
// It runs on your own computer:  dotnet run
using System.Net.Http.Json;

var shop = Environment.GetEnvironmentVariable("SHOP_URL"); // like https://your-project.supabase.co
var key = Environment.GetEnvironmentVariable("SHOP_SECRET_KEY");

using var http = new HttpClient();
http.DefaultRequestHeaders.Add("apikey", key);
var orders = await http.GetFromJsonAsync<Order[]>($"{shop}/rest/v1/orders?select=no,model,size&sent=is.false&order=no");

foreach (var order in orders!)
{
    Console.WriteLine($"Pack order {order.No}: {order.Model}, size {order.Size}");
}

record Order(int No, string Model, int Size);
