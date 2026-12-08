const CART_KEY = "oae_cart";
const LEGACY_CART_KEY = "optimum_electronics_cart_v1";

function getCart() {
  try {
    let data = localStorage.getItem(CART_KEY);

    if (!data) {
      data = localStorage.getItem(LEGACY_CART_KEY);
      if (data) localStorage.setItem(CART_KEY, data);
    }

    const cart = data ? JSON.parse(data) : [];
    return Array.isArray(cart) ? cart : [];
  } catch (error) {
    return [];
  }
}

function saveCart(cart) {
  try {
    localStorage.setItem(CART_KEY, JSON.stringify(cart));
  } catch (error) {
    // Storage may be unavailable.
  }
}

function getCartStockIssue(cart = getCart()) {
  for (const item of cart) {
    const product = getProductById(item.id);
    const quantity = Number(item.quantity);

    if (!product) {
      return "A product in your cart is no longer available.";
    }

    if (!Number.isSafeInteger(quantity) || quantity < 1) {
      return "A product in your cart has an invalid quantity.";
    }

    if (!Number.isSafeInteger(product.stockQuantity)) {
      return product.name +
        " has no confirmed stock quantity. Please contact the store.";
    }

    if (quantity > product.stockQuantity) {
      return "Only " + product.stockQuantity + " units of " +
        product.name + " are available.";
    }
  }

  return "";
}

function addToCart(productId, quantity = 1) {
  const product = getProductById(productId);
  const qty = Number(quantity);

  if (!product || !Number.isSafeInteger(qty) || qty < 1) {
    return false;
  }

  if (!Number.isSafeInteger(product.stockQuantity)) {
    return false;
  }

  const cart = getCart();
  const existingItem = cart.find(
    item => String(item.id) === String(productId)
  );

  const currentQuantity = existingItem
    ? Number(existingItem.quantity) || 0
    : 0;

  const requestedTotal = currentQuantity + qty;

  if (requestedTotal > product.stockQuantity) {
    return false;
  }

  if (existingItem) {
    existingItem.quantity = requestedTotal;
  } else {
    cart.push({ id: product.id, quantity: qty });
  }

  saveCart(cart);
  updateCartCountUI();
  return true;
}

function removeFromCart(productId) {
  const updatedCart = getCart().filter(
    item => String(item.id) !== String(productId)
  );

  saveCart(updatedCart);
  updateCartCountUI();
  return updatedCart;
}

function getCartCount() {
  return getCart().reduce(
    (sum, item) => sum + (Number(item.quantity) || 0),
    0
  );
}

function clearCart() {
  saveCart([]);
  updateCartCountUI();
}

function updateCartCountUI() {
  const badges = document.querySelectorAll(
    "[data-cart-count], #cart-count, .cart-count"
  );

  const count = String(getCartCount());

  badges.forEach(badge => {
    badge.textContent = count;
  });
}

document.addEventListener("DOMContentLoaded", updateCartCountUI);
