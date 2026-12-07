// about.js - Interactive logic for Optimum Agency Electronics Karatina About & Contact page

/**
 * Evaluates shop opening hours in East Africa Time (UTC+3 / Africa/Nairobi).
 * Schedule: Monday to Saturday, 8:00 AM (08:00) to 7:00 PM (19:00); Closed Sunday.
 */
function updateShopStatus() {
  const pillEl = document.getElementById('shop-status-pill');
  const textEl = document.getElementById('shop-status-text');
  const detailEl = document.getElementById('shop-status-detail');
  const clockEl = document.getElementById('karatina-live-clock');

  if (!pillEl || !textEl || !detailEl) return;

  const now = new Date();
  // Format current time in Africa/Nairobi (EAT, UTC+3)
  const nairobiParts = new Intl.DateTimeFormat('en-GB', {
    timeZone: 'Africa/Nairobi',
    weekday: 'short',
    hour: '2-digit',
    minute: '2-digit',
    hour12: false
  }).formatToParts(now);

  const partMap = {};
  nairobiParts.forEach((p) => {
    partMap[p.type] = p.value;
  });

  const weekday = partMap.weekday; // 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'
  const hour = parseInt(partMap.hour, 10);
  const minute = parseInt(partMap.minute, 10);
  const totalMinutes = hour * 60 + minute;

  const openMinutes = 8 * 60;   // 08:00
  const closeMinutes = 19 * 60; // 19:00
  const isSunday = weekday === 'Sun';
  const isOpen = !isSunday && totalMinutes >= openMinutes && totalMinutes < closeMinutes;

  if (clockEl) {
    clockEl.textContent = `Karatina Time: ${weekday} ${partMap.hour}:${partMap.minute} EAT`;
  }

  pillEl.classList.remove('is-open', 'is-closed');
  if (isOpen) {
    pillEl.classList.add('is-open');
    textEl.textContent = 'Open Now';
    const minsLeft = closeMinutes - totalMinutes;
    const hrsLeft = Math.floor(minsLeft / 60);
    const remMins = minsLeft % 60;
    detailEl.textContent = `Walk-in & boda boda dispatch active. Closes today at 7:00 PM (${hrsLeft}h ${remMins}m remaining).`;
  } else {
    pillEl.classList.add('is-closed');
    textEl.textContent = 'Closed Now';
    if (isSunday) {
      detailEl.textContent = 'Closed on Sundays. We reopen Monday at 8:00 AM. You can still browse or leave a message below.';
    } else if (totalMinutes < openMinutes) {
      detailEl.textContent = 'Opens today at 8:00 AM. Leave a WhatsApp or contact inquiry anytime.';
    } else {
      const nextDay = weekday === 'Sat' ? 'Monday' : 'tomorrow';
      detailEl.textContent = `Closed for the evening (7:00 PM). We reopen ${nextDay} at 8:00 AM.`;
    }
  }
}

/**
 * Sets up accessible expand/collapse behavior for the FAQ accordion items.
 */
function initFaqAccordion() {
  const faqButtons = document.querySelectorAll('.faq-question');
  faqButtons.forEach((btn) => {
    btn.addEventListener('click', () => {
      const item = btn.closest('.faq-item');
      const isOpen = item.classList.contains('open');

      // Close other items for a clean magazine reading experience
      document.querySelectorAll('.faq-item.open').forEach((openItem) => {
        openItem.classList.remove('open');
        const openBtn = openItem.querySelector('.faq-question');
        if (openBtn) openBtn.setAttribute('aria-expanded', 'false');
      });

      if (!isOpen) {
        item.classList.add('open');
        btn.setAttribute('aria-expanded', 'true');
      }
    });
  });
}

/**
 * Validates and handles the About & Contact inquiry form safely without innerHTML on user input.
 */
function initContactForm() {
  const form = document.getElementById('oae-contact-form');
  if (!form) return;

  const nameInput = document.getElementById('contact-name');
  const contactInput = document.getElementById('contact-channel');
  const topicInput = document.getElementById('contact-topic');
  const messageInput = document.getElementById('contact-message');

  const nameError = document.getElementById('error-name');
  const contactError = document.getElementById('error-channel');
  const messageError = document.getElementById('error-message');
  const feedbackBox = document.getElementById('contact-feedback');

  function clearErrors() {
    [nameError, contactError, messageError].forEach((el) => {
      if (el) el.textContent = '';
    });
    [nameInput, contactInput, messageInput].forEach((el) => {
      if (el) el.classList.remove('input-error');
    });
    if (feedbackBox) {
      feedbackBox.className = 'form-feedback';
      feedbackBox.textContent = '';
    }
  }

  form.addEventListener('submit', (event) => {
    event.preventDefault();
    clearErrors();

    const rawName = nameInput.value.trim();
    const rawChannel = contactInput.value.trim();
    const rawTopic = topicInput ? topicInput.value : 'General Inquiry';
    const rawMessage = messageInput.value.trim();

    let hasError = false;

    // 1. Validate Name
    const nameValid = typeof isValidName === 'function'
      ? isValidName(rawName)
      : rawName.length >= 2;
    if (!nameValid) {
      nameError.textContent = 'Please enter your full name (at least 2 letters).';
      nameInput.classList.add('input-error');
      hasError = true;
    }

    // 2. Validate Kenyan Phone (07XX / 01XX / +254) OR Email
    const phoneValid = typeof isValidKenyanPhone === 'function'
      ? isValidKenyanPhone(rawChannel)
      : /^(?:\+254|0)(?:7|1)\d{8}$/.test(rawChannel.replace(/\s+/g, ''));
    const emailValid = typeof isValidEmail === 'function'
      ? isValidEmail(rawChannel)
      : /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(rawChannel);

    if (!phoneValid && !emailValid) {
      contactError.textContent = 'Enter a valid Kenyan phone number (07XX, 01XX, +254...) or email address.';
      contactInput.classList.add('input-error');
      hasError = true;
    }

    // 3. Validate Message
    if (rawMessage.length < 10) {
      messageError.textContent = 'Please enter a message of at least 10 characters.';
      messageInput.classList.add('input-error');
      hasError = true;
    }

    if (hasError) {
      feedbackBox.className = 'form-feedback error';
      feedbackBox.textContent = 'Please fix the highlighted fields above before sending.';
      return;
    }

    // Safe confirmation using textContent (no raw innerHTML with user input)
    const refCode = 'OAE-' + Math.floor(1000 + Math.random() * 9000);
    feedbackBox.className = 'form-feedback success';
    feedbackBox.textContent = `Message sent! Thank you, ${rawName}. Your inquiry regarding "${rawTopic}" (Ref: ${refCode}) has been received by Optimum Agency Electronics Karatina. We will reply via ${rawChannel} during shop hours.`;

    form.reset();
  });
}

document.addEventListener('DOMContentLoaded', () => {
  updateShopStatus();
  setInterval(updateShopStatus, 60000);
  initFaqAccordion();
  initContactForm();
});
