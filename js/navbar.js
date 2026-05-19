(function initNavbar() {
  const header = document.getElementById("header");
  const navLinks = document.querySelectorAll(".nav__link");
  const indicator = document.getElementById("navIndicator");
  const hamburger = document.getElementById("navHamburger");
  const mobileMenu = document.getElementById("mobileMenu");
  const mobileLinks = document.querySelectorAll(".mobile-menu__link");
  const progressBar = document.querySelector(".scroll-progress__bar");
  // const spotlight = document.querySelector(".spotlight");

  const sections = ["hero", "about", "skills", "projects", "experience", "education", "services", "testimonials", "contact"];

  /* Scroll: shrink header + progress */
  function onScroll() {
    const y = window.scrollY;
    header?.classList.toggle("is-scrolled", y > 40);

    const docHeight = document.documentElement.scrollHeight - window.innerHeight;
    const progress = docHeight > 0 ? (y / docHeight) * 100 : 0;
    if (progressBar) progressBar.style.width = `${progress}%`;
  }

  window.addEventListener("scroll", onScroll, { passive: true });
  onScroll();

  /* Active section */
  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        const id = entry.target.id;
        navLinks.forEach((link) => {
          const match = link.getAttribute("data-section") === id;
          link.classList.toggle("is-active", match);
          if (match) moveIndicator(link);
        });
      });
    },
    { rootMargin: "-40% 0px -50% 0px", threshold: 0 }
  );

  sections.forEach((id) => {
    const el = document.getElementById(id);
    if (el) observer.observe(el);
  });

  function moveIndicator(activeLink) {
    if (!indicator || window.innerWidth <= 900) return;
    const nav = activeLink.closest(".nav__links");
    if (!nav) return;
    const navRect = nav.getBoundingClientRect();
    const linkRect = activeLink.getBoundingClientRect();
    indicator.style.left = `${linkRect.left - navRect.left}px`;
    indicator.style.width = `${linkRect.width}px`;
    indicator.classList.add("is-visible");
  }

  const firstActive = document.querySelector('.nav__link[data-section="hero"]') || navLinks[0];
  if (firstActive) moveIndicator(firstActive);

  window.addEventListener("resize", () => {
    const active = document.querySelector(".nav__link.is-active");
    if (active) moveIndicator(active);
  });

  /* Mobile menu */
  function closeMenu() {
    mobileMenu?.classList.remove("is-open");
    hamburger?.classList.remove("is-active");
    hamburger?.setAttribute("aria-expanded", "false");
    mobileMenu?.setAttribute("aria-hidden", "true");
    document.body.classList.remove("menu-open");
  }

  function openMenu() {
    mobileMenu?.classList.add("is-open");
    hamburger?.classList.add("is-active");
    hamburger?.setAttribute("aria-expanded", "true");
    mobileMenu?.setAttribute("aria-hidden", "false");
    document.body.classList.add("menu-open");
  }

  hamburger?.addEventListener("click", () => {
    if (mobileMenu?.classList.contains("is-open")) closeMenu();
    else openMenu();
  });

  mobileMenu?.querySelector(".mobile-menu__backdrop")?.addEventListener("click", closeMenu);

  mobileLinks.forEach((link) => {
    link.addEventListener("click", closeMenu);
  });

  /* Smooth scroll offset for fixed header */
  document.querySelectorAll('a[href^="#"]').forEach((anchor) => {
    anchor.addEventListener("click", (e) => {
      const href = anchor.getAttribute("href");
      if (!href || href === "#") return;
      const target = document.querySelector(href);
      if (!target) return;
      e.preventDefault();
      const offset = parseInt(getComputedStyle(document.documentElement).getPropertyValue("--nav-height")) || 80;
      const top = target.getBoundingClientRect().top + window.scrollY - offset;
      window.scrollTo({ top, behavior: "smooth" });
    });
  });

  /* Mouse spotlight */
  // if (spotlight && !window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
  //   document.addEventListener("mousemove", (e) => {
  //     spotlight.style.left = `${e.clientX}px`;
  //     spotlight.style.top = `${e.clientY}px`;
  //   });
  // }
})();
