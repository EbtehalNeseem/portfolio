(function initLoader() {
  const loader = document.getElementById("loader");
  if (!loader) return;

  const hide = () => {
    loader.classList.add("is-hidden");
    document.body.classList.add("is-loaded");
  };

  if (document.readyState === "complete") {
    setTimeout(hide, 1800);
  } else {
    window.addEventListener("load", () => setTimeout(hide, 1800));
  }
})();
