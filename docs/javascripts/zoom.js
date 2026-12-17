(() => {
  let overlay;
  let closeButton;
  let lastFocus;

  function build() {
    overlay = document.createElement("div");
    overlay.className = "xp-zoom";
    overlay.hidden = true;
    overlay.setAttribute("role", "dialog");
    overlay.setAttribute("aria-modal", "true");
    overlay.setAttribute("aria-label", "查看大图");

    const image = document.createElement("img");
    image.alt = "";

    closeButton = document.createElement("button");
    closeButton.type = "button";
    closeButton.className = "xp-zoom__close";
    closeButton.setAttribute("aria-label", "关闭大图");
    closeButton.textContent = "×";

    overlay.append(image, closeButton);
    document.body.append(overlay);

    closeButton.addEventListener("click", close);
    overlay.addEventListener("click", (event) => {
      if (event.target === overlay) close();
    });
    document.addEventListener("keydown", (event) => {
      if (!overlay.hidden && event.key === "Escape") close();
    });
  }

  function open(src, alt) {
    if (!overlay) build();
    const image = overlay.querySelector("img");
    image.src = src;
    image.alt = alt || "";
    if (window.innerWidth < 720) {
      image.style.width = (image.naturalWidth || 760) + "px";
      image.style.maxWidth = "none";
      image.style.maxHeight = "none";
    } else {
      image.style.width = "";
      image.style.maxWidth = "";
      image.style.maxHeight = "";
    }
    lastFocus = document.activeElement;
    overlay.hidden = false;
    closeButton.focus();
  }

  function close() {
    overlay.hidden = true;
    overlay.querySelector("img").src = "";
    if (lastFocus) lastFocus.focus();
  }

  document.addEventListener("click", (event) => {
    const image = event.target.closest(".md-typeset img");
    if (!image || image.closest("a") || image.closest(".hero__brand")) return;
    event.preventDefault();
    open(image.currentSrc || image.src, image.alt);
  });
})();
