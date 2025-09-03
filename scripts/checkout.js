import { getCart, saveCart, getOrders, saveOrders, formatCurrency } from './utils.js';
import { products } from './products.js';
import { renderModal } from './components.js';

export function renderCheckoutPage() {
  const cart = getCart();
  if (cart.length === 0) return `<section class="mx-auto max-w-content px-6 py-10"><h1 class="font-display text-3xl mb-2">Checkout</h1><p>Your cart is empty.</p></section>`;

  const subtotal = cart.reduce((s,i)=>{ const p = products.find(x=>x.id===i.id); return s + i.qty*p.price; },0);

  const items = cart.map(item=>{
    const p = products.find(x=>x.id===item.id);
    return `<div class="flex items-center justify-between text-sm"><span>${p.name} × ${item.qty}</span><span>${formatCurrency(item.qty*p.price)}</span></div>`;
  }).join('');

  return `
  <section class="mx-auto max-w-content px-6 py-10">
    <h1 class="font-display text-3xl mb-6">Checkout</h1>
    <div class="grid md:grid-cols-3 gap-8">
      <form id="checkout-form" class="md:col-span-2 border rounded-xl p-4 space-y-6" novalidate>
        <div>
          <h2 class="font-semibold mb-2">Shipping Information</h2>
          <div class="grid sm:grid-cols-2 gap-4">
            <div><label class="block text-sm">Full Name</label><input required name="name" class="w-full border rounded px-3 py-2" /></div>
            <div><label class="block text-sm">Email</label><input required type="email" name="email" class="w-full border rounded px-3 py-2" /></div>
            <div class="sm:col-span-2"><label class="block text-sm">Address</label><input required name="address" class="w-full border rounded px-3 py-2" /></div>
            <div><label class="block text-sm">City</label><input required name="city" class="w-full border rounded px-3 py-2" /></div>
            <div><label class="block text-sm">ZIP</label><input required name="zip" class="w-full border rounded px-3 py-2" /></div>
          </div>
        </div>
        <div>
          <h2 class="font-semibold mb-2">Payment</h2>
          <div class="grid sm:grid-cols-2 gap-4">
            <div><label class="block text-sm">Card Number</label><input required name="card" inputmode="numeric" pattern="\\d{12,19}" class="w-full border rounded px-3 py-2" /></div>
            <div><label class="block text-sm">Name on Card</label><input required name="cardname" class="w-full border rounded px-3 py-2" /></div>
            <div><label class="block text-sm">Expiry (MM/YY)</label><input required name="exp" pattern="^(0[1-9]|1[0-2])\\/(\\d{2})$" class="w-full border rounded px-3 py-2" placeholder="MM/YY" /></div>
            <div><label class="block text-sm">CVC</label><input required name="cvc" pattern="^\\d{3,4}$" class="w-full border rounded px-3 py-2" /></div>
          </div>
        </div>
        <button class="bg-secondary text-white px-5 py-3 rounded-lg hover:opacity-90">Place Order</button>
      </form>
      <aside class="border rounded-xl p-4 h-fit">
        <h2 class="font-semibold mb-2">Order Summary</h2>
        <div class="space-y-2">${items}</div>
        <div class="flex justify-between mt-4 font-semibold"><span>Subtotal</span><span>${formatCurrency(subtotal)}</span></div>
        <div class="text-sm text-gray-600 mt-1">Taxes and shipping are simulated.</div>
      </aside>
    </div>
  </section>`;
}

export function bindCheckoutInteractions(root) {
  const form = root.querySelector('#checkout-form');
  if (!form) return;
  form.addEventListener('submit', (e) => {
    e.preventDefault();
    if (!form.checkValidity()) { form.reportValidity(); return; }
    const data = Object.fromEntries(new FormData(form).entries());
    const orderId = `ORD-${Date.now()}`;
    const cart = getCart();
    const order = { id: orderId, date: new Date().toISOString(), items: cart, shipping: data, total: cart.reduce((s,i)=>{ const p = products.find(x=>x.id===i.id); return s+i.qty*p.price; },0) };
    saveOrders([order, ...getOrders()]);
    saveCart([]);
    const modal = renderModal(`
      <div class="p-6 text-center">
        <div class="text-5xl mb-3">🎉</div>
        <h3 class="font-display text-2xl mb-2">Order Confirmed</h3>
        <p class="text-gray-600 mb-4">Your order <span class="font-mono">${orderId}</span> has been placed successfully.</p>
        <a href="#/profile" class="inline-block bg-primary text-white px-4 py-2 rounded-lg">View Orders</a>
      </div>`);
    setTimeout(()=>modal.remove(), 3500);
  });
} 