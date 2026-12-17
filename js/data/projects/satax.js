export default {
  id: "satax",
  name: "Sata Express",
  tagline: { en: "Shipping", ar: "شحن" },
  role: { en: "Flutter Developer at Marslia · 2022", ar: "مطوّر Flutter في Marslia · 2022" },
  summary: { en: "Shipping app.", ar: "تطبيق شحن." },
  card: { color: "#b83222", clip: "recipient" },
  images: { format: "jpg", screenshots: 4, hasIcon: false, source: "mockup", framed: true },
  tech: ["Flutter", "BLoC", "Dio", "Google Maps"],
  features: [
    {
      en: "Create a shipment: sender location, recipient details and cost.",
      ar: "إنشاء شحنة: موقع المرسل وبيانات المستلم والتكلفة.",
    },
    {
      en: "Choose the payment method and review the order before sending.",
      ar: "اختيار طريقة الدفع ومراجعة الطلب قبل الإرسال.",
    },
    { en: "Track the order and rate it after delivery.", ar: "تتبع الطلب وتقييمه بعد التسليم." },
    {
      en: "A separate driver app with orders, documents and account balance.",
      ar: "تطبيق منفصل للسائق فيه الطلبات والمستندات ورصيد الحساب.",
    },
  ],
  story: {
    title: { en: "A shipment, from pickup to doorstep", ar: "الشحنة من الاستلام لباب البيت" },
    intro: {
      en: "Sata Express is a shipping service with two apps: one for customers who send shipments, and one for the drivers who deliver them. I built both Flutter apps on my own at Marslia, connected to the company's server.",
      ar: "Sata Express خدمة شحن بتطبيقين: تطبيق للعملاء الذين يرسلون الشحنات، وتطبيق للسائقين الذين يوصلونها. بنيت تطبيقي Flutter بمفردي في Marslia، متصلين بسيرفر الشركة.",
    },
    facts: [
      { value: { en: "Solo", ar: "بمفردي" }, label: { en: "I built both apps", ar: "بنيت التطبيقين" } },
      { value: { en: "2 apps", ar: "تطبيقان" }, label: { en: "customer and driver", ar: "العميل والسائق" } },
      {
        value: { en: "2 points", ar: "نقطتان" },
        label: { en: "on the map: pickup and delivery", ar: "على الخريطة: الاستلام والتسليم" },
      },
    ],
    chapters: [
      {
        title: { en: "Sending a shipment", ar: "إرسال شحنة" },
        text: {
          en: "The customer adds the sender's name, the shipment type and its weight, and marks the pickup address on the map. The app turns the pin into a street address.",
          ar: "العميل يكتب اسم المرسل ونوع الشحنة ووزنها، ويحدد عنوان الاستلام على الخريطة، والتطبيق يحوّل الدبوس إلى عنوان الشارع.",
        },
      },
      {
        title: { en: "The recipient", ar: "المستلم" },
        text: {
          en: "Then the recipient: name, delivery address on the map, phone number with a country picker, postal code and notes. The whole order is reviewed on one screen before it is confirmed.",
          ar: "ثم المستلم: الاسم وعنوان التوصيل على الخريطة ورقم الهاتف مع اختيار الدولة والرمز البريدي والملاحظات. ويراجع العميل الطلب كله في شاشة واحدة قبل التأكيد.",
        },
      },
      {
        title: { en: "Orders and tracking", ar: "الطلبات والتتبع" },
        text: {
          en: "My Orders shows each shipment with its status and price. The customer rates a delivered order with stars and a comment, and tracks any order by its number.",
          ar: "صفحة طلباتي تعرض كل شحنة بحالتها وسعرها. العميل يقيّم الطلب المُسلَّم بالنجوم وتعليق، ويتتبع أي طلب برقمه.",
        },
      },
      {
        title: { en: "The driver app", ar: "تطبيق السائق" },
        text: {
          en: "Drivers sign up with a phone number and a one-time code, then send their national ID, driving licence and a photo of the car. The home screen lists new orders; each one opens with the sender and recipient details and buttons to accept or decline.",
          ar: "السائق يسجّل برقم الهاتف ورمز لمرة واحدة، ثم يرسل البطاقة الشخصية ورخصة القيادة وصورة السيارة. الرئيسية تعرض الطلبات الجديدة، وكل طلب يفتح ببيانات المرسل والمستلم وزرّي القبول والرفض.",
        },
      },
      {
        title: { en: "Built alone", ar: "بنيتهما بمفردي" },
        text: {
          en: "I built both apps on my own and connected them to the company's server, in Arabic and English. They were not released on the stores.",
          ar: "بنيت التطبيقين بمفردي ووصلتهما بسيرفر الشركة، بالعربية والإنجليزية. لم يُنشرا على المتاجر.",
        },
      },
    ],
  },
  clips: {
    title: { en: "App tour", ar: "جولة في التطبيق" },
    note: {
      en: "Recorded in the real apps, with demo data in place of the server.",
      ar: "تسجيلات من التطبيقين الحقيقيين، ببيانات تجريبية بدل السيرفر.",
    },
    groups: [
      {
        label: { en: "Start", ar: "البداية" },
        tone: "grey",
        items: [
          {
            clip: "start",
            caption: {
              en: "Onboarding, sign-in, then home.",
              ar: "شاشات التعريف وتسجيل الدخول، ثم الرئيسية.",
            },
          },
        ],
      },
      {
        label: { en: "Send", ar: "الإرسال" },
        tone: "green",
        items: [
          {
            clip: "sender",
            caption: {
              en: "The sender and the pickup point on the map.",
              ar: "المرسل ونقطة الاستلام على الخريطة.",
            },
          },
          {
            clip: "recipient",
            caption: { en: "The recipient, then the order review.", ar: "المستلم، ثم مراجعة الطلب." },
          },
        ],
      },
      {
        label: { en: "Orders", ar: "الطلبات" },
        tone: "blue",
        items: [
          {
            clip: "orders",
            caption: { en: "Rating a delivery and tracking an order.", ar: "تقييم شحنة وتتبع طلب." },
          },
        ],
      },
      {
        label: { en: "Driver", ar: "السائق" },
        tone: "grey",
        items: [
          {
            clip: "driver",
            caption: {
              en: "Sign-in, new orders and an order's details.",
              ar: "تسجيل الدخول والطلبات الجديدة وتفاصيل الطلب.",
            },
          },
        ],
      },
    ],
  },
};
