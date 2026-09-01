const boxes = [
  { name: 'Surging Sparks Booster Bundles', type: 'Modern box · 6 booster packs', price: '£50.00', filter: 'modern', image: 'photo_5053153827363687610_y.jpg' },
  { name: 'Ascended Heroes Etbs', type: 'Modern box · Sealed ETB', price: '£90.00', filter: 'modern', image: 'photo_5053153827363687608_x.jpg' },
  { name: 'Prismatic Evolution Etbs', type: 'Modern box · 3-box bundle', price: '£95.00', filter: 'modern', image: 'photo_5053153827363687607_y.jpg' },
  { name: 'Mega Charizard X Ex Ultra Premium Collection', type: 'Collector lot · Multiple sets', price: '£210.00', filter: 'classic', image: 'photo_5053153827363687606_y.jpg' },
  { name: 'Prismatic Evolution Surprise Box', type: 'Modern box · Sealed ETB', price: '£80.00', filter: 'modern', image: 'photo_5053153827363687620_y.jpg' },
  { name: 'Mega Evolution Booster Bundle Collection', type: 'Modern collection · Multiple bundles', price: '£90.00', filter: 'modern', image: 'photo_5053153827363687619_y.jpg' },
  { name: 'Crown Zenith UPC', type: 'Modern box · Sealed Pokémon Center ETB', price: '£180.00', filter: 'modern', image: 'photo_5053153827363687618_x.jpg' },
  { name: 'Sealed Pokémon Stock Collection', type: 'Collector lot · Multiple sealed products', price: '£250.00', filter: 'classic', image: 'photo_5053153827363687617_x.jpg' },
  { name: 'One Piece OP-04 Adventure on Kami’s Island', type: 'One Piece · Sealed booster box', price: '£120.00', filter: 'classic', category: 'one-piece', image: 'photo_4936350804474531361_y.jpg' },
  { name: 'Blooming Waters UPC', type: 'Modern collection · ETB and booster bundles', price: '£80.00', filter: 'modern', image: 'photo_5053153827363687616_y.jpg' },
  { name: '151 Booster Bundle', type: 'Graded cards · PSA slabs', price: '£110.00', filter: 'classic', image: 'photo_5053153827363687615_y.jpg' },
  { name: 'Journey Together Etb', type: 'Modern collection · 2 sealed ETBs', price: '£120.00', filter: 'modern', image: 'photo_5053153827363687614_y.jpg' },
  { name: 'One Piece OP-11 A Fist of Divine Speed', type: 'One Piece · Sealed booster case', price: '£650.00', filter: 'classic', category: 'one-piece', image: 'photo_5053153827363687626_y.jpg' },
  { name: 'One Piece OP-13 Carrying on His Will', type: 'One Piece · Sealed booster boxes', price: '£130.00', filter: 'classic', category: 'one-piece', image: 'photo_4936350804474531379_y.jpg' },
  { name: 'One Piece OP-16 The Time of Battle', type: 'One Piece · Sealed booster boxes', price: '£130.00', filter: 'classic', category: 'one-piece', image: 'photo_4936350804474531378_y.jpg' },
  { name: 'One Piece OP-17 The World’s Strongest Warriors', type: 'One Piece · Sealed booster boxes', price: '£130.00', filter: 'classic', category: 'one-piece', image: 'photo_4936350804474531376_y.jpg' },
  { name: 'One Piece - Admirable Collection Vol. 1 Vinsmoke Reiju (AC-01) - Japanese', type: 'One Piece · Japanese collection box', price: '£215.00', filter: 'modern', category: 'one-piece', image: 'https://www.cardshive.gr/image/cache/catalog/Boxes/One%20Piece%20Boxes/one-piece-admirable-collection-vol-1-vinsmoke-reiju-ac-01-japanese%20(1)-1200x1200.png' },
  { name: 'One Piece Card Game: Illustration Box Volume 7', type: 'One Piece · Illustration box', price: '£50.00', filter: 'modern', category: 'one-piece', image: 'https://www.cardshive.gr/image/cache/catalog/Boxes/One%20Piece%20Boxes/one-piece-card-game-illustration-box-volume-7%20(1)-1200x1200.png' },
  { name: 'One Piece Card Game: Illustration Box Volume 8', type: 'One Piece · Illustration box', price: '£50.00', filter: 'modern', category: 'one-piece', image: 'https://www.cardshive.gr/image/cache/catalog/Boxes/One%20Piece%20Boxes/one-piece-card-game-illustration-box-volume-8%20(1)-1200x1200.png' },
  { name: 'One Piece Starter Deck (ST-31) Red Monkey.D.Luffy', type: 'One Piece · Starter deck', price: '£50.00', filter: 'modern', category: 'one-piece', image: 'https://www.cardshive.gr/image/cache/catalog/Boxes/One%20Piece%20Boxes/one-piece-starter-deck-st-31-red-monkey-d-luffy%20(1)-1200x1200.png' },
  { name: 'One Piece Starter Deck (ST-32) Green Roronoa Zoro', type: 'One Piece · Starter deck', price: '£50.00', filter: 'modern', category: 'one-piece', image: 'https://www.cardshive.gr/image/cache/catalog/Boxes/One%20Piece%20Boxes/one-piece-starter-deck-st-32-green-roronoa-zoro-600x600.png' },
  { name: 'One Piece Starter Deck (ST-33) Blue Kuzan', type: 'One Piece · Starter deck', price: '£50.00', filter: 'modern', category: 'one-piece', image: 'https://www.cardshive.gr/image/cache/catalog/Boxes/One%20Piece%20Boxes/one-piece-starter-deck-st-33-blue-kuzan-600x600.png' },
  { name: 'One Piece Starter Deck (ST-34) Purple Charlotte Katakuri', type: 'One Piece · Starter deck', price: '£50.00', filter: 'modern', category: 'one-piece', image: 'https://www.cardshive.gr/image/cache/catalog/Boxes/One%20Piece%20Boxes/one-piece-starter-deck-st-34-purple-charlotte-katakuri-600x600.png' },
  { name: 'One Piece Starter Deck (ST-35) Red Black Sabo', type: 'One Piece · Starter deck', price: '£50.00', filter: 'modern', category: 'one-piece', image: 'https://www.cardshive.gr/image/cache/catalog/Boxes/One%20Piece%20Boxes/one-piece-starter-deck-st-35-red-black-sabo-600x600.png' },
  { name: 'One Piece Starter Deck (ST-36) Yellow Eustass Captain Kid', type: 'One Piece · Starter deck', price: '£50.00', filter: 'modern', category: 'one-piece', image: 'https://www.cardshive.gr/image/cache/catalog/Boxes/One%20Piece%20Boxes/one-piece-starter-deck-st-36-yellow-eustass-captain-kid-600x600.png' },
  { name: 'One Piece Tin Pack Set Vol. 2 (Sabo)', type: 'One Piece · Tin pack set', price: '£50.00', filter: 'classic', category: 'one-piece', inStock: false, image: 'https://www.cardshive.gr/image/cache/catalog/Boxes/One%20Piece%20Boxes/one-piece-tin-pack-set-vol-2-sabo-600x600.png' },
  { name: 'One Piece Double Pack Set Vol.11', type: 'One Piece · Double pack set', price: '£50.00', filter: 'classic', category: 'one-piece', inStock: false, image: 'https://www.cardshive.gr/image/cache/catalog/Boxes/One%20Piece%20Boxes/One%20Piece%20Double%20Pack%20Set%20Vol.11-600x600.png' },
  { name: 'One Piece Double Pack Set Vol.8', type: 'One Piece · Double pack set', price: '£50.00', filter: 'classic', category: 'one-piece', inStock: false, image: 'https://www.cardshive.gr/image/cache/catalog/Boxes/One%20Piece%20Boxes/One%20Piece%20Double%20Pack%20Set%20Vol.8-600x600.png' },
  { name: 'Pokémon Scarlet & Violet 7: Stellar Crown Booster Box', type: 'Pokémon · Sealed booster box', price: '£292.00', filter: 'modern', image: 'https://tcgstore.se/cdn/shop/files/pokemon-stellar-crown-booster-box.jpg?v=1722324617&width=1200' },
  { name: 'Pokémon Scarlet & Violet 4: Paradox Rift Booster Box', type: 'Pokémon · Sealed booster box', price: '£255.00', filter: 'modern', image: 'https://tcgstore.se/cdn/shop/files/pokemon-paradox-rift-booser-box.jpg?v=1721417074&width=1200' },
  { name: 'Pokémon Scarlet & Violet 8: Surging Sparks Booster Box', type: 'Pokémon · Sealed booster box', price: '£307.00', filter: 'modern', image: 'https://tcgstore.se/cdn/shop/files/pokemon-surging-sparks-booster-box.jpg?v=1724837368&width=1200' },
  { name: 'Pokémon Scarlet & Violet 3: Obsidian Flames Booster Box', type: 'Pokémon · Sealed booster box', price: '£358.00', filter: 'modern', image: 'https://tcgstore.se/cdn/shop/files/pokemon-obsidian-flames-booster-box.jpg?v=1721417366&width=1200' },
  { name: 'Pokémon Scarlet & Violet 2: Paldea Evolved Booster Box', type: 'Pokémon · Sealed booster box', price: '£394.00', filter: 'modern', image: 'https://tcgstore.se/cdn/shop/files/pokemon-paldea-evolved-booster-box.jpg?v=1721417245&width=1200' },
  { name: 'Pokémon Mega Evolution: Perfect Order Booster Box', type: 'Pokémon · Sealed booster box', price: '£190.00', filter: 'modern', image: 'https://tcgstore.se/cdn/shop/files/pokemon-mega-evolution-perfect-order-booster-box_b7a0f10e-60b2-4bb9-a992-f434a0a67138.jpg?v=1778242313&width=1200' },
  { name: 'Pokémon Scarlet & Violet Booster Box', type: 'Pokémon · Sealed booster box', price: '£241.00', filter: 'modern', inStock: false, image: 'https://tcgstore.se/cdn/shop/files/pokemon-scarlet-violet-booster-box.jpg?v=1721417534&width=1200' },
  { name: 'Pokémon Scarlet & Violet 9: Journey Together Booster Box', type: 'Pokémon · Sealed booster box', price: '£212.00', filter: 'modern', image: 'https://tcgstore.se/cdn/shop/files/pokemon-scarlet-violet-journey-together-booster-box.jpg?v=1771507960&width=1200' },
  { name: 'Pokémon Mega Evolution: Chaos Rising Booster Box', type: 'Pokémon · Sealed booster box', price: '£212.00', filter: 'modern', image: 'https://tcgstore.se/cdn/shop/files/pokemon-mega-evolution-chaos-rising-booster-box.jpg?v=1782807897&width=1200' },
  { name: 'Pokémon TCG: CBB4C Gem Pack Vol.4 Booster Box (Chinese)', type: 'Pokémon · Chinese sealed booster box', price: '£50.00', filter: 'classic', image: 'https://tcgstore.se/cdn/shop/files/pokemon-gem-pack-vol-4-booster-box-kinesisk.jpg?v=1774616765&width=1200' },
  { name: 'Pokémon Scarlet & Violet: CBB2C Gem Pack Vol.2 Booster Box (Chinese)', type: 'Pokémon · Chinese sealed booster box', price: '£88.00', filter: 'classic', inStock: false, image: 'https://tcgstore.se/cdn/shop/files/pokemon-CBB2C-gem-pack-vol.2-booster-box.jpg?v=1752658497&width=1200' },
  { name: 'Pokémon TCG: CBB5C Gem Pack Vol.5 Booster Box (Chinese)', type: 'Pokémon · Chinese sealed booster box', price: '£51.00', filter: 'classic', inStock: false, image: 'https://tcgstore.se/cdn/shop/files/pokemon-cbb5c-gem-pack-vol-5-booster-box-kinesisk.jpg?v=1779105905&width=1200' },
  { name: 'Pokémon Mega Evolution: Pitch Black Booster Box', type: 'Pokémon · Sealed booster box', price: '£197.00', filter: 'modern', image: 'https://tcgstore.se/cdn/shop/files/pokemon-mega-evolution-pitch-black-booster-box.jpg?v=1786528912&width=1200' },
  { name: 'Pokémon Scarlet & Violet 10: Destined Rivals Booster Box', type: 'Pokémon · Sealed booster box', price: '£416.00', filter: 'modern', image: 'https://tcgstore.se/cdn/shop/files/pokemon-scarlet-violet-destined-rivals-booster-box.jpg?v=1777899239&width=1200' },
  { name: 'Pokémon Scarlet & Violet: CBB1C Gem Pack Booster Box (Chinese)', type: 'Pokémon · Chinese sealed booster box', price: '£66.00', filter: 'classic', inStock: false, image: 'https://tcgstore.se/cdn/shop/files/pokemon-cbb1c-gem-pack-booster-box-kinesisk.jpg?v=1744199705&width=1200' },
  { name: 'Pokémon Scarlet & Violet: 151C Collect 151 Journey Jumbo Booster Box (Chinese)', type: 'Pokémon · Chinese sealed booster box', price: '£146.00', filter: 'classic', inStock: false, image: 'https://tcgstore.se/cdn/shop/files/pokemon-151c-collect-151-journey-jumbo-booster-box-kinesisk.jpg?v=1774618378&width=1200' },
  { name: 'One Piece OP-01 Romance Dawn Booster Box', type: 'One Piece · English sealed booster box', price: '£1900.00', filter: 'classic', category: 'one-piece', image: 'onp1.jpg' }
];
const phone = '447458205229';
const themeToggle = document.querySelector('.theme-toggle');
const savedTheme = localStorage.getItem('cardcove-theme');
const prefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches;
let darkMode = savedTheme ? savedTheme === 'dark' : prefersDark;
function updateTheme() {
  document.body.classList.toggle('dark-mode', darkMode);
  themeToggle?.setAttribute('aria-pressed', String(darkMode));
  if (themeToggle) themeToggle.textContent = darkMode ? 'Light mode' : 'Dark mode';
}
updateTheme();
themeToggle?.addEventListener('click', () => {
  darkMode = !darkMode;
  localStorage.setItem('cardcove-theme', darkMode ? 'dark' : 'light');
  updateTheme();
});
const grids = document.querySelectorAll('[data-product-grid]');
let currentFilter = 'all';
let currentSearch = '';
let currentSort = 'featured';
function productCard(box) {
  const message = encodeURIComponent(`Hi Hughes Pokemon Hub, I'd like to order the ${box.name} (${box.price}). Is it still available?`);
  const availability = box.inStock === false ? '<span class="stock out">Out of stock</span>' : '<span class="stock">In stock</span>';
  const orderLink = box.inStock === false ? '' : `<a class="order-link" href="https://wa.me/${phone}?text=${message}" target="_blank" rel="noreferrer">Order this box ↗</a>`;
  return `<article class="product-card"><a class="product-image" href="product.html?name=${encodeURIComponent(box.name)}"><img src="${box.image}" alt="${box.name} trading card product" /></a><div class="product-meta"><div><div class="product-name">${box.name}</div><div class="product-type">${box.type}</div>${availability}</div><div class="price">${box.price}</div></div><div class="product-actions"><a class="details-link" href="product.html?name=${encodeURIComponent(box.name)}">View details</a>${orderLink}</div></article>`;
}
function render() {
  grids.forEach(grid => {
    const category = grid.dataset.category;
    let products = boxes
      .filter(box => (box.category || 'pokemon') === category)
      .filter(box => currentFilter === 'all' || box.filter === currentFilter)
      .filter(box => box.name.toLowerCase().includes(currentSearch));
    if (currentSort === 'price-low') products.sort((a, b) => Number(a.price.replace(/[^0-9.]/g, '')) - Number(b.price.replace(/[^0-9.]/g, '')));
    if (currentSort === 'price-high') products.sort((a, b) => Number(b.price.replace(/[^0-9.]/g, '')) - Number(a.price.replace(/[^0-9.]/g, '')));
    if (currentSort === 'name') products.sort((a, b) => a.name.localeCompare(b.name));
    grid.innerHTML = products.map(productCard).join('') || '<p class="empty-state">No products match your search.</p>';
  });
}
render();
document.querySelectorAll('.filter').forEach(button => button.addEventListener('click', () => {
  document.querySelector('.filter.active')?.classList.remove('active');
  button.classList.add('active');
  currentFilter = button.dataset.filter;
  render();
}));
document.querySelector('[data-search]')?.addEventListener('input', event => {
  currentSearch = event.target.value.trim().toLowerCase();
  render();
});
document.querySelector('[data-sort]')?.addEventListener('change', event => {
  currentSort = event.target.value;
  render();
});

const detail = document.querySelector('[data-product-detail]');
if (detail) {
  const name = new URLSearchParams(window.location.search).get('name');
  const product = boxes.find(box => box.name === name);
  if (product) {
    document.title = `${product.name} | Hughes Pokemon Hub`;
    const message = encodeURIComponent(`Hi Hughes Pokemon Hub, I'd like to order the ${product.name} (${product.price}). Is it still available?`);
    detail.innerHTML = `<div class="detail-image"><img src="${product.image}" alt="${product.name} trading card product" /></div><div class="detail-copy"><p class="eyebrow">${product.type}</p><h1>${product.name}</h1><p class="detail-price">${product.price}</p><p class="detail-description">Sealed and inspected before dispatch. Contact Hughes Pokemon Hub to confirm availability, collection, and delivery details.</p><p class="detail-status">${product.inStock === false ? 'Currently out of stock' : 'In stock and ready to order'}</p>${product.inStock === false ? '' : `<a class="button button-dark" href="https://wa.me/${phone}?text=${message}" target="_blank" rel="noreferrer">Order on WhatsApp <span>↗</span></a>`}</div>`;
  } else {
    detail.innerHTML = '<div class="empty-state"><h1>Product not found.</h1><a class="button button-dark" href="index.html">Back to catalog</a></div>';
  }
}
