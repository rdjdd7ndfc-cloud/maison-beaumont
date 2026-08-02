const body = document.body;
const header = document.getElementById('siteHeader');
const menuButton = document.querySelector('.menu-button');
const mobileMenu = document.querySelector('.mobile-menu');

window.addEventListener('load', () => {
  setTimeout(() => {
    body.classList.remove('is-loading');
    body.classList.add('loaded');
    document.querySelector('.hero .reveal')?.classList.add('visible');
  }, 3400);
});

const updateHeader = () => {
  if (header) header.classList.toggle('scrolled', window.scrollY > 65);
};
window.addEventListener('scroll', updateHeader, { passive: true });
updateHeader();

const observer = new IntersectionObserver((entries) => {
  entries.forEach((entry) => {
    if (entry.isIntersecting) {
      entry.target.classList.add('visible');
      observer.unobserve(entry.target);
    }
  });
}, { threshold: 0.12, rootMargin: '0px 0px -40px' });

document.querySelectorAll('.reveal').forEach((el) => {
  if (!el.closest('.hero')) observer.observe(el);
});

const hero = document.querySelector('.hero');
window.addEventListener('scroll', () => {
  if (!hero || window.scrollY > window.innerHeight) return;
  const mountains = hero.querySelector('.hero__mountains');
  const content = hero.querySelector('.hero__content');
  const sun = hero.querySelector('.hero__sun');
  if (mountains) mountains.style.transform = `translateY(${window.scrollY * 0.14}px)`;
  if (content) content.style.transform = `translateY(${window.scrollY * 0.075}px)`;
  if (sun) sun.style.transform = `translateY(${window.scrollY * 0.04}px)`;
}, { passive: true });

menuButton?.addEventListener('click', () => {
  const open = body.classList.toggle('menu-open');
  menuButton.setAttribute('aria-expanded', String(open));
  mobileMenu?.setAttribute('aria-hidden', String(!open));
});

document.querySelectorAll('.mobile-menu a').forEach((link) => link.addEventListener('click', () => {
  body.classList.remove('menu-open');
  menuButton.setAttribute('aria-expanded', 'false');
  mobileMenu?.setAttribute('aria-hidden', 'true');
}));


if (window.matchMedia('(pointer:fine)').matches) {
  document.querySelectorAll('.magnetic').forEach((button) => {
    button.addEventListener('mousemove', (event) => {
      const rect = button.getBoundingClientRect();
      const x = (event.clientX - rect.left - rect.width / 2) * 0.12;
      const y = (event.clientY - rect.top - rect.height / 2) * 0.12;
      button.style.transform = `translate(${x}px, ${y}px)`;
    });
    button.addEventListener('mouseleave', () => button.style.transform = '');
  });
}

// Personal product requests
const requestModal = document.getElementById('requestModal');
const requestForm = requestModal?.querySelector('.request-form');
const productField = requestForm?.querySelector('[name="product"]');

// Event delegation also works for products that are inserted dynamically.
document.addEventListener('click', (event) => {
  const trigger = event.target.closest('.request-trigger');
  if (!trigger) return;
  event.preventDefault();
  if (!requestModal || !requestForm || !productField) return;
  requestForm.reset();
  productField.value = trigger.dataset.product || 'Maison Beaumont Product';
  requestModal.classList.add('open');
  requestModal.setAttribute('aria-hidden', 'false');
  document.body.style.overflow = 'hidden';
  setTimeout(() => requestForm.querySelector('[name="name"]')?.focus(), 250);
});

function closeRequestModal() {
  if (!requestModal) return;
  requestModal.classList.remove('open');
  requestModal.setAttribute('aria-hidden', 'true');
  document.body.style.overflow = '';
}

document.addEventListener('click', (event) => {
  if (event.target.closest('[data-close-request]')) closeRequestModal();
});
document.addEventListener('keydown', (event) => {
  if (event.key === 'Escape') closeRequestModal();
});

// Newsletter forms can also submit directly through FormSubmit.
// Native form submission is deliberately used for maximum reliability.

