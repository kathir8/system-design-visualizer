// You write no backend for the page. This small program is for the people who pack the shoes.
// It runs on your own computer:  node backend.rented.mjs
const { SHOP_URL, SHOP_SECRET_KEY } = process.env; // SHOP_URL is like https://your-project.supabase.co

const response = await fetch(`${SHOP_URL}/rest/v1/orders?select=no,model,size&sent=is.false&order=no`, {
  headers: { apikey: SHOP_SECRET_KEY },
});
if (!response.ok) throw new Error(`The service said no: ${response.status}`);

for (const order of await response.json()) {
  console.log(`Pack order ${order.no}: ${order.model}, size ${order.size}`);
}
