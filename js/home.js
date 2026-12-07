// home.js : logic for index.html only.
// Needs from other files:
//   products.js -> getFeaturedProducts(n)   (Inventory Data Developer)
//   cart.js     -> addToCart(id, qty)       (Cart Developer)

(function () {
  "use strict";

  var FEATURED_COUNT = 4;
  var container = document.getElementById("featured");
  if (!container) return;

  function formatPrice(value) {
    var n = Number(value);
    if (isNaN(n)) return "";
    return "KES " + n.toLocaleString("en-KE");
  }

  // products.js may name fields slightly differently, so read them defensively.
  function productImage(p) {
    if (p.image) return p.image;
    if (Array.isArray(p.images) && p.images.length) return p.images[0];
    return "";
  }

  function el(tag, className, text) {
    var node = document.createElement(tag);
    if (className) node.className = className;
    if (text !== undefined) node.textContent = text;
    return node;
  }

  function buildCard(p) {
    var name = p.name || p.title || "Product";
    var detailsUrl = "product.html?id=" + encodeURIComponent(p.id);

    var card = el("article", "card");

    var link = el("a", "card__link");
    link.href = detailsUrl;
    link.setAttribute("aria-label", "View details for " + name);

    var media = el("div", "card__media");
    var src = productImage(p);
    if (src) {
      var img = document.createElement("img");
      img.src = src;
      img.alt = name;
      img.loading = "lazy";
      media.appendChild(img);
    }
    link.appendChild(media);

    var body = el("div", "card__body");
    if (p.category) body.appendChild(el("p", "card__cat", p.category));
    body.appendChild(el("h3", "card__name", name));
    body.appendChild(el("p", "card__price", formatPrice(p.price)));
    link.appendChild(body);
    card.appendChild(link);

    var actions = el("div", "card__actions");
    var btn = el("button", "card__add", "Add to cart");
    btn.type = "button";
    btn.addEventListener("click", function () {
      if (typeof addToCart === "function") {
        addToCart(p.id, 1);
        btn.textContent = "Added";
        setTimeout(function () { btn.textContent = "Add to cart"; }, 1200);
      }
    });
    actions.appendChild(btn);
    card.appendChild(actions);

    return card;
  }

  function render() {
    if (typeof getFeaturedProducts !== "function") {
      container.innerHTML = "";
      container.appendChild(
        el("p", "featured__status",
          "Featured products could not load. Check that products.js is included before home.js.")
      );
      return;
    }

    var items = getFeaturedProducts(FEATURED_COUNT) || [];
    container.innerHTML = "";

    if (!items.length) {
      container.appendChild(
        el("p", "featured__status", "No featured products right now. Browse all products instead.")
      );
      return;
    }

    items.forEach(function (p) { container.appendChild(buildCard(p)); });
  }

  render();
})();
const slides = document.querySelectorAll('.hero__slide');
const dotsContainer = document.getElementById('heroDots');
const prevBtn = document.querySelector('.hero__arrow--prev');
const nextBtn = document.querySelector('.hero__arrow--next');

if (slides.length && dotsContainer) {
  let current = 0;

  slides.forEach((_, index) => {
    const dot = document.createElement('button');
    dot.className = 'hero__dot' + (index === 0 ? ' is-active' : '');
    dot.setAttribute('aria-label', `Slide ${index + 1}`);
    dot.addEventListener('click', () => goToSlide(index));
    dotsContainer.appendChild(dot);
  });

  const dots = dotsContainer.querySelectorAll('.hero__dot');

  function goToSlide(index) {
    slides[current].classList.remove('is-active');
    dots[current].classList.remove('is-active');
    current = (index + slides.length) % slides.length;
    slides[current].classList.add('is-active');
    dots[current].classList.add('is-active');
  }

  prevBtn?.addEventListener('click', () => goToSlide(current - 1));
  nextBtn?.addEventListener('click', () => goToSlide(current + 1));

  setInterval(() => goToSlide(current + 1), 3500);
}