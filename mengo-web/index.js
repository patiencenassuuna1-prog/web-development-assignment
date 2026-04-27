// === Mobile nav ===
const burger = document.getElementById('burger');
const menu = document.getElementById('menu');
burger?.addEventListener('click', () => {const isOpen = menu.classList.toggle('open');
                                          burger.setAttribute('aria-expanded', isOpen);});

// === Highlight active nav link ===
const path = location.pathname.split('/').pop() || 'index.html';
document.querySelectorAll('#menu a').forEach(a => {
  if (a.getAttribute('href') === path) a.classList.add('active');
});

// === Testimonials carousel (home) ===
const testi = document.getElementById('testi');
if (testi) {
  const items = [
    { q: "Life in Mengo was a wothwhile learning a lump sum of things", n: "Patience N., Class of 2024" },
    { q: "From the chapel to the science labs, every space inspires excellence and integrity.", n: "Ssekijoba F., Class of 2009" },
    { q: "A school where tradition meets opportunity. I left ready for university and life.", n: "Duncan N., Class of 2022" }
  ];
  const q = testi.querySelector('blockquote');
  const c = testi.querySelector('cite');
  const dots = testi.querySelector('.dots');
  let i = 0;
  const show = (n) => {
    i = n;
    q.textContent = '"' + items[i].q + '"';
    c.textContent = '— ' + items[i].n;
    dots.querySelectorAll('button').forEach((b, k) => b.classList.toggle('on', k === i));
  };
  items.forEach((_, k) => {
    const b = document.createElement('button');
    b.onclick = () => show(k);
    dots.appendChild(b);
  });
  show(0);
  setInterval(() => show((i + 1) % items.length), 5000);
}

// === Gallery: slideshow + filter + lightbox ===
const gal = document.getElementById('gal');
if (gal) {
  const figs = [...gal.querySelectorAll('figure')];
  // Filter
  document.querySelectorAll('.filters button').forEach(b => {
    b.onclick = () => {
      document.querySelectorAll('.filters button').forEach(x => x.classList.remove('on'));
      b.classList.add('on');
      const cat = b.dataset.cat;
      figs.forEach(f => f.style.display = (cat === 'all' || f.dataset.cat === cat) ? '' : 'none');
    };
  });
  // Slideshow
  const slide = document.getElementById('slide');
  const imgs = figs.map(f => f.querySelector('img').src);
  let s = 0;
  setInterval(() => { s = (s + 1) % imgs.length; slide.src = imgs[s]; }, 3500);
  // Lightbox
  const lb = document.getElementById('lb');
  const lbImg = lb.querySelector('img');
  let li = 0;
  const open = (n) => { li = n; lbImg.src = imgs[li]; lb.classList.add('on'); };
  figs.forEach((f, k) => f.onclick = () => open(k));
  lb.querySelector('.lb-close').onclick = () => lb.classList.remove('on');
  lb.querySelector('.lb-prev').onclick = e => { e.stopPropagation(); open((li - 1 + imgs.length) % imgs.length); };
  lb.querySelector('.lb-next').onclick = e => { e.stopPropagation(); open((li + 1) % imgs.length); };
  lb.onclick = e => { if (e.target === lb) lb.classList.remove('on'); };
  document.addEventListener('keydown', e => {
    if (!lb.classList.contains('on')) return;
    if (e.key === 'Escape') lb.classList.remove('on');
    if (e.key === 'ArrowLeft') open((li - 1 + imgs.length) % imgs.length);
    if (e.key === 'ArrowRight') open((li + 1) % imgs.length);
  });
}

// === Contact form validation ===
const form = document.getElementById('reg');
if (form) {
  const rules = {
    name: v => v.trim().length >= 2 || 'Please enter your full name',
    email: v => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v) || 'Enter a valid email address',
    phone: v => /^\+?[\d\s-]{7,15}$/.test(v) || 'Enter a valid phone number',
    age: v => (v >= 10 && v <= 22) || 'Age must be between 10 and 22',
    level: v => v !== '' || 'Please select a level',
    msg: v => (v.trim().length >= 10 && v.trim().length <= 500) || 'Message must be 10–500 characters'
  };
  const msg = form.msg, count = document.getElementById('count');
  msg.addEventListener('input', () => count.textContent = msg.value.length + '/500');
  form.addEventListener('submit', e => {
    e.preventDefault();
    let ok = true;
    Object.keys(rules).forEach(k => {
      const r = rules[k](form[k].value);
      const err = form.querySelector(`[data-for="${k}"]`);
      if (r === true) { err.textContent = ''; }
      else { err.textContent = r; ok = false; }
    });
    if (ok) {
      document.getElementById('done').classList.add('on');
      form.reset();
      count.textContent = '0/500';
      setTimeout(() => document.getElementById('done').classList.remove('on'), 4000);
    }
  });
}
