// The contact page (opens in the panel) and the message form, which also sits at the end of the home page.
import { $ } from "../core/dom.js";
import { isArabic, tr } from "../core/i18n.js";
import { openPanel } from "../core/panel.js";
import { contact } from "../data/contact.js";

const DOWNLOAD_ICON =
  '<span class="download-icon"><svg viewBox="0 0 24 24" fill="none" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"><path d="M12 5v14M6 13l6 6 6-6"/></svg></span>';

// `order` staggers the entrance animation.
const rise = (order, html) => `<div class="rise" style="--i:${order}">${html}</div>`;

function pageHtml() {
  const title = isArabic ? ["خلّينا نشتغل", "سوا"] : ["Let's work", "together"];
  const titleHtml = title.map((line, i) => `<span class="line"><span style="--i:${i}">${line}</span></span>`).join("");
  const intro = tr({
    en: "Open to new roles. Reach me directly, or write to me right here.",
    ar: "متاح لفرص جديدة. راسلني مباشرة أو اكتب لي من هنا.",
  });
  const placeholder = {
    name: tr({ en: "Your name", ar: "اسمك" }),
    email: tr({ en: "Your email", ar: "إيميلك" }),
    message: tr({ en: "Your message", ar: "رسالتك" }),
  };
  const buttons = `<div class="actions">
      <a class="btn main" href="mailto:${contact.email}">${contact.email}</a>
      <a class="btn" href="${contact.whatsapp}" target="_blank" rel="noopener">WhatsApp</a>
      <a class="btn" href="${contact.linkedin}" target="_blank" rel="noopener">LinkedIn</a>
      <a class="btn" href="${contact.cv}" download>${tr({ en: "Download CV", ar: "تنزيل السيرة الذاتية" })} ${DOWNLOAD_ICON}</a>
    </div>`;
  return `<div class="contact-page">
      <h2>${titleHtml}</h2>
      ${rise(0, `<p class="lead">${intro}</p>`)}
      <div class="columns">
        <div>${rise(1, buttons)}</div>
        <form>
          ${rise(2, `<input name="name" required autocomplete="name" placeholder="${placeholder.name}">`)}
          ${rise(3, `<input name="email" type="email" required autocomplete="email" dir="ltr" placeholder="${placeholder.email}">`)}
          ${rise(4, `<textarea name="message" required placeholder="${placeholder.message}"></textarea>`)}
          ${rise(5, `<button class="btn main" type="submit">${tr({ en: "Send", ar: "إرسال" })}</button>`)}
          <div class="status"></div>
        </form>
      </div>
    </div>`;
}

const openContactPage = () => openPanel(pageHtml, (panel) => (panel.querySelector("form").onsubmit = sendMessage));

async function sendMessage(event) {
  event.preventDefault();
  const form = event.target;
  const button = form.querySelector("button");
  const message = Object.fromEntries(new FormData(form));
  const subject = "Portfolio message from " + message.name;
  const setStatus = (text, ok = false) => {
    const status = form.querySelector(".status");
    status.className = ok ? "status ok" : "status";
    status.textContent = tr(text);
  };
  // Fallback: the visitor's own email app, with the message already written.
  const sendByEmailApp = () => {
    const body = `${message.message}\n\n${message.name}\n${message.email}`;
    location.href = `mailto:${contact.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
    setStatus({ en: "Opening your email app to send it…", ar: "جارٍ فتح برنامج البريد لإرسالها…" });
  };

  if (!contact.formKey) return sendByEmailApp();
  button.disabled = true;
  setStatus({ en: "Sending…", ar: "جارٍ الإرسال…" });
  try {
    const response = await fetch("https://api.web3forms.com/submit", {
      method: "POST",
      headers: { "Content-Type": "application/json", Accept: "application/json" },
      body: JSON.stringify({ access_key: contact.formKey, subject, ...message }),
    });
    if (!response.ok) throw new Error(`Form service answered ${response.status}`);
    form.reset();
    setStatus({ en: "Sent. I'll reply soon.", ar: "تم الإرسال. سأرد قريبًا." }, true);
  } catch {
    sendByEmailApp();
  }
  button.disabled = false;
}

export function initContact() {
  $("contact-form").onsubmit = sendMessage;
  document.addEventListener("click", (event) => {
    if (!event.target.closest('.btn[href="#contact"]')) return;
    event.preventDefault();
    openContactPage();
  });
}
