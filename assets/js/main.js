/**
 * BEONZ Technologies (Pvt) Ltd — Interactive Behaviors
 */
(function () {
  'use strict';

  // 1. Sticky Header Scroll State
  const header = document.querySelector('.site-header');
  if (header) {
    const syncHeader = () => {
      header.classList.toggle('is-scrolled', window.scrollY > 18);
    };
    syncHeader();
    window.addEventListener('scroll', syncHeader, { passive: true });
  }

  // 2. Mobile Navigation Drawer
  const navToggle = document.querySelector('.nav-toggle');
  const mobileDrawer = document.querySelector('.mobile-drawer');

  if (navToggle && mobileDrawer) {
    const setMenuOpen = (isOpen) => {
      navToggle.setAttribute('aria-expanded', String(isOpen));
      mobileDrawer.classList.toggle('is-open', isOpen);
      mobileDrawer.setAttribute('aria-hidden', String(!isOpen));
      document.body.style.overflow = isOpen ? 'hidden' : '';
    };

    navToggle.addEventListener('click', () => {
      const expanded = navToggle.getAttribute('aria-expanded') === 'true';
      setMenuOpen(!expanded);
    });

    mobileDrawer.querySelectorAll('a').forEach((link) => {
      link.addEventListener('click', () => setMenuOpen(false));
    });

    document.addEventListener('keydown', (event) => {
      if (event.key === 'Escape' && mobileDrawer.classList.contains('is-open')) {
        setMenuOpen(false);
        navToggle.focus();
      }
    });
  }

  // 3. Scroll Reveal Animations
  const revealItems = document.querySelectorAll('[data-reveal]');
  if (revealItems.length > 0) {
    if ('IntersectionObserver' in window) {
      const observer = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            if (entry.isIntersecting) {
              entry.target.classList.add('is-visible');
              observer.unobserve(entry.target);
            }
          });
        },
        {
          threshold: 0.12,
          rootMargin: '0px 0px -40px 0px',
        }
      );

      revealItems.forEach((el) => observer.observe(el));
    } else {
      revealItems.forEach((el) => el.classList.add('is-visible'));
    }
  }

  // 4. Contact Form Handling
  const contactForm = document.getElementById('beonz-contact-form');
  const formStatus = document.getElementById('contact-form-status');

  if (contactForm && formStatus) {
    contactForm.addEventListener('submit', (event) => {
      event.preventDefault();

      if (!contactForm.checkValidity()) {
        contactForm.reportValidity();
        return;
      }

      const name = contactForm.querySelector('#full-name')?.value.trim() || 'there';
      const subject = contactForm.querySelector('#subject')?.value.trim() || 'your inquiry';

      formStatus.textContent =
        `Thank you, ${name}. Your message regarding "${subject}" has been recorded for review by BEONZ Technologies (Pvt) Ltd.`;
      formStatus.classList.add('is-visible');
      contactForm.reset();
    });
  }
})();
