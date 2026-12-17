export default {
  id: "seyamy",
  name: "Seyamy",
  tagline: { en: "10K+ downloads", ar: "+10 آلاف تحميل" },
  role: { en: "Personal project", ar: "مشروع شخصي" },
  summary: {
    en: "Arabic and English fasting tracker I built and published.",
    ar: "متتبّع صيام بالعربية والإنجليزية بنيته ونشرته.",
  },
  card: { color: "#24506b", clip: "count" },
  images: { format: "png", screenshots: 4, hasIcon: true, source: "store" },
  links: [
    { label: "Google Play", url: "https://play.google.com/store/apps/details?id=com.seyamy.seyamy" },
    { label: "GitHub", url: "https://github.com/HaithamAhmed01/seyamy" },
  ],
  tech: [
    "Flutter",
    "Clean Architecture",
    "BLoC",
    "GetIt",
    "GoRouter",
    "Rive",
    "Lottie",
    "Local notifications",
  ],
  features: [
    { en: "A counter for the days you still have to fast.", ar: "عدّاد للأيام المتبقية عليك من الصيام." },
    { en: "A section on the virtues of fasting.", ar: "قسم عن فضل الصيام." },
    { en: "Reminders through notifications.", ar: "تذكير عبر الإشعارات." },
    { en: "Arabic and English, with small animations.", ar: "بالعربية والإنجليزية، مع حركات بسيطة." },
  ],
  story: {
    title: { en: "Count the days, and get a reminder for each one", ar: "عُدّ الأيام، وتذكير لكل يوم منها" },
    intro: {
      en: "Seyamy helps you keep track of the days you still have to fast. You set how many, the app reminds you the night before and again before suhoor, and the counter goes down each time you mark a day as fasted. Mostafa Fawzi designed it, and I built it and published it on Google Play.",
      ar: "صيامي يساعدك تتابع الأيام المتبقية عليك من الصيام. تحدد عددها، والتطبيق يذكّرك في الليلة السابقة ومرة أخرى قبل السحور، والعدّاد ينقص كلما سجّلت أنك صمت يومًا. صمّمه مصطفى فوزي، وأنا بنيته ونشرته على Google Play.",
    },
    facts: [
      {
        value: { en: "10K+", ar: "+10 آلاف" },
        label: { en: "downloads on Google Play", ar: "تحميل على Google Play" },
      },
      {
        value: { en: "4.5", ar: "4.5" },
        label: { en: "rating on Google Play", ar: "تقييم على Google Play" },
      },
      {
        value: { en: "3 kinds", ar: "3 أنواع" },
        label: {
          en: "of reminders: your days, Mondays and Thursdays, the white days",
          ar: "من التذكير: أيامك، والاثنين والخميس، والأيام البيض",
        },
      },
    ],
    chapters: [
      {
        title: { en: "Design and build", ar: "التصميم والبناء" },
        text: {
          en: "A personal project. Mostafa Fawzi designed the screens; I built the app in Flutter, published it on Google Play, and keep its source code public on GitHub.",
          ar: "مشروع شخصي. صمّم مصطفى فوزي الشاشات، وأنا بنيت التطبيق بـ Flutter ونشرته على Google Play، والكود مفتوح على GitHub.",
        },
      },
      {
        title: { en: "Your days, counted", ar: "أيامك معدودة" },
        text: {
          en: "Pick the number of days from a wheel. Each time you tap \"Fast for a day\" the counter goes down, with a short congratulation and confetti. When it reaches zero, the reminders stop.",
          ar: "تختار عدد الأيام من عجلة أرقام. كل مرة تضغط \"صمت يومًا\" ينقص العدّاد، مع تهنئة قصيرة واحتفال. وعندما يصل للصفر تتوقف التذكيرات.",
        },
      },
      {
        title: { en: "Reminded on time", ar: "تذكير في وقته" },
        text: {
          en: "A reminder the evening before each fasting day and another before suhoor. You can also turn on weekly reminders for Mondays and Thursdays, and for the white days, the 13th, 14th and 15th of each Hijri month.",
          ar: "تذكير في مساء اليوم السابق لكل يوم صيام، وآخر قبل السحور. ويمكن أيضًا تفعيل تذكير أسبوعي بصيام الاثنين والخميس، وتذكير بالأيام البيض: 13 و14 و15 من كل شهر هجري.",
        },
      },
      {
        title: { en: "The virtues of fasting", ar: "فضل الصيام" },
        text: {
          en: "Seven sections with hadith on the ten days of Dhul-Hijjah, Mondays and Thursdays, Shawwal, the white days, Ashura and Arafah, plus what breaks a fast.",
          ar: "سبعة أقسام بالأحاديث عن العشر من ذي الحجة، والاثنين والخميس، والست من شوال، والأيام البيض، وعاشوراء، وعرفة، ومبطلات الصيام.",
        },
      },
      {
        title: { en: "Two languages, light and dark", ar: "لغتان، فاتح وداكن" },
        text: {
          en: "Arabic and English with the layout turning right-to-left, a dark or automatic theme, and small Rive and Lottie animations.",
          ar: "العربية والإنجليزية مع قلب الواجهة من اليمين لليسار، ووضع داكن أو تلقائي، وحركات بسيطة بـ Rive و Lottie.",
        },
      },
      {
        title: { en: "Published", ar: "النشر" },
        text: {
          en: "Seyamy is live on Google Play with more than 10,000 downloads and a 4.5 rating.",
          ar: "صيامي متاح على Google Play بأكثر من 10 آلاف تحميل وتقييم 4.5.",
        },
      },
    ],
  },
  clips: {
    title: { en: "App tour", ar: "جولة في التطبيق" },
    note: { en: "Recorded in the real app.", ar: "تسجيلات من التطبيق الحقيقي." },
    groups: [
      {
        label: { en: "Start", ar: "البداية" },
        tone: "grey",
        items: [
          {
            clip: "start",
            caption: {
              en: "The logo, the welcome pages, then home.",
              ar: "الشعار، ثم صفحات الترحيب، ثم الرئيسية.",
            },
          },
        ],
      },
      {
        label: { en: "Fasting", ar: "الصيام" },
        tone: "green",
        items: [
          {
            clip: "count",
            caption: { en: "Set the days, then mark one as fasted.", ar: "تحديد الأيام، ثم تسجيل يوم صيام." },
          },
          {
            clip: "virtues",
            caption: {
              en: "The virtues of fasting, one section open.",
              ar: "فضل الصيام، مع فتح أحد الأقسام.",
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
            caption: {
              en: "Reminders on, English, then dark mode.",
              ar: "تفعيل التذكير، ثم الإنجليزية، ثم الوضع الداكن.",
            },
          },
        ],
      },
    ],
  },
};
