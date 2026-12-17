// The top of the page: one phone in the middle, and each app's colour spreads from behind it as you scroll.
// State 0 is the intro with the name; state 1 is the first app, 2 the second, and so on.
import { $, prefersLessMotion } from "../core/dom.js";
import { tr } from "../core/i18n.js";
import { clipPoster, clipSrc, iconSrc } from "../core/media.js";
import { isPanelOpen, onPanelChange } from "../core/panel.js";
import { stageProjects } from "../data/projects/index.js";
import { shortQuoteHtml } from "./recommendations.js";

const CONTACT_COLOR = "#0b0e12"; // background of the contact section at the end of the page
const SPREAD_FROM = 0.35; // part of each scroll step where the colour starts spreading...
const SPREAD_TO = 0.85; // ...and where it fills the screen
const SETTLE_MS = 160;

const stage = $("stage");
const track = $("top");
const topBar = $("top-bar");
const device = $("device");
const dock = $("dock");
const root = document.documentElement;

let videos = [];
let shownState = -1;
let shownVideo = -1;
let pageTint; // colour given to the page itself, for Safari's bars
let coveredByPanel = false;
let last = { base: 0, spread: 0, y: 0 };

const isSmallScreen = () => innerWidth <= 900;
const clamp01 = (value) => Math.max(0, Math.min(1, value));
const colorOf = (state, pageColor) => (state > 0 ? stageProjects[state - 1].stage.color : pageColor);

/* ---------- content ---------- */

function layerHtml(project) {
  const { color, highlight, highlightLabel } = project.stage;
  const [role] = tr(project.role).split(" · ");
  return `<div class="layer color" style="--bg:${color}">
      <div class="side-start">
        <h2 class="headline">${project.name.replace(" ", " <br>")}</h2>
        <div class="details"><b>${role}</b>${tr(project.summary)}</div>
      </div>
      <div class="side-end">
        <span class="headline">${tr(highlight)}</span>
        <div class="details">${tr(highlightLabel)}</div>
        <div class="actions"><button class="btn main" data-open="${project.id}">${tr({ en: "View project", ar: "شاهد المشروع" })}</button></div>
        ${shortQuoteHtml(project.id)}
      </div>
    </div>`;
}

const dockButtonHtml = (project, i) =>
  `<button data-go="${i + 1}" aria-label="${project.name}" title="${project.name}"><img src="${iconSrc(project)}" alt=""></button>`;

const videoHtml = (project) =>
  `<video src="${clipSrc(project, project.stage.clip)}" poster="${clipPoster(project, project.stage.clip)}" muted loop playsinline preload="none" tabindex="-1"></video>`;

export function renderStage() {
  $("layers").innerHTML = stageProjects.map(layerHtml).join("");
  dock.innerHTML = stageProjects.map(dockButtonHtml).join("");
  fitHeadlines();
  draw({ force: true });
}

// Both headlines of a state share one size: the largest that fits beside the phone.
function fitHeadlines() {
  const small = isSmallScreen();
  const largest = small ? 58 : Math.min(innerWidth * 0.098, innerHeight * 0.2);
  stage.querySelectorAll(".layer").forEach((layer) => {
    layer.style.setProperty("--fs", `${largest}px`);
    const sides = small ? [layer.children[0]] : [...layer.children];
    const ratios = sides.map((side) => side.clientWidth / side.querySelector(".headline").offsetWidth);
    layer.style.setProperty("--fs", `${Math.floor(largest * Math.min(1, ...ratios))}px`);
  });
}

/* ---------- scroll position to picture ---------- */

const stepHeight = () => (track.offsetHeight - stage.offsetHeight) / stageProjects.length;

// Everything the drawing functions need to know about the current scroll position.
function readScroll() {
  const y = scrollY - track.offsetTop;
  const position = Math.max(0, Math.min(stageProjects.length, y / stepHeight()));
  const base = Math.min(stageProjects.length - 1, Math.floor(position)); // the state we are leaving
  let spread = clamp01((position - base - SPREAD_FROM) / (SPREAD_TO - SPREAD_FROM)); // 0..1 towards the next
  if (prefersLessMotion()) spread = spread > 0.5 ? 1 : 0;

  const width = stage.clientWidth;
  const height = stage.clientHeight;
  const centerY = device.offsetTop;
  const fullRadius = Math.hypot(width / 2, Math.max(centerY, height - centerY)) + 4;
  const eased = spread * spread * (3 - 2 * spread);
  return {
    y, base, spread, height, centerY,
    radius: eased * fullRadius,
    state: base + (spread > 0 ? 1 : 0), // the state the visitor is looking at
    inStage: y < track.offsetHeight - 60,
  };
}

function draw({ force = false } = {}) {
  const scroll = readScroll();
  drawLayers(scroll);
  drawTopBar(scroll);
  if (scroll.state !== shownState || force) showState(scroll.state);
  drawSafariBars(scroll, force);
  last = scroll;
  playVideo(Math.max(0, scroll.state - 1), scroll.y < track.offsetHeight - 200);
}

function drawLayers({ base, spread, radius, centerY }) {
  stage.querySelectorAll(".layer").forEach((layer, i) => {
    const leaving = i === base && spread < 1;
    const arriving = i === base + 1 && spread > 0;
    layer.style.visibility = leaving || arriving ? "visible" : "hidden";
    layer.style.clipPath = i === base + 1 && spread < 1 ? `circle(${radius}px at 50% ${centerY}px)` : "none";
  });
}

function drawTopBar({ base, spread, radius, centerY, inStage }) {
  const colorReachedTop = spread > 0 && radius > centerY + 10;
  topBar.classList.toggle("white", inStage && (base > 0 || colorReachedTop));
  topBar.classList.toggle("solid", !inStage);
}

function showState(state) {
  shownState = state;
  dock.querySelectorAll("button").forEach((button, i) => {
    button.classList.toggle("on", i + 1 === state);
    button.setAttribute("aria-current", i + 1 === state);
  });
  const project = stageProjects[Math.max(0, state - 1)];
  device.setAttribute("aria-label", tr({ en: "View project: ", ar: "شاهد المشروع: " }) + project.name);
  device.dataset.open = project.id;
}

// Safari shows the page's own colour behind the status bar and its toolbar, so that colour follows the app on screen.
function drawSafariBars({ y, base, spread, state, radius, centerY, height, inStage }, force) {
  const stateAtTop = spread === 1 || radius > centerY + 10 ? state : base;
  const stateAtBottom = spread === 1 || radius > innerHeight - 10 - centerY ? state : base;
  const stageTint = !coveredByPanel && inStage && stateAtTop > 0 ? colorOf(stateAtTop) : "";
  const pinned = !coveredByPanel && y <= track.offsetHeight - height + 2;
  const atContact = $("contact").getBoundingClientRect().top < 1;
  const tint = pinned ? stageTint : atContact ? CONTACT_COLOR : "";
  if (tint !== pageTint || force) {
    pageTint = tint;
    root.style.backgroundColor = document.body.style.backgroundColor = tint;
    $("theme-color").content = tint || getComputedStyle(document.body).backgroundColor;
  }

  const small = isSmallScreen();
  const pageColor = getComputedStyle(root).getPropertyValue("--bg");
  const spreading = spread > 0 && spread < 1;
  // The same growing circle, drawn as a gradient on the bars above and below the stage.
  const circleAt = (centre) =>
    `radial-gradient(circle at 50% ${centre}px, ${colorOf(state, pageColor)} ${radius}px, ${colorOf(base, pageColor)} ${radius + 1}px)`;
  topBar.style.backgroundColor = small ? stageTint || pageColor : "";
  topBar.style.backgroundImage = small && pinned && spreading ? circleAt(centerY) : "";

  const gap = innerHeight - dock.getBoundingClientRect().bottom - 3;
  const skirtBackground = `${spreading ? circleAt(centerY - innerHeight + gap) + " " : ""}${colorOf(stateAtBottom, pageColor)}`;
  $("safari-skirt").style.cssText = small && pinned && gap > 12 ? `display:block;height:${gap}px;background:${skirtBackground}` : "";
}

function playVideo(index, visible) {
  const current = videos[index];
  if (index !== shownVideo) {
    videos.forEach((video, i) => {
      video.className = i === index ? "on" : i < index ? "past" : "";
      if (i !== index) video.pause();
    });
    current.currentTime = 0;
    if (videos[index + 1]) videos[index + 1].preload = "metadata";
    shownVideo = index;
  }
  const shouldPlay = visible && !document.hidden && !prefersLessMotion() && !isPanelOpen();
  if (shouldPlay && current.paused) current.play().catch(() => {});
  else if (!shouldPlay && !current.paused) current.pause();
}

/* ---------- moving between states ---------- */

export function goToState(state) {
  scrollTo({ top: track.offsetTop + stepHeight() * state, behavior: prefersLessMotion() ? "auto" : "smooth" });
}

let settleTimer = 0;
let touching = false;

// Stopping halfway through a colour change finishes it, or goes back.
function settle() {
  clearTimeout(settleTimer);
  settleTimer = setTimeout(() => {
    if (touching || prefersLessMotion() || coveredByPanel || isPanelOpen()) return;
    const { spread, y, base } = last;
    const halfway = spread > 0 && spread < 1;
    if (halfway && y >= 0 && y < track.offsetHeight - stage.offsetHeight) goToState(base + (spread < 0.5 ? 0 : 1));
  }, SETTLE_MS);
}

/* ---------- Safari strips ---------- */

// Safari ignores layers that fill the screen, so two thin strips carry the panel's colour to its bars.
const strips = [...document.querySelectorAll(".safari-strip")];
const showStrips = (on) => strips.forEach((strip) => strip.classList.toggle("on", on));

// After the language curtain, show the strips for a moment so Safari picks up the page colour again.
export function refreshSafariStrips() {
  if (coveredByPanel) return;
  strips.forEach((strip) => (strip.style.background = pageTint || "var(--bg)"));
  showStrips(true);
  setTimeout(() => {
    strips.forEach((strip) => (strip.style.background = ""));
    showStrips(coveredByPanel);
  }, 400);
}

/* ---------- start ---------- */

export function initStage() {
  track.style.setProperty("--n", stageProjects.length);
  $("screen").innerHTML = stageProjects.map(videoHtml).join("");
  videos = [...$("screen").children];

  let frame = 0;
  const requestDraw = () => {
    frame ||= requestAnimationFrame(() => {
      frame = 0;
      draw();
    });
  };
  const refit = () => {
    fitHeadlines();
    draw();
  };

  addEventListener("scroll", requestDraw, { passive: true });
  addEventListener("scroll", settle, { passive: true });
  addEventListener("resize", refit);
  document.addEventListener("visibilitychange", requestDraw);
  document.fonts?.ready.then(refit);
  addEventListener("touchstart", () => { touching = true; clearTimeout(settleTimer); }, { passive: true });
  addEventListener("touchend", () => { touching = false; settle(); }, { passive: true });
  dock.addEventListener("click", (event) => {
    const button = event.target.closest("[data-go]");
    if (button) goToState(Number(button.dataset.go));
  });

  new MutationObserver(() => draw({ force: true })).observe(root, { attributes: true, attributeFilter: ["data-theme"] });
  onPanelChange((event) => {
    if (event === "toggled") return requestDraw();
    coveredByPanel = event === "covered";
    showStrips(coveredByPanel);
    draw({ force: true });
  });
}
