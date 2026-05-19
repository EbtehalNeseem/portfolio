(function initCarousel() {
  const track = document.getElementById("carouselTrack");
  const dotsContainer = document.getElementById("carouselDots");
  const carousel = document.getElementById("projectCarousel");
  if (!track || typeof CAROUSEL_PROJECTS === "undefined") return;

  const projects = [...CAROUSEL_PROJECTS, ...CAROUSEL_PROJECTS, ...CAROUSEL_PROJECTS];
  let currentIndex = CAROUSEL_PROJECTS.length;
  let autoplayTimer;
  let isDragging = false;
  let startX = 0;
  let currentTranslate = 0;
  let prevTranslate = 0;
  let animationId;

  projects.forEach((p, i) => {
    const slide = document.createElement("article");
    slide.className = "carousel__slide";
    slide.dataset.index = i;
    slide.innerHTML = `
      <h4>${p.title}</h4>
      <p>${p.desc}</p>
      <span class="carousel__tech">${p.tech}</span>
    `;
    track.appendChild(slide);
  });

  const slides = track.querySelectorAll(".carousel__slide");
  const slideWidth = () => slides[0].offsetWidth + parseInt(getComputedStyle(track).gap || 16);

  CAROUSEL_PROJECTS.forEach((_, i) => {
    const dot = document.createElement("button");
    dot.type = "button";
    dot.className = `carousel__dot${i === 0 ? " is-active" : ""}`;
    dot.setAttribute("aria-label", `Go to slide ${i + 1}`);
    dot.addEventListener("click", () => goTo(CAROUSEL_PROJECTS.length + i));
    dotsContainer?.appendChild(dot);
  });

  const dots = dotsContainer?.querySelectorAll(".carousel__dot");

  function setPositionByIndex() {
    const sw = slideWidth();
    const containerWidth = carousel?.offsetWidth || window.innerWidth;
    const centerOffset = (containerWidth - sw) / 2;
    currentTranslate = -currentIndex * sw + centerOffset;
    prevTranslate = currentTranslate;
    track.style.transform = `translateX(${currentTranslate}px)`;
    updateCenter();
    updateDots();
  }

  function updateCenter() {
    const centerOffset = currentIndex;
    slides.forEach((slide, i) => {
      slide.classList.toggle("is-center", i === centerOffset);
    });
  }

  function updateDots() {
    const realIndex = ((currentIndex - CAROUSEL_PROJECTS.length) % CAROUSEL_PROJECTS.length + CAROUSEL_PROJECTS.length) % CAROUSEL_PROJECTS.length;
    dots?.forEach((d, i) => d.classList.toggle("is-active", i === realIndex));
  }

  function goTo(index, animate = true) {
    currentIndex = index;
    if (!animate) track.style.transition = "none";
    setPositionByIndex();
    if (!animate) {
      requestAnimationFrame(() => {
        track.style.transition = "";
      });
    }
    checkInfinite();
  }

  function checkInfinite() {
    const len = CAROUSEL_PROJECTS.length;
    if (currentIndex >= len * 2) {
      currentIndex = len;
      goTo(currentIndex, false);
    } else if (currentIndex < len) {
      currentIndex = len * 2 - 1;
      goTo(currentIndex, false);
    }
  }

  function next() {
    goTo(currentIndex + 1);
  }

  function prev() {
    goTo(currentIndex - 1);
  }

  function startAutoplay() {
    stopAutoplay();
    autoplayTimer = setInterval(next, 4000);
  }

  function stopAutoplay() {
    clearInterval(autoplayTimer);
  }

  function dragStart(e) {
    isDragging = true;
    carousel?.classList.add("is-dragging");
    track.style.transition = "none";
    startX = e.type.includes("mouse") ? e.pageX : e.touches[0].clientX;
    cancelAnimationFrame(animationId);
    stopAutoplay();
  }

  function dragMove(e) {
    if (!isDragging) return;
    const x = e.type.includes("mouse") ? e.pageX : e.touches[0].clientX;
    const walk = x - startX;
    currentTranslate = prevTranslate + walk;
    track.style.transform = `translateX(${currentTranslate}px)`;
  }

  function dragEnd() {
    if (!isDragging) return;
    isDragging = false;
    carousel?.classList.remove("is-dragging");
    track.style.transition = "";
    const moved = currentTranslate - prevTranslate;
    if (moved < -slideWidth() / 4) next();
    else if (moved > slideWidth() / 4) prev();
    else setPositionByIndex();
    startAutoplay();
  }

  carousel?.addEventListener("mousedown", dragStart);
  carousel?.addEventListener("mousemove", dragMove);
  carousel?.addEventListener("mouseup", dragEnd);
  carousel?.addEventListener("mouseleave", dragEnd);
  carousel?.addEventListener("touchstart", dragStart, { passive: true });
  carousel?.addEventListener("touchmove", dragMove, { passive: true });
  carousel?.addEventListener("touchend", dragEnd);

  carousel?.addEventListener("mouseenter", stopAutoplay);
  carousel?.addEventListener("mouseleave", startAutoplay);

  window.addEventListener("resize", () => setPositionByIndex());

  setPositionByIndex();
  startAutoplay();
})();
