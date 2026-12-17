// English / Arabic. Texts written in index.html keep their Arabic in data-ar (and data-ph-ar for placeholders);
// texts from js/data go through tr(), so switching renders those sections again.
import { $, prefersLessMotion } from "../core/dom.js";
import { isArabic, setArabic } from "../core/i18n.js";
import { refreshPanel } from "../core/panel.js";
import { refreshSafariStrips } from "./stage.js";

const CURTAIN_UP_MS = 750;
const CURTAIN_DONE_MS = 1500;
const curtain = $("curtain");
let switching = false;
let renderPage;

const otherLanguage = () => (isArabic ? "English" : "العربية");

function rememberEnglish() {
  document.querySelectorAll("[data-ar]").forEach((el) => (el.dataset.en = el.innerHTML));
  document.querySelectorAll("[data-ph-ar]").forEach((el) => (el.dataset.phEn = el.placeholder));
}

function switchLanguage() {
  setArabic(!isArabic);
  document.documentElement.dir = isArabic ? "rtl" : "ltr";
  document.documentElement.lang = isArabic ? "ar" : "en";
  document.querySelectorAll("[data-ar]").forEach((el) => (el.innerHTML = isArabic ? el.dataset.ar : el.dataset.en));
  document.querySelectorAll("[data-ph-ar]").forEach((el) => (el.placeholder = isArabic ? el.dataset.phAr : el.dataset.phEn));
  document.querySelectorAll("[data-dir]").forEach((el) => (el.dir = isArabic ? "rtl" : "ltr"));
  $("language-button").textContent = otherLanguage();
  $("contact-status").textContent = "";
  renderPage();
  resetEarlierRow();
  refreshPanel();
  try { localStorage.setItem("lang", isArabic ? "ar" : "en"); } catch {}
}

// Safari keeps the sideways row at its old edge when the direction flips, so the last app would show first.
function resetEarlierRow() {
  const row = $("earlier-list");
  const toStart = () => (row.scrollLeft = 0);
  row.style.scrollSnapType = "none";
  toStart();
  requestAnimationFrame(() => {
    toStart();
    requestAnimationFrame(() => {
      toStart();
      row.style.scrollSnapType = "";
    });
  });
}

// A curtain rises with the new language's name, the page flips under it, then it lifts.
function switchBehindCurtain() {
  if (switching) return;
  if (prefersLessMotion()) return switchLanguage();
  switching = true;
  $("curtain-word").textContent = otherLanguage();
  curtain.className = "curtain in";
  setTimeout(() => {
    switchLanguage();
    scrollTo({ top: scrollY, behavior: "instant" });
    curtain.className = "curtain in out";
  }, CURTAIN_UP_MS);
  setTimeout(() => {
    curtain.className = "curtain";
    switching = false;
    refreshSafariStrips();
  }, CURTAIN_DONE_MS);
}

// Opens in the language from ?lang=ar, or the visitor's last choice.
function wantsArabic() {
  try {
    return (new URLSearchParams(location.search).get("lang") || localStorage.getItem("lang")) === "ar";
  } catch {
    return false;
  }
}

export function initLanguage(render) {
  renderPage = render;
  rememberEnglish();
  $("language-button").addEventListener("click", switchBehindCurtain);
  if (wantsArabic()) switchLanguage();
}
