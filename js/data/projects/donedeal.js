export default {
  id: "donedeal",
  name: "Done Deal",
  tagline: { en: "Real estate", ar: "عقارات" },
  role: { en: "Flutter Developer at Marslia · 2022", ar: "مطوّر Flutter في Marslia · 2022" },
  summary: { en: "Real estate app.", ar: "تطبيق عقارات." },
  card: { color: "#3d5a45", clip: "start" },
  images: { format: "jpg", screenshots: 1, hasIcon: true, source: "mockup" },
  tech: ["Flutter", "BLoC", "Dio", "Cloud Firestore"],
  features: [
    { en: "Home feed of listings with photos and prices.", ar: "صفحة رئيسية للإعلانات بالصور والأسعار." },
    { en: "Search with filters, and a favourites list.", ar: "بحث بفلاتر وقائمة مفضلة." },
    { en: "A news section.", ar: "قسم للأخبار." },
    { en: "Chat inside the app.", ar: "محادثة داخل التطبيق." },
  ],
  story: {
    title: { en: "From listing to commission", ar: "من الإعلان إلى العمولة" },
    intro: {
      en: "Done Deal pays property marketers a commission: they find a listing, send it to a client, and upload the signed contract. I led the project at first, then redesigned the app, connected it to the backend and took it live.",
      ar: "Done Deal يتيح لمسوّقي العقارات كسب عمولة: يجدون العقار، ويرسلونه لعميل، ثم يرفعون العقد الموقّع. قُدت المشروع في البداية، ثم أعدت تصميم التطبيق وربطته بالـ backend ونشرته.",
    },
    facts: [
      {
        value: { en: "2 accounts", ar: "نوعان من الحسابات" },
        label: { en: "marketer and regular user", ar: "مسوّق ومستخدم عادي" },
      },
      {
        value: { en: "6 filters", ar: "6 فلاتر" },
        label: {
          en: "area, price, space, rooms, baths and floor",
          ar: "المنطقة والسعر والمساحة والغرف والحمامات والدور",
        },
      },
      {
        value: { en: "2 languages", ar: "لغتان" },
        label: { en: "Arabic and English", ar: "العربية والإنجليزية" },
      },
    ],
    chapters: [
      {
        title: { en: "Led, then rebuilt", ar: "القيادة ثم إعادة البناء" },
        text: {
          en: "I led the project in its first phase. Later I redesigned the app, connected every screen to the backend API and released it live.",
          ar: "قُدت المشروع في مرحلته الأولى، ثم أعدت تصميم التطبيق وربطت كل شاشاته بالـ API ونشرته.",
        },
      },
      {
        title: { en: "Sign-up and review", ar: "التسجيل والمراجعة" },
        text: {
          en: "Sign-up with a phone number and a 4-digit code, then the marketer uploads the national ID, front and back. The account waits for review before it can work.",
          ar: "التسجيل برقم الهاتف ورمز من 4 أرقام، ثم يرفع المسوّق البطاقة من الأمام والخلف، ويُراجَع الحساب قبل تفعيله.",
        },
      },
      {
        title: { en: "Find a property", ar: "البحث عن عقار" },
        text: {
          en: "A feed of listings with photos, price, rooms, baths and space. Search by name or filter by six fields, and keep a favourites list.",
          ar: "إعلانات بالصور والسعر والغرف والحمامات والمساحة، وبحث بالاسم أو بستة فلاتر، وقائمة مفضلة.",
        },
      },
      {
        title: { en: "A request for a client", ar: "طلب لعميل" },
        text: {
          en: "The property page shows the photos, features and description. A request sends the client's name, phone and a message.",
          ar: "صفحة العقار تعرض الصور والمميزات والوصف، والطلب يرسل اسم العميل ورقمه ورسالة.",
        },
      },
      {
        title: { en: "Contract and commission", ar: "العقد والعمولة" },
        text: {
          en: "The marketer picks the developer, adds the client and uploads a photo of the contract. The transactions list shows each commission percentage and amount, and the balance sits on the profile.",
          ar: "يختار المسوّق الشركة ويضيف بيانات العميل ويرفع صورة العقد. قائمة المعاملات تعرض نسبة العمولة والمبلغ، والرصيد في الملف الشخصي.",
        },
      },
      {
        title: { en: "News and chat", ar: "الأخبار والمحادثة" },
        text: {
          en: "A news section, chat with the Done Deal team through Firestore, and changing the name and password, in Arabic and English.",
          ar: "قسم للأخبار، ومحادثة مع فريق Done Deal عبر Firestore، وتغيير الاسم وكلمة المرور، بالعربية والإنجليزية.",
        },
      },
      {
        title: { en: "Shipped", ar: "النشر" },
        text: {
          en: "The app went live. Its server is offline now.",
          ar: "نُشر التطبيق، والسيرفر متوقف الآن.",
        },
      },
    ],
  },
  clips: {
    title: { en: "App tour", ar: "جولة في التطبيق" },
    note: {
      en: "Recorded in the real app, with demo data while its server is offline.",
      ar: "تسجيلات من التطبيق الحقيقي، ببيانات تجريبية لأن السيرفر متوقف.",
    },
    groups: [
      {
        label: { en: "Start", ar: "البداية" },
        tone: "grey",
        items: [
          {
            clip: "start",
            caption: {
              en: "Welcome screen, sign-in, then the listings.",
              ar: "شاشة الترحيب وتسجيل الدخول، ثم الإعلانات.",
            },
          },
        ],
      },
      {
        label: { en: "Find", ar: "البحث" },
        tone: "green",
        items: [
          { clip: "search", caption: { en: "Filter by area and rooms.", ar: "فلترة بالمنطقة وعدد الغرف." } },
          {
            clip: "request",
            caption: {
              en: "A property's photos, then a request for a client.",
              ar: "صور العقار، ثم طلب لعميل.",
            },
          },
        ],
      },
      {
        label: { en: "Earn", ar: "العمولة" },
        tone: "blue",
        items: [
          {
            clip: "contract",
            caption: { en: "Send a contract, then see the commission.", ar: "إرسال العقد، ثم العمولة." },
          },
        ],
      },
    ],
  },
};
