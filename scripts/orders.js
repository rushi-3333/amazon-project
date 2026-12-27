import { getProduct } from '../data/products.js';
import { cart } from '../data/cart.js';
import { formateCurrency } from './utils/money.js';

const response = await fetch('/api/orders');
const orders=response.ok ? await response.json() : [];
const grid = document.querySelector('.orders-grid');
document.querySelector('.cart-quantity').textContent = cart.reduce((n, item) => n + item.quantity, 0);
if (!orders.length) grid.textContent = response.ok?'No orders yet.':'History is unavailable.';
for (const order of orders) {
  const section = document.createElement('section');
  const heading = document.createElement('h3');
  heading.textContent = new Date(order.date).toLocaleString() + ' · $' + formateCurrency(order.totalCents);
  section.append(heading);
  for (const item of order.items) {
    const row = document.createElement('p');
    row.textContent = item.quantity + ' × ' + (getProduct(item.productId)?.name || 'Unavailable item');
    section.append(row);
  }
  const label=document.createElement("p");
  label.textContent=order.status;
  section.append(label);
  if(order.status==="placed"){
    const cancel=document.createElement("button");cancel.textContent="Cancel request";
    cancel.onclick=async()=>{const r=await fetch("/api/orders",{method:"DELETE",headers:{"Content-Type":"application/json"},body:JSON.stringify({id:order.id})});if(r.ok)location.reload();else alert("Cancellation failed.")};
    section.append(cancel);
  }
  grid.append(section);
}
const input = document.querySelector('.search-bar');
function search() { location.href = 'amazon.html?q=' + encodeURIComponent(input.value); }
input.addEventListener('keydown', e => { if (e.key === 'Enter') search(); });
document.querySelector('.search-button').addEventListener('click', search);
