export default {
  id: "gradvest",
  name: "Gradvest",
  tagline: { en: "Freelance", ar: "عمل حر" },
  role: { en: "Freelance Flutter Developer", ar: "مطوّر Flutter مستقل" },
  summary: { en: "Client app built as a freelancer.", ar: "تطبيق لعميل بنيته كمستقل." },
  card: { color: "#4a4f8f", clip: "start" },
  images: { format: "jpg", screenshots: 1, hasIcon: false, source: "mockup" },
  tech: ["Flutter", "BLoC", "Firebase Auth", "Cloud Firestore"],
  features: [
    {
      en: "Projects list, each with a description and a budget.",
      ar: "قائمة مشاريع، لكل مشروع وصف وميزانية.",
    },
    { en: "Offers on projects.", ar: "عروض على المشاريع." },
    { en: "Chat between the two sides.", ar: "محادثة بين الطرفين." },
  ],
  story: {
    title: { en: "Where graduation projects meet investors", ar: "حيث تلتقي مشاريع التخرج بالمستثمرين" },
    intro: {
      en: "Gradvest is a marketplace for graduation projects. Graduates and specialists list their projects with a budget, and students and investors browse them, talk to the owner and buy. I built the Flutter app as a freelancer.",
      ar: "Gradvest سوق لمشاريع التخرج. الخريجون والمتخصصون يعرضون مشاريعهم بميزانية، والطلاب والمستثمرون يتصفحونها ويتحدثون مع صاحب المشروع ويشترون. بنيت تطبيق Flutter كمطوّر مستقل.",
    },
    facts: [
      {
        value: { en: "4", ar: "4" },
        label: {
          en: "user types: graduated, specialist, student and investor",
          ar: "أنواع مستخدمين: خريج، متخصص، طالب ومستثمر",
        },
      },
      {
        value: { en: "2 sides", ar: "طرفان" },
        label: {
          en: "owners and buyers, each with their own screens",
          ar: "أصحاب المشاريع والمشترون، لكل منهم شاشاته",
        },
      },
      {
        value: { en: "Live", ar: "مباشرة" },
        label: { en: "chat between buyer and owner", ar: "محادثة بين المشتري وصاحب المشروع" },
      },
    ],
    chapters: [
      {
        title: { en: "Two kinds of users", ar: "نوعان من المستخدمين" },
        text: {
          en: "The user picks a type at sign-up. Graduates and specialists get a button to add projects. Students and investors get Buy Now and a chat button on every project.",
          ar: "يختار المستخدم نوعه عند التسجيل. الخريجون والمتخصصون لهم زر لإضافة المشاريع، والطلاب والمستثمرون لهم \"اشترِ الآن\" وزر محادثة في كل مشروع.",
        },
      },
      {
        title: { en: "Listing a project", ar: "إضافة مشروع" },
        text: {
          en: "Title, description, budget and a photo from the phone.",
          ar: "العنوان والوصف والميزانية وصورة من الهاتف.",
        },
      },
      {
        title: { en: "Browsing and buying", ar: "التصفح والشراء" },
        text: {
          en: "A feed of projects with photo and budget, a details page, then an order summary with taxes before paying.",
          ar: "قائمة مشاريع بالصورة والميزانية، وصفحة تفاصيل، ثم ملخص الطلب مع الضريبة قبل الدفع.",
        },
      },
      {
        title: { en: "Offers and chat", ar: "العروض والمحادثة" },
        text: {
          en: "The owner sees the offers list and replies in a chat that updates live (Cloud Firestore).",
          ar: "صاحب المشروع يرى قائمة العروض ويرد في محادثة تتحدث مباشرة (Cloud Firestore).",
        },
      },
    ],
  },
  clips: {
    title: { en: "App tour", ar: "جولة في التطبيق" },
    note: {
      en: "Recorded in the real app with demo projects; the chat runs on demo data.",
      ar: "تسجيلات من التطبيق الحقيقي بمشاريع تجريبية، والمحادثة ببيانات تجريبية.",
    },
    groups: [
      {
        label: { en: "Start", ar: "البداية" },
        tone: "grey",
        items: [
          {
            clip: "start",
            caption: { en: "Sign-up and the four user types.", ar: "التسجيل وأنواع المستخدمين الأربعة." },
          },
        ],
      },
      {
        label: { en: "Owner", ar: "صاحب المشروع" },
        tone: "green",
        items: [
          { clip: "add", caption: { en: "Adding a project.", ar: "إضافة مشروع." } },
          { clip: "chat", caption: { en: "Replying to an offer.", ar: "الرد على عرض." } },
        ],
      },
      {
        label: { en: "Buyer", ar: "المشتري" },
        tone: "blue",
        items: [
          {
            clip: "buy",
            caption: {
              en: "A project, Buy Now, then the order summary.",
              ar: "مشروع، ثم \"اشترِ الآن\"، ثم ملخص الطلب.",
            },
          },
        ],
      },
    ],
  },
};
