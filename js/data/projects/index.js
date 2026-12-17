// All projects. To add one: create its file here, then add it to one of the two lists below.
import bareeq from "./bareeq.js";
import daar from "./daar.js";
import donedeal from "./donedeal.js";
import fff from "./fff.js";
import fitpod from "./fitpod.js";
import gradvest from "./gradvest.js";
import laundry from "./laundry.js";
import mskcare from "./mskcare.js";
import mufead from "./mufead.js";
import satax from "./satax.js";
import seyamy from "./seyamy.js";

// Main apps, in the order they appear on the phone. Each needs a `stage` block.
export const stageProjects = [daar, mufead, fitpod, laundry, mskcare];

// "Earlier work" row. Each needs a `card` block.
export const earlierProjects = [seyamy, fff, bareeq, donedeal, satax, gradvest];

const all = [...stageProjects, ...earlierProjects];
export const findProject = (id) => all.find((project) => project.id === id);
