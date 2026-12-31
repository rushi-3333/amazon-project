export let cart;

loadFromStorage();
 export function loadFromStorage(){
  try { cart = JSON.parse(localStorage.getItem('cart')); } catch { cart = []; }

  if(!Array.isArray(cart)) cart=[];

}

function saveToStorage(){
  sessionStorage.removeItem('order-key');
  localStorage.setItem('cart',JSON.stringify(cart));
}

export function addToCart(productId, quantity = 1){
      if (!Number.isInteger(quantity) || quantity < 1 || quantity > 10) return false;
  let matchingItem;
      cart.forEach((cartItem)=>{
        if(productId === cartItem.productId){
          matchingItem=cartItem;
        }
      });

      if(matchingItem){
        if (matchingItem.quantity + quantity > 999) return false;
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

export async function completeOrder() {
  if (!cart.length) return;
  const request=sessionStorage.getItem('order-key')||crypto.randomUUID();
  sessionStorage.setItem('order-key',request);
  const r=await fetch('/api/orders',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({request,items:cart})});
  if(!r.ok)throw Error();
  sessionStorage.removeItem('order-key');
  cart = [];
  saveToStorage();
}
