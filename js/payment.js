(function () {
    "use strict";

    const DELIVERY_FEE = 300;

    function getOrderDetails() {
        const cart = getCart();
        let subtotal = 0;
        let discount = 0;
        let itemCount = 0;

        cart.forEach(function (item) {
            const product = getProductById(item.id);
            const quantity = Number(item.quantity);

            if (!product || !Number.isSafeInteger(quantity) || quantity < 1) return;

            const price = Number(product.price);
            if (!Number.isFinite(price) || price < 0) return;

            subtotal += price * quantity;
            itemCount += quantity;

            const result = window.OptimumPromotions?.getBestPromotion(product, quantity);

            if (result && Number.isFinite(result.discount)) {
                discount += Math.min(price * quantity, Math.max(0, result.discount));
            }
        });

        return { subtotal, discount, itemCount };
    }

    document.addEventListener("DOMContentLoaded", function () {
        const form = document.getElementById("checkoutForm");
        const emptyMessage = document.getElementById("empty-checkout-message");
        const nameInput = document.getElementById("customerName");
        const emailInput = document.getElementById("customerEmail");
        const phoneInput = document.getElementById("customerPhone");
        const message = document.getElementById("paymentMessage");
        const submitButton = document.getElementById("confirmOrderButton");

        if (!form) return;

        function selectedValue(name) {
            const selected = form.querySelector(
                'input[name="' + name + '"]:checked'
            );
            return selected ? selected.value : "";
        }

        function updateSummary() {
            const order = getOrderDetails();
            const deliveryFee =
                selectedValue("delivery") === "boda" ? DELIVERY_FEE : 0;
            const discountedSubtotal = Math.max(0, order.subtotal - order.discount);
            const total = discountedSubtotal + deliveryFee;

            document.getElementById("summaryItemCount").textContent =
                String(order.itemCount);
            document.getElementById("subtotal").textContent =
                formatPrice(order.subtotal);

            let discountRow = document.getElementById("promotionDiscountRow");

            if (!discountRow) {
                discountRow = document.createElement("p");
                discountRow.id = "promotionDiscountRow";
                document.getElementById("subtotal").parentElement.after(discountRow);
            }

            discountRow.textContent = order.discount > 0
                ? "Promotion discount: -" + formatPrice(order.discount)
                : "Promotion discount: " + formatPrice(0);

            document.getElementById("deliveryFee").textContent =
                formatPrice(deliveryFee);
            document.getElementById("totalAmount").textContent =
                formatPrice(total);

            const hasItems = order.itemCount > 0;
            form.hidden = !hasItems;
            emptyMessage.hidden = hasItems;

            return { ...order, deliveryFee, total, hasItems };
        }

        form.querySelectorAll('input[name="delivery"]').forEach(function (input) {
            input.addEventListener("change", updateSummary);
        });

        updateSummary();

        form.addEventListener("submit", async function (event) {
            event.preventDefault();
            message.textContent = "";

            const order = updateSummary();

            if (!order.hasItems) {
                message.textContent = "Your cart is empty.";
                return;
            }

            const stockIssue = getCartStockIssue();

            if (stockIssue) {
                message.textContent = stockIssue;
                return;
            }

            const name = nameInput.value.trim();
            const email = emailInput.value.trim();
            const phone = phoneInput.value.trim();

            if (!isValidName(name)) {
                message.textContent = "Enter a valid full name.";
                nameInput.focus();
                return;
            }

            if (!isValidEmail(email)) {
                message.textContent = "Enter a valid email address.";
                emailInput.focus();
                return;
            }

            if (!isValidKenyanPhone(phone)) {
                message.textContent = "Enter a valid Kenyan phone number.";
                phoneInput.focus();
                return;
            }

            const paymentMethod = selectedValue("paymentMethod");

            if (paymentMethod !== "mpesa" && paymentMethod !== "card") {
                message.textContent = "Select a payment method.";
                return;
            }

            submitButton.disabled = true;
            submitButton.textContent = "Processing demo order...";

            try {
                if (paymentMethod === "mpesa") {
                    // Simulation only. No M-Pesa PIN is requested.
                    await simulateMpesaPush(phone, order.total);
                }

                // Card checkout is also simulated; no card data is collected.
                const reference = "OAE-" + Date.now().toString().slice(-8);

                clearCart();
                form.hidden = true;
                emptyMessage.hidden = true;

                message.textContent =
                    "Demo order confirmed. Reference: " + reference +
                    ". No real payment was processed.";
            } catch (error) {
                message.textContent =
                    "The demo payment could not be completed. Check your details and try again.";
            } finally {
                submitButton.disabled = false;
                submitButton.textContent = "Confirm Demo Order";
            }
        });
    });
})();
