// layout.js - Standalone header & footer injector (Owned by Role 1 in main repo)

/**
 * Reads the cart count from localStorage under key 'oae_cart'.
 * @returns {number}
 */
function getCartCountFallback() {
  try {
    const raw = localStorage.getItem('oae_cart');
    if (!raw) return 0;
    const items = JSON.parse(raw);
    if (!Array.isArray(items)) return 0;
    return items.reduce((sum, item) => sum + (Number(item.quantity) || 0), 0);
  } catch (e) {
    return 0;
  }
}

/**
 * Renders the shared navigation bar and footer into the page.
 */
function initSharedLayout() {
  const headerEl = document.getElementById('shared-header');
  const footerEl = document.getElementById('shared-footer');
  const currentPath = window.location.pathname.split('/').pop() || 'about.html';
  const count = typeof getCartCount === 'function' ? getCartCount() : getCartCountFallback();

  if (headerEl) {
    headerEl.innerHTML = `
      <header class="site-header">
        <div class="header-inner">
          <a href="index.html" class="brand-logo" aria-label="Optimum Agency Electronics home">
            <img src="logo.svg" alt="Optimum Agency Electronics" class="brand-logo-image">
          </a>
          <nav aria-label="Primary Navigation">
            <ul class="nav-links">
              <li><a href="index.html" class="${currentPath === 'index.html' ? 'active' : ''}">Home</a></li>
              <li><a href="products.html" class="${currentPath === 'products.html' ? 'active' : ''}">Products</a></li>
              <li><a href="cart.html" class="${currentPath === 'cart.html' ? 'active' : ''}">Cart <span class="cart-pill" id="header-cart-count">${count}</span></a></li>
              <li><a href="payment.html" class="${currentPath === 'payment.html' ? 'active' : ''}">Payment</a></li>
              <li><a href="about.html" class="${currentPath === 'about.html' ? 'active' : ''}">About &amp; Contact</a></li>
            </ul>
          </nav>
        </div>
      </header>
    `;
  }

  if (footerEl) {
    footerEl.innerHTML = `
      <footer class="site-footer">
        <div class="footer-inner">
          <div>
            <h4>Optimum Agency Electronics Karatina</h4>
            <p>Genuine laptops, phones, audio gear, home appliances, and power solutions near Karatina University.</p>
          </div>
          <div>
            <h4>Visit &amp; Hours</h4>
            <p>Ground Floor, Commercial Building, Karatina Town (Near Market &amp; Matatu Stage)</p>
            <p>Mon – Sat: 8:00 AM – 7:00 PM | Sun: Closed</p>
          </div>
          <div>
            <h4>Quick Links</h4>
            <p><a href="products.html">Browse Catalogue</a></p>
            <p><a href="about.html">Shop Story &amp; FAQ</a></p>
            <p><a href="about.html#contact-section">Contact Us</a></p>
          </div>
        </div>
        <div class="footer-bottom">
          &copy; ${new Date().getFullYear()} Optimum Agency Electronics Karatina. Fictional academic project storefront.
        </div>
      </footer>
    `;
  }
}

document.addEventListener('DOMContentLoaded', initSharedLayout);
