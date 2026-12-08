(function (global) {
    "use strict";

    const PROMOTIONS_KEY = "oae_promotions_v1";

    function getPromotions() {
        try {
            const saved = localStorage.getItem(PROMOTIONS_KEY);
            const promotions = saved ? JSON.parse(saved) : [];
            return Array.isArray(promotions) ? promotions : [];
        } catch (error) {
            console.error("Could not load promotions:", error);
            return [];
        }
    }

    function savePromotions(promotions) {
        if (!Array.isArray(promotions)) return false;

        try {
            localStorage.setItem(PROMOTIONS_KEY, JSON.stringify(promotions));

            // Notify any page components that promotion data has changed.
            if (typeof global.dispatchEvent === "function" &&
                typeof global.CustomEvent === "function") {
                global.dispatchEvent(new global.CustomEvent("oae:promotions-updated"));
            }

            return true;
        } catch (error) {
            console.error("Could not save promotions:", error);
            return false;
        }
    }

    function isPromotionActive(promotion) {
        if (!promotion || promotion.active !== true) return false;

        const now = new Date();

        if (promotion.startsAt && now < new Date(promotion.startsAt)) {
            return false;
        }

        if (promotion.endsAt && now > new Date(promotion.endsAt)) {
            return false;
        }

        return true;
    }

    function appliesToProduct(promotion, product) {
        if (!promotion || !product) return false;

        const productIds = Array.isArray(promotion.productIds)
            ? promotion.productIds.map(String)
            : [];

        const categories = Array.isArray(promotion.categories)
            ? promotion.categories.map(value => value.toLowerCase())
            : [];

        const hasProductRules = productIds.length > 0 || categories.length > 0;

        if (!hasProductRules) return false;

        return productIds.includes(String(product.id)) ||
            categories.includes(String(product.category || "").toLowerCase());
    }

    function getProductPromotions(product) {
        return getPromotions().filter(promotion =>
            isPromotionActive(promotion) &&
            appliesToProduct(promotion, product)
        );
    }

    function calculatePromotionDiscount(promotion, price, quantity) {
        if (!Number.isFinite(price) || price < 0 || quantity < 1) {
            return 0;
        }

        switch (promotion.type) {
            case "percentage": {
                const percentage = Number(promotion.value);

                if (!Number.isFinite(percentage) || percentage <= 0) return 0;

                return price * quantity * Math.min(percentage, 100) / 100;
            }

            case "fixed_discount": {
                const discount = Number(promotion.value);

                if (!Number.isFinite(discount) || discount <= 0) return 0;

                return Math.min(discount, price) * quantity;
            }

            case "fixed_price": {
                const fixedPrice = Number(promotion.value);

                if (!Number.isFinite(fixedPrice) || fixedPrice < 0) return 0;

                return Math.max(0, price - fixedPrice) * quantity;
            }

            case "buy_x_get_y_free": {
                const buy = Number(promotion.buyQuantity);
                const free = Number(promotion.freeQuantity);

                if (
                    !Number.isSafeInteger(buy) || buy < 1 ||
                    !Number.isSafeInteger(free) || free < 1
                ) {
                    return 0;
                }

                const freeUnits = Math.floor(quantity / (buy + free)) * free;

                return freeUnits * price;
            }

            default:
                return 0;
        }
    }

    function getBestPromotion(product, quantity = 1) {
        const price = Number(product && product.price);

        if (!Number.isFinite(price) || price < 0) {
            return { promotion: null, discount: 0 };
        }

        let best = { promotion: null, discount: 0 };

        getProductPromotions(product).forEach(promotion => {
            const discount = calculatePromotionDiscount(
                promotion,
                price,
                quantity
            );

            if (discount > best.discount) {
                best = { promotion, discount };
            }
        });

        return best;
    }

    function getDiscountedPrice(product) {
        const result = getBestPromotion(product, 1);

        return Math.max(0, Number(product.price) - result.discount);
    }

    function createPromotion(data) {
        if (!data || typeof data !== "object") return false;

        const allowedTypes = [
            "percentage",
            "fixed_discount",
            "fixed_price",
            "buy_x_get_y_free"
        ];

        if (!allowedTypes.includes(data.type)) return false;

        const promotion = {
            id: "PROMO-" + Date.now(),
            name: String(data.name || "").trim(),
            description: String(data.description || "").trim(),
            type: data.type,
            value: Number(data.value) || 0,
            buyQuantity: Number(data.buyQuantity) || 0,
            freeQuantity: Number(data.freeQuantity) || 0,
            productIds: Array.isArray(data.productIds)
                ? data.productIds.map(String)
                : [],
            categories: Array.isArray(data.categories)
                ? data.categories.map(String)
                : [],
            startsAt: data.startsAt || "",
            endsAt: data.endsAt || "",
            active: data.active === true,
            createdAt: new Date().toISOString()
        };

        if (!promotion.name) return false;
        if (!promotion.productIds.length && !promotion.categories.length) {
            return false;
        }

        if (
            promotion.type === "percentage" &&
            (promotion.value <= 0 || promotion.value > 100)
        ) {
            return false;
        }

        if (
            ["fixed_discount", "fixed_price"].includes(promotion.type) &&
            promotion.value < 0
        ) {
            return false;
        }

        if (
            promotion.type === "buy_x_get_y_free" &&
            (
                !Number.isSafeInteger(promotion.buyQuantity) ||
                promotion.buyQuantity < 1 ||
                !Number.isSafeInteger(promotion.freeQuantity) ||
                promotion.freeQuantity < 1
            )
        ) {
            return false;
        }

        const promotions = getPromotions();
        promotions.push(promotion);

        return savePromotions(promotions) ? promotion : false;
    }

    function updatePromotion(id, changes) {
        const promotions = getPromotions();
        const index = promotions.findIndex(item => item.id === id);

        if (index === -1 || !changes || typeof changes !== "object") {
            return false;
        }

        promotions[index] = {
            ...promotions[index],
            ...changes,
            id: promotions[index].id
        };

        return savePromotions(promotions);
    }

    function deletePromotion(id) {
        const promotions = getPromotions();
        const updated = promotions.filter(item => item.id !== id);

        if (updated.length === promotions.length) return false;

        return savePromotions(updated);
    }

    const api = {
        getPromotions,
        savePromotions,
        isPromotionActive,
        appliesToProduct,
        getProductPromotions,
        calculatePromotionDiscount,
        getBestPromotion,
        getDiscountedPrice,
        createPromotion,
        updatePromotion,
        deletePromotion
    };


    function updateHomepagePromotionDisplay() {
        if (typeof document === "undefined") return;

        const activePromotions = getPromotions().filter(isPromotionActive);
        const hasActivePromotion = activePromotions.length > 0;

        const badge = document.querySelector(".hero__tag");
        const eyebrow = document.querySelector(".hero__eyebrow");

        if (badge) {
            badge.hidden = !hasActivePromotion;

            if (hasActivePromotion) {
                const promotion = activePromotions[0];
                const spans = badge.querySelectorAll("span");

                let top = "Special offer";
                let value = "Save";
                let bottom = "on selected products";

                if (promotion.type === "percentage") {
                    top = "Save up to";
                    value = Number(promotion.value) + "%";
                } else if (promotion.type === "fixed_discount") {
                    top = "Save";
                    value = "KSh " + Number(promotion.value).toLocaleString("en-KE");
                } else if (promotion.type === "fixed_price") {
                    top = "Special price";
                    value = "KSh " + Number(promotion.value).toLocaleString("en-KE");
                } else if (promotion.type === "buy_x_get_y_free") {
                    top = "Buy " + promotion.buyQuantity;
                    value = "Get " + promotion.freeQuantity + " free";
                }

                if (spans[0]) spans[0].textContent = top;
                if (spans[1]) spans[1].textContent = value;
                if (spans[2]) spans[2].textContent = bottom;

                badge.setAttribute("aria-label", promotion.name);
            }
        }

        if (eyebrow) {
            eyebrow.hidden = !hasActivePromotion;
            if (hasActivePromotion) {
                eyebrow.textContent = "Current promotions";
            }
        }
    }

    if (typeof document !== "undefined") {
        const runHomepageSync = () => updateHomepagePromotionDisplay();

        if (document.readyState === "loading") {
            document.addEventListener("DOMContentLoaded", runHomepageSync, { once: true });
        } else {
            runHomepageSync();
        }

        global.addEventListener("oae:promotions-updated", runHomepageSync);
        global.addEventListener("storage", event => {
            if (event.key === PROMOTIONS_KEY) runHomepageSync();
        });
    }

    global.OptimumPromotions = api;

    if (typeof module !== "undefined" && module.exports) {
        module.exports = api;
    }
})(typeof window !== "undefined" ? window : globalThis);
