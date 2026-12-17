// Newest first. `projects` holds project ids; each one becomes a button under the job.
export const experience = [
  {
    company: { en: "Daar", ar: "Daar" },
    period: { en: "Sep 2026 – Present", ar: "سبتمبر 2026 – الآن" },
    role: { en: "Senior Flutter Developer", ar: "Senior Flutter Developer" },
    location: { en: "Remote · Riyadh, Saudi Arabia", ar: "عن بُعد · الرياض، السعودية" },
    points: [
      {
        en: "Sole mobile developer of Daar, a booking app on Google Play and the App Store.",
        ar: "المطوّر الوحيد للموبايل في Daar، تطبيق حجوزات على Google Play و App Store.",
      },
      {
        en: "Real-time chat over WebSocket that works offline: messages queue in SQLite and send on reconnect.",
        ar: "شات لحظي عبر WebSocket يعمل بدون إنترنت: الرسائل تُحفظ في SQLite وتُرسل عند عودة الاتصال.",
      },
      {
        en: "App security aligned with OWASP MASVS: certificate pinning and secure data storage.",
        ar: "أمان التطبيق وفق إرشادات OWASP MASVS: تثبيت الشهادات وتخزين آمن للبيانات.",
      },
      {
        en: "NoonPay checkout (cards, mada) with a timed booking hold, plus Firebase push notifications.",
        ar: "دفع NoonPay (بطاقات، مدى) مع حجز مؤقت بوقت محدد، وإشعارات Firebase.",
      },
      {
        en: "Architecture rules enforced by 3,000+ unit and widget tests, releases automated with Codemagic CI/CD.",
        ar: "قواعد المعمارية محمية بأكثر من 3,000 اختبار unit و widget، والإصدارات آلية عبر Codemagic CI/CD.",
      },
    ],
    tech: ["Flutter", "WebSocket", "SQLite", "NoonPay", "OWASP MASVS", "Codemagic"],
    projects: ["daar"],
  },
  {
    company: { en: "Mufead", ar: "Mufead" },
    period: { en: "Jan 2025 – Dec 2026", ar: "يناير 2025 – ديسمبر 2026" },
    role: { en: "Senior Flutter Developer", ar: "Senior Flutter Developer" },
    location: { en: "Remote · Riyadh, Saudi Arabia", ar: "عن بُعد · الرياض، السعودية" },
    note: {
      en: "Part of Elmam · Full-time until Aug 2026, then part-time",
      ar: "تابع لـ Elmam · دوام كامل حتى أغسطس 2026، ثم دوام جزئي",
    },
    points: [
      {
        en: "Owned a legal services app (8K+ downloads) as sole mobile developer, on Google Play and the App Store.",
        ar: "مسؤول عن تطبيق خدمات قانونية (+8 آلاف تحميل) كمطوّر الموبايل الوحيد، على Google Play و App Store.",
      },
      {
        en: "Client and lawyer apps in one codebase, with biometric authentication and Moyasar payments (Apple Pay).",
        ar: "تطبيق العميل والمحامي في كود واحد، مع الدخول بالبصمة ودفع Moyasar (Apple Pay).",
      },
      {
        en: "Directed the designer and backend developers on how each feature should be built, and kept the delivery timeline.",
        ar: "وجّهت المصمم ومطوّري الـ backend في طريقة بناء كل خاصية، وحافظت على مواعيد التسليم.",
      },
      {
        en: "Localized into Arabic, English and Urdu with RTL and dark mode.",
        ar: "التطبيق بالعربية والإنجليزية والأردية مع RTL والوضع الداكن.",
      },
    ],
    tech: ["Flutter", "Moyasar", "Apple Pay", "Biometrics", "RTL"],
    projects: ["mufead"],
  },
  {
    company: { en: "Elmam", ar: "Elmam" },
    period: { en: "Oct 2023 – May 2026", ar: "أكتوبر 2023 – مايو 2026" },
    role: { en: "Senior Flutter Developer / Mobile Lead", ar: "Senior Flutter Developer / Mobile Lead" },
    location: { en: "Riyadh, Saudi Arabia", ar: "الرياض، السعودية" },
    points: [
      {
        en: "Gathered requirements on site with the Fitpod client and led delivery of the app (13K+ downloads).",
        ar: "جمعت المتطلبات في الموقع مع عميل Fitpod وقدت تسليم التطبيق (+13 ألف تحميل).",
      },
      {
        en: "Managed a team of 3 on Laundry Locker, set the timeline and shipped customer and driver apps.",
        ar: "أدرت فريقًا من 3 في Laundry Locker، حددت الجدول الزمني وسلّمت تطبيقي العميل والسائق.",
      },
      {
        en: "Delivered MskCare, a clinic and home-visit booking app with doctor schedules and in-app payments.",
        ar: "سلّمت MskCare، تطبيق حجز عيادات وزيارات منزلية مع جداول الأطباء والدفع داخل التطبيق.",
      },
    ],
    tech: [],
    projects: ["fitpod", "laundry", "mskcare"],
  },
  {
    company: { en: "Freelance", ar: "عمل حر" },
    period: { en: "Jan 2022 – Oct 2024", ar: "يناير 2022 – أكتوبر 2024" },
    role: { en: "Flutter Developer", ar: "مطوّر Flutter" },
    points: [
      {
        en: "Built client apps: Fuel Station (customer and driver), Health Rific (medical), Gradvest and Sonaa Alheer.",
        ar: "بنيت تطبيقات لعملاء: Fuel Station (العميل والسائق)، Health Rific (طبي)، Gradvest و Sonaa Alheer.",
      },
    ],
    tech: [],
    projects: ["gradvest"],
  },
  {
    company: { en: "Marslia", ar: "Marslia" },
    period: { en: "May 2022 – Dec 2022", ar: "مايو 2022 – ديسمبر 2022" },
    role: { en: "Flutter Developer", ar: "مطوّر Flutter" },
    points: [
      {
        en: "Shipped Bareeq (car wash, customer and worker apps), Sata Express (shipping) and Done Deal (real estate).",
        ar: "سلّمت Bareeq (غسيل سيارات، تطبيقا العميل والعامل)، Sata Express (شحن) و Done Deal (عقارات).",
      },
    ],
    tech: [],
    projects: ["bareeq", "satax", "donedeal"],
  },
  {
    company: { en: "Grids Apps", ar: "Grids Apps" },
    period: { en: "Jan 2022 – May 2022", ar: "يناير 2022 – مايو 2022" },
    role: { en: "Flutter Developer", ar: "مطوّر Flutter" },
    points: [
      {
        en: "Built FFF Real Estate (user and agent apps), Freeline (e-commerce) and IBAL (education).",
        ar: "بنيت FFF Real Estate (تطبيقا المستخدم والوكيل)، Freeline (تجارة إلكترونية) و IBAL (تعليم).",
      },
    ],
    tech: [],
    projects: ["fff"],
  },
];
