import { getProduct } from '../data/products.js';
import { cart } from '../data/cart.js';
import { formateCurrency } from './utils/money.js';

const orders = JSON.parse(localStorage.getItem('storefront.orders') || '[]');
const grid = document.querySelector('.orders-grid');
document.querySelector('.cart-quantity').textContent = cart.reduce((n, item) => n + item.quantity, 0);
if (!orders.length) grid.textContent = 'No demo orders yet.';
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
  grid.append(section);
}
const input = document.querySelector('.search-bar');
function search() { location.href = 'amazon.html?q=' + encodeURIComponent(input.value); }
input.addEventListener('keydown', e => { if (e.key === 'Enter') search(); });
document.querySelector('.search-button').addEventListener('click', search);
