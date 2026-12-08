(function () {
    "use strict";

    function initPromotionManagement() {
        const homepageManagement = document.getElementById("homepageManagement");
        if (!homepageManagement || document.getElementById("promotionForm")) {
            return;
        }

        const panel = document.createElement("div");
        panel.className = "homepage-promotion-manager";
        panel.innerHTML = `
            <h3>Promotion Management</h3>
            <p>Create and manage offers displayed to customers.</p>

            <form id="promotionForm" class="promotion-form">
                <label for="promoName">Promotion name</label>
                <input id="promoName" required maxlength="80"
                    placeholder="e.g. December Laptop Sale">

                <label for="promoDescription">Description</label>
                <input id="promoDescription" maxlength="160"
                    placeholder="Short offer description">

                <label for="promoType">Promotion type</label>
                <select id="promoType" required>
                    <option value="percentage">Percentage discount</option>
                    <option value="fixed_discount">Fixed amount off</option>
                    <option value="fixed_price">Special fixed price</option>
                    <option value="buy_x_get_y_free">Buy X Get Y Free</option>
                </select>

                <div id="promoValueGroup">
                    <label for="promoValue" id="promoValueLabel">Discount percentage</label>
                    <input id="promoValue" type="number" min="0" step="0.01" value="10">
                </div>

                <div id="promoBuyGroup" hidden>
                    <label for="promoBuy">Quantity customer buys</label>
                    <input id="promoBuy" type="number" min="1" step="1" value="2">

                    <label for="promoFree">Free quantity</label>
                    <input id="promoFree" type="number" min="1" step="1" value="1">
                </div>

                <div class="promotion-product-selector">
                    <h4>Choose products for this promotion</h4>
                    <p class="promotion-product-help">Select one or more products.</p>
                    <div id="promoProductList"
                        class="homepage-featured-list promotion-product-list"
                        role="group" aria-label="Products included in promotion"></div>
                </div>

                <label for="promoStart">Start date (optional)</label>
                <input id="promoStart" type="date">

                <label for="promoEnd">Expiry date (optional)</label>
                <input id="promoEnd" type="date">

                <button type="submit" class="button button-primary promotion-create-btn">
                    Create Promotion
                </button>
                <p id="promotionFeedback" aria-live="polite"></p>
            </form>

            <hr>
            <h3>Existing Promotions</h3>
            <div id="promotionList"></div>
        `;

        homepageManagement.appendChild(panel);

        const form = document.getElementById("promotionForm");
        const typeInput = document.getElementById("promoType");
        const valueGroup = document.getElementById("promoValueGroup");
        const valueLabel = document.getElementById("promoValueLabel");
        const buyGroup = document.getElementById("promoBuyGroup");
        const productList = document.getElementById("promoProductList");
        const feedback = document.getElementById("promotionFeedback");
        const list = document.getElementById("promotionList");

        function loadProducts() {
            productList.replaceChildren();

            if (typeof getAllProducts !== "function") {
                productList.textContent = "Product inventory is unavailable.";
                return;
            }

            const products = getAllProducts();

            if (!products.length) {
                productList.textContent = "No products are available.";
                return;
            }

            products.forEach(product => {
                const option = document.createElement("button");
                option.type = "button";
                option.className = "homepage-featured-option promotion-product-option";
                option.dataset.productId = String(product.id);
                option.setAttribute("aria-pressed", "false");

                const indicator = document.createElement("span");
                indicator.className = "featured-selection-indicator";
                indicator.setAttribute("aria-hidden", "true");

                const name = document.createElement("span");
                name.className = "featured-product-name";
                name.textContent = product.name || product.title || `Product ${product.id}`;

                option.append(indicator, name);

                option.addEventListener("click", () => {
                    const selected = option.getAttribute("aria-pressed") === "true";
                    option.setAttribute("aria-pressed", String(!selected));
                    option.classList.toggle("is-selected", !selected);
                });

                productList.appendChild(option);
            });
        }

        function updateTypeFields() {
            const type = typeInput.value;
            const isBuyFree = type === "buy_x_get_y_free";

            valueGroup.hidden = isBuyFree;
            buyGroup.hidden = !isBuyFree;

            const labels = {
                percentage: "Discount percentage",
                fixed_discount: "Amount to deduct (KSh)",
                fixed_price: "Special selling price (KSh)"
            };

            valueLabel.textContent = labels[type] || "Value";
        }

        function renderPromotions() {
            const api = window.OptimumPromotions;

            if (!api) {
                list.textContent = "Promotion engine unavailable.";
                return;
            }

            const promotions = api.getPromotions();
            list.replaceChildren();

            if (!promotions.length) {
                list.textContent = "No promotions have been created yet.";
                return;
            }

            promotions.forEach(promotion => {
                const item = document.createElement("article");
                item.className = "promotion-item";

                const heading = document.createElement("h4");
                heading.textContent = promotion.name;

                const details = document.createElement("p");
                const productNames = (promotion.productIds || []).map(id => {
                    const product = getProductById(id);
                    return product ? product.name : "Unknown product";
                });

                let offer = "";

                if (promotion.type === "percentage") {
                    offer = promotion.value + "% off";
                } else if (promotion.type === "fixed_discount") {
                    offer = "KSh " + promotion.value + " off";
                } else if (promotion.type === "fixed_price") {
                    offer = "Special price: KSh " + promotion.value;
                } else {
                    offer = "Buy " + promotion.buyQuantity +
                        " get " + promotion.freeQuantity + " free";
                }

                details.textContent = offer + " · " +
                    (productNames.join(", ") || "No product selected");

                const isActive = api.isPromotionActive(promotion);

                const status = document.createElement("p");
                status.className = isActive
                    ? "promotion-status is-active"
                    : "promotion-status is-inactive";
                status.textContent = isActive
                    ? "Currently active"
                    : promotion.active ? "Scheduled or expired" : "Inactive";

                const toggle = document.createElement("button");
                toggle.type = "button";
                toggle.className = promotion.active
                    ? "button button-outline promotion-toggle-btn"
                    : "button button-primary promotion-toggle-btn";
                toggle.textContent = promotion.active ? "Deactivate" : "Activate";

                toggle.addEventListener("click", function () {
                    api.updatePromotion(promotion.id, {
                        active: !promotion.active
                    });
                    renderPromotions();
                });

                const remove = document.createElement("button");
                remove.type = "button";
                remove.className = "button promotion-delete-btn";
                remove.textContent = "Delete";

                remove.addEventListener("click", function () {
                    if (confirm("Delete this promotion?")) {
                        api.deletePromotion(promotion.id);
                        renderPromotions();
                    }
                });

                item.append(heading, details, status, toggle, remove);
                list.appendChild(item);
            });
        }

        typeInput.addEventListener("change", updateTypeFields);

        form.addEventListener("submit", function (event) {
            event.preventDefault();
            feedback.textContent = "";

            const type = typeInput.value;
            const productIds = Array.from(
                productList.querySelectorAll('.promotion-product-option[aria-pressed="true"]')
            ).map(option => option.dataset.productId);

            const start = document.getElementById("promoStart").value;
            const end = document.getElementById("promoEnd").value;

            if (!productIds.length) {
                feedback.textContent = "Select at least one product.";
                return;
            }

            if (start && end && end < start) {
                feedback.textContent = "Expiry date must be after the start date.";
                return;
            }

            const data = {
                name: document.getElementById("promoName").value,
                description: document.getElementById("promoDescription").value,
                type,
                value: Number(document.getElementById("promoValue").value),
                buyQuantity: Number(document.getElementById("promoBuy").value),
                freeQuantity: Number(document.getElementById("promoFree").value),
                productIds,
                startsAt: start ? new Date(start + "T00:00:00").toISOString() : "",
                endsAt: end ? new Date(end + "T23:59:59").toISOString() : "",
                active: true
            };

            const result = window.OptimumPromotions.createPromotion(data);

            if (!result) {
                feedback.textContent = "Could not create promotion. Check the entered values.";
                return;
            }

            feedback.textContent = "Promotion created successfully.";
            form.reset();
            updateTypeFields();
            renderPromotions();
        });

        loadProducts();
        updateTypeFields();
        renderPromotions();
    }

    document.addEventListener("DOMContentLoaded", function () {
        if (document.getElementById("homepageManagement")) {
            initPromotionManagement();
        } else {
            document.addEventListener(
                "oae:homepage-management-ready",
                initPromotionManagement,
                { once: true }
            );
        }
    });
})();
