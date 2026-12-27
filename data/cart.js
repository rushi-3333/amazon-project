export let cart;

loadFromStorage();
 export function loadFromStorage(){
  try { cart = JSON.parse(localStorage.getItem('cart')); } catch { cart = []; }

  if(!Array.isArray(cart)){
    cart=[{
      productId :'e43638ce-6aa0-4b85-b27f-e1d07eb678c6',
      quantity : 2,
      deliveryOptionId:'1'
    },{
      productId : '15b6fc6f-327a-4ec4-896f-486349e85a3d',
      quantity : 1,
      deliveryOptionId:'2'
    }];
  }
}

function saveToStorage(){
  localStorage.setItem('cart',JSON.stringify(cart));
}

export function addToCart(productId, quantity = 1){
      if (!Number.isInteger(quantity) || quantity < 1 || quantity > 10) return;
  let matchingItem;
      cart.forEach((cartItem)=>{
        if(productId === cartItem.productId){
          matchingItem=cartItem;
        }
      });

      if(matchingItem){
        matchingItem.quantity+=quantity;
      }else{
        cart.push({
          productId:productId,
          quantity,
          deliveryOptionId:'1'
        });
      }
      saveToStorage();
}

export function removeFromCart(productId){
  const newCart = [];

  cart.forEach((cartItem)=>{
    if(cartItem.productId !== productId){
      newCart.push(cartItem);
    }
  });

  cart = newCart;
  saveToStorage();
};

export function updateDeliveryOption(productId,deliveryOptionId){
  let matchingItem;
    cart.forEach((cartItem)=>{
      if(productId === cartItem.productId){
        matchingItem=cartItem;
      }
    });

    matchingItem.deliveryOptionId = deliveryOptionId;
    saveToStorage();
}

export function setQuantity(productId, quantity) {
  const item = cart.find(item => item.productId === productId);
  if (!item || !Number.isInteger(quantity) || quantity < 1 || quantity > 999) return;
  item.quantity = quantity;
  saveToStorage();
}

export function completeOrder(totalCents) {
  if (!cart.length) return;
  const orders = JSON.parse(localStorage.getItem('storefront.orders') || '[]');
  orders.unshift({ date: new Date().toISOString(), items: cart, totalCents });
  localStorage.setItem('storefront.orders', JSON.stringify(orders.slice(0, 20)));
  cart = [];
  saveToStorage();
}
