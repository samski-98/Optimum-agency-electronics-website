const cartKey = 'optimum-cart-count';

function getCartCount() {
  return Number.parseInt(localStorage.getItem(cartKey) || '0', 10) || 0;
}

function updateCartCount() {
  document.querySelectorAll('[data-cart-count]').forEach((item) => {
    item.textContent = getCartCount();
  });
}

function showToast(message) {
  let toast = document.querySelector('.toast');
  if (!toast) {
    toast = document.createElement('div');
    toast.className = 'toast';
    toast.setAttribute('role', 'status');
    document.body.append(toast);
  }
  toast.textContent = message;
  toast.classList.add('show');
  window.clearTimeout(showToast.timeout);
  showToast.timeout = window.setTimeout(() => toast.classList.remove('show'), 2400);
}

document.addEventListener('DOMContentLoaded', () => {
  updateCartCount();

  const menuToggle = document.querySelector('.menu-toggle');
  const navLinks = document.querySelector('.nav-links');
  menuToggle?.addEventListener('click', () => {
    const isOpen = navLinks.classList.toggle('open');
    menuToggle.setAttribute('aria-expanded', String(isOpen));
  });

  document.querySelectorAll('[data-add-to-cart]').forEach((button) => {
    button.addEventListener('click', () => {
      localStorage.setItem(cartKey, String(getCartCount() + 1));
      updateCartCount();
      showToast(`${button.dataset.product || 'Item'} added to your bag`);
    });
  });

  const filterButtons = [...document.querySelectorAll('[data-filter]')];
  const search = document.querySelector('[data-product-search]');
  const products = [...document.querySelectorAll('[data-category]')];
  const noResults = document.querySelector('[data-no-results]');
  let activeFilter = 'all';
  const filterProducts = () => {
    let visibleCount = 0;
    const query = (search?.value || '').trim().toLowerCase();
    products.forEach((product) => {
      const matchesCategory = activeFilter === 'all' || product.dataset.category === activeFilter;
      const matchesSearch = product.textContent.toLowerCase().includes(query);
      const visible = matchesCategory && matchesSearch;
      product.hidden = !visible;
      if (visible) visibleCount += 1;
    });
    if (noResults) noResults.hidden = visibleCount > 0;
  };
  filterButtons.forEach((button) => button.addEventListener('click', () => {
    activeFilter = button.dataset.filter;
    filterButtons.forEach((item) => item.classList.toggle('active', item === button));
    filterProducts();
  }));
  search?.addEventListener('input', filterProducts);

  document.querySelectorAll('[data-feedback-form]').forEach((form) => {
    form.addEventListener('submit', (event) => {
      event.preventDefault();
      if (!form.reportValidity()) return;
      const status = form.querySelector('.form-status');
      if (status) status.textContent = form.dataset.success || 'Thanks! Your message has been received.';
      form.reset();
    });
  });
});
