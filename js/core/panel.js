// The panel that slides up over the page. Project pages and the contact page both open in it.
import { $ } from "./dom.js";

const SLIDE_MS = 700;
const panel = $("panel");
const listeners = [];
let current = null; // { buildHtml, afterOpen } while the panel is open
let coverTimer = 0;

export const isPanelOpen = () => current !== null;

// Calls listener("toggled") at once, and listener("covered" | "uncovered") when the panel has finished covering the page.
export const onPanelChange = (listener) => listeners.push(listener);
const notify = (event) => listeners.forEach((listener) => listener(event));

export function openPanel(buildHtml, afterOpen) {
  const wasOpen = isPanelOpen();
  current = { buildHtml, afterOpen };
  $("panel-content").innerHTML = buildHtml();
  // A history entry, so the phone's back gesture closes the panel instead of leaving the site.
  if (!history.state?.panel) history.pushState({ panel: 1 }, "");
  panel.scrollTop = 0;
  void panel.offsetWidth; // start the slide from its closed position
  panel.classList.add("on");
  panel.setAttribute("aria-hidden", "false");
  document.documentElement.style.overflow = "hidden";
  notify("toggled");
  if (!wasOpen) reportCover("covered", SLIDE_MS);
  afterOpen?.(panel);
}

// Builds the open page again, for example after a language switch.
export function refreshPanel() {
  if (current) openPanel(current.buildHtml, current.afterOpen);
}

export function closePanel({ fromBackButton = false } = {}) {
  if (!current) return;
  current = null;
  if (!fromBackButton && history.state?.panel) history.back();
  document.activeElement?.blur();
  panel.classList.remove("on");
  panel.setAttribute("aria-hidden", "true");
  document.documentElement.style.overflow = "";
  notify("toggled");
  reportCover("uncovered", 0);
}

function reportCover(event, delay) {
  clearTimeout(coverTimer);
  coverTimer = setTimeout(() => notify(event), delay);
}

$("panel-close").addEventListener("click", () => closePanel());
addEventListener("popstate", () => closePanel({ fromBackButton: true }));
addEventListener("keydown", (event) => event.key === "Escape" && closePanel());
if (history.state?.panel) history.replaceState(null, "");
