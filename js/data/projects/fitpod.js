export default {
  id: "fitpod",
  name: "Fitpod",
  tagline: { en: "13K+ downloads", ar: "+13 ألف تحميل" },
  role: { en: "Mobile Lead at Elmam", ar: "قائد الموبايل في Elmam" },
  summary: { en: "Gym app. Led delivery with the client.", ar: "تطبيق جيم. قدت التسليم مع العميل." },
  stage: {
    color: "#b84a00",
    clip: "find",
    highlight: { en: "13K+", ar: "+13 ألف" },
    highlightLabel: { en: "downloads on both stores", ar: "تحميل على المتجرين" },
  },
  images: { format: "jpg", screenshots: 6, hasIcon: true, source: "store" },
  links: [
    { label: "App Store", url: "https://apps.apple.com/sa/app/id6480576778" },
    { label: "Google Play", url: "https://play.google.com/store/apps/details?id=com.elmam.fitpod" },
  ],
  tech: ["Flutter", "BLoC", "GetIt", "GoRouter", "Dio", "Moyasar", "Google Maps", "Firebase Messaging", "QR"],
  features: [
    { en: "Find the closest pod on the map.", ar: "إيجاد أقرب Pod على الخريطة." },
    { en: "Book a time slot that suits you.", ar: "حجز الوقت المناسب." },
    { en: "Show a QR code at the gym to confirm the booking.", ar: "إظهار رمز QR عند الوصول لتأكيد الحجز." },
    { en: "Subscriptions and online payment.", ar: "اشتراكات ودفع إلكتروني." },
    {
      en: "Reservations list and push notifications, in Arabic and English.",
      ar: "قائمة الحجوزات والإشعارات، بالعربية والإنجليزية.",
    },
  ],
  story: {
    title: { en: "From phone to gym door", ar: "من الهاتف إلى باب الجيم" },
    intro: {
      en: "Fitpod runs small container gyms in Saudi neighbourhoods. I gathered the requirements on site with the client, then built and shipped the app: find the nearest pod, book an hour, pay, and walk in with a QR code.",
      ar: "Fitpod جيمات صغيرة داخل حاويات في أحياء السعودية. جمعت المتطلبات في الموقع مع العميل، ثم بنيت التطبيق ونشرته: تجد أقرب Pod، وتحجز ساعة، وتدفع، وتدخل برمز QR.",
    },
    facts: [
      {
        value: { en: "13K+", ar: "+13 ألف" },
        label: { en: "downloads on the App Store and Google Play", ar: "تحميل على App Store و Google Play" },
      },
      {
        value: { en: "3 ways", ar: "3 طرق" },
        label: {
          en: "to pay: card, Apple Pay or prepaid sessions",
          ar: "للدفع: البطاقة أو Apple Pay أو الحصص المدفوعة مسبقًا",
        },
      },
      {
        value: { en: "7 weeks", ar: "7 أسابيع" },
        label: { en: "from the first commit to the App Store", ar: "من أول commit حتى App Store" },
      },
    ],
    chapters: [
      {
        title: { en: "Requirements on site", ar: "المتطلبات من الموقع" },
        text: {
          en: "I gathered the requirements with the client on site and turned them into one clear path: find a pod, book, pay, walk in.",
          ar: "جمعت المتطلبات مع العميل في الموقع وحوّلتها إلى مسار واحد واضح: تجد الـ Pod، تحجز، تدفع، وتدخل.",
        },
      },
      {
        title: { en: "The nearest pod first", ar: "أقرب Pod أولًا" },
        text: {
          en: "The app uses the phone's location, or a point picked on the map, and shows the nearby branches with their distance. Guests can look around before signing up.",
          ar: "التطبيق يستخدم موقع الهاتف أو نقطة تختارها على الخريطة، ويعرض الفروع القريبة مع المسافة. والزائر يقدر يتصفح قبل التسجيل.",
        },
      },
      {
        title: { en: "Book an hour", ar: "احجز ساعة" },
        text: {
          en: "Each branch lists its classes. The member picks a day, sees which hours are free and which are taken, then reviews the price with VAT and an optional coupon code.",
          ar: "كل فرع يعرض حصصه. المشترك يختار اليوم ويرى الساعات المتاحة والمحجوزة، ثم يراجع السعر مع الضريبة وكود الخصم إن وُجد.",
        },
      },
      {
        title: { en: "Three ways to pay", ar: "ثلاث طرق للدفع" },
        text: {
          en: "Card and Apple Pay through Moyasar, or sessions from a prepaid package. The packages are bought inside the app too.",
          ar: "البطاقة و Apple Pay عبر Moyasar، أو من حصص باقة مدفوعة مسبقًا. والباقات نفسها تُشترى من داخل التطبيق.",
        },
      },
      {
        title: { en: "A QR code at the door", ar: "رمز QR عند الباب" },
        text: {
          en: "Every upcoming booking has a QR code that confirms it at the gym. It can be shared as an image, and a booking can be cancelled from the same list.",
          ar: "كل حجز قادم له رمز QR يؤكده عند الوصول للجيم. ويمكن مشاركته كصورة، وإلغاء الحجز من نفس القائمة.",
        },
      },
      {
        title: { en: "Sign-in and updates", ar: "الدخول والتحديثات" },
        text: {
          en: "Sign-in with a phone number and a one-time code, push notifications through Firebase, Arabic and English, and a required update when the server asks for a newer version.",
          ar: "الدخول برقم الهاتف ورمز لمرة واحدة، وإشعارات عبر Firebase، بالعربية والإنجليزية، وتحديث إلزامي عندما يطلب الخادم نسخة أحدث.",
        },
      },
      {
        title: { en: "The result", ar: "النتيجة" },
        text: {
          en: "On the App Store about seven weeks after the first commit, and past 13K downloads since.",
          ar: "وصل إلى App Store بعد حوالي سبعة أسابيع من أول commit، وتجاوز 13 ألف تحميل.",
        },
      },
    ],
  },
  clips: {
    title: { en: "App tour", ar: "جولة في التطبيق" },
    note: {
      en: "Recorded in the live app, with a real booking on my own account.",
      ar: "تسجيلات من التطبيق الفعلي، بحجز حقيقي على حسابي.",
    },
    groups: [
      {
        label: { en: "Start", ar: "البداية" },
        tone: "grey",
        items: [
          {
            clip: "start",
            caption: { en: "The logo opens into the home screen.", ar: "الشعار يفتح على الشاشة الرئيسية." },
          },
        ],
      },
      {
        label: { en: "Find", ar: "البحث" },
        tone: "green",
        items: [
          {
            clip: "find",
            caption: {
              en: "Nearest pods, then a new spot on the map.",
              ar: "أقرب الفروع، ثم موقع جديد على الخريطة.",
            },
          },
        ],
      },
      {
        label: { en: "Book", ar: "الحجز" },
        tone: "blue",
        items: [
          {
            clip: "book",
            caption: {
              en: "Class, day and hour, paid from sessions.",
              ar: "الحصة واليوم والساعة، والدفع من الحصص.",
            },
          },
          {
            clip: "qr",
            caption: { en: "The QR code that confirms it at the gym.", ar: "رمز QR يؤكد الحجز عند الوصول." },
          },
        ],
      },
      {
        label: { en: "Packages", ar: "الباقات" },
        tone: "grey",
        items: [
          {
            clip: "plans",
            caption: {
              en: "Session packages, by card or Apple Pay.",
              ar: "باقات الحصص، بالبطاقة أو Apple Pay.",
            },
          },
        ],
      },
    ],
  },
};
