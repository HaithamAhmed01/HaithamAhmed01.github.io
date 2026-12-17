export default {
  id: "daar",
  name: "Daar",
  tagline: { en: "3,000+ tests", ar: "+3,000 اختبار" },
  role: {
    en: "Senior Flutter Developer · Sep 2026 – Present",
    ar: "Senior Flutter Developer · سبتمبر 2026 – الآن",
  },
  summary: {
    en: "Booking app for stays across Saudi Arabia. Sole mobile developer.",
    ar: "تطبيق حجز إقامات في السعودية. المطوّر الوحيد للموبايل.",
  },
  stage: {
    color: "#5b2d86",
    clip: "search",
    highlight: { en: "3,000+", ar: "+3,000" },
    highlightLabel: { en: "automated tests", ar: "اختبار آلي" },
  },
  images: { format: "jpg", screenshots: 6, hasIcon: true, source: "store" },
  links: [
    { label: "App Store", url: "https://apps.apple.com/sa/app/id6791325905" },
    { label: "Google Play", url: "https://play.google.com/store/apps/details?id=com.daarapp.customer" },
  ],
  tech: [
    "Flutter",
    "Clean Architecture",
    "BLoC / Cubit",
    "WebSocket",
    "SQLite",
    "NoonPay",
    "Firebase",
    "Codemagic CI/CD",
  ],
  features: [
    {
      en: "Search by city, dates and guests, with filters and a map view of the results.",
      ar: "بحث بالمدينة والتواريخ وعدد الضيوف، مع فلاتر وعرض النتائج على الخريطة.",
    },
    {
      en: "Unit pages with photos and videos, facilities, guest reviews and the cancellation policy.",
      ar: "صفحة لكل وحدة فيها صور وفيديو والمرافق وتقييمات الضيوف وسياسة الإلغاء.",
    },
    {
      en: "Nightly prices on the calendar and a full breakdown before paying: nights, fees and VAT, with discount codes and wallet balance.",
      ar: "سعر كل ليلة على التقويم وتفصيل كامل قبل الدفع: الليالي والرسوم والضريبة، مع أكواد الخصم ورصيد المحفظة.",
    },
    {
      en: "Pay in full or pay a deposit, by mada and credit cards.",
      ar: "دفع كامل أو عربون، بمدى والبطاقات الائتمانية.",
    },
    {
      en: "Upcoming and previous bookings, directions to the stay, receipts, and chat with the host inside the app.",
      ar: "الحجوزات القادمة والسابقة، الاتجاهات إلى مكان الإقامة، الإيصالات، ومحادثة المضيف من داخل التطبيق.",
    },
    {
      en: "Favourites, booking notifications and ratings, in Arabic and English.",
      ar: "المفضلة وإشعارات الحجز والتقييم، بالعربية والإنجليزية.",
    },
  ],
  story: {
    title: {
      en: "I took over an early version and rebuilt all of it",
      ar: "استلمت نسخة أولية وأعدت بناءها بالكامل",
    },
    intro: {
      en: "Daar is a Saudi platform for booking chalets, apartments, resorts and hotels. I joined in September 2026 as the sole mobile developer. The design, the booking flow, the chat, the security and the way the app is released are all new.",
      ar: "Daar منصة سعودية لحجز الشاليهات والشقق والمنتجعات والفنادق. انضممت في سبتمبر 2026 كالمطوّر الوحيد للموبايل. التصميم ورحلة الحجز والمحادثة والأمان وطريقة إصدار التطبيق كلها جديدة.",
    },
    facts: [
      {
        value: { en: "100%", ar: "100%" },
        label: {
          en: "of the app's code was written after I took over",
          ar: "من كود التطبيق كُتب بعد استلامي له",
        },
      },
      {
        value: { en: "3,000+", ar: "+3,000" },
        label: {
          en: "automated tests, where there was one template test",
          ar: "اختبار آلي، بعد أن كان هناك اختبار افتراضي واحد",
        },
      },
      {
        value: { en: "7 weeks", ar: "7 أسابيع" },
        label: {
          en: "from my first commit to the App Store release",
          ar: "من أول commit لي حتى النشر على App Store",
        },
      },
    ],
    chapters: [
      {
        title: { en: "Every screen, redesigned", ar: "كل شاشة بتصميم جديد" },
        text: {
          en: "Onboarding, sign-in, home, search, stay pages, bookings, wallet and account, all rebuilt to the new design in Arabic and English, with smooth motion between pages and layouts tested on small phones and large text.",
          ar: "الترحيب والدخول والرئيسية والبحث وصفحات الإقامة والحجوزات والمحفظة والحساب، كلها بُنيت من جديد بالعربية والإنجليزية، مع حركة سلسة بين الصفحات واختبار على الشاشات الصغيرة والخط الكبير.",
        },
      },
      {
        title: { en: "Search that narrows down fast", ar: "بحث يوصلك بسرعة" },
        text: {
          en: "Filters with a live result count, sorting, and a map with price pins. Before booking, the map shows only an approximate area, so the host's exact address stays private.",
          ar: "فلاتر مع عدد النتائج لحظيًا، وترتيب، وخريطة عليها الأسعار. قبل الحجز تعرض الخريطة منطقة تقريبية فقط، ليبقى عنوان المضيف خاصًا.",
        },
      },
      {
        title: { en: "Booking that holds your stay", ar: "حجز يحفظ لك المكان" },
        text: {
          en: "The unit is held with a countdown while the guest pays through NoonPay. Coupons, wallet balance, deposits and paying the rest later all work on the same booking, with a receipt saved as PDF.",
          ar: "الوحدة محجوزة لك بعدّاد أثناء الدفع عبر NoonPay. الكوبونات ورصيد المحفظة والعربون ودفع الباقي لاحقًا كلها على نفس الحجز، مع إيصال يُحفظ PDF.",
        },
      },
      {
        title: { en: "Chat that survives a lost connection", ar: "محادثة تتحمل انقطاع الإنترنت" },
        text: {
          en: "Built again from zero. A message is saved on the phone and shown at once, then sent by itself, in order, when the connection returns. Photos, videos and files included.",
          ar: "بُنيت من الصفر. الرسالة تُحفظ على الهاتف وتظهر فورًا، ثم تُرسل وحدها بالترتيب عند عودة الاتصال، ومعها الصور والفيديو والملفات.",
        },
      },
      {
        title: { en: "Security in layers", ar: "أمان على طبقات" },
        text: {
          en: "Aligned with OWASP MASVS: certificate pinning, the session token in Keychain and Keystore, Firebase App Check, tamper detection, obfuscated builds and a payment page hidden from screenshots.",
          ar: "وفق إرشادات OWASP MASVS: تثبيت الشهادات، ورمز الجلسة في Keychain و Keystore، و Firebase App Check، وكشف التعديل على التطبيق، وتشويش الكود، وإخفاء صفحة الدفع من لقطات الشاشة.",
        },
      },
      {
        title: { en: "Code that guards itself", ar: "كود يحمي نفسه" },
        text: {
          en: "Reorganised into Clean Architecture with BLoC. Tests fail when a layer or a design rule is broken, so the structure holds as the app grows.",
          ar: "أعدت تنظيمه بـ Clean Architecture و BLoC. الاختبارات تفشل عند كسر قاعدة في الطبقات أو التصميم، فيبقى البناء سليمًا مع نمو التطبيق.",
        },
      },
      {
        title: { en: "Honest when something fails", ar: "واضح عند حدوث مشكلة" },
        text: {
          en: "The app can tell a lost connection from a server that is down, and says which one it is. Every failed page offers a clear way to try again.",
          ar: "التطبيق يفرّق بين انقطاع الإنترنت وتوقف الخادم، ويوضح السبب. وكل صفحة لم تُحمَّل فيها طريقة واضحة لإعادة المحاولة.",
        },
      },
      {
        title: { en: "Releases without manual steps", ar: "إصدارات بدون خطوات يدوية" },
        text: {
          en: "Every push to the main branch builds the app and sends it to testers. One version tag sends it to the App Store and Google Play through Codemagic.",
          ar: "كل push على الفرع الرئيسي يبني التطبيق ويرسله للمختبرين، ووسم إصدار واحد يرسله إلى App Store و Google Play عبر Codemagic.",
        },
      },
    ],
    featuredClip: {
      clip: "chat",
      alt: {
        en: "The Daar chat: two messages wait while the phone is offline, then send by themselves",
        ar: "محادثة Daar: رسالتان تنتظران أثناء انقطاع الإنترنت ثم تُرسلان وحدهما",
      },
      caption: {
        en: "The connection drops, two messages wait, then send by themselves. Real app, sample data.",
        ar: "ينقطع الإنترنت، تنتظر الرسالتان، ثم تُرسلان وحدهما. التطبيق الحقيقي ببيانات تجريبية.",
      },
    },
  },
  clips: {
    items: [
      {
        clip: "map",
        caption: {
          en: "List to map: each card flies into its price pin.",
          ar: "من القائمة للخريطة: كل بطاقة تطير إلى دبوس سعرها.",
        },
      },
      {
        clip: "search",
        caption: {
          en: "The whole search: type, city, dates and guests, each with its own motion, then the results.",
          ar: "البحث كله: النوع والمدينة والتواريخ والضيوف، لكل خطوة حركتها، ثم النتائج.",
        },
      },
      {
        clip: "favourites",
        caption: {
          en: "Favourites glide between grid and list.",
          ar: "المفضلة تنتقل بسلاسة بين الشبكة والقائمة.",
        },
      },
      {
        clip: "language",
        caption: {
          en: "Switch the language and the whole screen turns around.",
          ar: "غيّر اللغة فتنقلب الشاشة كلها.",
        },
      },
      {
        clip: "splash",
        caption: {
          en: "The logo writes the name, then the welcome pages.",
          ar: "الشعار يكتب الاسم، ثم صفحات الترحيب.",
        },
      },
    ],
  },
};
