
// --------------------------------------------------
// OPTIMUM AGENCY ELECTRONICS
// Product Catalogue
// Uses the shared inventory in products.js
// --------------------------------------------------

const ITEMS_PER_PAGE = 10;

let currentPage = 1;
let currentCategory = "all";
let currentSearch = "";

let allProducts = [];

const productContainer = document.getElementById("product-container");
const categoryContainer = document.getElementById("category-filters");
const searchInput = document.getElementById("searchInput");
const resultsCount = document.getElementById("results-count");
const emptyMessage = document.getElementById("empty-message");

const pageInfo = document.getElementById("page-info");
const previousButton = document.getElementById("prev-btn");
const nextButton = document.getElementById("next-btn");

// Show the checkout panel whenever the cart contains items.
function updateCatalogueCheckout() {
    const panel = document.getElementById("catalogue-checkout");
    const countLabel = document.getElementById("catalogue-cart-count");

    if (!panel || typeof getCartCount !== "function") {
        return;
    }

    const count = getCartCount();
    panel.hidden = count < 1;

    if (countLabel) {
        countLabel.textContent =
            count + (count === 1 ? " item in your cart" : " items in your cart");
    }
}

// Create a product card using safe DOM methods.
function createProductCard(product) {
    const card = document.createElement("article");
    card.className = "product-card";

    const image = document.createElement("img");
    image.src = product.image;
    image.alt = product.alt || product.name;
    image.loading = "lazy";

    // Hide an image if its file cannot be loaded.
    image.addEventListener("error", function () {
        image.hidden = true;
    });

    const info = document.createElement("div");
    info.className = "product-info";

    const name = document.createElement("h3");
    name.textContent = product.name;

    const description = document.createElement("p");
    description.className = "description";
    description.textContent = product.description || "Product details available on request.";

    const price = document.createElement("p");
    price.className = "price";

    const promotionResult =
        window.OptimumPromotions?.getBestPromotion(product, 1);

    if (promotionResult && promotionResult.discount > 0) {
        const discountedPrice = Math.max(
            0,
            Number(product.price) - promotionResult.discount
        );

        price.textContent =
            formatPrice(discountedPrice) +
            " (was " + formatPrice(product.price) + ")";

        price.classList.add("discounted-price");

        const offer = document.createElement("span");
        offer.className = "promotion-label";
        offer.textContent = promotionResult.promotion.name;
        info.appendChild(offer);
    } else {
        price.textContent = formatPrice(product.price);
    }

    const stock = document.createElement("p");
    stock.className = "stock";
    stock.textContent = product.stockStatus || "Availability unavailable";

    if (product.isLowStock) {
        stock.classList.add("low-stock");
    }

    const detailsLink = document.createElement("a");
    detailsLink.className = "view-details";
    detailsLink.href = `product.html?id=${encodeURIComponent(product.id)}`;
    detailsLink.textContent = "View Details";

    const addButton = document.createElement("button");
    addButton.type = "button";
    addButton.className = "catalogue-add-button";
    addButton.textContent = "Add to Cart";

    const feedback = document.createElement("p");
    feedback.className = "catalogue-add-feedback";
    feedback.setAttribute("aria-live", "polite");

    addButton.addEventListener("click", function () {
        if (typeof addToCart !== "function") {
            feedback.textContent = "Cart is currently unavailable.";
            return;
        }

        const added = addToCart(product.id, 1);

        if (!added) {
            feedback.textContent =
                product.isLowStock && !Number.isFinite(product.stockQuantity)
                    ? "Stock quantity has not been confirmed. Please contact the store."
                    : "This item could not be added. Check its available stock.";
            return;
        }

        feedback.textContent = "Added to cart.";
        updateCatalogueCheckout();
    });

    info.append(name, description, price, stock, detailsLink, addButton, feedback);
    card.append(image, info);

    return card;
}

// Generate category buttons from the actual inventory.
function renderCategoryButtons() {
    categoryContainer.replaceChildren();

    const allButton = createCategoryButton("all", "All Products");
    categoryContainer.appendChild(allButton);

    const categories = [
        ...new Set(allProducts.map(product => product.category))
    ].sort((a, b) => a.localeCompare(b));

    categories.forEach(category => {
        const button = createCategoryButton(
            category.toLowerCase(),
            category
        );

        categoryContainer.appendChild(button);
    });

    updateActiveCategoryButton();
}

function createCategoryButton(category, label) {
    const button = document.createElement("button");

    button.type = "button";
    button.textContent = label;
    button.dataset.category = category;

    button.addEventListener("click", function () {
        currentCategory = category;
        currentPage = 1;

        updateActiveCategoryButton();
        updateDisplay();
    });

    return button;
}

function updateActiveCategoryButton() {
    const buttons = categoryContainer.querySelectorAll("button");

    buttons.forEach(button => {
        const isActive = button.dataset.category === currentCategory;

        button.classList.toggle("active", isActive);
        button.setAttribute("aria-pressed", String(isActive));
    });
}

// Filter products by category and search text.
function getFilteredProducts() {
    return allProducts.filter(product => {
        const matchesCategory =
            currentCategory === "all" ||
            product.category.toLowerCase() === currentCategory;

        const searchableText = [
            product.name,
            product.category,
            product.description,
            product.stockStatus
        ].join(" ").toLowerCase();

        const matchesSearch = searchableText.includes(currentSearch);

        return matchesCategory && matchesSearch;
    });
}

// Render the current page of products.
function updateDisplay() {
    const filteredProducts = getFilteredProducts();

    const totalPages = Math.max(
        1,
        Math.ceil(filteredProducts.length / ITEMS_PER_PAGE)
    );

    currentPage = Math.min(currentPage, totalPages);

    const startIndex = (currentPage - 1) * ITEMS_PER_PAGE;
    const currentProducts = filteredProducts.slice(
        startIndex,
        startIndex + ITEMS_PER_PAGE
    );

    productContainer.replaceChildren();

    currentProducts.forEach(product => {
        productContainer.appendChild(createProductCard(product));
    });

    emptyMessage.hidden = filteredProducts.length !== 0;

    resultsCount.textContent =
        `${filteredProducts.length} product(s) found`;

    pageInfo.textContent = `Page ${currentPage} of ${totalPages}`;

    previousButton.disabled = currentPage === 1;
    nextButton.disabled = currentPage === totalPages;
}

// Change catalogue page.
function changePage(direction) {
    const totalPages = Math.max(
        1,
        Math.ceil(getFilteredProducts().length / ITEMS_PER_PAGE)
    );

    const nextPage = currentPage + direction;

    if (nextPage < 1 || nextPage > totalPages) {
        return;
    }

    currentPage = nextPage;
    updateDisplay();

    document.getElementById("inventory").scrollIntoView({
        behavior: "smooth"
    });
}

// Search products as the user types.
searchInput.addEventListener("input", function () {
    currentSearch = searchInput.value.trim().toLowerCase();
    currentPage = 1;

    updateDisplay();
});

// Pagination controls.
previousButton.addEventListener("click", function () {
    changePage(-1);
});

nextButton.addEventListener("click", function () {
    changePage(1);
});

// Initialise the catalogue.
function initialiseCatalogue() {
    if (
        typeof getAllProducts !== "function" ||
        typeof formatPrice !== "function"
    ) {
        productContainer.textContent =
            "The product catalogue could not be loaded. Please try again later.";
        return;
    }

    allProducts = getAllProducts();

    renderCategoryButtons();
    updateDisplay();
    updateCatalogueCheckout();
}

initialiseCatalogue();
