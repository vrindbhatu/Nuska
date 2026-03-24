
const catalog = {
  digest: {name: 'Ananas Pachan', priceOne: 34, priceSub6: 29, priceSub3: 19, grams6: 288, grams3: 144},
  nourish: {name: 'Laal Ujaala', priceOne: 34, priceSub6: 29, priceSub3: 19, grams6: 288, grams3: 144},
  immunity: {name: 'Citrus Raksha', priceOne: 34, priceSub6: 29, priceSub3: 19, grams6: 288, grams3: 144},
  hydrate: {name: 'Nari Cool', priceOne: 34, priceSub6: 29, priceSub3: 19, grams6: 288, grams3: 144},
  vital: {name: 'Ruby Udaan', priceOne: 34, priceSub6: 29, priceSub3: 19, grams6: 288, grams3: 144},
  cleanse: {name: 'Hari Saaf', priceOne: 34, priceSub6: 29, priceSub3: 19, grams6: 288, grams3: 144}
};
document.querySelectorAll('[data-link-select]').forEach(el => {
  el.addEventListener('click', e => {
    const sku = el.getAttribute('data-link-select');
    localStorage.setItem('nuska_selected_sku', sku);
  });
});
function hydrateSelection(){
  const sku = localStorage.getItem('nuska_selected_sku') || 'digest';
  const freq = localStorage.getItem('nuska_selected_freq') || '6';
  document.querySelectorAll('[data-sku-name]').forEach(el => {
    if(catalog[sku]) el.textContent = catalog[sku].name;
  });
  document.querySelectorAll('[data-sku-price-one]').forEach(el => {
    if(catalog[sku]) el.textContent = '$' + catalog[sku].priceOne.toFixed(2);
  });
  document.querySelectorAll('[data-sku-price-sub6]').forEach(el => {
    if(catalog[sku]) el.textContent = '$' + catalog[sku].priceSub6.toFixed(2);
  });
  document.querySelectorAll('[data-sku-price-sub3]').forEach(el => {
    if(catalog[sku]) el.textContent = '$' + catalog[sku].priceSub3.toFixed(2);
  });
  document.querySelectorAll('[data-sku-grams6]').forEach(el => {
    if(catalog[sku]) el.textContent = catalog[sku].grams6 + 'g';
  });
  document.querySelectorAll('[data-sku-grams3]').forEach(el => {
    if(catalog[sku]) el.textContent = catalog[sku].grams3 + 'g';
  });
}
document.querySelectorAll('[data-pick-sku]').forEach(el => {
  el.addEventListener('click', () => {
    localStorage.setItem('nuska_selected_sku', el.getAttribute('data-pick-sku'));
    document.querySelectorAll('[data-pick-sku]').forEach(x => x.classList.remove('active'));
    el.classList.add('active');
    hydrateSelection();
  });
});
document.querySelectorAll('[data-pick-freq]').forEach(el => {
  el.addEventListener('click', () => {
    localStorage.setItem('nuska_selected_freq', el.getAttribute('data-pick-freq'));
    document.querySelectorAll('[data-pick-freq]').forEach(x => x.classList.remove('active'));
    el.classList.add('active');
    const sku = localStorage.getItem('nuska_selected_sku') || 'digest';
    const f = el.getAttribute('data-pick-freq');
    document.querySelectorAll('[data-current-price]').forEach(n => {
      n.textContent = '$' + (f === '6' ? catalog[sku].priceSub6.toFixed(2) : catalog[sku].priceSub3.toFixed(2));
    });
    document.querySelectorAll('[data-current-grams]').forEach(n => {
      n.textContent = f === '6' ? catalog[sku].grams6 + 'g' : catalog[sku].grams3 + 'g';
    });
    document.querySelectorAll('[data-current-servings]').forEach(n => {
      n.textContent = f === '6' ? '24 servings' : '12 servings';
    });
  });
});
document.querySelectorAll('[data-checkout]').forEach(el => {
  el.addEventListener('click', () => {
    const sku = localStorage.getItem('nuska_selected_sku') || 'digest';
    const f = localStorage.getItem('nuska_selected_freq') || '6';
    const item = catalog[sku];
    const cart = {
      sku,
      name: item.name,
      frequency: f,
      price: f === '6' ? item.priceSub6 : item.priceSub3,
      grams: f === '6' ? item.grams6 : item.grams3,
      servings: f === '6' ? 24 : 12
    };
    localStorage.setItem('nuska_cart', JSON.stringify(cart));
  });
});
function hydrateCart(){
  const raw = localStorage.getItem('nuska_cart');
  if(!raw) return;
  let cart = null;
  try { cart = JSON.parse(raw); } catch(e) {}
  if(!cart) return;
  document.querySelectorAll('[data-cart-name]').forEach(el => el.textContent = cart.name);
  document.querySelectorAll('[data-cart-price]').forEach(el => el.textContent = '$' + cart.price.toFixed(2));
  document.querySelectorAll('[data-cart-freq]').forEach(el => el.textContent = cart.frequency === '6' ? '6 Days / Week' : '3 Days / Week');
  document.querySelectorAll('[data-cart-servings]').forEach(el => el.textContent = cart.servings + ' servings');
  document.querySelectorAll('[data-cart-grams]').forEach(el => el.textContent = cart.grams + 'g');
}
hydrateSelection();
hydrateCart();
