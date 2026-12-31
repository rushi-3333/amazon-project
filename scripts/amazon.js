import {cart, addToCart}  from '../data/cart.js';
import { products} from '../data/products.js';

let productsHTML ='';

products.forEach((product)=>{
  productsHTML +=`
    <div class="product-container">
          <div class="product-image-container">
            <img class="product-image"
              src="${product.image}">
          </div>

          <div class="product-name limit-text-to-2-lines">
           ${product.name}
          </div>

          <div class="product-rating-container">
            <img class="product-rating-stars"
              src="${product.getStarsUrl()}">
            <div class="product-rating-count link-primary">
              ${product.rating.count}
            </div>
          </div>

          <div class="product-price">
            ${product.getPrice()}
          </div>

          <div class="product-quantity-container">
            <select aria-label="Quantity">
              <option selected value="1">1</option>
              <option value="2">2</option>
              <option value="3">3</option>
              <option value="4">4</option>
              <option value="5">5</option>
              <option value="6">6</option>
              <option value="7">7</option>
              <option value="8">8</option>
              <option value="9">9</option>
              <option value="10">10</option>
            </select>
          </div>

          <div class="product-spacer"></div>

          <div class="added-to-cart">
            <img src="images/icons/checkmark.png">
            Added
          </div>

          <button class="add-to-cart-button button-primary js-add-to-cart" data-product-id="${product.id}">
            Add to Cart
          </button>
        </div>
  `;
});

document.querySelector('.js-products-grid').innerHTML = productsHTML;

function updateCartQuantity() {
  let cartQuantity = 0;
  cart.forEach((cartItem) => {
    cartQuantity += cartItem.quantity;
  });
  document.querySelector('.js-cart-quantity').innerHTML = cartQuantity;
}

updateCartQuantity();

document.querySelectorAll('.js-add-to-cart')
  .forEach((button) => {
    button.addEventListener('click', () => {
      const productId = button.dataset.productId;
      const count = button.closest('.product-container').querySelector('select');
      if (addToCart(productId, Number(count.value)) === false) {
        status.textContent = 'Limit of 999 per product. Choose a smaller quantity.';
        return;
      }
      filterProducts();
      updateCartQuantity();

      const productContainer = button.closest('.product-container');
      const addedMessage = productContainer?.querySelector('.added-to-cart');
      if (addedMessage) {
        addedMessage.classList.add('added-to-cart-visible');
        setTimeout(() => {
          addedMessage.classList.remove('added-to-cart-visible');
        }, 1000);
      }
    });
  });

const search = document.querySelector('.search-bar');
const grid = document.querySelector('.js-products-grid');
const cards = Array.from(grid.children, (card, i) => ({card, product: products[i]}));
const tools = document.createElement('div');
tools.className = 'catalog-tools';
tools.innerHTML = `
  <span role="status"></span>
  <button type="button" hidden>Clear search</button>
  <select aria-label="Sort products">
    <option value="default">Featured</option>
    <option value="low">Price · Low to high</option>
    <option value="high">Price · High to low</option>
    <option value="rating">Best rated</option>
  </select>`;
grid.before(tools);
const sort = tools.querySelector('select');
const clear = tools.querySelector('button');
const status = tools.querySelector('span');
const comparators = {
  low: (a, b) => a.product.priceCents - b.product.priceCents,
  high: (a, b) => b.product.priceCents - a.product.priceCents,
  rating: (a, b) => b.product.rating.stars - a.product.rating.stars
};

function filterProducts() {
  const query = search.value.trim().toLowerCase();
  const terms = query.split(/\s+/);
  let count = 0;
  for (const {card, product} of cards) {
    const visible = terms.every(word => product.name.toLowerCase().includes(word));
    card.style.display = visible ? '' : 'none';
    if (visible) count++;
  }
  clear.hidden = !query;
  status.textContent = count ? count + (count === 1 ? ' product' : ' products') : 'No matching products';
}
sort.onchange = () => {
  const sorted = sort.value === 'default' ? cards : [...cards].sort(comparators[sort.value]);
  grid.append(...sorted.map(item => item.card));
};
clear.onclick = () => {
  search.value = '';
  const url = new URL(location.href);
  url.searchParams.delete('q');
  history.replaceState(null, '', url);
  filterProducts();
  search.focus();
};
search.value = new URLSearchParams(location.search).get('q') || '';
search.addEventListener('input', filterProducts);
document.querySelector('.search-button').addEventListener('click', filterProducts);
filterProducts();
