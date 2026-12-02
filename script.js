'use strict';

/**
 * Initialise mobile navigation menu toggle and close-on-link-click behaviour.
 */
function initMobileNav() {
  const toggleBtn = document.querySelector('.nav-toggle');
  const nav = document.getElementById('site-nav');

  if (!toggleBtn || !nav) {
    return;
  }

  const closeNav = () => {
    nav.classList.remove('is-open');
    toggleBtn.setAttribute('aria-expanded', 'false');
  };

  toggleBtn.addEventListener('click', () => {
    const isOpen = nav.classList.toggle('is-open');
    toggleBtn.setAttribute('aria-expanded', String(isOpen));
  });

  nav.querySelectorAll('a').forEach((link) => {
    link.addEventListener('click', closeNav);
  });

  document.addEventListener('keydown', (event) => {
    if (event.key === 'Escape' && nav.classList.contains('is-open')) {
      closeNav();
      toggleBtn.focus();
    }
  });
}

/**
 * Keep FAQ accordion items tidy by collapsing sibling items when one opens.
 */
function initFaqAccordion() {
  const faqItems = document.querySelectorAll('.faq-item');

  faqItems.forEach((item) => {
    item.addEventListener('toggle', () => {
      if (!item.open) {
        return;
      }
      faqItems.forEach((other) => {
        if (other !== item && other.open) {
          other.open = false;
        }
      });
    });
  });
}

document.addEventListener('DOMContentLoaded', () => {
  initMobileNav();
  initFaqAccordion();
});
