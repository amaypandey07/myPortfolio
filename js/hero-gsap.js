// ===========================================================
// hero-gsap.js
// GSAP timeline: staggered entrance for hero elements
// + subtle looping glow pulse on the background blob
// ===========================================================

document.addEventListener("DOMContentLoaded", () => {
  // Guard: if GSAP failed to load (e.g. offline), skip animation
  // instead of throwing an error that could break the whole page.
  if (typeof gsap === "undefined") {
    console.warn("GSAP not loaded — hero animation skipped.");
    return;
  }

  const heroElements = document.querySelectorAll("[data-hero-el]");
  const heroGlow = document.querySelector(".hero-bg-glow");

  // Set initial state before animating in (avoids flash of
  // fully-visible content before JS runs).
  gsap.set(heroElements, { opacity: 0, y: 40 });
  gsap.set(heroGlow, { opacity: 0, scale: 0.8 });

  const tl = gsap.timeline({
    defaults: { ease: "power3.out" },
  });

  tl.to(heroGlow, {
    opacity: 1,
    scale: 1,
    duration: 1.2,
  })
    .to(
      heroElements,
      {
        opacity: 1,
        y: 0,
        duration: 0.9,
        stagger: 0.15, // each element enters 0.15s after the previous
      },
      "-=0.8" // start slightly before the glow finishes (overlap)
    );

  // Subtle infinite glow pulse — runs after entrance completes
  gsap.to(heroGlow, {
    scale: 1.08,
    opacity: 0.85,
    duration: 3,
    ease: "sine.inOut",
    repeat: -1,
    yoyo: true,
    delay: 1.5,
  });
});
