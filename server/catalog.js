import {products} from "../data/products.js";
import {deliveryOptions} from "../data/deliveryOptions.js";
export function price(items){
  let cents=0;
  const lines=items.map(({productId,quantity,deliveryOptionId})=>{
    const p=products.find(p=>p.id===productId);
    const delivery=deliveryOptions.find(d=>d.id===deliveryOptionId);
    if(!p||!delivery)throw Error();
    cents+=p.priceCents*quantity+delivery.priceCents;
    return {productId,quantity,deliveryOptionId};
  });
  return {items:lines,totalCents:cents+Math.round(cents/10)};
}
