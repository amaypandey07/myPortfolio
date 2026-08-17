// Auto-update footer year
document.getElementById("year").textContent = new Date().getFullYear();

// Scroll-reveal via IntersectionObserver
const revealElements = document.querySelectorAll("[data-reveal]");
const revealObserver = new IntersectionObserver(
  (entries, observer) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add("is-visible");
        observer.unobserve(entry.target);
      }
    });
  },
  { threshold: 0.15, rootMargin: "0px 0px -60px 0px" }
);
revealElements.forEach((el) => revealObserver.observe(el));

// Navbar scroll state
const navbar = document.getElementById("main-navbar");
window.addEventListener("scroll", () => {
  if (window.scrollY > 40) {
    navbar.classList.add("navbar-scrolled");
  } else {
    navbar.classList.remove("navbar-scrolled");
  }
});

// Auto-close mobile nav on link click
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
