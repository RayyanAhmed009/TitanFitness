
const filters = document.querySelectorAll('.filter-btn'), items = document.querySelectorAll('.gallery-item'), box = document.querySelector('.lightbox'), lightImg = box?.querySelector('img');
filters.forEach(btn => btn.addEventListener('click', () => { filters.forEach(x => x.classList.remove('active')); btn.classList.add('active'); const cat = btn.dataset.filter; items.forEach(item => item.hidden = !(cat === 'all' || item.dataset.category === cat)) }));
items.forEach(item => item.addEventListener('click', () => { if (!box || !lightImg) return; lightImg.src = item.querySelector('img').src; lightImg.alt = item.querySelector('img').alt; box.classList.add('open'); box.setAttribute('aria-hidden', 'false'); document.body.style.overflow = 'hidden' }));
function closeBox() { box?.classList.remove('open'); box?.setAttribute('aria-hidden', 'true'); document.body.style.overflow = '' }
box?.querySelector('button')?.addEventListener('click', closeBox); box?.addEventListener('click', e => { if (e.target === box) closeBox() }); document.addEventListener('keydown', e => { if (e.key === 'Escape') closeBox() });
