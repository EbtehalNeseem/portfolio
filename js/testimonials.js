(function initTestimonials() {
  const track = document.getElementById("testimonialsTrack");
  const slider = document.getElementById("testimonialsSlider");
  if (!track || typeof TESTIMONIALS === "undefined") return;

  TESTIMONIALS.forEach((t, i) => {
    const card = document.createElement("article");
    card.className = `testimonial-card${i === 0 ? " is-active" : ""}`;
    card.innerHTML = `
      <p class="testimonial-card__quote">"${t.quote}"</p>
      <p class="testimonial-card__author">${t.author}</p>
      <p class="testimonial-card__role">${t.role}</p>
    `;
    track.appendChild(card);
  });

  const cards = track.querySelectorAll(".testimonial-card");
  let current = 0;
  let timer;

  function slideWidth() {
    return cards[0].offsetWidth;
  }

  function updateTrack() {
    const sw = slideWidth();
    const containerWidth = slider.offsetWidth;
    const offset = (containerWidth - sw) / 2 - current * sw;
    track.style.transform = `translateX(${offset}px)`;
    cards.forEach((card, i) => card.classList.toggle("is-active", i === current));
  }

  function next() {
    current = (current + 1) % cards.length;
    updateTrack();
  }

  function start() {
    clearInterval(timer);
    timer = setInterval(next, 5000);
  }

  slider?.addEventListener("mouseenter", () => clearInterval(timer));
  slider?.addEventListener("mouseleave", start);
  window.addEventListener("resize", updateTrack);

  updateTrack();
  start();
})();
