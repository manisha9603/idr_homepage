/* IDR – Institute of Digital Risk | Scripts */

// Nav scroll shadow
const nav = document.getElementById('nav');
window.addEventListener('scroll', () => {
  nav.classList.toggle('up', window.scrollY > 50);
});

// Hamburger menu
const hbg = document.getElementById('hbg');
const mob = document.getElementById('mob');
hbg.addEventListener('click', () => {
  hbg.classList.toggle('x');
  mob.classList.toggle('show');
});
mob.querySelectorAll('a').forEach(a => {
  a.addEventListener('click', () => {
    hbg.classList.remove('x');
    mob.classList.remove('show');
  });
});

// Scroll reveal
const obs = new IntersectionObserver(entries => {
  entries.forEach(e => {
    if (e.isIntersecting) {
      e.target.classList.add('in');
      obs.unobserve(e.target);
    }
  });
}, { threshold: 0.1 });

document.querySelectorAll('.rv, .rv-l, .rv-r').forEach(el => obs.observe(el));

// Contact form submit
function submit(e) {
  e.preventDefault();
  const ok = document.getElementById('ok');
  ok.style.display = 'block';
  e.target.reset();
  setTimeout(() => { ok.style.display = 'none'; }, 6000);
}
