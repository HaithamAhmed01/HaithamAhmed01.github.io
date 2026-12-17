// Small rounded tags. Projects come first and open their page when clicked.
export function tagsHtml(labels, projects = []) {
  if (!labels.length && !projects.length) return "";
  const links = projects.map((project) => `<i data-open="${project.id}">${project.name} ↗︎</i>`);
  return `<div class="tags">${[...links, ...labels.map((label) => `<i>${label}</i>`)].join("")}</div>`;
}
