import {cart, setQuantity, removeFromCart,updateDeliveryOption} from '../../data/cart.js';
import { getProduct} from '../../data/products.js';
import { formateCurrency } from '../utils/money.js';
function deliveryLabel(days) {
  const date = new Date();
  date.setDate(date.getDate() + days);
  return date.toLocaleDateString('en-US', {weekday: 'long', month: 'long', day: 'numeric'});
}
import {deliveryOptions, getDeliveryOption} from '../../data/deliveryOptions.js';
import { renderPaymentSummary } from './paymentSummary.js';

 export function renderOrderSummary(){

  let cartSummaryHTML = '';

  cart.forEach((cartItem)=>{

    const productId = cartItem.productId;

    const matchingProduct = getProduct(productId);;

    const deliveryOptionId = cartItem.deliveryOptionId;

  const deliveryOption = getDeliveryOption(deliveryOptionId);

    const dateString = deliveryLabel(deliveryOption.deliveryDays);

    cartSummaryHTML += `
      <div class="cart-item-container js-cart-item-container
      js-cart-item-container-${matchingProduct.id}">
          <div class="delivery-date">
                  Delivery date: ${dateString}
                </div>

                <div class="cart-item-details-grid">
                  <img class="product-image"
                    src="${matchingProduct.image}">

                  <div class="cart-item-details">
                    <div class="product-name">
                      ${matchingProduct.name}
                    </div>
                    <div class="product-price">
                      ${matchingProduct.getPrice()}
                    </div>
                    <div class="product-quantity js-product-quantity-${matchingProduct.id}">
                      <span>
                        Quantity: <input type="number" min="1" max="999" aria-label="Item quantity" class="quantity-label" data-id="${productId}" value="${cartItem.quantity}">
                      </span>
                      <span class="delete-quantity-link link-primary js-delete-link 
                      js-delete-link-${matchingProduct.id}" 
                      data-product-id="${matchingProduct.id}">
                        Delete
                      </span>
                    </div>
                  </div>

                  <div class="delivery-options">
                    <div class="delivery-options-title">
                      Choose a delivery option:
                    </div>
                    ${deliveryOptionsHTML(matchingProduct,cartItem)}
                  </div>
                </div>
              </div>
    `;
  });

  function deliveryOptionsHTML(matchingProduct , cartItem){
    let html = '';

    deliveryOptions.forEach((deliveryOption)=>{

      const dateString = deliveryLabel(deliveryOption.deliveryDays);

      const priceString = deliveryOption.priceCents===0?'FREE':`$ ${formateCurrency(deliveryOption.priceCents)}`;
      
      const isChecked = deliveryOption.id=== cartItem.deliveryOptionId;


      html+=`
      <div class="delivery-option js-delivery-option"
        data-product-id="${matchingProduct.id}"
        data-delivery-option-id="${deliveryOption.id}">
        <input type="radio"
        ${isChecked? 'checked':''}
          class="delivery-option-input"
          name="delivery-option-${matchingProduct.id}">
        <div>
        <div class="delivery-option-date">
          ${dateString}
        </div>
        <div class="delivery-option-price">
          ${priceString} - Shipping
        </div>
      </div>
      </div>
      `
    });

    return html;
  }


  document.querySelector('.js-order-summary').innerHTML = cartSummaryHTML || '<a href="amazon.html">Your cart is empty. Browse products</a>';
  document.querySelectorAll('.quantity-label').forEach(input => {
    input.addEventListener('change', () => {
      setQuantity(input.dataset.id, Number(input.value));
      renderOrderSummary();
      renderPaymentSummary();
    });
  });

  document.querySelectorAll('.js-delete-link').forEach(link => {
    link.addEventListener('click', () => {
      const productId = link.dataset.productId;
      removeFromCart(productId);

      const container = document.querySelector(
        `.js-cart-item-container-${productId}`);
        container.remove();
        renderOrderSummary();

        renderPaymentSummary();
    });
  });

  document.querySelectorAll('.js-delivery-option')
    .forEach((element)=>{
      element.addEventListener('click',()=>{
        const {productId,deliveryOptionId} = element.dataset;
        updateDeliveryOption(productId,deliveryOptionId);
        renderOrderSummary();
        renderPaymentSummary();
      });
    });
}