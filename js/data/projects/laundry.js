export default {
  id: "laundry",
  name: "Laundry Locker",
  tagline: { en: "Led a team of 3", ar: "قدت فريقًا من 3" },
  role: { en: "Mobile Lead at Elmam", ar: "قائد الموبايل في Elmam" },
  summary: { en: "Laundry app with customer and driver apps.", ar: "تطبيق مغسلة بتطبيقين للعميل والسائق." },
  stage: {
    color: "#066f81",
    clip: "order",
    highlight: { en: "3", ar: "3" },
    highlightLabel: { en: "people on the team I led", ar: "أشخاص في الفريق الذي قدته" },
  },
  images: { format: "jpg", screenshots: 6, hasIcon: true, source: "mockup" },
  tech: ["Flutter", "BLoC", "GetIt", "GoRouter", "Dio", "Moyasar", "Google Maps", "Firebase"],
  features: [
    {
      en: "Customer app: pick services such as washing and ironing, then place an order.",
      ar: "تطبيق العميل: اختيار الخدمات مثل الغسيل والكي ثم إنشاء الطلب.",
    },
    { en: "Drop-off and pick-up through smart lockers.", ar: "التسليم والاستلام عبر خزائن ذكية." },
    {
      en: "Order tracking, online payment and notifications.",
      ar: "متابعة الطلب والدفع الإلكتروني والإشعارات.",
    },
    {
      en: "Driver app: go online, accept orders and follow each one step by step.",
      ar: "تطبيق المندوب: تفعيل الاستقبال، قبول الطلبات ومتابعة كل طلب خطوة بخطوة.",
    },
  ],
  story: {
    title: {
      en: "From a locker at the door to the laundry and back",
      ar: "من لوكر عند الباب إلى المغسلة ورجوعًا",
    },
    intro: {
      en: "Laundry Locker puts a locker at the customer's door. The customer leaves clothes in it, and a driver takes them to the laundry and brings them back. As Mobile Lead I ran a team of three, set the timeline and guided the developer working with me, and we shipped two apps: one for customers and one for drivers.",
      ar: "Laundry Locker يضع لوكر عند باب العميل. العميل يترك ملابسه فيه، والمندوب يأخذها إلى المغسلة ويعيدها. كقائد للموبايل أدرت فريقًا من ثلاثة، وحدّدت الجدول الزمني ووجّهت المطوّر الذي عمل معي، وسلّمنا تطبيقين: واحد للعملاء وواحد للمندوبين.",
    },
    facts: [
      {
        value: { en: "2 apps", ar: "تطبيقان" },
        label: { en: "one for customers, one for drivers", ar: "واحد للعملاء وواحد للمندوبين" },
      },
      {
        value: { en: "3", ar: "3" },
        label: { en: "people on the team I led", ar: "أشخاص في الفريق الذي قدته" },
      },
      {
        value: { en: "3 ways", ar: "3 طرق" },
        label: {
          en: "to order: by piece, by quantity or furniture",
          ar: "للطلب: بالقطعة أو بالكمية أو الأثاث",
        },
      },
    ],
    chapters: [
      {
        title: { en: "Leading the build", ar: "قيادة البناء" },
        text: {
          en: "I set the timeline and split the work between the customer app and the driver app. I built them with Mahmoud Ashri, who worked under me, and guided how he built his part.",
          ar: "حدّدت الجدول الزمني وقسّمت العمل بين تطبيق العميل وتطبيق المندوب. بنيتهما مع محمود عشري الذي عمل تحت إدارتي، ووجّهته في طريقة بناء الجزء الخاص به.",
        },
      },
      {
        title: { en: "A locker at your door", ar: "لوكر عند بابك" },
        text: {
          en: "The customer picks a subscription plan, marks the spot on the map and pays by card or Apple Pay through Moyasar. The app then follows the locker: confirmed, on the way, installed, and shows its number and code.",
          ar: "العميل يختار باقة اشتراك، ويحدد مكانه على الخريطة، ويدفع بالبطاقة أو Apple Pay عبر Moyasar. ثم يتابع التطبيق اللوكر: تأكيد، في الطريق، تم التركيب، ويعرض رقمه ورمزه السري.",
        },
      },
      {
        title: { en: "Order what you need", ar: "اطلب ما تحتاجه" },
        text: {
          en: "By piece, by quantity or furniture, then washing, ironing or both. The cart holds the pieces, with an urgent option, notes and a coupon code, and the VAT is shown before paying. A one-time order works without a locker too.",
          ar: "بالقطعة أو بالكمية أو الأثاث، ثم غسيل أو كوي أو الاثنين. السلة تجمع القطع، مع خيار الطلب المستعجل والملاحظات وكود الخصم، وتظهر الضريبة قبل الدفع. ويمكن الطلب لمرة واحدة بدون لوكر أيضًا.",
        },
      },
      {
        title: { en: "Every order tracked", ar: "كل طلب متابَع" },
        text: {
          en: "Each order moves through confirmed, received, in progress, on the way and delivered, and a problem can be reported from the same screen.",
          ar: "كل طلب يمر بمراحل: تأكيد، استلام، قيد العمل، في الطريق، وصل. ويمكن الإبلاغ عن مشكلة من نفس الشاشة.",
        },
      },
      {
        title: { en: "Two languages, light and dark", ar: "لغتان، فاتح وداكن" },
        text: {
          en: "Arabic and English with the layout turning right-to-left, and a light, dark or automatic theme.",
          ar: "العربية والإنجليزية مع قلب الواجهة من اليمين لليسار، ووضع فاتح أو داكن أو تلقائي.",
        },
      },
      {
        title: { en: "The driver app", ar: "تطبيق المندوب" },
        text: {
          en: "Drivers go online, accept orders and move each one forward step by step.",
          ar: "المندوب يفعّل الاستقبال، ويقبل الطلبات، ويتابع كل طلب خطوة بخطوة.",
        },
      },
      {
        title: { en: "Shipped", ar: "النشر" },
        text: {
          en: "The app was published on the stores. The project owner later stopped the service, so its server is offline.",
          ar: "نُشر التطبيق على المتاجر، ثم أوقف صاحب المشروع الخدمة، فالسيرفر متوقف الآن.",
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
              en: "The logo animates, then the welcome pages and sign-in.",
              ar: "الشعار يتحرك، ثم صفحات الترحيب وتسجيل الدخول.",
            },
          },
        ],
      },
      {
        label: { en: "Locker", ar: "اللوكر" },
        tone: "green",
        items: [
          {
            clip: "locker",
            caption: {
              en: "Pick a plan, the spot on the map, then pay.",
              ar: "باقة، ثم المكان على الخريطة، ثم الدفع.",
            },
          },
          {
            clip: "status",
            caption: {
              en: "The locker on its way, then its number and code.",
              ar: "اللوكر في الطريق، ثم رقمه ورمزه.",
            },
          },
        ],
      },
      {
        label: { en: "Laundry", ar: "الغسيل" },
        tone: "blue",
        items: [
          {
            clip: "order",
            caption: { en: "Pieces into the cart, then checkout.", ar: "القطع في السلة، ثم الدفع." },
          },
          {
            clip: "orders",
            caption: { en: "Orders and the steps of each one.", ar: "الطلبات ومراحل كل طلب." },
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
              en: "Arabic to English, then dark mode.",
              ar: "من العربية للإنجليزية، ثم الوضع الداكن.",
            },
          },
        ],
      },
    ],
  },
};
