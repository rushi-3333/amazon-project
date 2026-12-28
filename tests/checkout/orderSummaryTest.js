import {renderOrderSummary} from '../../scripts/checkout/orderSummary.js';
import {loadFromStorage } from '../../data/cart.js';

describe('Test Suite : renderOrderSummary',()=>{
  it('displays the cart',()=>{
    document.querySelector('.js-test-container').innerHTML=`
    <div class="js-order-summary"></div> 
    `;

    const productId1 = 'e43638ce-6aa0-4b85-b27f-e1d07eb678c6';
    const productId2 = '15b6fc6f-327a-4ec4-896f-486349e85a3d';
    spyOn(localStorage, 'getItem').and.callFake(() => {
          return JSON.stringify([{
      productId :productId1,
      quantity : 2,
      deliveryOptionId:'1'
    },{
      productId : productId2,
      quantity : 1,
      deliveryOptionId:'2'
    }]);
        });
    
    loadFromStorage();

    renderOrderSummary();

    expect(
      document.querySelectorAll('.js-cart-item-container').length
    ).toEqual(2);
    const quantity1 = document.querySelector(`.js-product-quantity-${productId1}`);
    expect(quantity1.innerText).toContain('Quantity:');
    expect(quantity1.querySelector('input').valueAsNumber).toEqual(2);
    const quantity2 = document.querySelector(`.js-product-quantity-${productId2}`);
    expect(quantity2.innerText).toContain('Quantity:');
    expect(quantity2.querySelector('input').valueAsNumber).toEqual(1);
  });

  it('removes a product',()=>{
    document.querySelector('.js-test-container').innerHTML=`
    <div class="js-order-summary"></div> 
    <div class="js-payment-summary"></div>
    <a class="return-to-home-link"></a>
    `;

    const productId1 = 'e43638ce-6aa0-4b85-b27f-e1d07eb678c6';
    const productId2 = '15b6fc6f-327a-4ec4-896f-486349e85a3d';
    spyOn(localStorage, 'getItem').and.callFake(() => {
          return JSON.stringify([{
      productId :productId1,
      quantity : 2,
      deliveryOptionId:'1'
    },{
      productId : productId2,
      quantity : 1,
      deliveryOptionId:'2'
    }]);
        });
    
    loadFromStorage();

    renderOrderSummary();

    document.querySelector(`.js-delete-link-${productId1}`).click();

    expect(
      document.querySelectorAll('.js-cart-item-container').length
    ).toEqual(1);
    expect(document.querySelector('.return-to-home-link').textContent).toContain('1 item');
    expect(
      document.querySelector(`.js-cart-item-container-${productId1}`)
    ).toEqual(null);
    expect(
      document.querySelector(`.js-cart-item-container-${productId2}`)
    ).not.toEqual(null);
  });
});