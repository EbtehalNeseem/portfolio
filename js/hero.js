(function initHero() {
  const typingEl = document.getElementById("typingText");
  if (!typingEl || typeof TYPING_PHRASES === "undefined") return;

  let phraseIndex = 0;
  let charIndex = 0;
  let isDeleting = false;

  function type() {
    const current = TYPING_PHRASES[phraseIndex];
    const displayed = isDeleting
      ? current.substring(0, charIndex - 1)
      : current.substring(0, charIndex + 1);

    typingEl.textContent = displayed;

    if (!isDeleting) {
      charIndex++;
      if (charIndex === current.length) {
        isDeleting = true;
        setTimeout(type, 2200);
        return;
      }
    } else {
      charIndex--;
      if (charIndex === 0) {
        isDeleting = false;
        phraseIndex = (phraseIndex + 1) % TYPING_PHRASES.length;
      }
    }

    const speed = isDeleting ? 35 : 55;
    setTimeout(type, speed);
  }

  setTimeout(type, 800);

  /* Parallax */
  const parallaxEl = document.querySelector("[data-parallax]");
  if (parallaxEl) {
    window.addEventListener(
      "scroll",
      () => {
        const factor = parseFloat(parallaxEl.dataset.parallax) || 0.15;
        parallaxEl.style.transform = `translateY(${window.scrollY * factor}px)`;
      },
      { passive: true }
    );
  }
})();
