export default {
  id: "mufead",
  name: "Mufead",
  tagline: { en: "8K+ downloads", ar: "+8 آلاف تحميل" },
  role: {
    en: "Senior Flutter Developer · Jan 2025 – Dec 2026",
    ar: "Senior Flutter Developer · يناير 2025 – ديسمبر 2026",
  },
  summary: {
    en: "Legal services app in Arabic, English and Urdu.",
    ar: "تطبيق خدمات قانونية بالعربية والإنجليزية والأردية.",
  },
  stage: {
    color: "#0a6b4c",
    clip: "order",
    highlight: { en: "8K+", ar: "+8 آلاف" },
    highlightLabel: { en: "downloads on both stores", ar: "تحميل على المتجرين" },
  },
  images: { format: "jpg", screenshots: 5, hasIcon: true, source: "store" },
  links: [
    { label: "App Store", url: "https://apps.apple.com/sa/app/id6747154007" },
    { label: "Google Play", url: "https://play.google.com/store/apps/details?id=com.elmam.mufead" },
  ],
  tech: ["Flutter", "Moyasar", "Apple Pay", "Biometric login", "Arabic / English / Urdu", "RTL", "Dark mode"],
  features: [
    {
      en: "A client submits a request with the basic details of the case.",
      ar: "العميل يرسل طلبًا بالبيانات الأساسية للقضية.",
    },
    {
      en: "The request goes to lawyers who specialise in that field.",
      ar: "الطلب يصل للمحامين المتخصصين في نفس المجال.",
    },
    {
      en: "The client compares the price offers and chooses a lawyer.",
      ar: "العميل يقارن عروض الأسعار ويختار المحامي.",
    },
    {
      en: "Client and lawyer then talk directly inside the app.",
      ar: "بعدها يتواصل العميل والمحامي مباشرة داخل التطبيق.",
    },
    {
      en: "Both sides, client and lawyer, live in one codebase.",
      ar: "طرفا التطبيق، العميل والمحامي، في كود واحد.",
    },
  ],
  story: {
    title: {
      en: "Built from zero, twice, then made for both sides",
      ar: "بنيته من الصفر مرتين، ثم صار للطرفين",
    },
    intro: {
      en: "Mufead connects people who need legal help with licensed lawyers. I built the mobile app from scratch, twice, as the product took shape. The second build put the client app and the lawyer app in one codebase, with each service asking its own questions, sent by the server.",
      ar: "Mufead يربط من يحتاج مساعدة قانونية بمحامين مرخّصين. بنيت تطبيق الموبايل من الصفر مرتين بينما كانت فكرة المنتج تتشكّل. وفي البناء الثاني صار تطبيق العميل وتطبيق المحامي في كود واحد، وأصبحت كل خدمة تسأل أسئلتها الخاصة كما يرسلها الخادم.",
    },
    facts: [
      {
        value: { en: "2 builds", ar: "بناءان" },
        label: { en: "of the app, each from scratch", ar: "للتطبيق، كل مرة من الصفر" },
      },
      {
        value: { en: "3 languages", ar: "3 لغات" },
        label: {
          en: "Arabic, English and Urdu, right-to-left included",
          ar: "العربية والإنجليزية والأردية، مع الاتجاه من اليمين لليسار",
        },
      },
      {
        value: { en: "8K+", ar: "+8 آلاف" },
        label: { en: "downloads on the App Store and Google Play", ar: "تحميل على App Store و Google Play" },
      },
    ],
    chapters: [
      {
        title: { en: "Built twice from zero", ar: "من الصفر مرتين" },
        text: {
          en: "The product changed direction more than once, so the app was rebuilt from scratch twice. The first build was the client app. The second kept what worked and added the lawyer side.",
          ar: "اتجاه المنتج تغيّر أكثر من مرة، فأعدت بناء التطبيق من الصفر مرتين. البناء الأول كان تطبيق العميل، والثاني احتفظ بما نجح وأضاف جانب المحامي.",
        },
      },
      {
        title: { en: "Two apps in one", ar: "تطبيقان في تطبيق واحد" },
        text: {
          en: "Clients and lawyers open the same app, and each gets their own home, orders, notifications and account. Payments, forms, languages and themes are written once and shared.",
          ar: "العميل والمحامي يفتحان نفس التطبيق، ولكل منهما رئيسية وطلبات وإشعارات وحساب خاص به. أما الدفع والنماذج واللغات والثيمات فتُكتب مرة واحدة ويشتركان فيها.",
        },
      },
      {
        title: { en: "Each user kept apart", ar: "كل مستخدم في مساحته" },
        text: {
          en: "Clients and lawyers sign in through separate paths. The account type travels with the session, so a lawyer never lands on a client screen, and an expired session goes back to sign in.",
          ar: "العميل والمحامي يدخلان من مسارين منفصلين. نوع الحساب محفوظ مع الجلسة، فلا يصل المحامي إلى شاشة عميل، والجلسة المنتهية تعود لتسجيل الدخول.",
        },
      },
      {
        title: { en: "Questions from the server", ar: "أسئلة يرسلها الخادم" },
        text: {
          en: "After paying, each legal service asks for its own details. The app draws the form from what the server sends: text, numbers, dates, choices, lists and option cards over two pages, then attachments. A new question needs no app update.",
          ar: "بعد الدفع، كل خدمة قانونية تطلب تفاصيلها الخاصة. التطبيق يرسم النموذج مما يرسله الخادم: نصوص وأرقام وتواريخ واختيارات وقوائم وبطاقات خيارات على صفحتين، ثم المرفقات. والسؤال الجديد لا يحتاج تحديثًا للتطبيق.",
        },
      },
      {
        title: { en: "Offers side by side", ar: "العروض جنبًا إلى جنب" },
        text: {
          en: "A request goes to lawyers in that field. Their offers arrive with the fee, what is paid now and later, the time to finish and the lawyer's rating, with the best offer marked. The client accepts one and confirms the agreement in the app.",
          ar: "الطلب يصل للمحامين في نفس المجال. وتصل عروضهم بالأتعاب، وما يُدفع الآن وما يُدفع لاحقًا، ومدة التنفيذ وتقييم المحامي، مع تمييز أفضل عرض. ثم يقبل العميل عرضًا ويؤكد الاتفاق داخل التطبيق.",
        },
      },
      {
        title: { en: "Paying with Moyasar", ar: "الدفع عبر Moyasar" },
        text: {
          en: "Cards and Apple Pay through Moyasar, with coupon codes and the VAT shown before paying.",
          ar: "البطاقات و Apple Pay عبر Moyasar، مع أكواد الخصم وعرض الضريبة قبل الدفع.",
        },
      },
      {
        title: { en: "Back in with a glance", ar: "دخول بنظرة" },
        text: {
          en: "Clients and lawyers can sign back in with Face ID or a fingerprint. The choice is kept after signing out, and the app checks the session before letting anyone in.",
          ar: "العميل والمحامي يمكنهما الدخول مجددًا بـ Face ID أو البصمة. ويبقى الاختيار محفوظًا بعد تسجيل الخروج، ويتحقق التطبيق من الجلسة قبل السماح بالدخول.",
        },
      },
      {
        title: { en: "Three languages, light and dark", ar: "ثلاث لغات، فاتح وداكن" },
        text: {
          en: "Arabic, English and Urdu, with the layout turning right-to-left, and a dark theme. The app tells the server the chosen language, so notifications arrive in it too.",
          ar: "العربية والإنجليزية والأردية، مع قلب الواجهة من اليمين لليسار، ووضع داكن. والتطبيق يُبلغ الخادم باللغة المختارة، فتصل الإشعارات بها أيضًا.",
        },
      },
    ],
  },
  clips: {
    title: { en: "App tour", ar: "جولة في التطبيق" },
    note: { en: "Recorded in the live app.", ar: "تسجيلات من التطبيق الفعلي." },
    groups: [
      {
        label: { en: "Start", ar: "البداية" },
        tone: "grey",
        items: [
          {
            clip: "onboarding",
            caption: {
              en: "Splash, welcome pages, then sign-in.",
              ar: "شاشة البداية والترحيب، ثم تسجيل الدخول.",
            },
          },
        ],
      },
      {
        label: { en: "Client", ar: "العميل" },
        tone: "green",
        items: [
          { clip: "order", caption: { en: "A new request, step by step.", ar: "طلب جديد خطوة بخطوة." } },
          {
            clip: "client",
            caption: {
              en: "Orders, offers and the matched lawyer.",
              ar: "الطلبات والعروض والمحامي المختار.",
            },
          },
        ],
      },
      {
        label: { en: "Lawyer", ar: "المحامي" },
        tone: "blue",
        items: [
          {
            clip: "offer",
            caption: { en: "Sending an offer, paid in instalments.", ar: "تقديم عرض مقسّم على دفعات." },
          },
          {
            clip: "lawyer",
            caption: {
              en: "Requests, questions, wallet and licence.",
              ar: "الطلبات والأسئلة والمحفظة والرخصة.",
            },
          },
        ],
      },
      {
        label: { en: "Settings", ar: "الإعدادات" },
        tone: "grey",
        items: [
          {
            clip: "settings",
            caption: { en: "Three languages, then dark mode.", ar: "ثلاث لغات، ثم الوضع الداكن." },
          },
        ],
      },
    ],
  },
};
