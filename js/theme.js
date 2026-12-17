// Light / dark theme. Loaded in <head> as a plain script so the page never flashes the wrong colours.
// Order: ?theme=light|dark (for testing), then the visitor's own choice, then the device setting.
(() => {
  const root = document.documentElement;
  const deviceIsLight = matchMedia("(prefers-color-scheme: light)");
  const isTheme = (value) => value === "light" || value === "dark";
  let forced = new URLSearchParams(location.search).get("theme");

  const saved = () => {
    try { return localStorage.getItem("theme"); } catch { return null; }
  };
  const save = (theme) => {
    try { localStorage.setItem("theme", theme); } catch {}
  };

  function applyTheme() {
    const choice = saved();
    const theme = isTheme(forced) ? forced : isTheme(choice) ? choice : deviceIsLight.matches ? "light" : "dark";
    root.dataset.theme = theme;
    document.getElementById("theme-color").content = theme === "light" ? "#f1f4f7" : "#0b0e12";
    document.getElementById("theme-button")?.setAttribute("aria-label", theme === "light" ? "Dark mode" : "Light mode");
  }

  function flipTheme() {
    forced = null;
    save(root.dataset.theme === "light" ? "dark" : "light");
    applyTheme();
  }

  // The new theme opens as a circle growing out of the switch.
  // Browsers without view transitions get a plain colour fade.
  function animateFlip() {
    if (matchMedia("(prefers-reduced-motion: reduce)").matches) return flipTheme();
    if (!document.startViewTransition) {
      root.classList.add("theme-fade");
      flipTheme();
      setTimeout(() => root.classList.remove("theme-fade"), 550);
      return;
    }
    const button = document.getElementById("theme-button").getBoundingClientRect();
    const x = button.left + button.width / 2;
    const y = button.top + button.height / 2;
    const radius = Math.hypot(Math.max(x, innerWidth - x), Math.max(y, innerHeight - y));
    document
      .startViewTransition(flipTheme)
      .ready.then(() =>
        root.animate(
          { clipPath: [`circle(0px at ${x}px ${y}px)`, `circle(${radius}px at ${x}px ${y}px)`] },
          { duration: 750, easing: "cubic-bezier(.76, 0, .24, 1)", pseudoElement: "::view-transition-new(root)" },
        ),
      )
      .catch(() => {});
  }

  applyTheme();
  deviceIsLight.addEventListener("change", applyTheme);
  addEventListener("DOMContentLoaded", () => {
    applyTheme();
    document.getElementById("theme-button").addEventListener("click", animateFlip);
  });
})();
