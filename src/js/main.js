// Site JS, loaded with `defer`. Everything works without it: with JS off the
// mobile menu renders as an inline list (css/nojs.css) and anchors still jump.

// ---------- Mobile menu (partials/header.html) ----------
//
// Closed: panel display:none (input.css) + `inert`, button aria-expanded=false.
// Open:   [data-open], not inert, focus moves to the first link, Tab/Shift+Tab
//         cycle between the button and the panel's links, Esc / click outside /
//         a link click / growing past 1024px closes it, focus returns to the
//         button, and the page behind doesn't scroll.
(() => {
  const toggle = document.querySelector("[data-menu-toggle]");
  const menu = document.getElementById("mobile-menu");
  if (!toggle || !menu) return;

  const desktop = window.matchMedia("(width >= 64rem)");
  const focusables = () => [
    toggle,
    ...menu.querySelectorAll("a[href], button:not([disabled])"),
  ];
  const isOpen = () => toggle.getAttribute("aria-expanded") === "true";

  function open() {
    menu.inert = false;
    menu.setAttribute("data-open", "");
    toggle.setAttribute("aria-expanded", "true");
    document.documentElement.style.overflow = "hidden";
    focusables()[1]?.focus();
  }

  function close({ returnFocus = true } = {}) {
    if (!isOpen()) return;
    menu.removeAttribute("data-open");
    menu.inert = true;
    toggle.setAttribute("aria-expanded", "false");
    document.documentElement.style.overflow = "";
    if (returnFocus) toggle.focus();
  }

  menu.inert = true;

  toggle.addEventListener("click", () => (isOpen() ? close() : open()));

  document.addEventListener("keydown", (e) => {
    if (!isOpen()) return;
    if (e.key === "Escape") {
      e.preventDefault();
      close();
    } else if (e.key === "Tab") {
      const items = focusables();
      const first = items[0];
      const last = items[items.length - 1];
      if (e.shiftKey && document.activeElement === first) {
        e.preventDefault();
        last.focus();
      } else if (!e.shiftKey && document.activeElement === last) {
        e.preventDefault();
        first.focus();
      } else if (!items.includes(document.activeElement)) {
        e.preventDefault();
        first.focus();
      }
    }
  });

  document.addEventListener("click", (e) => {
    if (isOpen() && !menu.contains(e.target) && !toggle.contains(e.target)) {
      close({ returnFocus: false });
    }
  });

  // In-page links (e.g. /#work from the home page) don't reload the page.
  menu.addEventListener("click", (e) => {
    if (e.target.closest("a")) close({ returnFocus: false });
  });

  desktop.addEventListener("change", (e) => {
    if (e.matches) close({ returnFocus: false });
  });
})();
