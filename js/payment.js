
// 1. Find the checkout form
const checkoutForm = document.getElementById("checkoutForm");

// 2. Listen for the customer submitting the form
checkoutForm.addEventListener("submit", function(event) {

    // 3. Stop the page from reloading
    event.preventDefault();

    // 4. Get the customer's name
    const fullName = checkoutForm.querySelector(
        'input[type="text"]'
    ).value.trim();

    // Get the customer's email
const email = checkoutForm.querySelector(
    'input[type="email"]'
).value.trim();

// Get the customer's phone number
const phone = checkoutForm.querySelector(
    'input[type="tel"]'
).value.trim();

    // 5. Get the selected delivery method
    const delivery = checkoutForm.querySelector(
        'input[name="delivery"]:checked'
    );

    // 6. Get the selected payment method
    const payment = checkoutForm.querySelector(
        'input[name="payment"]:checked'
    );
    // Check whether the email address is valid
const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

if (!emailPattern.test(email)) {
    alert("Please enter a valid email address.");
    return;
}

// Check whether the phone number is valid
const phonePattern = /^(?:\+254|0)(?:7|1)\d{8}$/;

if (!phonePattern.test(phone)) {
    alert("Please enter a valid Kenyan phone number.");
    return;
}

    // 7. Check whether information is missing
    if (!fullName || !delivery || !payment) {
        alert("Please complete all required information.");
        return;
    }

    // 8. Display a confirmation message
    alert(
        "Thank you, " + fullName +
        "! Your order has been received.\n" +
        "Delivery: " + delivery.value +
        "\nPayment: " + payment.value +
        "\nThis is a demonstration. No real payment was made."
    );

});

// 1. Get the delivery options
const deliveryOptions = document.querySelectorAll(
    'input[name="delivery"]'
);

// 2. Set the product subtotal
let subtotal = 45000;

// 3. Create the calculation function
function calculateTotal() {

    // Find the selected delivery method
    const selectedDelivery = document.querySelector(
        'input[name="delivery"]:checked'
    );

    // Start with zero delivery fee
    let deliveryFee = 0;

    // Check if the customer selected boda boda
    if (selectedDelivery && selectedDelivery.value === "boda") {
        deliveryFee = 300;
    }

    // Calculate the total
    let total = subtotal + deliveryFee;

    // Display the amounts on the webpage
    document.getElementById("subtotal").textContent =
        "KSh " + subtotal;

    document.getElementById("deliveryFee").textContent =
        "KSh " + deliveryFee;

    document.getElementById("totalAmount").textContent =
        "KSh " + total;
}

// 4. Listen for changes in delivery selection
deliveryOptions.forEach(function(option) {
    option.addEventListener("change", calculateTotal);
});

// 5. Display the initial calculation
calculateTotal();
// Get the payment options
const paymentOptions = document.querySelectorAll(
    'input[name="payment"]'
);

// Get the message area
const paymentMessage = document.getElementById("paymentMessage");

// Display payment instructions
function showPaymentMessage() {

    const selectedPayment = document.querySelector(
        'input[name="payment"]:checked'
    );

    if (!selectedPayment) {
        paymentMessage.textContent = "";
        return;
    }

    if (selectedPayment.value === "mpesa") {
        paymentMessage.textContent =
            "M-Pesa selected. This is a demonstration. No real payment will be made.";
    } else if (selectedPayment.value === "card") {
        paymentMessage.textContent =
            "Card Payment selected. This is a demonstration. No real card details are required.";
    }
}

// Listen for payment selection
paymentOptions.forEach(function(option) {
    option.addEventListener("change", showPaymentMessage);
});

