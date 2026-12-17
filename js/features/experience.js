import { $ } from "../core/dom.js";
import { tr } from "../core/i18n.js";
import { experience } from "../data/experience.js";
import { findProject } from "../data/projects/index.js";
import { tagsHtml } from "./tags.js";

const jobHtml = (job) => `
  <article class="job">
    <div><h3>${tr(job.company)}</h3><div class="when">${tr(job.period)}</div></div>
    <div>
      <div class="role">${tr(job.role)}</div>
      ${job.location ? `<div class="where">${tr(job.location)}</div>` : ""}
      ${job.note ? `<div class="where">${tr(job.note)}</div>` : ""}
      <ul>${job.points.map((point) => `<li>${tr(point)}</li>`).join("")}</ul>
      ${tagsHtml(job.tech, job.projects.map(findProject))}
    </div>
  </article>`;

export function renderExperience() {
  $("experience-list").innerHTML = experience.map(jobHtml).join("");
}
