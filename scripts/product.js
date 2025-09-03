import { getProductById, products } from './products.js';
import { formatCurrency } from './utils.js';
import { renderProductCard, bindCardActions } from './components.js';

export function renderProductPage(params) {
  const id = params.get('id');
  const p = getProductById(id);
  if (!p) return `<section class="mx-auto max-w-content px-6 py-10 text-white"><h1 class="font-display text-3xl mb-2">Product Not Found</h1><a href="#/shop" class="text-secondary underline">Back to Shop</a></section>`;

  const gallery = `
    <div class="image-zoom-container rounded-xl overflow-hidden border border-white/10 bg-white/5">
      <img id="main-img" src="${p.images[0]}" alt="${p.name}" class="w-full h-80 object-cover" />
    </div>
    <div class="flex gap-3 mt-3">
      ${p.images.map((src, i)=>`<button class="w-20 h-16 border border-white/10 rounded overflow-hidden bg-white/5" data-thumb="${i}"><img src="${src}" alt="${p.name} thumbnail ${i+1}" class="w-full h-full object-cover" loading="lazy" /></button>`).join('')}
    </div>`;

  const specsRows = Object.entries(p.specs).map(([k,v])=>`<tr><td class="py-2 pr-4 text-white/70 capitalize">${k}</td><td class="py-2 font-medium text-white">${v}</td></tr>`).join('');

  const reviews = `
    <div class="space-y-4">
      <div class="border border-white/10 rounded-xl p-4 bg-white/5 text-white">
        <div class="font-semibold">Alex</div>
        <div class="text-sm text-white/80">Amazing performance and build quality.</div>
      </div>
      <div class="border border-white/10 rounded-xl p-4 bg-white/5 text-white">
        <div class="font-semibold">Jamie</div>
        <div class="text-sm text-white/80">Battery life is outstanding. Highly recommended.</div>
      </div>
    </div>`;

  const related = products.filter(x=>x.category===p.category && x.id!==p.id).slice(0,6);

  return `
  <section class="mx-auto max-w-content px-6 py-10 text-white">
    <div class="grid md:grid-cols-2 gap-8">
      <div>${gallery}</div>
      <div>
        <h1 class="font-display text-3xl mb-2">${p.name}</h1>
        <div class="text-secondary font-semibold text-xl mb-2">${formatCurrency(p.price)}</div>
        <div class="text-sm text-white/70 mb-4">⭐ ${p.rating.toFixed(1)} • ${p.category}</div>
        <p class="text-white/90 mb-6">${p.description}</p>
        <div class="flex items-center gap-3 mb-6">
          <button id="pd-add" class="bg-secondary text-white px-5 py-3 rounded-lg hover:opacity-90">Add to Cart</button>
          <button id="pd-wish" class="p-3 border border-white/20 text-white rounded-lg hover:bg-white/10" aria-label="Add to Wishlist"><i class="fa-regular fa-heart"></i></button>
        </div>
        <table class="w-full">${specsRows}</table>
      </div>
    </div>

    <div class="mt-10">
      <h2 class="font-display text-2xl mb-4">Reviews</h2>
      ${reviews}
    </div>

    <div class="mt-10">
      <h2 class="font-display text-2xl mb-4">Related Products</h2>
      <div class="flex gap-6 overflow-x-auto hide-scrollbar">${related.map(renderProductCard).join('')}</div>
    </div>
  </section>`;
}

export function bindProductInteractions(root, params) {
  const id = params.get('id');
  const p = getProductById(id);
  if (!p) return;
  const mainImg = root.querySelector('#main-img');
  root.addEventListener('click', (e) => {
    const thumb = e.target.closest('[data-thumb]');
    if (thumb && mainImg) {
      const idx = parseInt(thumb.getAttribute('data-thumb'), 10);
      mainImg.src = p.images[idx];
    }
    if (e.target.id === 'pd-add') {
      const ev = new CustomEvent('card:add', { detail: { id: p.id, qty: 1 } });
      window.dispatchEvent(ev);
    }
    if (e.target.id === 'pd-wish' || e.target.closest('#pd-wish')) {
      const ev = new CustomEvent('wishlist:toggle', { detail: { id: p.id } });
      window.dispatchEvent(ev);
    }
  });
  bindCardActions(root);
} 