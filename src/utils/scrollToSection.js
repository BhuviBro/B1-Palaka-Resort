import { ScrollTrigger } from 'gsap/ScrollTrigger';

/**
 * Universal smooth scrolling helper compatible with Lenis and GSAP ScrollTrigger pinned sections.
 * 
 * @param {string} targetIdOrHref - e.g. '#gallery', '#about', '#enquiry', '#rooms'
 * @param {number} offset - Pixel offset (defaults to -72 for sticky navbar)
 */
export function scrollToSection(targetIdOrHref, offset = -72) {
  if (!targetIdOrHref) return;

  const selector = targetIdOrHref.startsWith('#')
    ? targetIdOrHref
    : `#${targetIdOrHref}`;

  // Scroll to top
  if (selector === '#' || selector === '#top') {
    if (window.__lenis) {
      window.__lenis.scrollTo(0, { duration: 1.2 });
    } else {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
    if (window.history && window.history.pushState) {
      window.history.pushState(null, '', window.location.pathname);
    }
    return;
  }

  const target = document.querySelector(selector);
  if (!target) return;

  // Refresh ScrollTrigger so all pin spacer heights are completely up to date
  ScrollTrigger.refresh();

  // Find if this target or its children have an active GSAP ScrollTrigger with pinning
  const triggers = ScrollTrigger.getAll();
  const pinnedTrigger = triggers.find(
    (t) => (t.trigger === target || target.contains(t.trigger)) && t.pin
  );

  let targetScrollY;
  if (pinnedTrigger && typeof pinnedTrigger.start === 'number') {
    // If it's a pinned section (e.g. Gallery, Highlights, Rooms), scroll directly to where it pins!
    targetScrollY = pinnedTrigger.start;
  } else {
    // Standard unpinned section: calculate offset from viewport top + sticky navbar allowance
    targetScrollY = target.getBoundingClientRect().top + window.pageYOffset + offset;
  }

  // Smooth scroll via Lenis or native smooth window.scrollTo
  if (window.__lenis) {
    window.__lenis.scrollTo(targetScrollY, { duration: 1.2 });
  } else {
    window.scrollTo({ top: targetScrollY, behavior: 'smooth' });
  }

  // Update browser URL hash cleanly without trigger an instant browser jump
  if (window.history && window.history.pushState) {
    window.history.pushState(null, '', selector);
  }
}
