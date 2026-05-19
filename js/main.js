(function initMain() {
  document.getElementById("year").textContent = new Date().getFullYear();

  /* Service card border trace angle via JS for broader support */
  document.querySelectorAll("[data-border-trace]").forEach((card) => {
    card.addEventListener("mouseenter", () => {
      let angle = 0;
      const spin = setInterval(() => {
        if (!card.matches(":hover")) {
          clearInterval(spin);
          return;
        }
        angle = (angle + 4) % 360;
        card.style.setProperty("--border-angle", `${angle}deg`);
      }, 16);
      card.addEventListener("mouseleave", () => clearInterval(spin), { once: true });
    });
  });

})();
