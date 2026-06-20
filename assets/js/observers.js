/**
 * ═══════════════════════════════════════════════════════════════
 * NEX.AI — Intersection Observer Animation Engine
 * ═══════════════════════════════════════════════════════════════
 *
 * Lightweight scroll-reveal engine.
 * Scans for elements with [data-animate="fade-up"] and transitions
 * them from opacity:0 + translateY(10px) → opacity:1 + translateY(0)
 * when they enter the viewport.
 *
 * Optional attributes:
 *   data-delay="<ms>"   — stagger delay in milliseconds (default: 0)
 *
 * Uses transform-gpu compositing and cleans up will-change after
 * animation completes to free GPU memory.
 * ═══════════════════════════════════════════════════════════════
 */

;(function () {
  'use strict';

  /** @type {IntersectionObserverInit} */
  const IO_OPTIONS = {
    root: null,
    rootMargin: '0px 0px -40px 0px', // trigger slightly before bottom edge
    threshold: 0.08,
  };

  /**
   * Callback fired for each observed entry.
   * Adds the `.is-visible` class to trigger the CSS transition,
   * then unobserves the element (fire-once).
   *
   * @param {IntersectionObserverEntry[]} entries
   * @param {IntersectionObserver} observer
   */
  function handleIntersect(entries, observer) {
    entries.forEach(function (entry) {
      if (!entry.isIntersecting) return;

      var el = entry.target;
      var delay = parseInt(el.getAttribute('data-delay'), 10) || 0;

      // Apply will-change hint just before animating
      el.style.willChange = 'transform, opacity';

      setTimeout(function () {
        el.classList.add('is-visible');

        // Clean up will-change after transition ends to free GPU memory
        el.addEventListener(
          'transitionend',
          function onEnd() {
            el.style.willChange = 'auto';
            el.removeEventListener('transitionend', onEnd);
          },
          { once: true }
        );
      }, delay);

      observer.unobserve(el);
    });
  }

  /**
   * Initialize observer on DOMContentLoaded.
   */
  function init() {
    // Bail out if IntersectionObserver is not supported (old browsers)
    if (!('IntersectionObserver' in window)) {
      // Fallback: make everything visible immediately
      var fallbacks = document.querySelectorAll('[data-animate]');
      for (var i = 0; i < fallbacks.length; i++) {
        fallbacks[i].classList.add('is-visible');
      }
      return;
    }

    var observer = new IntersectionObserver(handleIntersect, IO_OPTIONS);
    var targets = document.querySelectorAll('[data-animate="fade-up"]');

    targets.forEach(function (el) {
      observer.observe(el);
    });
  }

  // Boot
  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
