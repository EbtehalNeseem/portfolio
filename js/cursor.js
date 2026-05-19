/**
 * Custom cursor: one wrapper locked to the mouse.
 * Dot + ring are centered inside — they always move together.
  */
// (function initCursor() {
//   const root = document.getElementById("customCursor");
//   const ring = root?.querySelector(".custom-cursor__ring");
//   if (!root || !ring) return  ;

//   if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
//     document.body.classList.add("no-cursor");
//     return;
//   }

//   // Some devices report (pointer: coarse) even on desktop; only disable on true touch.
//   // (pointer: coarse) isn't a reliable indicator of whether we can track the mouse.
//   const isCoarse = window.matchMedia("(pointer: coarse)").matches;
//   const isTouch = window.matchMedia("(hover: none)").matches || window.matchMedia("(any-pointer: coarse)").matches;
//   if (isCoarse && isTouch) {
//     document.body.classList.add("no-cursor");
//     return;
//   }

//   document.documentElement.classList.add("has-custom-cursor");

//   let active = false;

//   function render() {
//     // Use absolute positioning to avoid any transform stacking / centering issues.
//      root.style.transform = `translate3d(${x}px, ${y}px, 0)`;
//   }

//   // Start off-screen.
//   let x = -100;
//   let y = -100;

//   function onMove(e) {
//     x = e.clientX;
//     y = e.clientY;
//     if (!active) {
//       active = true;
//       root.classList.add("is-active");
//     }
//     render();
//   }

//   function onLeave() {
//     active = false;
//     root.classList.remove("is-active");
//   }

//   window.addEventListener("mousemove", onMove, { passive: true });
//   document.documentElement.addEventListener("mouseleave", onLeave);

//   document.addEventListener(
//     "mouseover",
//     (e) => {
//       const hit = e.target.closest(
//         "a, button, .btn, input, textarea, select, label, [data-cursor='hover']"
//       );
//       ring.classList.toggle("is-hover", Boolean(hit));
//     },
//     { passive: true }
//   );
//   function animate() {
//   root.style.transform =
//     `translate3d(${targetX}px, ${targetY}px, 0)`;

//   requestAnimationFrame(animate);
// }

// animate();

//   render();
// })();








// const cursorDot = document.querySelector(".custom-cursor__dot");
// const cursorRing = document.querySelector(".custom-cursor__ring");

// let mouseX = 0;
// let mouseY = 0;

// let ringX = 0;
// let ringY = 0;

// // Mouse Move
// document.addEventListener("mousemove", (e) => {
//   mouseX = e.pageX;
//   mouseY = e.pageY;

//   // Move dot instantly
//   cursorDot.style.left = `${mouseX}px`;
//   cursorDot.style.top = `${mouseY}px`;
// });

// // Animate Ring Smoothly
// function animateRing() {
//   ringX += (mouseX - ringX) * 0.15;
//   ringY += (mouseY - ringY) * 0.15;

//   cursorRing.style.left = `${ringX}px`;
//   cursorRing.style.top = `${ringY}px`;

//   requestAnimationFrame(animateRing);
// }

// animateRing();

// // Hover Detection
// const hoverSelectors =
//   "a, button, [role='button'], input, textarea, select, .cursor-hover";

// document.body.addEventListener("mouseover", (e) => {
//   if (e.target.closest(hoverSelectors)) {
//     cursorDot.classList.add("hovering");
//     cursorRing.classList.add("hovering");
//   }
// });

// document.body.addEventListener("mouseout", (e) => {
//   if (e.target.closest(hoverSelectors)) {
//     cursorDot.classList.remove("hovering");
//     cursorRing.classList.remove("hovering");
//   }
// });


const cursorDot = document.querySelector(".custom-cursor__dot");
const cursorRing = document.querySelector(".custom-cursor__ring");
const spotlight = document.querySelector(".spotlight");


document.addEventListener("mousemove", (e) => {
  let x = e.pageX;
  let y = e.pageY;

  cursorDot.style.left = `${x}px`;
  cursorDot.style.top = `${y}px`;
  cursorRing.style.left = `${x}px`;
  cursorRing.style.top = `${y}px`;
  spotlight.style.left = `${x}px`;
  spotlight.style.top = `${y}px`;
  cursorDot.style.display = "block";
  cursorRing.style.display = "block";
  spotlight.style.display = "block";
})

document.addEventListener("mouseleave", () => {
  cursorDot.style.display = "none";
  cursorRing.style.display = "none";
  spotlight.style.display = "none";
})

// Hover Detection
const hoverSelectors =
  "a, button, [role='button'], input, textarea, select, .cursor-hover";

document.body.addEventListener("mouseover", (e) => {
  if (e.target.closest(hoverSelectors)) {
    cursorDot.classList.add("is-hover");
    cursorRing.classList.add("is-hover");
  }
});

document.body.addEventListener("mouseout", (e) => {
  if (e.target.closest(hoverSelectors)) {
    cursorDot.classList.remove("is-hover");
    cursorRing.classList.remove("is-hover");
  }
})
