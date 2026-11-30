const products = window.ALNISA_PRODUCTS || [];
const config = window.ALNISA_CONFIG || {};
const grid = document.getElementById('product-grid');
const search = document.getElementById('search');
const category = document.getElementById('category');
const modal = document.getElementById('product-modal');
let activeProduct = null, activeImage = 0;
function waLink(product) {
  const number = (config.whatsappNumber || '919019933097').replace(/\D/g, '');
  const msg = product ? `Assalamu Alaikum AL-NISA LUXE! I would like to enquire about ${product.title} (Product Code: ${product.code}). Please share the current price and availability.` : `Assalamu Alaikum AL-NISA LUXE! I would like to enquire about your collections. Please share the catalogue and availability.`;
  return `https://wa.me/${number}?text=${encodeURIComponent(msg)}`;
}
function render() {
  const q = search.value.trim().toLowerCase(), c = category.value;
  const shown = products.filter(p => (c === 'All' || p.category === c) && (!q || `${p.title} ${p.code} ${p.description}`.toLowerCase().includes(q)));
  document.getElementById('result-count').textContent = `${shown.length} products`;
  grid.innerHTML = shown.map(p => `<article class="product-card"><button class="image-button" type="button" data-details="${p.code}" aria-label="View ${p.title}"><img src="${p.images[0]}" alt="${p.title}" loading="lazy"></button><div class="card-body"><div class="card-category">${p.category}</div><h3>${p.title}</h3><div class="card-code">Product Code: ${p.code}</div><div class="price-label">Contact for Price</div><div class="card-actions"><button class="details-button" type="button" data-details="${p.code}">Product Details</button><a class="card-order" href="${waLink(p)}" target="_blank" rel="noopener">Order / Enquire</a></div></div></article>`).join('');
  grid.querySelectorAll('[data-details]').forEach(btn => btn.addEventListener('click', () => showProduct(btn.dataset.details)));
}
[...new Set(products.map(p => p.category))].sort().forEach(c => { const o = document.createElement('option'); o.value = c; o.textContent = c; category.appendChild(o); });
search.addEventListener('input', render); category.addEventListener('change', render);
document.querySelectorAll('[data-jump-category]').forEach(el => el.addEventListener('click', () => { category.value = el.dataset.jumpCategory; render(); }));
function showProduct(code) { activeProduct = products.find(p => p.code === code); activeImage = 0; if (!activeProduct) return; document.getElementById('modal-category').textContent = activeProduct.category; document.getElementById('modal-title').textContent = activeProduct.title; document.getElementById('modal-code').textContent = `Product Code: ${activeProduct.code}`; document.getElementById('modal-description').textContent = activeProduct.description; document.getElementById('modal-whatsapp').href = waLink(activeProduct); updateImage(); modal.classList.add('open'); modal.setAttribute('aria-hidden','false'); document.body.style.overflow='hidden'; }
function updateImage() { document.getElementById('modal-image').src = activeProduct.images[activeImage]; document.getElementById('modal-image').alt = `${activeProduct.title}, image ${activeImage+1}`; document.getElementById('image-counter').textContent = `${activeImage+1} / ${activeProduct.images.length}`; document.getElementById('prev-image').style.display = activeProduct.images.length>1?'':'none'; document.getElementById('next-image').style.display = activeProduct.images.length>1?'':'none'; }
document.getElementById('prev-image').addEventListener('click',()=>{activeImage=(activeImage-1+activeProduct.images.length)%activeProduct.images.length;updateImage();});
document.getElementById('next-image').addEventListener('click',()=>{activeImage=(activeImage+1)%activeProduct.images.length;updateImage();});
document.querySelectorAll('[data-close]').forEach(el=>el.addEventListener('click',closeModal)); document.addEventListener('keydown',e=>{if(e.key==='Escape')closeModal();});
function closeModal(){modal.classList.remove('open');modal.setAttribute('aria-hidden','true');document.body.style.overflow='';}
document.getElementById('general-whatsapp').href=waLink(null); document.getElementById('year').textContent=new Date().getFullYear(); render();
