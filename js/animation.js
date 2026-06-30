window.addEventListener("load", () => {
  console.log("GSAP Loaded");

  gsap.from(".hero-left", {
    opacity: 0,
    x: -80,
    duration: 1,
  });

  gsap.from(".glass-card", {
    opacity: 0,
    x: 80,
    duration: 1,
  });
});
