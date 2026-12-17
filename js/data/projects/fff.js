export default {
  id: "fff",
  name: "FFF Real Estate",
  tagline: { en: "User and agent apps", ar: "تطبيقا المستخدم والوكيل" },
  role: { en: "Flutter Developer at Grids Apps · 2022", ar: "مطوّر Flutter في Grids Apps · 2022" },
  summary: { en: "Real estate app with user and agent apps.", ar: "تطبيق عقارات بتطبيقين للمستخدم والوكيل." },
  card: { color: "#2f4b7c", clip: "start" },
  images: { format: "jpg", screenshots: 3, hasIcon: true, source: "mockup" },
  tech: ["Flutter", "BLoC", "Dio", "Arabic / English"],
  features: [
    {
      en: "User app: browse projects and properties, search, and open full property details.",
      ar: "تطبيق المستخدم: تصفح المشاريع والعقارات، البحث، وفتح تفاصيل العقار كاملة.",
    },
    { en: "Agent profiles and a favourites list.", ar: "صفحات الوكلاء وقائمة المفضلة." },
    {
      en: "Agent app: add properties with photos and manage them.",
      ar: "تطبيق الوكيل: إضافة العقارات بالصور وإدارتها.",
    },
    { en: "Credit packages and a transactions list for agents.", ar: "باقات رصيد وقائمة المعاملات للوكلاء." },
  ],
  story: {
    title: { en: "Two apps, one property market", ar: "تطبيقان لسوق عقاري واحد" },
    intro: {
      en: "FFF Real Estate connects people looking for a home with the agents who list them. At Grids Apps I built both apps on my own in Flutter, with no designer and one backend developer on the API: one app where users browse projects and properties, and one where agents post their listings and follow them.",
      ar: "FFF Real Estate يربط من يبحث عن عقار بالوكلاء الذين يعرضونه. في Grids Apps بنيت التطبيقين بمفردي بـ Flutter، دون مصمم ومع مطوّر باك إند واحد للـ API: تطبيق يتصفح فيه المستخدم المشاريع والعقارات، وتطبيق ينشر فيه الوكيل عقاراته ويتابعها.",
    },
    facts: [
      {
        value: { en: "2 apps", ar: "تطبيقان" },
        label: { en: "one for users, one for agents", ar: "واحد للمستخدمين وواحد للوكلاء" },
      },
      {
        value: { en: "8", ar: "8" },
        label: { en: "property types, from apartments to offices", ar: "أنواع عقارات، من الشقق إلى المكاتب" },
      },
      {
        value: { en: "Solo", ar: "بمفردي" },
        label: { en: "both apps, with no designer", ar: "التطبيقان، دون مصمم" },
      },
    ],
    chapters: [
      {
        title: { en: "Browse and save", ar: "تصفّح واحفظ" },
        text: {
          en: "The home screen shows featured projects and the latest properties. Each listing opens with a photo gallery, rooms, area and location, and a heart saves it to favourites.",
          ar: "الشاشة الرئيسية تعرض المشاريع المميزة وأحدث العقارات. كل عقار يفتح بمعرض صور وعدد الغرف والمساحة والموقع، وزر القلب يحفظه في المفضلة.",
        },
      },
      {
        title: { en: "Search that narrows down", ar: "بحث يضيّق النتائج" },
        text: {
          en: "Filters for sale or rent, property type, price and area ranges, and bedrooms, bathrooms and floors, for properties or projects.",
          ar: "فلاتر للبيع أو الإيجار، ونوع العقار، ونطاق السعر والمساحة، وعدد غرف النوم والحمامات والطوابق، للعقارات أو المشاريع.",
        },
      },
      {
        title: { en: "Projects and agents", ar: "المشاريع والوكلاء" },
        text: {
          en: "Projects show their blocks, floors and flats. Every agent has a profile with their listings, and the enquiry form opens already filled with the property's name.",
          ar: "المشاريع تعرض عدد المباني والطوابق والشقق. لكل وكيل صفحة بعقاراته، ونموذج الاستفسار يفتح وفيه اسم العقار جاهزًا.",
        },
      },
      {
        title: { en: "The agent app", ar: "تطبيق الوكيل" },
        text: {
          en: "Agents see how many listings are approved, pending or rejected, and add a new one with its type, category, photos, location, rooms, price and currency. Each listing waits for approval before it goes live.",
          ar: "الوكيل يرى عدد عقاراته المقبولة والمنتظرة والمرفوضة، ويضيف عقارًا جديدًا بنوعه وتصنيفه وصوره وموقعه وغرفه وسعره وعملته. وكل عقار ينتظر الموافقة قبل أن يظهر.",
        },
      },
      {
        title: { en: "Credits to post", ar: "رصيد للنشر" },
        text: {
          en: "Agents buy packages of post credits and see their transactions in the app.",
          ar: "الوكيل يشتري باقات رصيد للنشر، ويتابع معاملاته داخل التطبيق.",
        },
      },
      {
        title: { en: "Arabic and English", ar: "العربية والإنجليزية" },
        text: {
          en: "Both apps switch between Arabic and English, with the layout turning right-to-left and the listings in the chosen language.",
          ar: "التطبيقان يتنقلان بين العربية والإنجليزية، مع قلب الواجهة من اليمين لليسار وعرض العقارات باللغة المختارة.",
        },
      },
      {
        title: { en: "Shipped", ar: "النشر" },
        text: {
          en: "Both apps were published on the stores. The project stopped after that, so the server is offline.",
          ar: "نُشر التطبيقان على المتاجر، ثم توقف المشروع، فالسيرفر متوقف الآن.",
        },
      },
    ],
  },
  clips: {
    title: { en: "App tour", ar: "جولة في التطبيق" },
    note: {
      en: "Recorded in the real apps, with demo data while the server is offline.",
      ar: "تسجيلات من التطبيقين الحقيقيين، ببيانات تجريبية لأن السيرفر متوقف.",
    },
    groups: [
      {
        label: { en: "User app", ar: "تطبيق المستخدم" },
        tone: "green",
        items: [
          {
            clip: "start",
            caption: {
              en: "The logo, the welcome pages, then the home screen.",
              ar: "الشعار، ثم صفحات الترحيب، ثم الرئيسية.",
            },
          },
          {
            clip: "property",
            caption: {
              en: "Save a property, open its gallery, then ask about it.",
              ar: "حفظ عقار، ثم معرض صوره، ثم الاستفسار عنه.",
            },
          },
          {
            clip: "search",
            caption: { en: "Filter for rent and two bedrooms.", ar: "فلتر للإيجار وغرفتي نوم." },
          },
          {
            clip: "arabic",
            caption: {
              en: "The app in Arabic, then a project's details.",
              ar: "التطبيق بالعربية، ثم تفاصيل مشروع.",
            },
          },
        ],
      },
      {
        label: { en: "Agent app", ar: "تطبيق الوكيل" },
        tone: "blue",
        items: [
          {
            clip: "agent",
            caption: {
              en: "The dashboard, my listings, then credit packages.",
              ar: "لوحة التحكم، ثم عقاراتي، ثم باقات الرصيد.",
            },
          },
          {
            clip: "add",
            caption: { en: "Adding a new property, step by step.", ar: "إضافة عقار جديد، خطوة بخطوة." },
          },
        ],
      },
    ],
  },
};
