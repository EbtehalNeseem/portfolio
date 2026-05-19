(function initScrollAnimations() {
  const revealSelectors = [".reveal", ".reveal-left", ".reveal-right", ".reveal-scale", ".reveal-item"];

  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-visible");
          observer.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.12, rootMargin: "0px 0px -40px 0px" }
  );

  revealSelectors.forEach((sel) => {
    document.querySelectorAll(sel).forEach((el) => observer.observe(el));
  });

  /* Stagger skill cards */
  const skillsGrid = document.getElementById("skillsGrid");
  if (skillsGrid && typeof SKILLS !== "undefined") {
    SKILLS.forEach((skill, i) => {
      const card = document.createElement("article");
      card.className = `skill-card${skill.category === "soft" ? " skill-card--soft" : ""}`;
      card.style.transitionDelay = `${(i % 8) * 0.05}s`;
      card.style.animationDelay = `${i * 0.15}s`;
      card.innerHTML = `
        <span class="skill-card__icon">${skill.icon}</span>
        <span class="skill-card__label">${skill.label}</span>
      `;
      skillsGrid.appendChild(card);
    });

    const skillObserver = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const cards = skillsGrid.querySelectorAll(".skill-card");
            cards.forEach((card, i) => {
              setTimeout(() => card.classList.add("is-visible"), i * 40);
            });
            skillObserver.disconnect();
          }
        });
      },
      { threshold: 0.1 }
    );
    skillObserver.observe(skillsGrid);
  }

  /* Timeline stagger */
  document.querySelectorAll(".timeline__item").forEach((item, i) => {
    item.style.transitionDelay = `${i * 0.15}s`;
  });
})();
