// Colleagues' words in three places: the home page, beside each app on the stage, and on project pages.
import { $ } from "../core/dom.js";
import { inQuotes, tr } from "../core/i18n.js";
import { homeRecommendations, recommendations, recommendationsUrl, shortQuotes } from "../data/recommendations.js";

const authorHtml = (item) => `<figcaption><b>${item.name}</b>${tr(item.role)}</figcaption>`;

export function renderRecommendations() {
  const [first, ...rest] = homeRecommendations.map(({ project, index }) => recommendations[project][index]);
  // Each word is its own element so scroll-animations.js can bring them into focus one by one.
  const words = inQuotes(first.quote).split(" ").map((word) => `<span class="word">${word}</span>`).join(" ");
  const readAll = tr({ en: "Read them on LinkedIn", ar: "النص الأصلي بالإنجليزية على LinkedIn" });
  $("recommendations-list").innerHTML = `
    <figure class="quote-large"><blockquote>${words}</blockquote>${authorHtml(first)}</figure>
    <div class="quote-grid">${rest.map((item) => `<figure><blockquote>${inQuotes(item.quote)}</blockquote>${authorHtml(item)}</figure>`).join("")}</div>
    <a class="btn" href="${recommendationsUrl}" target="_blank" rel="noopener">${readAll} ↗︎</a>`;
}

export function shortQuoteHtml(projectId) {
  const quote = shortQuotes[projectId];
  if (!quote) return "";
  return `<p class="short-quote">${inQuotes(quote.text)}<b>${recommendations[projectId][quote.from].name}</b></p>`;
}

export function projectRecommendationsHtml(projectId) {
  const source = tr({ en: "On LinkedIn", ar: "الأصل بالإنجليزية على LinkedIn" });
  return (recommendations[projectId] ?? [])
    .map(
      (item) => `
      <figure class="recommendation">
        <blockquote>${inQuotes(item.quote)}</blockquote>
        <figcaption>
          <span><b>${item.name}</b> · ${tr(item.role)}</span>
          <a href="${recommendationsUrl}" target="_blank" rel="noopener">${source} ↗︎</a>
        </figcaption>
      </figure>`,
    )
    .join("");
}
