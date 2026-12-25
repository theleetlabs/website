// Light and dark mode. Loaded in <head> so a saved choice applies before the page paints. Light is the default.
(() => {
  const root = document.documentElement;
  let theme = "light";
  try { if (localStorage.getItem("theme") === "dark") theme = "dark"; } catch {}

  const apply = () => {
    root.dataset.theme = theme;
    const bar = document.querySelector('meta[name="theme-color"]');
    if (bar) bar.content = theme === "dark" ? "#17181a" : "#f6f5ef";
    document.querySelectorAll(".mode").forEach(b =>
      b.setAttribute("aria-label", theme === "dark" ? "Switch to light mode" : "Switch to dark mode"));
  };

  apply();
  document.addEventListener("DOMContentLoaded", () => {
    apply();
    document.querySelectorAll(".mode").forEach(b => b.addEventListener("click", () => {
      theme = theme === "dark" ? "light" : "dark";
      try { localStorage.setItem("theme", theme); } catch {}
      apply();
    }));
  });
})();
