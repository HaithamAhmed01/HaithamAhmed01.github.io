export default {
  id: "mskcare",
  name: "MskCare",
  tagline: { en: "Clinic and home visits", ar: "عيادات وزيارات منزلية" },
  role: { en: "Senior Flutter Developer at Elmam", ar: "Senior Flutter Developer في Elmam" },
  summary: { en: "Clinic and home-visit booking app.", ar: "تطبيق حجز عيادات وزيارات منزلية." },
  stage: {
    color: "#9c1f3f",
    clip: "home",
    highlight: { en: "Solo", ar: "بمفردي" },
    highlightLabel: { en: "I built the whole app", ar: "بنيت التطبيق كاملًا" },
  },
  images: { format: "jpg", screenshots: 5, hasIcon: true, source: "mockup" },
  tech: ["Flutter", "BLoC", "GetIt", "GoRouter", "Dio", "Moyasar", "Google Maps", "Firebase Messaging"],
  features: [
    { en: "Book a clinic appointment or a home visit.", ar: "حجز موعد في العيادة أو زيارة منزلية." },
    {
      en: "Choose the service and the doctor, then a time from the doctor's schedule.",
      ar: "اختيار الخدمة والطبيب ثم الوقت من جدول الطبيب.",
    },
    { en: "Upcoming and previous appointments in one place.", ar: "المواعيد القادمة والسابقة في مكان واحد." },
    { en: "Family members under one account.", ar: "أفراد الأسرة تحت حساب واحد." },
    { en: "In-app payment and notifications.", ar: "الدفع داخل التطبيق والإشعارات." },
  ],
  story: {
    title: { en: "From the clinic to your door", ar: "من العيادة إلى باب البيت" },
    intro: {
      en: "MskCare books physiotherapy appointments, at the clinic or as a home visit. I built the app on my own, from the first screen to the store release: booking, doctor schedules, payment and family accounts.",
      ar: "MskCare لحجز مواعيد العلاج الطبيعي، في العيادة أو زيارة منزلية. بنيت التطبيق بمفردي من أول شاشة حتى النشر على المتاجر: الحجز وجداول الأطباء والدفع وحسابات العائلة.",
    },
    facts: [
      {
        value: { en: "Solo", ar: "بمفردي" },
        label: { en: "I built the whole app", ar: "بنيت التطبيق كاملًا" },
      },
      {
        value: { en: "2 ways", ar: "طريقتان" },
        label: { en: "to book: at the clinic or a home visit", ar: "للحجز: في العيادة أو زيارة منزلية" },
      },
      {
        value: { en: "2 ways", ar: "طريقتان" },
        label: { en: "to pay: card or Apple Pay", ar: "للدفع: البطاقة أو Apple Pay" },
      },
    ],
    chapters: [
      {
        title: { en: "Built alone", ar: "بنيته بمفردي" },
        text: {
          en: "I built the app on my own from the designs and the backend API, from the first screen to the release on the App Store and Google Play.",
          ar: "بنيت التطبيق بمفردي من التصميمات والـ API، من أول شاشة حتى النشر على App Store و Google Play.",
        },
      },
      {
        title: { en: "Clinic or home", ar: "العيادة أو البيت" },
        text: {
          en: "The patient picks a clinic visit or a home visit. For the clinic, the app lists the branches with their distance; for a home visit, the patient marks the address on the map.",
          ar: "المريض يختار موعدًا في العيادة أو زيارة منزلية. للعيادة يعرض التطبيق الفروع مع المسافة، وللزيارة المنزلية يحدد المريض عنوانه على الخريطة.",
        },
      },
      {
        title: { en: "Service, doctor and hour", ar: "الخدمة والطبيب والساعة" },
        text: {
          en: "Then the service, the doctor with their degree, rating and price, and a day and hour from the doctor's schedule. Taken hours are marked, and the booking is reviewed before it is sent.",
          ar: "ثم الخدمة، والطبيب مع مؤهله وتقييمه وسعره، ثم اليوم والساعة من جدول الطبيب. الساعات المحجوزة مميزة، ويراجع المريض الحجز قبل إرساله.",
        },
      },
      {
        title: { en: "Pay in the app", ar: "الدفع داخل التطبيق" },
        text: {
          en: "Each appointment is paid by card or Apple Pay through Moyasar, with a promo code and the VAT shown before paying.",
          ar: "كل موعد يُدفع بالبطاقة أو Apple Pay عبر Moyasar، مع رمز ترويجي وتظهر الضريبة قبل الدفع.",
        },
      },
      {
        title: { en: "The whole family", ar: "العائلة كلها" },
        text: {
          en: "Children are added under the same account, and adults get a request to join. Each member has a medical file, and the appointments list switches between members.",
          ar: "الأطفال يُضافون تحت نفس الحساب، والبالغون يصلهم طلب انضمام. لكل فرد ملف طبي، وقائمة المواعيد تتنقل بين أفراد العائلة.",
        },
      },
      {
        title: { en: "Sign-in and updates", ar: "الدخول والتحديثات" },
        text: {
          en: "Sign-in with a phone number and a one-time code, push notifications through Firebase, Arabic and English, and a required update when the server asks for a newer version.",
          ar: "الدخول برقم الهاتف ورمز لمرة واحدة، وإشعارات عبر Firebase، بالعربية والإنجليزية، وتحديث إجباري عندما يطلب السيرفر نسخة أحدث.",
        },
      },
      {
        title: { en: "Shipped", ar: "النشر" },
        text: {
          en: "The app was published on the App Store and Google Play. The client later stopped the service, so its server is offline.",
          ar: "نُشر التطبيق على App Store و Google Play، ثم أوقف العميل الخدمة، فالسيرفر متوقف الآن.",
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
            caption: { en: "Phone number and code, then home.", ar: "رقم الهاتف والرمز، ثم الرئيسية." },
          },
        ],
      },
      {
        label: { en: "Book", ar: "الحجز" },
        tone: "green",
        items: [
          {
            clip: "clinic",
            caption: { en: "Clinic, service, doctor and an hour.", ar: "العيادة والخدمة والطبيب والساعة." },
          },
          {
            clip: "home",
            caption: {
              en: "A home visit: the address on the map first.",
              ar: "زيارة منزلية: العنوان على الخريطة أولًا.",
            },
          },
        ],
      },
      {
        label: { en: "Pay", ar: "الدفع" },
        tone: "blue",
        items: [
          {
            clip: "pay",
            caption: { en: "A promo code, then the card form.", ar: "رمز ترويجي، ثم نموذج البطاقة." },
          },
        ],
      },
      {
        label: { en: "Family", ar: "العائلة" },
        tone: "grey",
        items: [
          { clip: "family", caption: { en: "Adding a child to the account.", ar: "إضافة طفل إلى الحساب." } },
        ],
      },
    ],
  },
};
