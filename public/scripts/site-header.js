(() => {
  const header = document.querySelector("[data-site-header]");
  if (!header) return;

  function update() {
    const atTopOfHome = header.dataset.siteHeader === "home" && window.scrollY <= 40;
    header.classList.toggle("is-transparent", atTopOfHome);
  }

  let frame = 0;
  window.addEventListener("scroll", () => {
    if (frame) return;
    frame = window.requestAnimationFrame(() => {
      frame = 0;
      update();
    });
  }, { passive: true });

  window.addEventListener("pageshow", update);
  const routeObserver = new MutationObserver(update);
  routeObserver.observe(header, { attributes: true, attributeFilter: ["data-site-header"] });
  update();
})();
