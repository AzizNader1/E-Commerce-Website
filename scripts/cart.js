import { getCart, saveCart, formatCurrency, navigate } from './utils.js';
import { products } from './products.js';

export function renderCartPage() {
  const cart = getCart();
  if (cart.length === 0) return `
    <section class="mx-auto max-w-content px-6 py-10">
      <h1 class="font-display text-3xl mb-4">Your Cart</h1>
      <p>Your cart is empty. <a href="#/shop" class="text-primary underline">Shop now</a>.</p>
    </section>`;

  const rows = cart.map(item => {
    const p = products.find(x=>x.id===item.id);
    return `
    <div class="grid grid-cols-12 gap-4 items-center border-b py-4" data-row="${p.id}">
      <div class="col-span-12 md:col-span-6 flex items-center gap-4">
        <img src="${p.image}" alt="${p.name}" class="w-20 h-20 object-cover rounded" />
        <div>
          <div class="font-medium">${p.name}</div>
          <div class="text-sm text-gray-600">${formatCurrency(p.price)}</div>
        </div>
      </div>
      <div class="col-span-6 md:col-span-2">
        <input type="number" min="1" value="${item.qty}" class="w-20 border rounded px-2 py-1" aria-label="Quantity" data-qty="${p.id}" />
      </div>
      <div class="col-span-3 md:col-span-2 font-semibold">${formatCurrency(item.qty*p.price)}</div>
      <div class="col-span-3 md:col-span-2 text-right">
        <button class="text-red-600" data-remove="${p.id}">Remove</button>
      </div>
    </div>`;
  }).join('');

  const subtotal = cart.reduce((s,i)=>{ const p = products.find(x=>x.id===i.id); return s + i.qty*p.price; },0);

  return `
  <section class="mx-auto max-w-content px-6 py-10">
    <h1 class="font-display text-3xl mb-6">Your Cart</h1>
    <div class="grid md:grid-cols-3 gap-8">
      <div class="md:col-span-2 border rounded-xl p-4">${rows}</div>
      <aside class="border rounded-xl p-4 h-fit">
        <div class="flex justify-between mb-2"><span>Subtotal</span><span>${formatCurrency(subtotal)}</span></div>
        <div class="flex justify-between mb-4 text-sm text-gray-600"><span>Shipping</span><span>Calculated at checkout</span></div>
        <button class="w-full bg-secondary text-white py-2 rounded-lg hover:opacity-90" id="checkout-btn">Proceed to Checkout</button>
      </aside>
    </div>
  </section>`;
}

export function bindCartPageInteractions(root) {
  root.addEventListener('input', (e) => {
    const qtyInput = e.target.closest('input[data-qty]');
    if (!qtyInput) return;
    const id = qtyInput.getAttribute('data-qty');
    const qty = Math.max(1, parseInt(qtyInput.value || '1', 10));
    const cart = getCart();
    const item = cart.find(i=>i.id===id);
    if (item) item.qty = qty; saveCart(cart);
    // re-render total in row
    const p = products.find(x=>x.id===id);
    const row = root.querySelector(`[data-row="${id}"]`);
    if (row) row.querySelector('.font-semibold').textContent = new Intl.NumberFormat('en-US', { style:'currency', currency:'USD' }).format(qty * p.price);
  });
  root.addEventListener('click', (e) => {
    const removeBtn = e.target.closest('[data-remove]');
    if (removeBtn) {
      const id = removeBtn.getAttribute('data-remove');
      const cart = getCart().filter(i=>i.id!==id);
      saveCart(cart);
      navigate('/cart');
    }
    if (e.target.id === 'checkout-btn') navigate('/checkout');
  });
} 