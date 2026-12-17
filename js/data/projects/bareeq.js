export default {
  id: "bareeq",
  name: "Bareeq",
  tagline: { en: "Customer and worker apps", ar: "تطبيقا العميل والعامل" },
  role: { en: "Flutter Developer at Marslia · 2022", ar: "مطوّر Flutter في Marslia · 2022" },
  summary: {
    en: "Car wash app with customer and worker apps.",
    ar: "تطبيق غسيل سيارات بتطبيقين للعميل والعامل.",
  },
  card: { color: "#1f6f8b", clip: "worker" },
  images: { format: "jpg", screenshots: 2, hasIcon: true, source: "mockup" },
  tech: ["Flutter", "BLoC", "Dio", "Google Maps", "Firebase Messaging"],
  features: [
    {
      en: "Customer app: choose a wash package and add the car details.",
      ar: "تطبيق العميل: اختيار باقة الغسيل وإضافة بيانات السيارة.",
    },
    {
      en: "Set the location on the map and the preferred times.",
      ar: "تحديد الموقع على الخريطة والمواعيد المفضلة.",
    },
    { en: "Follow orders and rate the service.", ar: "متابعة الطلبات وتقييم الخدمة." },
    {
      en: "Worker app: receive orders and take photos before and after the wash.",
      ar: "تطبيق العامل: استلام الطلبات والتصوير قبل وبعد الغسيل.",
    },
  ],
  story: {
    title: { en: "A car wash that comes with photos", ar: "غسيل سيارات بالصور قبل وبعد" },
    intro: {
      en: "Bareeq is a car wash service that comes to the car. I built its two Flutter apps: one where customers buy wash packages and follow their orders, and one where workers take the orders and photograph each car before and after the wash.",
      ar: "Bareeq خدمة غسيل سيارات تأتي إلى مكان السيارة. بنيت تطبيقيها بـ Flutter: تطبيق يشتري فيه العميل باقات الغسيل ويتابع طلباته، وتطبيق يستلم فيه العامل الطلبات ويصوّر كل سيارة قبل الغسيل وبعده.",
    },
    facts: [
      {
        value: { en: "2 apps", ar: "تطبيقان" },
        label: { en: "one for customers, one for workers", ar: "واحد للعملاء وواحد للعمال" },
      },
      {
        value: { en: "Monthly", ar: "شهرية" },
        label: { en: "wash packages, paid by card", ar: "باقات غسيل، والدفع بالبطاقة" },
      },
      {
        value: { en: "Before & after", ar: "قبل وبعد" },
        label: { en: "photos for each wash", ar: "صور لكل غسلة" },
      },
    ],
    chapters: [
      {
        title: { en: "Two apps, one service", ar: "تطبيقان لخدمة واحدة" },
        text: {
          en: "The customer app sells the washes and shows each order. The worker app lists the orders waiting, with the car, the plate, the area and the customer's preferred time.",
          ar: "تطبيق العميل يبيع الغسلات ويعرض كل طلب. وتطبيق العامل يعرض الطلبات المنتظرة، مع السيارة واللوحة والمنطقة والوقت المفضل للعميل.",
        },
      },
      {
        title: { en: "Packages and payment", ar: "الباقات والدفع" },
        text: {
          en: "Monthly packages with the number of washes and a price that includes tax, paid by card through a payment page inside the app. A single wash outside the packages can be ordered too.",
          ar: "باقات شهرية بعدد الغسلات وسعر شامل الضريبة، والدفع بالبطاقة عبر صفحة دفع داخل التطبيق. ويمكن أيضًا طلب غسلة واحدة خارج الباقات.",
        },
      },
      {
        title: { en: "Where and when", ar: "المكان والموعد" },
        text: {
          en: "The customer adds the car, confirms its location on the map, where the app checks it is inside the service area, and picks the preferred days and times. An appointment can be postponed.",
          ar: "العميل يضيف سيارته ويؤكد موقعها على الخريطة، ويتأكد التطبيق أنه داخل منطقة الخدمة، ثم يختار الأيام والأوقات المفضلة. ويمكن تأجيل الموعد.",
        },
      },
      {
        title: { en: "Photos as proof", ar: "الصور كدليل" },
        text: {
          en: "The worker photographs the car before cleaning and again after. Sending the after photos finishes the order, and the customer sees both in the order, then rates the worker.",
          ar: "العامل يصوّر السيارة قبل التنظيف ثم بعده. إرسال صور ما بعد التنظيف ينهي الطلب، ويرى العميل الصورتين في الطلب ثم يقيّم العامل.",
        },
      },
      {
        title: { en: "Workers are checked", ar: "العمال موثّقون" },
        text: {
          en: "A new worker uploads both sides of their national ID, and the account waits for the admin to approve it before any order comes in.",
          ar: "العامل الجديد يرفع وجهي بطاقته الشخصية، وينتظر حسابه موافقة الإدارة قبل أن تصله أي طلبات.",
        },
      },
    ],
  },
  clips: {
    title: { en: "App tour", ar: "جولة في التطبيق" },
    note: {
      en: "Recorded in the real apps, with demo data while their server is offline.",
      ar: "تسجيلات من التطبيقين الحقيقيين، ببيانات تجريبية لأن السيرفر متوقف.",
    },
    groups: [
      {
        label: { en: "Start", ar: "البداية" },
        tone: "grey",
        items: [
          {
            clip: "start",
            caption: {
              en: "Sign in, then the washes left this month.",
              ar: "تسجيل الدخول، ثم الغسلات المتبقية هذا الشهر.",
            },
          },
        ],
      },
      {
        label: { en: "Customer", ar: "العميل" },
        tone: "green",
        items: [
          {
            clip: "plans",
            caption: {
              en: "A package, its details, then the payment summary.",
              ar: "باقة وتفاصيلها، ثم ملخص الدفع.",
            },
          },
          {
            clip: "orders",
            caption: {
              en: "An order with photos before and after, then a rating.",
              ar: "طلب بصور قبل وبعد، ثم التقييم.",
            },
          },
        ],
      },
      {
        label: { en: "Worker", ar: "العامل" },
        tone: "blue",
        items: [
          {
            clip: "worker",
            caption: {
              en: "The order's details, then photos before the wash.",
              ar: "تفاصيل الطلب، ثم الصور قبل الغسيل.",
            },
          },
          {
            clip: "after",
            caption: {
              en: "Photos after the wash, ready to finish the order.",
              ar: "الصور بعد الغسيل، جاهزة لإنهاء الطلب.",
            },
          },
        ],
      },
    ],
  },
};
