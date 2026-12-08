// Contact Page JavaScript
document.addEventListener('DOMContentLoaded', () => {
  // Initialize AOS
  if (typeof AOS !== 'undefined') {
    AOS.init({
      duration: 800,
      easing: 'ease-out-cubic',
      once: true,
      offset: 40,
    });
  }

  // Mobile menu toggle
  const mobileMenuBtn = document.getElementById('mobile-menu-btn');
  const mobileMenu = document.getElementById('mobile-menu');

  if (mobileMenuBtn && mobileMenu) {
    mobileMenuBtn.addEventListener('click', () => {
      mobileMenu.classList.toggle('hidden');
    });

    // Close mobile menu when clicking outside
    document.addEventListener('click', (e) => {
      if (!mobileMenu.contains(e.target) && !mobileMenuBtn.contains(e.target)) {
        mobileMenu.classList.add('hidden');
      }
    });
  }

  // Navbar elevation on scroll
  const header = document.querySelector('header');
  if (header) {
    const onScroll = () => {
      if (window.scrollY > 20) {
        header.classList.add('scrolled');
      } else {
        header.classList.remove('scrolled');
      }
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();
  }

  // FAQ Accordion Toggle
  const faqToggles = document.querySelectorAll('.faq-toggle');
  faqToggles.forEach((btn) => {
    btn.addEventListener('click', () => {
      const item = btn.closest('.faq-item');
      const answer = item.querySelector('.faq-answer');
      const icon = item.querySelector('.faq-icon');
      const isOpen = !answer.classList.contains('hidden');

      // Close other FAQs for clean single-accordion behavior
      document.querySelectorAll('.faq-item').forEach((other) => {
        const otherAnswer = other.querySelector('.faq-answer');
        const otherIcon = other.querySelector('.faq-icon');
        if (otherAnswer) otherAnswer.classList.add('hidden');
        if (otherIcon) otherIcon.style.transform = 'rotate(0deg)';
        other.classList.remove('active');
      });

      // Toggle current item
      if (!isOpen) {
        answer.classList.remove('hidden');
        if (icon) icon.style.transform = 'rotate(90deg)';
        item.classList.add('active');
      }
    });
  });

  // Contact Form Validation & Submission Handler
  const contactForm = document.getElementById('account-review-form');
  const formSuccess = document.getElementById('form-success-message');

  if (contactForm && formSuccess) {
    const fields = {
      fullname: {
        input: document.getElementById('contact-fullname'),
        error: document.getElementById('fullname-error'),
        validate: (val) => {
          if (!val || val.trim().length < 2) return 'Please enter your full name.';
          return '';
        }
      },
      email: {
        input: document.getElementById('contact-email'),
        error: document.getElementById('email-error'),
        validate: (val) => {
          if (!val || !val.trim()) return 'Business email is required.';
          const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
          if (!emailRegex.test(val.trim())) return 'Please enter a valid business email (e.g. sarah@yourbrand.com).';
          return '';
        }
      },
      phone: {
        input: document.getElementById('contact-phone'),
        error: document.getElementById('phone-error'),
        validate: (val) => {
          if (!val || !val.trim()) return 'Phone or WhatsApp number is required.';
          const digitsOnly = val.replace(/\D/g, '');
          if (digitsOnly.length < 7 || digitsOnly.length > 15) return 'Please enter a valid phone number with country/area code.';
          return '';
        }
      },
      company: {
        input: document.getElementById('contact-company'),
        error: document.getElementById('company-error'),
        validate: (val) => {
          if (!val || val.trim().length < 2) return 'Please enter your company or brand name.';
          return '';
        }
      },
      store_url: {
        input: document.getElementById('contact-store-url'),
        error: document.getElementById('store-url-error'),
        validate: (val) => {
          if (!val || !val.trim()) return 'Storefront or website URL is required.';
          const urlRegex = /^(https?:\/\/)?([a-zA-Z0-9-]+\.)+[a-zA-Z]{2,}(\/[^\s]*)?$/i;
          if (!urlRegex.test(val.trim())) return 'Please enter a valid URL (e.g. amazon.com/yourbrand or yourbrand.com).';
          return '';
        }
      }
    };

    // Helper: validate a single field
    const validateField = (key, showSuccess = true) => {
      const field = fields[key];
      if (!field || !field.input) return true;

      const errorMessage = field.validate(field.input.value);

      if (errorMessage) {
        field.input.classList.remove('is-valid');
        field.input.classList.add('is-invalid');
        if (field.error) {
          field.error.textContent = errorMessage;
          field.error.classList.remove('hidden');
        }
        return false;
      } else {
        field.input.classList.remove('is-invalid');
        if (showSuccess && field.input.value.trim().length > 0) {
          field.input.classList.add('is-valid');
        } else {
          field.input.classList.remove('is-valid');
        }
        if (field.error) {
          field.error.classList.add('hidden');
        }
        return true;
      }
    };

    // Attach real-time input and blur validation listeners
    Object.keys(fields).forEach((key) => {
      const field = fields[key];
      if (!field || !field.input) return;

      field.input.addEventListener('blur', () => {
        validateField(key);
      });

      field.input.addEventListener('input', () => {
        if (field.input.classList.contains('is-invalid')) {
          validateField(key);
        }
      });
    });

    // Form submission
    contactForm.addEventListener('submit', (e) => {
      e.preventDefault();

      let isFormValid = true;
      let firstInvalidInput = null;

      // Validate all fields
      Object.keys(fields).forEach((key) => {
        const isValid = validateField(key);
        if (!isValid) {
          isFormValid = false;
          if (!firstInvalidInput) {
            firstInvalidInput = fields[key].input;
          }
        }
      });

      if (!isFormValid) {
        if (firstInvalidInput) {
          firstInvalidInput.focus();
          firstInvalidInput.classList.add('shake');
          setTimeout(() => firstInvalidInput.classList.remove('shake'), 400);
        }
        return;
      }

      // If valid, submit directly to Web3Forms API
      const submitBtn = contactForm.querySelector('button[type="submit"]');
      const originalBtnHtml = submitBtn.innerHTML;
      submitBtn.disabled = true;
      submitBtn.innerHTML = `<span>Submitting Review Request...</span>`;

      const formErrorAlert = document.getElementById('form-error-alert');
      if (formErrorAlert) formErrorAlert.classList.add('hidden');

      const formData = new FormData(contactForm);

      fetch('https://api.web3forms.com/submit', {
        method: 'POST',
        body: formData
      })
      .then(async (response) => {
        const json = await response.json();
        if (response.status === 200 && json.success) {
          contactForm.reset();
          // Remove valid classes
          Object.keys(fields).forEach((key) => {
            if (fields[key].input) {
              fields[key].input.classList.remove('is-valid');
              fields[key].input.classList.remove('is-invalid');
            }
          });
          contactForm.classList.add('hidden');
          formSuccess.classList.remove('hidden');
          formSuccess.scrollIntoView({ behavior: 'smooth', block: 'center' });
        } else {
          console.error('Web3Forms Error:', json);
          if (formErrorAlert) {
            formErrorAlert.textContent = json.message || 'Submission could not be completed. Please try again or reach out directly.';
            formErrorAlert.classList.remove('hidden');
          }
          submitBtn.disabled = false;
          submitBtn.innerHTML = originalBtnHtml;
        }
      })
      .catch((error) => {
        console.error('Web3Forms Fetch Error:', error);
        if (formErrorAlert) {
          formErrorAlert.textContent = 'Network error encountered. Please check your internet connection or try again.';
          formErrorAlert.classList.remove('hidden');
        }
        submitBtn.disabled = false;
        submitBtn.innerHTML = originalBtnHtml;
      });
    });
  }

  // Contact Hero 3D Artwork Parallax
  const heroStage = document.getElementById('contact-hero-stage');
  const engine3d = document.getElementById('contact-3d-engine');

  if (heroStage && engine3d && window.innerWidth >= 1024) {
    heroStage.addEventListener('mousemove', (e) => {
      const rect = heroStage.getBoundingClientRect();
      const x = (e.clientX - rect.left) / rect.width - 0.5;
      const y = (e.clientY - rect.top) / rect.height - 0.5;
      engine3d.style.transform = `rotateY(${-5 + x * 9}deg) rotateX(${3 - y * 7}deg)`;
    });
    heroStage.addEventListener('mouseleave', () => {
      engine3d.style.transform = 'rotateY(-5deg) rotateX(3deg)';
    });
  }
});
