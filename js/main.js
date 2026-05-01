const navToggle = document.querySelector('.nav-toggle');
const siteHeader = document.querySelector('.site-header');
const productCards = document.querySelectorAll('.product-card');

navToggle?.addEventListener('click', () => {
  siteHeader.classList.toggle('nav-open');
});

productCards.forEach((card) => {
  card.addEventListener('click', () => {
    productCards.forEach((item) => item.classList.remove('selected'));
    card.classList.add('selected');

    const productName = card.dataset.name;
    if (!productName) return;
    const heroSubtitle = document.querySelector('.hero-actions');
    heroSubtitle?.setAttribute('aria-label', `Selected product: ${productName}`);
  });
});

window.addEventListener('resize', () => {
  if (window.innerWidth > 760) {
    siteHeader.classList.remove('nav-open');
  }
});

const newsletterForm = document.querySelector('.newsletter-form');
newsletterForm?.addEventListener('submit', (event) => {
  event.preventDefault();
  const input = newsletterForm.querySelector('input');
  if (!input) return;

  const email = input.value.trim();
  if (!email) {
    alert('Please enter a valid email address.');
    return;
  }

  input.value = '';
  alert(`Thanks for subscribing, ${email}!`);
});
