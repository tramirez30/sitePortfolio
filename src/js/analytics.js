// Google Analytics (gtag.js) config. It lives in a file instead of an inline
// <script> so the Content-Security-Policy can stay free of 'unsafe-inline'.
// The measurement IDs come from src/data/site.json via data-ga on the tag.
(() => {
  const ids = (document.currentScript?.dataset.ga || "")
    .split(" ")
    .filter(Boolean);
  if (!ids.length) return;
  window.dataLayer = window.dataLayer || [];
  window.gtag = function gtag() {
    window.dataLayer.push(arguments);
  };
  window.gtag("js", new Date());
  ids.forEach((id) => window.gtag("config", id));
})();
