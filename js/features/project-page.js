// The page of one project, shown in the panel: screenshots, story, clips, tech, role and recommendations.
import { $, prefersLessMotion } from "../core/dom.js";
import { tr } from "../core/i18n.js";
import { clipPoster, clipSrc, iconSrc, screenshotSrc } from "../core/media.js";
import { isPanelOpen, onPanelChange, openPanel } from "../core/panel.js";
import { findProject } from "../data/projects/index.js";
import { projectRecommendationsHtml } from "./recommendations.js";
import { tagsHtml } from "./tags.js";

const DEFAULT_CLIPS_TITLE = { en: "Motion", ar: "الحركة" };
const DEFAULT_CLIPS_NOTE = {
  en: "Short clips from the real app, sample data.",
  ar: "مقاطع قصيرة من التطبيق الحقيقي ببيانات تجريبية.",
};
const SCREENSHOT_CREDIT = {
  mockup: { en: "Mockups I prepared for the app.", ar: "صور جهّزتها للتطبيق." },
  store: {
    en: "Screens as published on the app's store page.",
    ar: "الصور كما هي منشورة على صفحة التطبيق في المتجر.",
  },
};

const listHtml = (items) => `<ul>${items.map((item) => `<li>${tr(item)}</li>`).join("")}</ul>`;

const videoHtml = (project, clip, label) =>
  `<video src="${clipSrc(project, clip)}" poster="${clipPoster(project, clip)}" muted loop playsinline preload="none" aria-label="${tr(label)}"${prefersLessMotion() ? " controls" : ""}></video>`;

function headHtml(project) {
  const icon = project.images.hasIcon ? `<img src="${iconSrc(project)}" alt="">` : "";
  return `<div class="project-head">${icon}<div><h2>${project.name}</h2><div class="project-role">${tr(project.role)} · ${tr(project.tagline)}</div></div></div>`;
}

function screenshotsHtml(project) {
  const { screenshots, framed, source } = project.images;
  const images = Array.from(
    { length: screenshots },
    (_, i) => `<img src="${screenshotSrc(project, i + 1)}" alt="${project.name} ${i + 1}" style="--i:${i}">`,
  );
  return `<div class="screenshots${framed ? " framed" : ""}" dir="ltr">${images.join("")}</div>
    <p class="credit">${tr(SCREENSHOT_CREDIT[source])}</p>`;
}

function linksHtml(links = []) {
  if (!links.length) return "";
  const buttons = links.map(
    ({ label, url }, i) => `<a class="btn${i ? "" : " main"}" href="${url}" target="_blank" rel="noopener">${label} ↗︎</a>`,
  );
  return `<div class="actions store-links">${buttons.join("")}</div>`;
}

function factsHtml(facts) {
  if (!facts) return "";
  return `<div class="facts">${facts.map((fact) => `<div><b>${tr(fact.value)}</b>${tr(fact.label)}</div>`).join("")}</div>`;
}

function storyHtml(project) {
  const { title, intro, facts, chapters, featuredClip } = project.story;
  const chaptersHtml = chapters.map((chapter) => `<div><h4>${tr(chapter.title)}</h4><p>${tr(chapter.text)}</p></div>`);
  const featuredHtml = featuredClip
    ? `<figure class="featured-clip">${videoHtml(project, featuredClip.clip, featuredClip.alt)}<figcaption>${tr(featuredClip.caption)}</figcaption></figure>`
    : "";
  return `<div class="story">
      <h3>${tr(title)}</h3>
      <p class="lead">${tr(intro)}</p>
      ${linksHtml(project.links)}
      ${factsHtml(facts)}
      <div class="story-body${featuredClip ? " with-clip" : ""}">
        <div class="text-grid${chapters.length === 3 ? " three" : ""}">${chaptersHtml.join("")}</div>
        ${featuredHtml}
      </div>
      ${clipsHtml(project)}
    </div>`;
}

// A project has either plain `items`, or `groups` of items with a coloured label on each clip.
function clipsHtml(project) {
  const { clips } = project;
  if (!clips) return "";
  const clipHtml = (item, group) => `<figure>
      ${group ? `<span class="clip-label ${group.tone}">${tr(group.label)}</span>` : ""}${videoHtml(project, item.clip, item.caption)}
      <figcaption>${tr(item.caption)}</figcaption>
    </figure>`;
  const figures = clips.groups
    ? clips.groups.flatMap((group) => group.items.map((item) => clipHtml(item, group)))
    : clips.items.map((item) => clipHtml(item));
  return `<div class="clips">
      <h4>${tr(clips.title ?? DEFAULT_CLIPS_TITLE)}</h4>
      <p>${tr(clips.note ?? DEFAULT_CLIPS_NOTE)}</p>
      <div class="clip-row"${clips.groups ? ` style="--n:${figures.length}"` : ""}>${figures.join("")}</div>
    </div>`;
}

function detailsHtml(project) {
  const role = project.responsibilities
    ? `<h4>${tr({ en: "My role", ar: "دوري" })}</h4>${listHtml(project.responsibilities)}`
    : "";
  return `<div class="columns">
      <div><h4>${tr({ en: "Built with", ar: "التقنيات" })}</h4>${tagsHtml(project.tech)}</div>
      <div>${role}<h4>${tr({ en: "What the app does", ar: "ماذا يفعل التطبيق" })}</h4>${listHtml(project.features)}</div>
    </div>`;
}

const pageHtml = (project) =>
  headHtml(project) +
  screenshotsHtml(project) +
  storyHtml(project) +
  detailsHtml(project) +
  projectRecommendationsHtml(project.id);

// Clips play only while they are on screen.
const clipObserver = new IntersectionObserver(
  (entries) =>
    entries.forEach(({ target: video, isIntersecting }) => {
      if (isIntersecting && isPanelOpen()) video.play().catch(() => {});
      else video.pause();
    }),
  { root: $("panel"), threshold: 0.6 },
);

function openProject(id) {
  const project = findProject(id);
  if (!project) return;
  openPanel(
    () => pageHtml(project),
    (panel) => {
      if (!prefersLessMotion()) panel.querySelectorAll("video").forEach((video) => clipObserver.observe(video));
    },
  );
}

export function initProjectPage() {
  // Anything with data-open="<project id>" opens that project.
  document.addEventListener("click", ({ target }) => {
    const opener = target.closest("[data-open]");
    if (opener) openProject(opener.dataset.open);
    else if (target.matches(".screenshots img") && matchMedia("(hover: hover)").matches) window.open(target.src, "_blank", "noopener");
    else if (target.matches("#panel video")) target.paused ? target.play() : target.pause();
  });
  addEventListener("keydown", ({ key, target }) => {
    if (key === "Enter" && target.dataset?.open) openProject(target.dataset.open);
  });
  onPanelChange(() => {
    if (isPanelOpen()) return;
    clipObserver.disconnect();
    $("panel").querySelectorAll("video").forEach((video) => video.pause());
  });
}
