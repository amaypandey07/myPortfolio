document.addEventListener("DOMContentLoaded", () => {
  if (typeof gsap === "undefined") {
    console.warn("GSAP not loaded — hero animation skipped.");
    return;
  }
  const heroElements = document.querySelectorAll("[data-hero-el]");
  const heroGlow = document.querySelector(".hero-bg-glow");

  gsap.set(heroElements, { opacity: 0, y: 40 });
  gsap.set(heroGlow, { opacity: 0, scale: 0.8 });

  const tl = gsap.timeline({ defaults: { ease: "power3.out" } });
  tl.to(heroGlow, { opacity: 1, scale: 1, duration: 1.2 })
    .to(heroElements, { opacity: 1, y: 0, duration: 0.9, stagger: 0.15 }, "-=0.8");

  gsap.to(heroGlow, {
    scale: 1.08, opacity: 0.85, duration: 3, ease: "sine.inOut",
    repeat: -1, yoyo: true, delay: 1.5,
  });
});
