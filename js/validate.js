// validate.js - owner: Security and Validation Specialist
// Optimum Agency Electronics Karatina
// Checks form input, cleans text, and simulates payments.
// NOTE: This is a SIMULATION. No real money or card data is processed or stored.

// ---------- 1. Cleaning text ----------

// Makes text safe to show on a page by turning risky characters into harmless ones.
// Example: cleanInput("<b>Hi</b>") gives "&lt;b&gt;Hi&lt;/b&gt;"
function cleanInput(text) {
  return String(text ?? "")
    .trim()
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
}

// ---------- 2. Checks (all return true or false) ----------

// Name: 2 to 60 characters, letters, spaces, dots, apostrophes and hyphens.
function isValidName(name) {
  return /^[A-Za-z][A-Za-z .'-]{1,59}$/.test(String(name ?? "").trim());
}

// Kenyan phone: 07XXXXXXXX, 01XXXXXXXX, +2547XXXXXXXX, +2541XXXXXXXX or 2547/2541 forms.
function isValidKenyanPhone(phone) {
  const p = String(phone ?? "").replace(/[\s-]/g, "");
  return /^(?:\+?254|0)(?:7\d{8}|1\d{8})$/.test(p);
}

// Turns any valid Kenyan phone into the 254XXXXXXXXX form that M-Pesa uses.
// Returns an empty string if the phone is not valid.
function normalizePhone(phone) {
  if (!isValidKenyanPhone(phone)) return "";
  const p = String(phone).replace(/[\s-]/g, "").replace(/^\+/, "");
  return p.startsWith("0") ? "254" + p.slice(1) : p;
}

// Email: something@something.something, at most 254 characters.
function isValidEmail(email) {
  const e = String(email ?? "").trim();
  return e.length <= 254 && /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(e);
}

// Card number: 13 to 19 digits that pass the Luhn check.
function isValidCardNumber(number) {
  const digits = String(number ?? "").replace(/[\s-]/g, "");
  if (!/^\d{13,19}$/.test(digits)) return false;
  let sum = 0;
  let double = false;
  for (let i = digits.length - 1; i >= 0; i--) {
    let d = Number(digits[i]);
    if (double) { d *= 2; if (d > 9) d -= 9; }
    sum += d;
    double = !double;
  }
  return sum % 10 === 0;
}

// Expiry: format MM/YY, month 01-12, and not already past (valid to the end of that month).
function isValidExpiry(value, now = new Date()) {
  const m = /^(\d{2})\/(\d{2})$/.exec(String(value ?? "").trim());
  if (!m) return false;
  const month = Number(m[1]);
  const year = 2000 + Number(m[2]);
  if (month < 1 || month > 12) return false;
  const endOfMonth = new Date(year, month, 0, 23, 59, 59);
  return endOfMonth >= now;
}

// CVV: 3 or 4 digits.
function isValidCVV(cvv) {
  return /^\d{3,4}$/.test(String(cvv ?? "").trim());
}

// Shows only the last 4 digits, e.g. "**** **** **** 4242".
function maskCard(number) {
  const digits = String(number ?? "").replace(/\D/g, "");
  return "**** **** **** " + digits.slice(-4);
}

// ---------- 3. Showing errors (uses textContent, never innerHTML) ----------

// Puts an error message under a field. Pass an empty message to clear it.
function setFieldError(input, message) {
  let box = input.parentElement.querySelector(".field-error");
  if (!box) {
    box = document.createElement("small");
    box.className = "field-error";
    box.setAttribute("role", "alert");
    input.insertAdjacentElement("afterend", box);
  }
  box.textContent = message || "";
  input.setAttribute("aria-invalid", message ? "true" : "false");
}

// ---------- 4. Simulated payments ----------

const wait = ms => new Promise(resolve => setTimeout(resolve, ms));
const makeRef = prefix => prefix + Math.random().toString(36).slice(2, 10).toUpperCase();

// Pretends to send an M-Pesa prompt to the customer's phone.
// Returns { success, message, reference }.
async function simulateMpesaPush(phone, amount) {
  if (!isValidKenyanPhone(phone)) return { success: false, message: "Enter a valid Safaricom phone number." };
  if (!(Number(amount) > 0)) return { success: false, message: "The amount must be more than zero." };
  await wait(2000); // pretend the customer is entering their PIN
  return { success: true, message: "Payment received (simulation).", reference: makeRef("MP") };
}

// Pretends to charge a card. The card number is checked and then forgotten:
// only the last 4 digits are returned. Nothing is stored anywhere.
// Test cards: 4242 4242 4242 4242 succeeds; 4000 0000 0000 0002 is declined.
async function simulateCardPayment(details) {
  const { number, expiry, cvv } = details || {};
  if (!isValidCardNumber(number)) return { success: false, message: "The card number is not valid." };
  if (!isValidExpiry(expiry)) return { success: false, message: "The expiry date is not valid." };
  if (!isValidCVV(cvv)) return { success: false, message: "The CVV is not valid." };
  await wait(1500);
  const digits = String(number).replace(/\D/g, "");
  if (digits === "4000000000000002") return { success: false, message: "Card declined (simulation)." };
  return { success: true, message: "Payment received (simulation).", reference: makeRef("CD"), last4: digits.slice(-4) };
}

// Lets Node load this file for testing; ignored in the browser.
if (typeof module !== "undefined") {
  module.exports = { cleanInput, isValidName, isValidKenyanPhone, normalizePhone, isValidEmail, isValidCardNumber, isValidExpiry, isValidCVV, maskCard, simulateMpesaPush, simulateCardPayment };
}
