const KEY = 'cart';

function read() { return JSON.parse(localStorage.getItem(KEY) || '[]'); }
function write(c) { localStorage.setItem(KEY, JSON.stringify(c)); }

export function getCart() { return read(); }
export function clearCart() { write([]); }
export function addToCart(cafe) {
  const cart = read();
  const index = cart.findIndex(i => i.id === cafe.id);
  if (index >= 0) cart[index].qty += 1;
  else cart.push({ id: cafe.id, title: cafe.title, price: cafe.price, qty: 1 });
  write(cart);
}
export function changeQuantity(id, delta) {
  const cart = read();
  const idx = cart.findIndex(i => i.id === id);
  if (idx >= 0) {
    cart[idx].qty += delta;
    if (cart[idx].qty <= 0) cart.splice(idx, 1);
    write(cart);
  }
}
export function removeItem(id) { write(read().filter(i => i.id !== id)); }
export function cartCount() { return read().reduce((a,i)=>a+i.qty,0); }
export function cartTotal() { return read().reduce((a,i)=>a+i.price*i.qty,0); }