(() => {
  "use strict";

  const SLIDES_KEY = "oae_homepage_slides_v1";
  const FEATURED_KEY = "oae_featured_products_v1";

  // Keep dashboard-selected featured products working.
  if (typeof window.getFeaturedProducts === "function") {
    const originalGetFeaturedProducts = window.getFeaturedProducts.bind(window);

    window.getFeaturedProducts = function (limit = 4) {
      let ids = [];

      try {
        ids = JSON.parse(localStorage.getItem(FEATURED_KEY)) || [];
      } catch {
        ids = [];
      }

      if (!Array.isArray(ids) || !ids.length ||
          typeof window.getAllProducts !== "function") {
        return originalGetFeaturedProducts(limit);
      }

      const products = window.getAllProducts();

      return ids
        .map(id => products.find(product => String(product.id) === String(id)))
        .filter(Boolean)
        .slice(0, Math.min(4, Number(limit) || 4));
    };
  }

  const hero = document.querySelector(".hero");
  if (!hero) return;

  const copy = hero.querySelector(".hero__copy");
  const visual = hero.querySelector(".hero__visual");
  const slider = hero.querySelector(".hero__slider");
  const container = slider?.querySelector(".hero__slides");

  if (!copy || !visual || !slider || !container) {
    console.error("Homepage slideshow could not initialise: hero elements are missing.");
    return;
  }

  const eyebrow = copy.querySelector(".hero__eyebrow");
  const heading = copy.querySelector("h1");
  const description = copy.querySelector(".hero__text");
  const offer = visual.querySelector(".hero__tag");
  const shopLink = copy.querySelector(".hero__actions a");
  const dotsContainer = slider.querySelector(".hero__dots");
  const prevButton = slider.querySelector(".hero__arrow--prev");
  const nextButton = slider.querySelector(".hero__arrow--next");

  function readSavedSlides() {
    try {
      const data = JSON.parse(localStorage.getItem(SLIDES_KEY));
      return Array.isArray(data) ? data.filter(slide => slide && slide.active) : [];
    } catch {
      return [];
    }
  }

  function readOfferText() {
    const spans = offer ? [...offer.querySelectorAll("span")] : [];
    return {
      offerTop: spans[0]?.textContent.trim() || "",
      offerValue: spans[1]?.textContent.trim() || "",
      offerBottom: spans[2]?.textContent.trim() || ""
    };
  }

  function getFallbackSlides() {
    const originalSlides = [...container.querySelectorAll(".hero__slide")];
    const initialOffer = readOfferText();

    return originalSlides.map(slide => {
      const img = slide.querySelector("img");
      return {
        eyebrow: eyebrow?.textContent.trim() || "",
        title: heading?.textContent.trim() || "",
        description: description?.textContent.trim() || "",
        image: img?.getAttribute("src") || "",
        images: img?.getAttribute("src") ? [img.getAttribute("src")] : [],
        alt: img?.getAttribute("alt") || "Featured store products",
        destination: shopLink?.getAttribute("href") || "products.html",
        ...initialOffer
      };
    }).filter(slide => slide.images.length);
  }

  function normaliseSlide(slide) {
    const images = Array.isArray(slide.images) && slide.images.length
      ? slide.images
      : (slide.image ? [slide.image] : []);

    return {
      eyebrow: slide.eyebrow || "",
      title: slide.title || "",
      description: slide.description || "",
      images: images.filter(src => typeof src === "string" && src.trim()),
      alt: slide.alt || slide.title || "Featured store products",
      destination: slide.destination || "products.html",
      offerTop: slide.offerTop || "",
      offerValue: slide.offerValue || "",
      offerBottom: slide.offerBottom || ""
    };
  }

  const savedSlides = readSavedSlides();

  // Saved dashboard slides are authoritative, even when only one is active.
  // Use built-in slides only when the owner has never configured slides.
  let selectedSlides = savedSlides;

  if (selectedSlides.length === 0) {
    let hasSavedConfiguration = false;

    try {
      hasSavedConfiguration = localStorage.getItem(SLIDES_KEY) !== null;
    } catch {}

    if (!hasSavedConfiguration) {
      selectedSlides = getFallbackSlides();
    }
  }

  const slideData = selectedSlides
    .map(normaliseSlide)
    .filter(slide => slide.images.length);

  if (!slideData.length) {
    console.warn("Homepage slideshow has no valid images to display.");
    return;
  }

  container.replaceChildren();
  if (dotsContainer) dotsContainer.replaceChildren();

  const entries = slideData.map((slide, slideIndex) => {
    const element = document.createElement("div");
    element.className = "hero__slide" + (slideIndex === 0 ? " is-active" : "");

    const gallery = document.createElement("div");
    gallery.className = "hero__image-gallery";

    slide.images.forEach((src, imageIndex) => {
      const img = document.createElement("img");
      img.src = src;
      img.alt = slide.alt;
      img.className = imageIndex === 0 ? "is-image-active" : "";
      img.loading = imageIndex === 0 ? "eager" : "lazy";
      img.addEventListener("error", () => {
        img.remove();
        if (!gallery.querySelector("img")) {
          gallery.classList.add("is-image-missing");
        }
      }, { once: true });
      gallery.appendChild(img);
    });

    const caption = document.createElement("span");
    caption.className = "hero__slide-caption";
    caption.textContent = slide.title;

    element.append(gallery, caption);
    container.appendChild(element);

    let dot = null;
    if (dotsContainer) {
      dot = document.createElement("button");
      dot.type = "button";
      dot.className = "hero__dot" + (slideIndex === 0 ? " is-active" : "");
      dot.setAttribute("aria-label", `Show slide ${slideIndex + 1}`);
      dotsContainer.appendChild(dot);
    }

    return {
      data: slide,
      element,
      gallery,
      images: [...gallery.querySelectorAll("img")],
      imageIndex: 0,
      dot
    };
  });

  let current = 0;
  let timer = null;

  function updateDisplay() {
    const entry = entries[current];
    const slide = entry.data;

    if (eyebrow) eyebrow.textContent = slide.eyebrow;
    if (heading) heading.textContent = slide.title;
    if (description) description.textContent = slide.description;
    if (shopLink) shopLink.href = slide.destination;

    if (offer) {
      offer.replaceChildren();

      [
        ["hero__tag-label", slide.offerTop],
        ["hero__tag-big", slide.offerValue],
        ["hero__tag-label", slide.offerBottom]
      ].forEach(([className, value]) => {
        if (!value) return;
        const span = document.createElement("span");
        span.className = className;
        span.textContent = value;
        offer.appendChild(span);
      });

      offer.hidden = !slide.offerTop && !slide.offerValue && !slide.offerBottom;
    }

    entries.forEach((item, index) => {
      item.element.classList.toggle("is-active", index === current);
      if (item.dot) item.dot.classList.toggle("is-active", index === current);
    });
  }

  function showSlide(index) {
    current = (index + entries.length) % entries.length;
    updateDisplay();
  }

  function advance() {
    const entry = entries[current];

    if (entry.images.length > 1) {
      entry.images[entry.imageIndex].classList.remove("is-image-active");
      entry.imageIndex = (entry.imageIndex + 1) % entry.images.length;
      entry.images[entry.imageIndex].classList.add("is-image-active");

      // Once this slide's images have all been shown, move to the next slide.
      if (entry.imageIndex === 0 && entries.length > 1) {
        showSlide(current + 1);
      }
      return;
    }

    if (entries.length > 1) showSlide(current + 1);
  }

  entries.forEach((entry, index) => {
    entry.dot?.addEventListener("click", () => showSlide(index));
  });

  prevButton?.addEventListener("click", () => showSlide(current - 1));
  nextButton?.addEventListener("click", () => showSlide(current + 1));

  updateDisplay();

  const hasMotion = entries.length > 1 ||
    entries.some(entry => entry.images.length > 1);

  if (hasMotion) {
    timer = window.setInterval(advance, 3500);
  }

  // Pause automatic rotation while the pointer is over the slideshow.
  slider.addEventListener("mouseenter", () => {
    if (timer !== null) {
      window.clearInterval(timer);
      timer = null;
    }
  });

  slider.addEventListener("mouseleave", () => {
    if (hasMotion && timer === null) {
      timer = window.setInterval(advance, 3500);
    }
  });
})();
