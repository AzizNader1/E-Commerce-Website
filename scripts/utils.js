// Storage helpers using JSON with namespace
const STORAGE_KEY = 'luxelectro';

export function getAppState() {
  const raw = localStorage.getItem(STORAGE_KEY);
  if (!raw) return { cart: [], wishlist: [], user: null, orders: [] };
  try { return JSON.parse(raw); } catch { return { cart: [], wishlist: [], user: null, orders: [] }; }
}

export function setAppState(patch) {
  const current = getAppState();
  const next = { ...current, ...patch };
  localStorage.setItem(STORAGE_KEY, JSON.stringify(next));
  window.dispatchEvent(new CustomEvent('state:changed', { detail: next }));
  return next;
}

export function addToast(message, type = 'success') {
  const container = document.createElement('div');
  container.className = `fixed top-4 right-4 z-50 animate-slideUp`;
  const color = type === 'error' ? 'bg-red-600' : type === 'warn' ? 'bg-yellow-500' : 'bg-secondary';
  container.innerHTML = `<div class="${color} text-white px-4 py-3 rounded shadow-soft">${message}</div>`;
  document.body.appendChild(container);
  setTimeout(() => container.remove(), 2200);
}

export function formatCurrency(value) {
  return new Intl.NumberFormat('en-US', { style: 'currency', currency: 'USD' }).format(value);
}

export function qs(sel, parent = document) { return parent.querySelector(sel); }
export function qsa(sel, parent = document) { return Array.from(parent.querySelectorAll(sel)); }

export function on(el, event, handler, opts) { el.addEventListener(event, handler, opts); return () => el.removeEventListener(event, handler, opts); }

// Simple router (hash-based)
const routes = {};
let notFoundHandler = null;

export function registerRoute(path, handler) { routes[path] = handler; }
export function registerNotFound(handler) { notFoundHandler = handler; }

export function navigate(path) {
  if (location.hash !== `#${path}`) location.hash = `#${path}`;
  else handleRouteChange();
}

export function handleRouteChange() {
  const hash = location.hash.slice(1) || '/';
  const [path, queryString] = hash.split('?');
  const params = new URLSearchParams(queryString || '');
  const handler = routes[path];
  if (handler) return handler({ params });
  if (notFoundHandler) return notFoundHandler();
}

export function initRouter() {
  window.addEventListener('hashchange', handleRouteChange);
  window.addEventListener('load', handleRouteChange);
}

export function lazyImg(img) {
  if ('loading' in HTMLImageElement.prototype) {
    img.loading = 'lazy';
  }
}

export function clamp(num, min, max) { return Math.max(min, Math.min(max, num)); }

export function generateId(prefix = 'id') { return `${prefix}_${Math.random().toString(36).slice(2, 9)}`; }

// Cart helpers
export function getCart() { return getAppState().cart; }
export function saveCart(cart) { return setAppState({ cart }); }
export function getWishlist() { return getAppState().wishlist; }
export function saveWishlist(wishlist) { return setAppState({ wishlist }); }
export function getUser() { return getAppState().user; }
export function saveUser(user) { return setAppState({ user }); }
export function getOrders() { return getAppState().orders; }
export function saveOrders(orders) { return setAppState({ orders }); } 