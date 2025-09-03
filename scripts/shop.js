import { getProducts, categories } from './products.js';
import { renderProductCard, bindCardActions } from './components.js';

export function renderShopPage() {
  const params = new URLSearchParams((location.hash.split('?')[1]) || '');
  const initialCategory = params.get('category') || 'All';
  const q = params.get('q') || '';
  const sort = params.get('sort') || 'pop';
  const min = parseFloat(params.get('min') || '0');
  const max = parseFloat(params.get('max') || '5000');

  const list = getProducts({ q, category: initialCategory, min, max, sort });
  const initial = list.slice(0, 12);
  const controls = `
  <section class="mx-auto max-w-content px-6 py-10">
    <h1 class="font-display text-3xl text-white mb-6">Shop</h1>
    <div class="grid md:grid-cols-4 gap-6">
      <aside class="border border-white/10 rounded-xl p-4 h-fit bg-white/5">
        <div class="mb-4">
          <label class="block text-sm font-medium text-white mb-1">Search</label>
          <input id="shop-q" type="text" value="${q}" placeholder="Search products" class="w-full border rounded px-3 py-2 bg-white/10 text-white placeholder-white/70 border-white/20" />
        </div>
        <div class="mb-4">
          <label class="block text-sm font-medium text-white mb-1">Category</label>
          <select id="shop-cat" class="w-full border rounded px-3 py-2 bg-white/10 text-white border-white/20">${categories.map(c=>`<option ${c===initialCategory?'selected':''}>${c}</option>`).join('')}</select>
        </div>
        <div class="mb-4">
          <label class="block text-sm font-medium text-white mb-1">Price Range</label>
          <div class="flex items-center gap-2">
            <input id="price-min" type="number" min="0" value="${min}" class="w-24 border rounded px-2 py-1 bg-white/10 text-white border-white/20" />
            <span class="text-white/70">—</span>
            <input id="price-max" type="number" min="0" value="${max}" class="w-24 border rounded px-2 py-1 bg-white/10 text-white border-white/20" />
          </div>
        </div>
        <div class="mb-2">
          <label class="block text-sm font-medium text-white mb-1">Sort by</label>
          <select id="shop-sort" class="w-full border rounded px-3 py-2 bg-white/10 text-white border-white/20">
            <option value="pop" ${sort==='pop'?'selected':''}>Popularity</option>
            <option value="price-asc" ${sort==='price-asc'?'selected':''}>Price: Low to High</option>
            <option value="price-desc" ${sort==='price-desc'?'selected':''}>Price: High to Low</option>
            <option value="rating" ${sort==='rating'?'selected':''}>Rating</option>
          </select>
        </div>
        <button id="apply-filters" class="w-full mt-3 bg-secondary text-white py-2 rounded-lg">Apply</button>
      </aside>
      <div class="md:col-span-3">
        <div id="shop-grid" class="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">${initial.map(renderProductCard).join('')}</div>
        <div class="mt-6 text-center"><button id="load-more" class="px-4 py-2 border border-white/20 text-white rounded-lg">Load More</button></div>
      </div>
    </div>
  </section>`;
  return controls;
}

export function bindShopInteractions(root) {
  const params = new URLSearchParams((location.hash.split('?')[1]) || '');
  const state = { q: params.get('q')||'', category: params.get('category')||'All', min: parseFloat(params.get('min')||'0'), max: parseFloat(params.get('max')||'5000'), sort: params.get('sort')||'pop', page: 1, pageSize: 12 };
  const grid = root.querySelector('#shop-grid');
  function refresh(pushUrl = false) {
    const list = getProducts({ q: state.q, category: state.category, min: state.min, max: state.max, sort: state.sort });
    const slice = list.slice(0, state.page * state.pageSize);
    grid.innerHTML = slice.map(renderProductCard).join('');
    bindCardActions(grid);
    const btn = root.querySelector('#load-more');
    if (btn) btn.classList.toggle('hidden', slice.length >= list.length);
    if (pushUrl) {
      const qs = new URLSearchParams({ q: state.q, category: state.category, min: String(state.min), max: String(state.max), sort: state.sort });
      location.hash = `#/shop?${qs.toString()}`;
    }
  }
  root.addEventListener('click', (e) => {
    if (e.target.id === 'load-more') { state.page++; refresh(); }
    if (e.target.id === 'apply-filters') {
      state.q = root.querySelector('#shop-q').value;
      state.category = root.querySelector('#shop-cat').value;
      state.min = parseFloat(root.querySelector('#price-min').value || '0');
      state.max = parseFloat(root.querySelector('#price-max').value || '999999');
      state.sort = root.querySelector('#shop-sort').value;
      state.page = 1; refresh(true);
    }
  });
} 