/** Single source of truth for site copy, navigation and section indices. */

export const SITE = {
  name: "إيدار",
  latinName: "IEDAR",
  tagline: "للفكرة دار",
  promise: "نحوّل الأفكار إلى فضاءات حية تلهم الانتماء",
} as const;

export const SECTIONS = [
  { id: "story", index: "01", label: "قصتنا" },
  { id: "mission", index: "02", label: "رسالتنا" },
  { id: "vision", index: "03", label: "رؤيتنا" },
  { id: "values", index: "04", label: "قيمنا" },
  { id: "pillars", index: "05", label: "ركائزنا" },
] as const;

export type SectionId = (typeof SECTIONS)[number]["id"];

export const MISSION_FACETS = [
  {
    title: "الهوية السعودية",
    desc: "نحتفي بتراثنا الغني ونعكسه في كل تصميم",
  },
  {
    title: "الاستدامة",
    desc: "نبني للمستقبل مع احترام البيئة والموارد",
  },
  {
    title: "الابتكار",
    desc: "نستشرف المستقبل بحلول معمارية رائدة",
  },
] as const;

export const VISION_POINTS = [
  "الريادة في التصميم المعماري المستدام",
  "دمج الهوية السعودية مع الابتكار العالمي",
  "خلق فضاءات تلهم الأجيال القادمة",
] as const;

export const VALUES = [
  {
    title: "الأصالة",
    desc: "نحتفي بالهوية السعودية ونعكس تراثنا في كل تصميم نبدعه",
  },
  {
    title: "الابتكار",
    desc: "نستشرف المستقبل بحلول معمارية رائدة تواكب العصر",
  },
  {
    title: "الاستدامة",
    desc: "نلتزم بحماية البيئة وبناء مستقبل أخضر للأجيال القادمة",
  },
  {
    title: "التميز",
    desc: "نسعى للكمال في كل تفصيلة ونقدم أعلى معايير الجودة",
  },
  {
    title: "الانتماء",
    desc: "نخلق فضاءات تعزز الروابط الإنسانية وتحتضن المجتمع",
  },
  {
    title: "الإلهام",
    desc: "نصمم بيئات تحفز الإبداع وتلهم العقول والقلوب",
  },
] as const;

export const PILLARS = [
  {
    index: "01",
    title: "التصميم المتميز",
    desc: "نبدع تصاميم معمارية فريدة تجمع بين الجمال والوظيفية، مع الاهتمام بكل تفصيلة لتحقيق رؤية عملائنا وتجاوز توقعاتهم",
    image: "/images/black3.jpg",
    stat: { value: 500, suffix: "+", label: "تصميم متميز" },
  },
  {
    index: "02",
    title: "التطوير المعماري",
    desc: "نطور مشاريع معمارية متكاملة من المفهوم إلى التنفيذ، باستخدام أحدث التقنيات والمواد لتحويل الأفكار إلى واقع ملموس",
    image: "/images/black4.jpg",
    stat: { value: 200, suffix: "+", label: "مشروع مطور" },
  },
  {
    index: "03",
    title: "التطوير الحضري",
    desc: "نساهم في تطوير المجتمعات والمناطق الحضرية من خلال تصميم فضاءات متكاملة تعزز جودة الحياة وتنمي الانتماء المجتمعي",
    image: "/images/build6.jpg",
    stat: { value: 50, suffix: "+", label: "مشروع حضري" },
  },
  {
    index: "04",
    title: "التطوير المستدام",
    desc: "نلتزم بممارسات البناء المستدام والتصميم الأخضر، لخلق بيئات صحية تحافظ على الموارد وتحترم الطبيعة",
    image: "/images/black5.png",
    stat: { value: 95, suffix: "%", label: "كفاءة طاقة" },
  },
] as const;

/** Site build credit, shown in the footer. */
export const BUILDER = {
  name: "INNO",
  url: "https://www.inno.sa/",
} as const;

export const CONTACT = {
  location: "الرياض، المملكة العربية السعودية",
  email: "info@iedar.sa",
  phone: "+966 57 107 7778",
} as const;
