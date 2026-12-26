// A real SOAP service uses a library, which also checks signatures. Here you see the idea with no package.
using System.Xml;
using System.Xml.Linq;

var builder = WebApplication.CreateBuilder(args);
var app = builder.Build();
XNamespace soap = "http://schemas.xmlsoap.org/soap/envelope/";
XNamespace shop = "http://school-shop.example/";

var sets = new Dictionary<int, Book[]>
{
    [5] = [new("Maths 5", 90, 180), new("Tamil 5", 80, 160)],
    [6] = [new("Maths 6", 95, 200), new("Tamil 6", 85, 170)],
};

// Every answer goes into the same envelope.
IResult Send(int status, XElement inside) => Results.Text(
    new XElement(soap + "Envelope", new XAttribute(XNamespace.Xmlns + "soap", soap.NamespaceName), new XElement(soap + "Body", inside)).ToString(SaveOptions.DisableFormatting),
    "text/xml", System.Text.Encoding.UTF8, status);
IResult Fault(string reason) => Send(500, new XElement(soap + "Fault", new XElement("faultcode", "soap:Client"), new XElement("faultstring", reason)));

app.MapPost("/soap", async (HttpRequest request, CancellationToken stop) =>
{
    // The form must be filled in the right way. If not, the answer is a Fault with the reason.
    XElement? form;
    try { form = (await XDocument.LoadAsync(request.Body, LoadOptions.None, stop)).Root; }
    catch (XmlException) { return Fault("The form is not right"); }
    var wish = form?.Element(soap + "Body")?.Element(shop + "GetBooks")?.Element(shop + "grade")?.Value;
    if (!int.TryParse(wish, out var grade)) return Fault("The form is not right");
    if (!sets.TryGetValue(grade, out var books)) return Fault("No such class");

    return Send(200, new XElement(shop + "GetBooksResponse", books.Select(b => new XElement(shop + "book",
        new XElement(shop + "name", b.Name), new XElement(shop + "price", b.Price), new XElement(shop + "pages", b.Pages)))));
});

app.Run("http://0.0.0.0:3000");

record Book(string Name, int Price, int Pages);
