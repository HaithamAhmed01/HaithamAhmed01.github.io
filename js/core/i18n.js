// Every text in js/data is a pair: { en: "...", ar: "..." }. tr() picks the one for the current language.
export let isArabic = false;

export function setArabic(value) {
  isArabic = value;
}

export const tr = (text) => (isArabic ? text.ar : text.en);

export const inQuotes = (text) => (isArabic ? `«${text.ar}»` : `“${text.en}”`);
