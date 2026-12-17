// "Earlier work": a row of small phones that play on hover.
import { $, prefersLessMotion } from "../core/dom.js";
import { tr } from "../core/i18n.js";
import { clipPoster, clipSrc } from "../core/media.js";
import { earlierProjects } from "../data/projects/index.js";

const cardHtml = (project) => `
  <article data-open="${project.id}" tabindex="0" role="button">
    <span class="tile" style="--c:${project.card.color}">
      <video src="${clipSrc(project, project.card.clip)}" poster="${clipPoster(project, project.card.clip)}" muted loop playsinline preload="none"></video>
    </span>
    <h3>${project.name}</h3>
    <p>${tr(project.summary)}</p>
  </article>`;

export function renderEarlierWork() {
  const row = $("earlier-list");
  row.innerHTML = earlierProjects.map(cardHtml).join("");
  row.querySelectorAll("article").forEach((card) => {
    const video = card.querySelector("video");
    card.onpointerenter = () => prefersLessMotion() || video.play().catch(() => {});
    card.onpointerleave = () => video.pause();
  });
}
