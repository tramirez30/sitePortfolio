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

// ---------- Tabs (components/tabs.html), WAI-ARIA APG, automatic activation ----------
//
// The markup is the no-JS version (all panels visible, tab row hidden). Here we
// add the roles, show the tab row and keep one panel visible at a time.
document.querySelectorAll("[data-tabs]").forEach((root) => {
  const list = root.querySelector("[data-tablist]");
  const tabs = [...root.querySelectorAll("[data-tab]")];
  const panels = tabs.map((t) =>
    document.getElementById(`panel-${t.dataset.tab}`),
  );
  if (!list || !tabs.length) return;

  list.setAttribute("role", "tablist");
  list.hidden = false;
  tabs.forEach((tab, i) => {
    tab.setAttribute("role", "tab");
    tab.setAttribute("aria-controls", panels[i].id);
    panels[i].setAttribute("role", "tabpanel");
    panels[i].setAttribute("aria-labelledby", tab.id);
    panels[i].tabIndex = 0;
  });

  function select(index, focus) {
    tabs.forEach((tab, i) => {
      const on = i === index;
      tab.setAttribute("aria-selected", String(on));
      tab.tabIndex = on ? 0 : -1;
      panels[i].hidden = !on;
    });
    if (focus) {
      tabs[index].focus();
      tabs[index].scrollIntoView({ block: "nearest", inline: "nearest" });
    }
  }

  tabs.forEach((tab, i) => {
    tab.addEventListener("click", () => select(i, false));
    tab.addEventListener("keydown", (e) => {
      const last = tabs.length - 1;
      const next = {
        ArrowRight: i === last ? 0 : i + 1,
        ArrowLeft: i === 0 ? last : i - 1,
        Home: 0,
        End: last,
      }[e.key];
      if (next === undefined) return;
      e.preventDefault();
      select(next, true);
    });
  });

  select(0, false);
});

// ---------- Accordion (components/accordion.html), WAI-ARIA APG ----------
//
// Answers are open in the markup (no-JS). Collapse them, then toggle on click;
// <button> already handles Enter and Space.
document.querySelectorAll("[data-accordion-trigger]").forEach((button) => {
  const panel = document.getElementById(button.getAttribute("aria-controls"));
  if (!panel) return;
  const set = (open) => {
    button.setAttribute("aria-expanded", String(open));
    panel.hidden = !open;
  };
  set(false);
  button.addEventListener("click", () =>
    set(button.getAttribute("aria-expanded") !== "true"),
  );
});

// ---------- Scroll reveals ----------
//
// Content is visible by default. Only when motion is allowed, elements that
// start below the fold fade up once as they enter the viewport.
(() => {
  const items = document.querySelectorAll("[data-reveal]");
  if (
    !items.length ||
    !("IntersectionObserver" in window) ||
    window.matchMedia("(prefers-reduced-motion: reduce)").matches
  )
    return;

  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        entry.target.dataset.reveal = "shown";
        observer.unobserve(entry.target);
      });
    },
    { rootMargin: "0px 0px -10% 0px" },
  );

  items.forEach((el) => {
    if (el.getBoundingClientRect().top > window.innerHeight) {
      el.dataset.reveal = "hidden";
      observer.observe(el);
    }
  });
})();
