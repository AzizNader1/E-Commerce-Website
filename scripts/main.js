import { registerRoute, registerNotFound, initRouter, handleRouteChange, navigate, getCart, saveCart, getWishlist, saveWishlist, addToast } from './utils.js';
import { products } from './products.js';
import { renderHeader, attachHeaderInteractions, renderFooter, renderProductCard, bindCardActions } from './components.js';
import { renderShopPage, bindShopInteractions } from './shop.js';
import { renderProductPage, bindProductInteractions } from './product.js';
import { renderCartPage, bindCartPageInteractions } from './cart.js';
import { renderCheckoutPage, bindCheckoutInteractions } from './checkout.js';

// Inject header/footer
const headerEl = document.getElementById('site-header');
const mainEl = document.getElementById('main');
const footerEl = document.getElementById('site-footer');

function mountLayout() {
  headerEl.innerHTML = renderHeader();
  attachHeaderInteractions();
  footerEl.innerHTML = renderFooter();
}

function renderHome() {
  const featured = products[0];
  const popular = [...products].sort((a,b)=>b.popularity-a.popularity).slice(0,8);
  mainEl.innerHTML = `
  <section class="bg-gradient-to-r from-gray-900 to-primary text-white">
    <div class="mx-auto max-w-content px-6 py-16 grid md:grid-cols-2 gap-8 items-center">
      <div>
        <h1 class="font-display text-4xl md:text-5xl leading-tight">Elevate Your Tech</h1>
        <p class="mt-3 text-white/90">Discover premium electronics handpicked for performance and design.</p>
        <div class="mt-6 flex gap-3">
          <a href="#/shop" class="bg-secondary text-white px-5 py-3 rounded-lg hover:opacity-90">Shop Now</a>
          <a href="#/product?id=${featured.id}" class="border border-white/30 px-5 py-3 rounded-lg hover:bg-white/10">View Featured</a>
        </div>
      </div>
      <div class="rounded-xl overflow-hidden shadow-soft">
        <img src="${featured.image}" alt="Featured: ${featured.name}" class="w-full h-72 object-cover" />
      </div>
    </div>
  </section>

  <section class="mx-auto max-w-content px-6 py-12">
    <h2 class="font-display text-2xl text-white mb-4">Featured Categories</h2>
    <div class="grid grid-cols-2 md:grid-cols-4 gap-4">
      ${['Smartphone','Laptop','Headphones','Tablet'].map(c=>`
        <a href="#/shop?category=${encodeURIComponent(c)}" class="border border-white/10 rounded-xl p-6 hover:shadow-soft transition text-center text-white bg-white/5 hover:bg-white/10">
          <div class="text-3xl mb-2">${c==='Smartphone'?'📱':c==='Laptop'?'💻':c==='Headphones'?'🎧':'📟'}</div>
          <div class="font-semibold">${c}</div>
        </a>`).join('')}
    </div>
  </section>

  <section class="mx-auto max-w-content px-6 py-12">
    <h2 class="font-display text-2xl text-white mb-4">Popular Products</h2>
    <div class="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">${popular.map(renderProductCard).join('')}</div>
  </section>`;
  bindCardActions(mainEl);
}

function renderAbout() {
  mainEl.innerHTML = `
  <section class="mx-auto max-w-content px-6 py-10 text-white">
    <h1 class="font-display text-3xl mb-2">About LuxElectro</h1>
    <p class="text-white/80 mb-4">
      Welcome to LuxElectro, your premier destination for the world's most sought-after high-end electronics. We are passionate about technology and believe that the right tools can unlock creativity and elevate your lifestyle.
    </p>
    <p class="text-white/80 mb-4">
      Founded in 2023, LuxElectro was born from a desire to create a curated space for tech enthusiasts, professionals, and connoisseurs. We meticulously select each product, ensuring it meets our rigorous standards for performance, design, and reliability. From state-of-the-art smartphones and powerful laptops to immersive headphones and innovative tablets, our collection represents the pinnacle of modern technology.
    </p>
    <p class="text-white/80 mb-4">
      Our mission is to provide a seamless shopping experience, backed by expert knowledge and exceptional customer service. We're not just a retailer; we're a community of tech lovers dedicated to helping you find the perfect device to match your needs and aspirations.
    </p>
    <p class="text-white/80">
      Thank you for choosing LuxElectro. We invite you to explore our collection and discover the future of technology.
    </p>
  </section>`;
}

function renderContact() {
  mainEl.innerHTML = `
  <section class="mx-auto max-w-content px-6 py-10 text-white">
    <h1 class="font-display text-3xl mb-4">Contact</h1>
    <form class="max-w-lg space-y-3" onsubmit="event.preventDefault(); alert('Thanks for reaching out!'); this.reset();">
      <input required placeholder="Name" class="w-full border rounded px-3 py-2 bg-white/10 text-white placeholder-white/70 border-white/20" />
      <input required type="email" placeholder="Email" class="w-full border rounded px-3 py-2 bg-white/10 text-white placeholder-white/70 border-white/20" />
      <textarea required placeholder="Message" class="w-full border rounded px-3 py-2 bg-white/10 text-white placeholder-white/70 border-white/20" rows="4"></textarea>
      <button class="bg-primary text-white px-4 py-2 rounded-lg border border-white/10">Send</button>
    </form>
  </section>`;
}

function renderNotFound() {
  mainEl.innerHTML = `
  <section class="mx-auto max-w-content px-6 py-24 text-center text-white">
    <div class="text-7xl">404</div>
    <h1 class="font-display text-3xl mt-2">Page Not Found</h1>
    <a href="#/" class="mt-6 inline-block bg-secondary text-white px-5 py-3 rounded-lg">Go Home</a>
  </section>`;
}

// Routes
registerRoute('/', () => { mountLayout(); renderHome(); });
registerRoute('/shop', () => { mountLayout(); mainEl.innerHTML = renderShopPage(); bindCardActions(mainEl); bindShopInteractions(mainEl); });
registerRoute('/product', ({ params }) => { mountLayout(); mainEl.innerHTML = renderProductPage(params); bindProductInteractions(mainEl, params); });
registerRoute('/cart', () => { mountLayout(); mainEl.innerHTML = renderCartPage(); bindCartPageInteractions(mainEl); });
registerRoute('/checkout', () => { mountLayout(); mainEl.innerHTML = renderCheckoutPage(); bindCheckoutInteractions(mainEl); });
registerRoute('/about', () => { mountLayout(); renderAbout(); });
registerRoute('/contact', () => { mountLayout(); renderContact(); });
registerNotFound(() => { mountLayout(); renderNotFound(); });

// Global events for add to cart/wishlist
window.addEventListener('card:add', (e) => {
  const { id, qty } = e.detail;
  const cart = getCart();
  const existing = cart.find(i=>i.id===id);
  if (existing) existing.qty += qty; else cart.push({ id, qty });
  saveCart(cart); addToast('Added to cart');
});
window.addEventListener('wishlist:toggle', (e) => {
  const { id } = e.detail;
  const set = new Set(getWishlist());
  if (set.has(id)) set.delete(id); else set.add(id);
  saveWishlist(Array.from(set)); addToast('Updated wishlist');
});

// Icons: Font Awesome CDN
const fa = document.createElement('script'); fa.src = 'https://kit.fontawesome.com/a2e0e6ad4b.js'; fa.crossOrigin = 'anonymous'; document.head.appendChild(fa);

initRouter();
handleRouteChange(); 