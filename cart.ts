export type CartItem={productId:string;name:string;slug:string;price:number;imageUrl:string;stock:number;quantity:number};
export const CART_KEY='nixora_cart';
export function getCart():CartItem[]{try{return JSON.parse(localStorage.getItem(CART_KEY)||'[]')}catch{return[]}}
export function saveCart(c:CartItem[]){localStorage.setItem(CART_KEY,JSON.stringify(c));window.dispatchEvent(new Event('cartchange'))}
