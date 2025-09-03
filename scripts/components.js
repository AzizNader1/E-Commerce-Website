import { formatCurrency, getCart, saveCart, getWishlist, saveWishlist, navigate, qsa, qs, addToast } from './utils.js';
import { products } from './products.js';

export function renderHeader() {
  const cartCount = getCart().reduce((s,i)=>s+i.qty,0);
  const header = `
  <div class="sticky top-0 z-40 bg-primary/80 backdrop-blur border-b border-white/10 text-white">
    <div class="mx-auto max-w-content px-6 py-4 flex items-center justify-between">
      <a href="#/" class="flex items-center gap-2" aria-label="LuxElectro Home">
        <span class="text-2xl">⚡</span>
        <span class="font-display text-2xl">LuxElectro</span>
      </a>
      <nav class="hidden md:flex items-center gap-6 font-medium" aria-label="Primary">
        <a href="#/" class="hover:text-secondary transition">Home</a>
        <a href="#/shop" class="hover:text-secondary transition">Shop</a>
        <a href="#/about" class="hover:text-secondary transition">About</a>
        <a href="#/contact" class="hover:text-secondary transition">Contact</a>
      </nav>
      <div class="flex items-center gap-3">
        <div class="relative">
          <input id="nav-search" type="text" placeholder="Search..." class="w-44 md:w-64 rounded-lg border border-white/20 bg-white/10 text-white placeholder-white/70 px-3 py-2 focus:outline-none focus:ring-2 focus:ring-secondary" aria-label="Search products" autocomplete="off" />
          <div id="autocomplete" class="absolute mt-1 w-full bg-white border border-gray-200 shadow-soft rounded-lg hidden text-gray-900"></div>
        </div>
        <div class="relative">
          <button id="cart-btn" class="p-2 rounded hover:bg-white/10 relative" aria-expanded="false" aria-controls="mini-cart">
            <i class="fa-solid fa-bag-shopping text-xl"></i>
            <span id="cart-count" class="absolute -top-1 -right-1 bg-secondary text-white text-xs rounded-full px-1.5">${cartCount}</span>
          </button>
          <div id="mini-cart" class="absolute right-0 mt-2 w-80 bg-white border border-gray-200 rounded-lg shadow-soft hidden" role="dialog" aria-label="Mini cart"></div>
        </div>
        <button id="menu-toggle" class="md:hidden p-2 rounded hover:bg-white/10" aria-label="Menu">
          <i class="fa-solid fa-bars text-xl"></i>
        </button>
      </div>
    </div>
    <div id="mobile-menu" class="md:hidden hidden border-t border-white/10">
      <nav class="mx-auto max-w-content px-6 py-3 flex gap-6" aria-label="Mobile">
        <a href="#/" class="hover:text-secondary transition">Home</a>
        <a href="#/shop" class="hover:text-secondary transition">Shop</a>
        <a href="#/about" class="hover:text-secondary transition">About</a>
        <a href="#/contact" class="hover:text-secondary transition">Contact</a>
      </nav>
    </div>
  </div>`;
  return header;
}

export function attachHeaderInteractions() {
  const menuToggle = qs('#menu-toggle');
  const mobileMenu = qs('#mobile-menu');
  if (menuToggle && mobileMenu) {
    menuToggle.addEventListener('click', () => mobileMenu.classList.toggle('hidden'));
  }

  const cartBtn = qs('#cart-btn');
  const mini = qs('#mini-cart');
  if (cartBtn && mini) {
    const openMini = () => {
      mini.innerHTML = renderMiniCart();
      mini.classList.remove('hidden');
      cartBtn.setAttribute('aria-expanded', 'true');
    };
    const closeMini = () => { mini.classList.add('hidden'); cartBtn.setAttribute('aria-expanded', 'false'); };

    cartBtn.addEventListener('click', (e) => {
      e.stopPropagation();
      if (mini.classList.contains('hidden')) openMini(); else closeMini();
    });
    document.addEventListener('click', (e) => { if (!mini.contains(e.target)) closeMini(); });

    mini.addEventListener('click', (e) => {
      const rm = e.target.closest('[data-remove]');
      if (rm) {
        const id = rm.getAttribute('data-remove');
        const cart = getCart().filter(i=>i.id!==id);
        saveCart(cart);
        mini.innerHTML = renderMiniCart();
      }
    });
  }

  const search = qs('#nav-search');
  const ac = qs('#autocomplete');
  if (search && ac) {
    search.addEventListener('input', () => {
      const q = search.value.trim().toLowerCase();
      if (!q) { ac.classList.add('hidden'); ac.innerHTML=''; return; }
      const results = products.filter(p => p.name.toLowerCase().includes(q)).slice(0,6);
      ac.innerHTML = results.map(r=>`<button class="w-full text-left px-3 py-2 hover:bg-gray-100" data-id="${r.id}">${r.name} — <span class="text-secondary">${formatCurrency(r.price)}</span></button>`).join('');
      ac.classList.toggle('hidden', results.length===0);
    });
    ac.addEventListener('click', (e) => {
      const btn = e.target.closest('button[data-id]');
      if (!btn) return;
      ac.classList.add('hidden');
      navigate(`/product?id=${btn.dataset.id}`);
    });
    document.addEventListener('click', (e) => { if (!ac.contains(e.target) && e.target !== search) ac.classList.add('hidden'); });
  }

  // Live update cart count
  window.addEventListener('state:changed', () => {
    const countEl = qs('#cart-count');
    if (countEl) countEl.textContent = String(getCart().reduce((s,i)=>s+i.qty,0));
    const mini = qs('#mini-cart');
    if (mini && !mini.classList.contains('hidden')) mini.innerHTML = renderMiniCart();
  });
}

export function renderFooter() {
  const year = new Date().getFullYear();
  return `
  <div class="bg-primary text-white border-t border-white/10">
    <div class="mx-auto max-w-content px-6 py-10 grid md:grid-cols-3 gap-8">
      <div>
        <div class="flex items-center gap-2 mb-2"><span class="text-2xl">⚡</span><span class="font-display text-xl">LuxElectro</span></div>
        <p class="text-sm text-white/80">Premium electronics curated for enthusiasts. Performance, design, and reliability.</p>
      </div>
      <div>
        <h4 class="font-semibold mb-2">Links</h4>
        <ul class="space-y-1 text-sm">
          <li><a class="hover:text-secondary" href="#/shop">Shop</a></li>
          <li><a class="hover:text-secondary" href="#/about">About</a></li>
          <li><a class="hover:text-secondary" href="#/contact">Contact</a></li>
        </ul>
      </div>
      <div>
        <h4 class="font-semibold mb-2">Follow</h4>
        <div class="flex gap-3 text-xl text-white/90">
          <a href="https://twitter.com" target="_blank" rel="noopener" aria-label="Twitter" class="hover:text-secondary"><i class="fa-brands fa-x-twitter"></i></a>
          <a href="https://instagram.com" target="_blank" rel="noopener" aria-label="Instagram" class="hover:text-secondary"><i class="fa-brands fa-instagram"></i></a>
          <a href="https://github.com" target="_blank" rel="noopener" aria-label="GitHub" class="hover:text-secondary"><i class="fa-brands fa-github"></i></a>
        </div>
      </div>
    </div>
    <div class="text-center text-sm text-white/70 py-4">© ${year} LuxElectro. All rights reserved.</div>
  </div>`;
}

export function renderProductCard(p) {
  return `
  <article class="group border border-white/10 rounded-xl overflow-hidden hover:shadow-soft transition bg-white/5 hover:bg-white/10">
    <button aria-label="View ${p.name}" class="block w-full text-left" onclick="location.hash='#/product?id=${p.id}'">
      <img src="${p.image}" alt="${p.name}" class="w-full h-48 object-cover group-hover:scale-105 transition" loading="lazy" />
      <div class="p-4 text-white">
        <h3 class="font-medium line-clamp-1">${p.name}</h3>
        <div class="text-secondary font-semibold">${formatCurrency(p.price)}</div>
        <div class="text-xs text-white/70">⭐ ${p.rating.toFixed(1)}</div>
        <p class="text-sm text-white/80 mt-1 line-clamp-2">${p.description}</p>
      </div>
    </button>
    <div class="px-4 pb-4 flex items-center gap-2">
      <button class="flex-1 bg-secondary text-white py-2 rounded-lg hover:opacity-90" data-addcart="${p.id}">Add to Cart</button>
      <button class="p-2 border border-white/20 text-white rounded-lg hover:bg-white/10" aria-label="Add to wishlist" data-wish="${p.id}"><i class="fa-regular fa-heart"></i></button>
    </div>
  </article>`;
}

export function bindCardActions(root = document) {
  root.addEventListener('click', (e) => {
    const addBtn = e.target.closest('[data-addcart]');
    const wishBtn = e.target.closest('[data-wish]');
    if (addBtn) {
      const id = addBtn.getAttribute('data-addcart');
      addToCart(id); addToast('Added to cart');
    }
    if (wishBtn) {
      const id = wishBtn.getAttribute('data-wish');
      toggleWishlist(id); addToast('Updated wishlist');
    }
  });
}

export function renderMiniCart() {
  const cart = getCart();
  if (cart.length === 0) return `<div class="p-4 text-sm text-gray-700">Your cart is empty.</div>`;
  const rows = cart.map(item => {
    const p = products.find(x=>x.id===item.id);
    return `<div class="flex items-center gap-3 p-3 border-b">
      <img src="${p.image}" alt="${p.name}" class="w-12 h-12 object-cover rounded" />
      <div class="flex-1">
        <div class="text-sm line-clamp-1">${p.name}</div>
        <div class="text-xs text-gray-500">${item.qty} × ${formatCurrency(p.price)}</div>
      </div>
      <button class="text-red-600 text-sm" data-remove="${p.id}">Remove</button>
    </div>`;
  }).join('');
  const subtotal = cart.reduce((s,i)=>{
    const p = products.find(x=>x.id===i.id); return s + i.qty*p.price;
  },0);
  return `${rows}
  <div class="p-3 flex items-center justify-between">
    <div class="font-semibold">Subtotal</div>
    <div class="font-semibold">${formatCurrency(subtotal)}</div>
  </div>
  <div class="p-3"><a href="#/cart" class="block text-center bg-secondary text-white py-2 rounded-lg hover:opacity-90">View Cart</a></div>`;
}

function addToCart(id, qty = 1) {
  const cart = getCart();
  const existing = cart.find(i=>i.id===id);
  if (existing) existing.qty += qty; else cart.push({ id, qty });
  saveCart(cart);
}

function toggleWishlist(id) {
  const wl = new Set(getWishlist());
  if (wl.has(id)) wl.delete(id); else wl.add(id);
  saveWishlist(Array.from(wl));
}

export function renderModal(content) {
  const root = document.getElementById('modal-root');
  const overlay = document.createElement('div');
  overlay.className = 'fixed inset-0 bg-black/60 z-50 flex items-center justify-center animate-fadeIn';
  overlay.innerHTML = `<div role="dialog" aria-modal="true" class="bg-graylight text-white rounded-xl shadow-soft max-w-lg w-full mx-4 animate-slideUp">${content}</div>`;
  overlay.addEventListener('click', (e) => { if (e.target === overlay) overlay.remove(); });
  root.appendChild(overlay);
  return overlay;
}

export function ratingStars(r) {
  const full = Math.floor(r);
  const half = r - full >= 0.5;
  return '★'.repeat(full) + (half ? '½' : '');
} 