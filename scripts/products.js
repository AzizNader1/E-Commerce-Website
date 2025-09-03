export const products = [
  {
    id: 'p01',
    name: 'Galaxy Z Fold5',
    category: 'Smartphone',
    price: 1199,
    rating: 4.6,
    popularity: 98,
    description: 'Samsung Galaxy Z Fold5 with immersive foldable display and top-tier performance.',
    image: 'https://images.unsplash.com/photo-1598327105666-5b89351aff97?q=80&w=1200&auto=format&fit=crop',
    images: [
      'https://images.unsplash.com/photo-1598327105666-5b89351aff97?q=80&w=1200&auto=format&fit=crop',
      'https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?q=80&w=1200&auto=format&fit=crop'
    ],
    specs: { chipset: 'Snapdragon 8 Gen 2', memory: '12GB', storage: '256GB', display: '7.6" AMOLED 120Hz', battery: '4400mAh' }
  },
  {
    id: 'p02',
    name: 'iPhone 15 Pro Max',
    category: 'Smartphone',
    price: 1299,
    rating: 4.8,
    popularity: 99,
    description: 'Apple iPhone 15 Pro Max with A17 Pro and titanium design.',
    image: 'https://images.unsplash.com/photo-1512496015851-a90fb38ba796?q=80&w=1200&auto=format&fit=crop',
    images: [
      'https://images.unsplash.com/photo-1512496015851-a90fb38ba796?q=80&w=1200&auto=format&fit=crop',
      'https://images.unsplash.com/photo-1557180295-76eee20ae8aa?q=80&w=1200&auto=format&fit=crop'
    ],
    specs: { chipset: 'A17 Pro', memory: '8GB', storage: '256GB', display: '6.7" OLED 120Hz', battery: '4422mAh' }
  },
  {
    id: 'p03',
    name: 'MacBook Pro 16 (M3 Max)',
    category: 'Laptop',
    price: 3499,
    rating: 4.9,
    popularity: 96,
    description: 'Apple MacBook Pro 16-inch with M3 Max, XDR display, and long battery life.',
    image: 'https://images.unsplash.com/photo-1517336714731-489689fd1ca8?q=80&w=1200&auto=format&fit=crop',
    images: [
      'https://images.unsplash.com/photo-1517336714731-489689fd1ca8?q=80&w=1200&auto=format&fit=crop',
      'https://images.unsplash.com/photo-1518779578993-ec3579fee39f?q=80&w=1200&auto=format&fit=crop'
    ],
    specs: { cpu: 'Apple M3 Max', ram: '32GB', storage: '1TB SSD', display: '16" Liquid Retina XDR', weight: '2.1kg' }
  },
  {
    id: 'p04',
    name: 'Dell XPS 15',
    category: 'Laptop',
    price: 2199,
    rating: 4.7,
    popularity: 90,
    description: 'Dell XPS 15 with OLED display and powerful Intel CPU.',
    image: 'https://images.unsplash.com/photo-1517336714731-489689fd1ca8?q=80&w=1200&auto=format&fit=crop',
    images: [
      'https://images.unsplash.com/photo-1517336714731-489689fd1ca8?q=80&w=1200&auto=format&fit=crop',
      'https://images.unsplash.com/photo-1518779578993-ec3579fee39f?q=80&w=1200&auto=format&fit=crop'
    ],
    specs: { cpu: 'Intel Core i7', ram: '16GB', storage: '1TB SSD', display: '15.6" OLED 3.5K', gpu: 'RTX 4050' }
  },
  {
    id: 'p05',
    name: 'Sony WH-1000XM5',
    category: 'Headphones',
    price: 399,
    rating: 4.8,
    popularity: 92,
    description: 'Industry-leading noise canceling wireless headphones.',
    image: 'https://images.unsplash.com/photo-1518444065433-4e378e79b158?q=80&w=1200&auto=format&fit=crop',
    images: [
      'https://images.unsplash.com/photo-1518444065433-4e378e79b158?q=80&w=1200&auto=format&fit=crop',
      'https://images.unsplash.com/photo-1511367461989-f85a21fda167?q=80&w=1200&auto=format&fit=crop'
    ],
    specs: { connectivity: 'Bluetooth 5.2', battery: '30h', weight: '250g' }
  },
  {
    id: 'p06',
    name: 'Bose QuietComfort Ultra',
    category: 'Headphones',
    price: 429,
    rating: 4.7,
    popularity: 88,
    description: 'Premium comfort and balanced sound with adaptive ANC.',
    image: 'https://images.unsplash.com/photo-1484704849700-f032a568e944?q=80&w=1200&auto=format&fit=crop',
    images: [
      'https://images.unsplash.com/photo-1484704849700-f032a568e944?q=80&w=1200&auto=format&fit=crop',
      'https://images.unsplash.com/photo-1518444065433-4e378e79b158?q=80&w=1200&auto=format&fit=crop'
    ],
    specs: { connectivity: 'Bluetooth 5.3', battery: '24h', weight: '240g' }
  },
  {
    id: 'p07',
    name: 'Galaxy S24 Ultra',
    category: 'Smartphone',
    price: 1399,
    rating: 4.7,
    popularity: 94,
    description: 'Samsung Galaxy S24 Ultra with advanced camera and S Pen.',
    image: 'https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?q=80&w=1200&auto=format&fit=crop',
    images: [
      'https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?q=80&w=1200&auto=format&fit=crop',
      'https://images.unsplash.com/photo-1557180295-76eee20ae8aa?q=80&w=1200&auto=format&fit=crop'
    ],
    specs: { chipset: 'Snapdragon 8 Gen 3', memory: '12GB', storage: '512GB', display: '6.8" AMOLED 120Hz' }
  },
  {
    id: 'p08',
    name: 'Google Pixel 8 Pro',
    category: 'Smartphone',
    price: 999,
    rating: 4.6,
    popularity: 85,
    description: 'Pixel 8 Pro with Tensor G3 and best-in-class computational photography.',
    image: 'https://images.unsplash.com/photo-1557180295-76eee20ae8aa?q=80&w=1200&auto=format&fit=crop',
    images: [
      'https://images.unsplash.com/photo-1557180295-76eee20ae8aa?q=80&w=1200&auto=format&fit=crop',
      'https://images.unsplash.com/photo-1510557880182-3d4d3cba35a5?q=80&w=1200&auto=format&fit=crop'
    ],
    specs: { chipset: 'Tensor G3', memory: '12GB', storage: '256GB', display: '6.7" OLED 120Hz' }
  },
  {
    id: 'p09',
    name: 'ASUS ROG Zephyrus G14',
    category: 'Laptop',
    price: 1899,
    rating: 4.7,
    popularity: 89,
    description: 'Compact gaming laptop with Ryzen 9 and RTX 4070.',
    image: 'https://images.unsplash.com/photo-1517336714731-489689fd1ca8?q=80&w=1200&auto=format&fit=crop',
    images: [
      'https://images.unsplash.com/photo-1517336714731-489689fd1ca8?q=80&w=1200&auto=format&fit=crop',
      'https://images.unsplash.com/photo-1518779578993-ec3579fee39f?q=80&w=1200&auto=format&fit=crop'
    ],
    specs: { cpu: 'AMD Ryzen 9', ram: '16GB', storage: '1TB SSD', gpu: 'RTX 4070', display: '14" 165Hz' }
  },
  {
    id: 'p10',
    name: 'Razer Blade 15',
    category: 'Laptop',
    price: 2499,
    rating: 4.5,
    popularity: 84,
    description: 'Sleek gaming laptop with aluminum chassis and high refresh display.',
    image: 'https://images.unsplash.com/photo-1518779578993-ec3579fee39f?q=80&w=1200&auto=format&fit=crop',
    images: [
      'https://images.unsplash.com/photo-1518779578993-ec3579fee39f?q=80&w=1200&auto=format&fit=crop',
      'https://images.unsplash.com/photo-1517336714731-489689fd1ca8?q=80&w=1200&auto=format&fit=crop'
    ],
    specs: { cpu: 'Intel Core i9', ram: '16GB', storage: '1TB SSD', gpu: 'RTX 4070', display: '15.6" 240Hz' }
  },
  {
    id: 'p11',
    name: 'AirPods Max',
    category: 'Headphones',
    price: 549,
    rating: 4.6,
    popularity: 87,
    description: 'Apple AirPods Max with spatial audio and premium build.',
    image: 'https://images.unsplash.com/photo-1603354350317-6f7aaa5911c5?q=80&w=1200&auto=format&fit=crop',
    images: [
      'https://images.unsplash.com/photo-1603354350317-6f7aaa5911c5?q=80&w=1200&auto=format&fit=crop',
      'https://images.unsplash.com/photo-1518444065433-4e378e79b158?q=80&w=1200&auto=format&fit=crop'
    ],
    specs: { connectivity: 'Bluetooth 5.0', battery: '20h', weight: '385g' }
  },
  {
    id: 'p12',
    name: 'Sony A7 IV',
    category: 'Camera',
    price: 2499,
    rating: 4.8,
    popularity: 83,
    description: 'Hybrid full-frame mirrorless camera with advanced AF.',
    image: 'https://images.unsplash.com/photo-1519183071298-a2962be96f83?q=80&w=1200&auto=format&fit=crop',
    images: [
      'https://images.unsplash.com/photo-1519183071298-a2962be96f83?q=80&w=1200&auto=format&fit=crop',
      'https://images.unsplash.com/photo-1519181245277-cffeb31da2fb?q=80&w=1200&auto=format&fit=crop'
    ],
    specs: { sensor: '33MP Full-frame', video: '4K60', stabilization: 'IBIS' }
  },
  {
    id: 'p13',
    name: 'iPad Pro 13 (M4)',
    category: 'Tablet',
    price: 1299,
    rating: 4.7,
    popularity: 80,
    description: 'Ultra-thin iPad Pro with OLED and M4 chip.',
    image: 'https://images.unsplash.com/photo-1517336714731-489689fd1ca8?q=80&w=1200&auto=format&fit=crop',
    images: [
      'https://images.unsplash.com/photo-1517336714731-489689fd1ca8?q=80&w=1200&auto=format&fit=crop',
      'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?q=80&w=1200&auto=format&fit=crop'
    ],
    specs: { chipset: 'Apple M4', storage: '512GB', display: '13" OLED 120Hz' }
  },
  {
    id: 'p14',
    name: 'Surface Laptop 5',
    category: 'Laptop',
    price: 1599,
    rating: 4.4,
    popularity: 74,
    description: 'Balanced productivity laptop with PixelSense touchscreen.',
    image: 'https://images.unsplash.com/photo-1517336714731-489689fd1ca8?q=80&w=1200&auto=format&fit=crop',
    images: [
      'https://images.unsplash.com/photo-1517336714731-489689fd1ca8?q=80&w=1200&auto=format&fit=crop',
      'https://images.unsplash.com/photo-1518779578993-ec3579fee39f?q=80&w=1200&auto=format&fit=crop'
    ],
    specs: { cpu: 'Intel Core i7', ram: '16GB', storage: '512GB', display: '15" 3:2' }
  },
  {
    id: 'p15',
    name: 'Nothing Phone (2)',
    category: 'Smartphone',
    price: 699,
    rating: 4.3,
    popularity: 70,
    description: 'Unique transparent design with Glyph interface and clean OS.',
    image: 'https://images.unsplash.com/photo-1528353518104-dbd48bee7bc9?q=80&w=1200&auto=format&fit=crop',
    images: [
      'https://images.unsplash.com/photo-1528353518104-dbd48bee7bc9?q=80&w=1200&auto=format&fit=crop',
      'https://images.unsplash.com/photo-1549923746-c502d488b3ea?q=80&w=1200&auto=format&fit=crop'
    ],
    specs: { chipset: 'Snapdragon 8+ Gen 1', memory: '12GB', storage: '256GB', display: '6.7" OLED 120Hz' }
  },
  {
    id: 'p16',
    name: 'Sennheiser Momentum 4',
    category: 'Headphones',
    price: 349,
    rating: 4.5,
    popularity: 76,
    description: 'Rich sound signature and long battery life.',
    image: 'https://images.unsplash.com/photo-1511367461989-f85a21fda167?q=80&w=1200&auto=format&fit=crop',
    images: [
      'https://images.unsplash.com/photo-1511367461989-f85a21fda167?q=80&w=1200&auto=format&fit=crop',
      'https://images.unsplash.com/photo-1518444065433-4e378e79b158?q=80&w=1200&auto=format&fit=crop'
    ],
    specs: { connectivity: 'Bluetooth 5.2', battery: '60h', weight: '293g' }
  }
];

export function getProductById(id) { return products.find(p => p.id === id) || null; }
export function getProducts({ q = '', category = 'All', min = 0, max = Infinity, sort = 'pop' } = {}) {
  const text = q.trim().toLowerCase();
  let list = products.filter(p =>
    (category === 'All' || p.category === category) &&
    p.price >= min && p.price <= max &&
    (text === '' || p.name.toLowerCase().includes(text) || p.description.toLowerCase().includes(text))
  );
  if (sort === 'price-asc') list.sort((a,b)=>a.price-b.price);
  else if (sort === 'price-desc') list.sort((a,b)=>b.price-a.price);
  else if (sort === 'rating') list.sort((a,b)=>b.rating-a.rating);
  else list.sort((a,b)=>b.popularity-a.popularity);
  return list;
}

export const categories = ['All','Smartphone','Laptop','Headphones','Camera','Tablet']; 