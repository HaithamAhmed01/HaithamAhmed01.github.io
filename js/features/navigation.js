// Top bar links: "Projects" scrolls to the first app, and the link of the visible section is highlighted.
import { goToState } from "./stage.js";

export function initNavigation() {
  document.addEventListener("click", (event) => {
    if (!event.target.closest('a[href="#projects"]')) return;
    event.preventDefault();
    goToState(1);
  });

  const links = [...document.querySelectorAll("#nav a")];
  const highlight = (sectionId) => {
    const target = "#" + (sectionId === "top" ? "projects" : sectionId);
    links.forEach((link) => link.classList.toggle("on", link.getAttribute("href") === target));
  };
  const observer = new IntersectionObserver(
    (entries) => entries.forEach((entry) => entry.isIntersecting && highlight(entry.target.id)),
    { rootMargin: "-40% 0px -55% 0px" },
  );
  document.querySelectorAll("section[id], #top").forEach((section) => observer.observe(section));
}
