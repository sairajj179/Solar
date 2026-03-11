/* ============================================================
   GreenCharge — Shared JavaScript (Navigation & Utilities)
   ============================================================ */

document.addEventListener('DOMContentLoaded', function () {

  /* ----- Mobile Navigation Toggle ----- */
  const hamburger = document.getElementById('hamburger');
  const navbar    = document.getElementById('navbar');
  const navOverlay = document.getElementById('navOverlay');

  if (hamburger && navbar) {
    hamburger.addEventListener('click', function () {
      navbar.classList.toggle('nav-open');
    });

    // Close on overlay click
    if (navOverlay) {
      navOverlay.addEventListener('click', function () {
        navbar.classList.remove('nav-open');
      });
    }

    // Close on nav link click (mobile UX)
    const navLinks = document.querySelectorAll('.nav-links a');
    navLinks.forEach(function (link) {
      link.addEventListener('click', function () {
        navbar.classList.remove('nav-open');
      });
    });
  }

  /* ----- Active Nav Link Highlight ----- */
  const currentPage = window.location.pathname.split('/').pop() || 'index.html';
  const allNavLinks = document.querySelectorAll('.nav-links a');
  allNavLinks.forEach(function (link) {
    const href = link.getAttribute('href');
    if (href === currentPage) {
      link.classList.add('active');
    }
  });

  /* ----- Scroll-triggered fade-in animations ----- */
  const animatedElements = document.querySelectorAll('.animate-on-scroll');

  if (animatedElements.length > 0 && 'IntersectionObserver' in window) {
    const observer = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          entry.target.classList.add('animate-fadeInUp');
          observer.unobserve(entry.target);
        }
      });
    }, {
      threshold: 0.15,
      rootMargin: '0px 0px -40px 0px'
    });

    animatedElements.forEach(function (el) {
      observer.observe(el);
    });
  }

});


/* ----- Utility Functions ----- */

/**
 * Format a number as Indian Rupee currency string.
 * @param {number} amount
 * @returns {string}
 */
function formatCurrency(amount) {
  if (typeof amount !== 'number' || isNaN(amount)) return '₹0';
  return '₹' + amount.toLocaleString('en-IN', {
    maximumFractionDigits: 0
  });
}

/**
 * Validate that a value is a positive number.
 * @param {*} value
 * @returns {boolean}
 */
function isValidPositiveNumber(value) {
  var num = parseFloat(value);
  return !isNaN(num) && num > 0;
}

/**
 * Show an error message for a form field.
 * @param {HTMLElement} input
 * @param {string} message
 */
function showFieldError(input, message) {
  input.classList.add('error');
  input.classList.remove('success');
  var errorEl = input.parentElement.querySelector('.error-msg');
  if (errorEl) {
    errorEl.textContent = message;
    errorEl.classList.add('visible');
  }
}

/**
 * Clear error state for a form field.
 * @param {HTMLElement} input
 */
function clearFieldError(input) {
  input.classList.remove('error');
  var errorEl = input.parentElement.querySelector('.error-msg');
  if (errorEl) {
    errorEl.classList.remove('visible');
  }
}
