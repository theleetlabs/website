// Light and dark mode. Loaded in <head> so the saved choice applies before the page paints.
// With no saved choice the site follows the system setting.
(() => {
  const root = document.documentElement;
  const dark = matchMedia("(prefers-color-scheme: dark)");
  let saved = null;
  try { saved = localStorage.getItem("theme"); } catch {}
  const current = () => saved || (dark.matches ? "dark" : "light");

  const apply = () => {
    const t = current();
    root.dataset.theme = t;
    document.querySelectorAll(".mode").forEach(b =>
      b.setAttribute("aria-label", t === "dark" ? "Switch to light mode" : "Switch to dark mode"));
  };

  apply();
  dark.addEventListener("change", () => { if (!saved) apply(); });
  document.addEventListener("DOMContentLoaded", () => {
    apply();
    document.querySelectorAll(".mode").forEach(b => b.addEventListener("click", () => {
      saved = current() === "dark" ? "light" : "dark";
      try { localStorage.setItem("theme", saved); } catch {}
      apply();
    }));
  });
})();
