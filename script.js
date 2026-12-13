// nav: border on scroll + mobile menu
const nav = document.querySelector('.nav');
const toggle = document.querySelector('.nav-toggle');
const links = document.querySelector('.nav-links');

addEventListener('scroll', () => nav.classList.toggle('scrolled', scrollY > 10), { passive: true });

toggle.addEventListener('click', () => {
  const open = links.classList.toggle('open');
  toggle.setAttribute('aria-expanded', open);
});
links.addEventListener('click', e => {
  if (e.target.tagName === 'A') {
    links.classList.remove('open');
    toggle.setAttribute('aria-expanded', 'false');
  }
});

// reveal on scroll, with a small stagger for siblings
const io = new IntersectionObserver(entries => {
  entries.forEach(entry => {
    if (!entry.isIntersecting) return;
    const el = entry.target;
    const siblings = [...el.parentElement.children].filter(c => c.classList.contains('reveal'));
    el.style.transitionDelay = `${Math.min(siblings.indexOf(el), 4) * 90}ms`;
    el.classList.add('in');
    io.unobserve(el);
  });
}, { threshold: 0.15, rootMargin: '0px 0px -40px 0px' });
document.querySelectorAll('.reveal').forEach(el => io.observe(el));

// testimonies: read more
document.querySelectorAll('.read-more').forEach(btn => {
  btn.addEventListener('click', () => {
    const more = btn.closest('.story').querySelector('.story-more');
    const open = more.hidden;
    more.hidden = !open;
    btn.setAttribute('aria-expanded', open);
    btn.textContent = open ? 'Show less' : 'Read her story';
  });
});

// lightbox
const lb = document.querySelector('.lightbox');
const lbImg = lb.querySelector('img');
let lastFocus = null;

function closeLb() {
  lb.hidden = true;
  document.body.style.overflow = '';
  lastFocus && lastFocus.focus();
}
document.querySelectorAll('.m-item').forEach(item => {
  item.addEventListener('click', () => {
    lastFocus = item;
    lbImg.src = item.dataset.src;
    lbImg.alt = item.querySelector('img').alt;
    lb.hidden = false;
    document.body.style.overflow = 'hidden';
    lb.querySelector('.lb-close').focus();
  });
});
lb.addEventListener('click', e => { if (e.target !== lbImg) closeLb(); });
addEventListener('keydown', e => { if (e.key === 'Escape' && !lb.hidden) closeLb(); });

document.getElementById('yr').textContent = new Date().getFullYear();
