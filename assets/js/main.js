const header = document.querySelector('.site-header');
const menuToggle = document.getElementById('menu-toggle');
const nav = document.getElementById('site-nav');
const navLinks = nav ? nav.querySelectorAll('a') : [];

if (menuToggle && nav) {
  menuToggle.addEventListener('click', () => {
    const expanded = menuToggle.getAttribute('aria-expanded') === 'true';
    menuToggle.setAttribute('aria-expanded', String(!expanded));
    menuToggle.classList.toggle('is-open', !expanded);
    nav.classList.toggle('is-open', !expanded);
  });

  navLinks.forEach((link) => {
    link.addEventListener('click', () => {
      menuToggle.setAttribute('aria-expanded', 'false');
      menuToggle.classList.remove('is-open');
      nav.classList.remove('is-open');
    });
  });
}

const handleScrollHeader = () => {
  if (!header) {
    return;
  }
  header.classList.toggle('is-scrolled', window.scrollY > 12);
};

window.addEventListener('scroll', handleScrollHeader, { passive: true });
handleScrollHeader();

const revealItems = document.querySelectorAll('.reveal');

if ('IntersectionObserver' in window) {
  const observer = new IntersectionObserver(
    (entries, instance) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-visible');
          instance.unobserve(entry.target);
        }
      });
    },
    {
      rootMargin: '0px 0px -8% 0px',
      threshold: 0.12,
    }
  );

  revealItems.forEach((item) => observer.observe(item));
} else {
  revealItems.forEach((item) => item.classList.add('is-visible'));
}
