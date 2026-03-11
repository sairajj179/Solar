/* ============================================================
   GreenCharge — Contact Form Validation
   ============================================================ */

document.addEventListener('DOMContentLoaded', function () {

  var form       = document.getElementById('contactForm');
  var messageDiv = document.getElementById('contactFormMessage');

  var nameInput  = document.getElementById('contactName');
  var emailInput = document.getElementById('contactEmail');
  var phoneInput = document.getElementById('contactPhone');
  var citySelect = document.getElementById('contactCity');
  var dateInput  = document.getElementById('contactDate');

  /**
   * Validate email address format.
   * @param {string} email
   * @returns {boolean}
   */
  function isValidEmail(email) {
    var pattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return pattern.test(email);
  }

  /**
   * Validate phone number (10 digits, optionally prefixed with +91 or 0).
   * @param {string} phone
   * @returns {boolean}
   */
  function isValidPhone(phone) {
    var cleaned = phone.replace(/[\s\-\(\)\+]/g, '');
    // Remove leading country code
    if (cleaned.startsWith('91') && cleaned.length === 12) {
      cleaned = cleaned.substring(2);
    }
    if (cleaned.startsWith('0') && cleaned.length === 11) {
      cleaned = cleaned.substring(1);
    }
    return /^\d{10}$/.test(cleaned);
  }

  /**
   * Validate that date is today or in the future.
   * @param {string} dateStr
   * @returns {boolean}
   */
  function isFutureDate(dateStr) {
    if (!dateStr) return false;
    var selected = new Date(dateStr);
    var today = new Date();
    today.setHours(0, 0, 0, 0);
    return selected >= today;
  }

  /**
   * Run validation on all form fields.
   * @returns {boolean}
   */
  function validateForm() {
    var valid = true;

    // Name
    if (!nameInput.value.trim()) {
      showFieldError(nameInput, 'Please enter your full name.');
      valid = false;
    } else {
      clearFieldError(nameInput);
    }

    // Email
    if (!isValidEmail(emailInput.value.trim())) {
      showFieldError(emailInput, 'Please enter a valid email address.');
      valid = false;
    } else {
      clearFieldError(emailInput);
    }

    // Phone
    if (!isValidPhone(phoneInput.value.trim())) {
      showFieldError(phoneInput, 'Please enter a valid 10-digit phone number.');
      valid = false;
    } else {
      clearFieldError(phoneInput);
    }

    // City
    if (!citySelect.value) {
      showFieldError(citySelect, 'Please select your city.');
      valid = false;
    } else {
      clearFieldError(citySelect);
    }

    // Date
    if (!isFutureDate(dateInput.value)) {
      showFieldError(dateInput, 'Please select a date today or in the future.');
      valid = false;
    } else {
      clearFieldError(dateInput);
    }

    return valid;
  }

  /* ----- Form Submission ----- */
  if (form) {
    form.addEventListener('submit', function (e) {
      e.preventDefault();

      // Hide previous message
      messageDiv.className = 'form-message';
      messageDiv.style.display = 'none';

      if (validateForm()) {
        // Show success (no backend)
        messageDiv.className = 'form-message success';
        messageDiv.style.display = 'block';
        messageDiv.innerHTML = '✓ <strong>Thank you!</strong> Your consultation request has been submitted successfully. Our team will contact you within 24 hours.';

        form.reset();

        // Scroll to message
        messageDiv.scrollIntoView({ behavior: 'smooth', block: 'center' });
      } else {
        messageDiv.className = 'form-message error-state';
        messageDiv.style.display = 'block';
        messageDiv.innerHTML = '⚠ Please correct the highlighted fields above and try again.';
      }
    });
  }

  /* ----- Live validation on blur ----- */
  if (nameInput) {
    nameInput.addEventListener('blur', function () {
      if (nameInput.value.trim()) clearFieldError(nameInput);
    });
  }
  if (emailInput) {
    emailInput.addEventListener('blur', function () {
      if (isValidEmail(emailInput.value.trim())) clearFieldError(emailInput);
    });
  }
  if (phoneInput) {
    phoneInput.addEventListener('blur', function () {
      if (isValidPhone(phoneInput.value.trim())) clearFieldError(phoneInput);
    });
  }
  if (citySelect) {
    citySelect.addEventListener('change', function () {
      if (citySelect.value) clearFieldError(citySelect);
    });
  }
  if (dateInput) {
    dateInput.addEventListener('change', function () {
      if (isFutureDate(dateInput.value)) clearFieldError(dateInput);
    });
  }

});
