/* No dependencies, scroll handlers, image sequences or persistent animation. */
(() => {
  'use strict';
  const preference = window.matchMedia('(prefers-reduced-motion: reduce)');
  let observer, firstFrame, secondFrame;
  const show = (element) => {
    element.dataset.abwReveal = 'shown';
    observer?.unobserve(element);
  };
  function clear() {
    observer?.disconnect();
    observer = undefined;
    cancelAnimationFrame(firstFrame);
    cancelAnimationFrame(secondFrame);
    document.querySelectorAll('[data-abw-reveal="waiting"]').forEach(show);
  }
  function start() {
    clear();
    const main = document.querySelector('main.home-page, main.company-page');
    if (!main || preference.matches || !('IntersectionObserver' in window) || document.hidden) return;
    const items = [];
    const collect = (selector, stagger = 0) => {
      main.querySelectorAll(selector).forEach((element, index) => {
        items.push(element);
        element.style.setProperty('--abw-delay', `${Math.min(index * stagger, 160)}ms`);
      });
    };
    // Actions stay immediately available; no word-by-word or repeated animation.
    collect('.hero-copy > .eyebrow, .hero-copy > h1, .hero-copy > .lede', 65);
    // The mark has its own CSS entrance when the homepage mounts.
    collect('.intro-heading, .intro-story', 70);
    collect('.standards-heading');
    collect('.standard-row', 55);
    collect('.pro-home-invitation');
    // Reveal the role group together, preserving each card's own hover transform.
    collect('.pro-home-roles');
    collect('.company-scene, .catalogue-link, .home-page .bottom-cta .wrap');
    collect('.founder-heading, .founder-photo, .founder-story', 60);
    collect('.company-journey h2, .company-journey li');
    try {
      observer = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            if (entry.isIntersecting) show(entry.target);
          });
        },
        { threshold: 0.08, rootMargin: '0px 0px -24px 0px' },
      );
      items.forEach((element) => {
        // Already-passed content stays visible on scroll restoration.
        if (element.getBoundingClientRect().bottom <= 0) show(element);
        else element.dataset.abwReveal = 'waiting';
      });
      firstFrame = requestAnimationFrame(() => {
        secondFrame = requestAnimationFrame(() => {
          items.forEach((element) => {
            if (element.isConnected && element.dataset.abwReveal === 'waiting') observer?.observe(element);
          });
        });
      });
    } catch {
      clear();
      items.forEach(show);
    }
  }
  document.addEventListener('focusin', (event) => {
    event.target.closest?.('[data-abw-reveal="waiting"]') &&
      show(event.target.closest('[data-abw-reveal="waiting"]'));
  });
  document.addEventListener('visibilitychange', () => {
    if (document.hidden) clear();
  });
  preference.addEventListener?.('change', () => {
    if (preference.matches) clear();
  });
  window.ABWPageMotion = { start };
})();
