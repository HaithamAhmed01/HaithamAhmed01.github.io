export const skills = [
  {
    title: { en: "Mobile", ar: "الموبايل" },
    items: [
      "Flutter",
      "Dart",
      "Java",
      "iOS",
      "Android",
      "Google Maps",
      "Deep Linking",
      "Localization and RTL",
    ],
  },
  {
    title: { en: "Architecture", ar: "المعمارية" },
    items: ["Clean Architecture", "BLoC", "Cubit", "MVVM", "SOLID", "GetIt", "GoRouter"],
  },
  {
    title: { en: "Backend integration", ar: "الربط مع الـ Backend" },
    items: [
      "REST APIs",
      "Dio",
      "WebSocket",
      "Firebase Cloud Messaging",
      "SQLite",
      "NoonPay",
      "Moyasar",
      "Apple Pay",
      "mada",
    ],
  },
  {
    title: { en: "App security", ar: "أمان التطبيقات" },
    items: [
      "Keychain / Keystore",
      "Certificate Pinning",
      "Firebase App Check",
      "App Attest",
      "RASP",
      "Code Obfuscation",
      "Screenshot Protection",
      "Biometric Authentication",
      "OWASP MASVS",
    ],
  },
  {
    title: { en: "Testing and delivery", ar: "الاختبار والتسليم" },
    items: ["Unit Testing", "Widget Testing", "CI/CD", "Codemagic", "Fastlane", "Git", "GitHub"],
  },
];

// Taken from the code of the projects themselves.
export const approach = [
  {
    title: { en: "How I choose an architecture", ar: "كيف أختار المعمارية" },
    text: {
      en: "Small and fast-moving apps get feature-first MVVM: each feature has its repo, Cubit and views, with GetIt and GoRouter. It is quick to build and easy for one or two developers, as in Fitpod, MskCare, Laundry Locker and Mufead. Large apps that will live for years get Clean Architecture: data, domain and presentation layers with use cases, and tests that fail when a layer rule is broken, as in both Daar apps.",
      ar: "التطبيقات الصغيرة والسريعة أبنيها بـ MVVM مقسّمة حسب الخاصية: لكل خاصية repo و Cubit وشاشات، مع GetIt و GoRouter. سريعة في البناء وسهلة لمطوّر أو اثنين، كما في Fitpod و MskCare و Laundry Locker و Mufead. والتطبيقات الكبيرة التي ستعيش سنوات أبنيها بـ Clean Architecture: طبقات data و domain و presentation مع use cases، واختبارات تفشل عند كسر قاعدة في الطبقات، كما في تطبيقي Daar.",
    },
  },
  {
    title: { en: "Mentoring", ar: "التدريب" },
    text: {
      en: "I mentored 4 Flutter developers with a weekly meeting and code reviews. Together we built a training app on the same architecture I use in my own work.",
      ar: "درّبت 4 مطوّري Flutter باجتماع أسبوعي ومراجعة للكود، وبنينا معًا تطبيقًا تدريبيًا بنفس المعمارية التي أستخدمها في عملي.",
    },
  },
];
