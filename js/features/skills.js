import { $ } from "../core/dom.js";
import { tr } from "../core/i18n.js";
import { approach, skills } from "../data/skills.js";

const comma = { en: ", ", ar: "، " };

export function renderSkills() {
  $("skills-list").innerHTML = skills
    .map((group) => {
      const items = group.items.map((item) => `<bdi>${item}</bdi>`).join(tr(comma));
      return `<div class="skill-row"><h3>${tr(group.title)}</h3><p>${items}</p></div>`;
    })
    .join("");
  $("approach-list").innerHTML = approach
    .map((item) => `<div><h4>${tr(item.title)}</h4><p>${tr(item.text)}</p></div>`)
    .join("");
}
