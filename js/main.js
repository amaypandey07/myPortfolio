// ===========================================================
// main.js — Nav toggle, IntersectionObserver scroll-reveal
// Will be filled in Commit 8
// ===========================================================

// Auto-update footer year (avoids hardcoding a year that goes stale)
document.getElementById("year").textContent = new Date().getFullYear();

// ===========================================================
// SCROLL-REVEAL SYSTEM (IntersectionObserver)
// Targets every element with [data-reveal] and adds a
// "is-visible" class once it enters the viewport.
// ===========================================================
const revealElements = document.querySelectorAll("[data-reveal]");

const revealObserver = new IntersectionObserver(
  (entries, observer) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add("is-visible");
        // Stop observing once revealed — animation should not
        // replay every time the user scrolls back up and down.
        // This also frees up the browser from tracking it further.
        observer.unobserve(entry.target);
      }
    });
  },
  {
    threshold: 0.15, // fire when 15% of the element is visible
    rootMargin: "0px 0px -60px 0px", // trigger slightly before it's fully in view
  }
);

revealElements.forEach((el) => revealObserver.observe(el));

// ===========================================================
// NAVBAR: shrink + solidify background on scroll
// ===========================================================
const navbar = document.getElementById("main-navbar");

window.addEventListener("scroll", () => {
  if (window.scrollY > 40) {
    navbar.classList.add("navbar-scrolled");
  } else {
    navbar.classList.remove("navbar-scrolled");
  }
});

// ===========================================================
// NAVBAR: auto-close mobile menu after clicking a link
// (Bootstrap doesn't do this by default on single-page nav)
// ===========================================================
const navLinks = document.querySelectorAll("#navMenu .nav-link");
const navMenu = document.getElementById("navMenu");

navLinks.forEach((link) => {
  link.addEventListener("click", () => {
    if (navMenu.classList.contains("show")) {
      const bsCollapse = bootstrap.Collapse.getInstance(navMenu) || new bootstrap.Collapse(navMenu);
      bsCollapse.hide();
    }
  });
});
