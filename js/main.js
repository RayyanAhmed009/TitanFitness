
const $ = (s, root = document) => root.querySelector(s), $$ = (s, root = document) => [...root.querySelectorAll(s)];
const nav = $('.navbar'), toggle = $('.menu-toggle'), links = $('.nav-links');
if (toggle) { toggle.addEventListener('click', () => { const open = links.classList.toggle('open'); document.body.classList.toggle('menu-open', open); toggle.setAttribute('aria-expanded', String(open)); toggle.innerHTML = open ? '<i data-lucide="x"></i>' : '<i data-lucide="menu"></i>'; if (window.lucide) lucide.createIcons() }) }
$$('.nav-links a').forEach(a => a.addEventListener('click', () => { links?.classList.remove('open'); document.body.classList.remove('menu-open'); toggle?.setAttribute('aria-expanded', 'false') }));
const updateScroll = () => { nav?.classList.toggle('scrolled', scrollY > 30); $('.back-top')?.classList.toggle('show', scrollY > 500) };
window.addEventListener('scroll', updateScroll, { passive: true }); updateScroll();
$('.back-top')?.addEventListener('click', () => window.scrollTo({ top: 0, behavior: 'smooth' }));
const page = location.pathname.split('/').pop() || 'index.html';
$$('.nav-links a').forEach(a => { if (a.getAttribute('href') === page) a.classList.add('active') });
const observer = new IntersectionObserver(entries => entries.forEach(e => { if (e.isIntersecting) { e.target.classList.add('visible'); observer.unobserve(e.target) } }), { threshold: .12 });
$$('.reveal').forEach(el => observer.observe(el));
$$('[data-counter]').forEach(el => { const target = Number(el.dataset.counter); let done = false; const io = new IntersectionObserver(entries => { if (entries[0].isIntersecting && !done) { done = true; let start = 0; const step = Math.max(1, Math.ceil(target / 45)); const timer = setInterval(() => { start = Math.min(target, start + step); el.textContent = start.toLocaleString() + (el.dataset.suffix || ''); if (start >= target) clearInterval(timer) }, 25); io.disconnect() } }); io.observe(el) });
$$('.faq-question').forEach(btn => btn.addEventListener('click', () => btn.closest('.faq-item').classList.toggle('open')));
const quotes = [
    ['“The atmosphere is motivating and the team makes every workout feel achievable. I have become more consistent with my training.”', 'Sample Member', 'Member feedback sample'],
    ['“Great energy, helpful guidance and a welcoming environment. It feels easier to stay focused on my goals.”', 'Sample Member', 'Member feedback sample'],
    ['“A positive place to work on strength, fitness and confidence. The coaching support makes a difference.”', 'Sample Member', 'Member feedback sample']
]; let qi = 0; function showQuote() { const q = $('.testimonial'); if (!q) return; q.innerHTML = `${quotes[qi][0]}<div class="testimonial-author">${quotes[qi][1]}<small>${quotes[qi][2]}</small></div>` }
$('.quote-prev')?.addEventListener('click', () => { qi = (qi + quotes.length - 1) % quotes.length; showQuote() }); $('.quote-next')?.addEventListener('click', () => { qi = (qi + 1) % quotes.length; showQuote() }); showQuote();
if (window.lucide) lucide.createIcons();
