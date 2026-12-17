// Starts the page: fills every section, then opens it in the visitor's language.
import { renderEarlierWork } from "./features/earlier-work.js";
import { renderExperience } from "./features/experience.js";
import { initContact } from "./features/contact.js";
import { initLanguage } from "./features/language.js";
import { initNavigation } from "./features/navigation.js";
import { initProjectPage } from "./features/project-page.js";
import { renderRecommendations } from "./features/recommendations.js";
import { initScrollAnimations } from "./features/scroll-animations.js";
import { renderSkills } from "./features/skills.js";
import { initStage, renderStage } from "./features/stage.js";

function renderPage() {
  renderEarlierWork();
  renderExperience();
  renderSkills();
  renderRecommendations();
  renderStage();
}

initStage();
initNavigation();
initProjectPage();
initContact();
renderPage();
initLanguage(renderPage);
initScrollAnimations();
