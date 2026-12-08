import type { Bi } from "../i18n/lang.ts";

/** `overlay`: optional second screenshot shown as a tilted window behind the main one. */
export type ProjectVisual = { kind: "image"; src: string; overlay?: string } | { kind: "phone" } | { kind: "dashboard" };
export interface Video {
  /** Paths relative to public/. */
  src: string;
  poster: string;
}

/** Arabic promo video for AI FUTU, edited by the owner (also shown under the Video Editing skill). */
export const futuPromo: Video = { src: "media/ai-futu-promo.mp4", poster: "media/ai-futu-promo.jpg" };

export interface ProjectLink {
  kind: "live" | "github" | "customer" | "instagram";
  url: string;
}
export interface Project {
  slug: string;
  title: string;
  featured: boolean;
  type: Bi;
  summary: Bi;
  problem?: Bi;
  features?: Bi[];
  stack: string[];
  links: ProjectLink[];
  /** Path relative to public/ for images; drawn visuals otherwise. Featured projects only. */
  visual?: ProjectVisual;
  /** Shown under the title on the detail page. */
  domain?: string;
  video?: Video;
}

const GH = "https://github.com/mnloop2020-byte";

export const projects: Project[] = [
  {
    slug: "ai-futu",
    title: "AI FUTU",
    featured: true,
    visual: { kind: "image", src: "projects/ai-futu.webp" },
    domain: "ai-futu.netlify.app",
    video: futuPromo,
    type: { en: "My platform · AI solutions for businesses", ar: "منصتي · حلول ذكاء اصطناعي للشركات" },
    summary: {
      en: "The platform where I offer my services to companies: AI agents, business automation, websites and mobile apps built around real operational needs.",
      ar: "المنصة التي أقدّم من خلالها خدماتي للشركات: وكلاء ذكاء اصطناعي، أتمتة الأعمال، مواقع وتطبيقات موبايل مبنية حول احتياجات العمل الحقيقية.",
    },
    problem: {
      en: "Many companies know AI could help them but do not know where to start, and generic tools rarely fit how their business actually works.",
      ar: "تعرف شركات كثيرة أن الذكاء الاصطناعي يمكن أن يساعدها، لكنها لا تعرف من أين تبدأ، والأدوات العامة نادراً ما تناسب طريقة عملها الفعلية.",
    },
    features: [
      { en: "AI agents that answer customers, check business information and move work forward", ar: "وكلاء ذكاء اصطناعي يردون على العملاء ويتحققون من بيانات العمل ويدفعون المهام للأمام" },
      { en: "Business automation for updates, reminders and repetitive tasks", ar: "أتمتة الأعمال للتحديثات والتذكيرات والمهام المتكررة" },
      { en: "Websites and web applications built around real business needs", ar: "مواقع وتطبيقات ويب مبنية حول احتياجات العمل الحقيقية" },
      { en: "Mobile apps for ordering, booking, tracking and customer experience", ar: "تطبيقات موبايل للطلب والحجز والتتبع وتجربة العملاء" },
      { en: "From idea to working solution: understanding, planning, building and testing", ar: "من الفكرة إلى حل يعمل: الفهم، التخطيط، البناء والاختبار" },
      { en: "Arabic and English, with light and dark modes", ar: "العربية والإنجليزية، مع الوضع الفاتح والداكن" },
    ],
    stack: ["Next.js", "React", "TypeScript", "Motion"],
    links: [
      { kind: "live", url: "https://ai-futu.netlify.app/en" },
      { kind: "instagram", url: "https://www.instagram.com/ai.futu/" },
    ],
  },
  {
    slug: "bunya",
    title: "Bunya",
    featured: true,
    visual: { kind: "image", src: "projects/bunya.webp" },
    type: { en: "Real-estate website + admin dashboard", ar: "موقع تطوير عقاري + لوحة إدارة" },
    summary: {
      en: "A bilingual website for a real-estate developer, with project listings filtered by city and type, and an admin dashboard to manage projects, content and enquiries.",
      ar: "موقع ثنائي اللغة لشركة تطوير عقاري، يعرض المشاريع مع تصفيتها حسب المدينة والتصنيف، ولوحة إدارة للمشاريع والمحتوى والاستفسارات.",
    },
    problem: {
      en: "Real-estate developers need a polished site that presents each project clearly and turns visitors into enquiries, while their team updates projects and content without a developer.",
      ar: "تحتاج شركات التطوير العقاري إلى موقع راقٍ يعرض كل مشروع بوضوح ويحوّل الزوار إلى استفسارات، مع إمكانية أن يحدّث فريقها المشاريع والمحتوى دون مطوّر.",
    },
    features: [
      { en: "Full-screen video hero and a featured project", ar: "واجهة بفيديو بملء الشاشة ومشروع مميز" },
      { en: "Projects filtered by city and type (villas, compounds, townhouses), with status: available, coming soon, sold out", ar: "تصفية المشاريع حسب المدينة والتصنيف (فلل، مجمعات، تاون هاوس) مع حالتها: متاح، قريباً، مباع" },
      { en: "Enquiry form, visit booking and WhatsApp contact", ar: "نموذج استفسار وحجز زيارة وتواصل عبر واتساب" },
      { en: "Admin dashboard to manage projects, content and enquiries", ar: "لوحة إدارة للمشاريع والمحتوى والاستفسارات" },
      { en: "Arabic and English with full right-to-left layout", ar: "العربية والإنجليزية مع اتجاه كامل من اليمين لليسار" },
    ],
    stack: ["Next.js", "React", "TypeScript", "Tailwind CSS", "FastAPI", "Python", "PostgreSQL"],
    links: [],
  },
  {
    slug: "ai-business-manager",
    title: "AI Business Manager",
    featured: true,
    visual: { kind: "phone" },
    type: { en: "Mobile app · Business management", ar: "تطبيق موبايل · إدارة أعمال" },
    summary: {
      en: "Manage a trading business from your phone: invoices, inventory, returns, taxes and customer balances.",
      ar: "إدارة الشركات التجارية من الهاتف: الفواتير، المخزون، المرتجعات، الضرائب وأرصدة العملاء.",
    },
    problem: {
      en: "Small trading businesses track sales, stock and debts across notebooks, spreadsheets and chat messages, so the owner never sees the whole picture in one place.",
      ar: "تتابع الشركات التجارية الصغيرة المبيعات والمخزون والديون بين الدفاتر والجداول والرسائل، فلا يرى صاحب العمل الصورة كاملة في مكان واحد.",
    },
    features: [
      { en: "Sales and purchase invoices, with returns and price corrections", ar: "فواتير البيع والشراء، مع المرتجعات وتصحيح الأسعار" },
      { en: "Inventory tracking with low-stock alerts", ar: "تتبع المخزون مع تنبيهات انخفاض الكمية" },
      { en: "Customer and supplier balances: who owes what", ar: "أرصدة العملاء والموردين: من عليه ماذا" },
      { en: "Tax settings and business profile", ar: "إعدادات الضرائب وملف النشاط التجاري" },
      { en: "Arabic and English with full right-to-left layout", ar: "العربية والإنجليزية مع اتجاه كامل من اليمين لليسار" },
      { en: "Secure sign-in with isolated company data", ar: "تسجيل دخول آمن مع عزل بيانات كل شركة" },
    ],
    stack: ["React Native", "Expo", "TypeScript", "FastAPI", "Python", "Supabase", "PostgreSQL"],
    links: [],
  },
  {
    slug: "ai-cfo-system",
    title: "AI CFO System",
    featured: true,
    visual: { kind: "image", src: "projects/ai-cfo-system.webp" },
    domain: "ai-cfo-system.vercel.app",
    type: { en: "Web platform · Finance", ar: "منصة ويب · مالية" },
    summary: {
      en: "A finance platform for SMEs where eight specialised AI agents analyse sales, cash flow, inventory and tax.",
      ar: "منصة مالية للشركات الصغيرة والمتوسطة يحلل فيها ثمانية وكلاء AI المبيعات والتدفق النقدي والمخزون والضرائب.",
    },
    problem: {
      en: "Many small businesses run their finances on disconnected spreadsheets. Reports take hours, cash problems are found too late, and unpaid invoices are easy to miss.",
      ar: "تدير شركات صغيرة كثيرة أموالها عبر جداول منفصلة. التقارير تستغرق ساعات، ومشاكل السيولة تُكتشف متأخراً، والفواتير غير المدفوعة يسهل نسيانها.",
    },
    features: [
      { en: "An orchestrator routes each question to the right agent: sales, accounting, cash flow, inventory, fraud, tax, reports or CEO", ar: "منسّق يوجّه كل سؤال إلى الوكيل المناسب: المبيعات، المحاسبة، التدفق النقدي، المخزون، الاحتيال، الضرائب، التقارير أو المدير التنفيذي" },
      { en: "Financial CRM for customers, sales, expenses, invoices and inventory", ar: "CRM مالي للعملاء والمبيعات والمصروفات والفواتير والمخزون" },
      { en: "Ask questions about uploaded PDF, DOCX and CSV documents (RAG)", ar: "اسأل عن محتوى المستندات المرفوعة PDF وDOCX وCSV (RAG)" },
      { en: "Six report types, from CFO and executive reports to cash-flow and risk", ar: "ستة أنواع من التقارير، من تقرير المدير المالي والتنفيذي إلى التدفق النقدي والمخاطر" },
      { en: "Action Center: every recommendation waits for human approval", ar: "مركز الإجراءات: كل توصية تنتظر موافقة بشرية" },
      { en: "Arabic and English, user roles and company data isolation", ar: "العربية والإنجليزية، صلاحيات المستخدمين وعزل بيانات الشركات" },
    ],
    stack: ["Next.js", "FastAPI", "Python", "Supabase", "pgvector", "Redis", "Docker"],
    links: [
      { kind: "live", url: "https://ai-cfo-system.vercel.app/" },
      { kind: "github", url: `${GH}/AI-CFO-System` },
    ],
  },
  {
    slug: "ai-customer-agent",
    title: "AI Customer Agent",
    featured: true,
    visual: { kind: "image", src: "projects/ai-customer-agent.webp" },
    domain: "ai-customer-agent-beige.vercel.app",
    type: { en: "SaaS platform · Sales & support", ar: "منصة SaaS · مبيعات ودعم" },
    summary: {
      en: "Answers customers around the clock, qualifies leads and hands the best ones to the sales team.",
      ar: "يرد على العملاء طوال الوقت، ويؤهل فرص البيع، ويحوّل أفضلها إلى فريق المبيعات.",
    },
    problem: {
      en: "Businesses lose potential customers when messages go unanswered after hours and nobody follows up on interested leads.",
      ar: "تخسر الشركات عملاء محتملين عندما تبقى الرسائل بلا رد خارج أوقات العمل ولا يتابع أحد المهتمين.",
    },
    features: [
      { en: "AI chat on a public page for each business, answering in under a second", ar: "محادثة AI على صفحة عامة لكل نشاط، ترد في أقل من ثانية" },
      { en: "Automatic lead qualification and scoring", ar: "تأهيل وتقييم العملاء المحتملين تلقائياً" },
      { en: "Lead management dashboard and inbox", ar: "لوحة لإدارة العملاء المحتملين وصندوق رسائل" },
      { en: "Smart follow-ups and hand-off to a sales rep", ar: "متابعة ذكية وتحويل إلى مندوب المبيعات" },
      { en: "Multi-tenant: every business has its own workspace", ar: "متعدد العملاء: لكل نشاط مساحة عمل خاصة" },
    ],
    stack: ["Next.js", "TypeScript", "Prisma", "PostgreSQL", "Tailwind CSS"],
    links: [
      { kind: "live", url: "https://ai-customer-agent-beige.vercel.app/" },
      { kind: "customer", url: "https://ai-customer-agent-beige.vercel.app/w/mntechnique" },
      { kind: "github", url: `${GH}/ai-customer-agent` },
    ],
  },
  {
    slug: "education-management-system",
    title: "Education Management System",
    featured: true,
    visual: { kind: "image", src: "projects/education-management-system.webp" },
    domain: "edu-management-system-virid.vercel.app",
    type: { en: "Web platform · Education", ar: "منصة ويب · تعليم" },
    summary: {
      en: "An all-in-one platform for students, teachers, attendance and payments, with analytics and automated reports.",
      ar: "منصة متكاملة للطلاب والمعلمين والحضور والمدفوعات، مع تحليلات وتقارير تلقائية.",
    },
    problem: {
      en: "Schools often manage students, attendance and payments in separate tools and build their reports by hand.",
      ar: "تدير المدارس غالباً الطلاب والحضور والمدفوعات في أدوات منفصلة وتعدّ تقاريرها يدوياً.",
    },
    features: [
      { en: "Student, teacher and course management", ar: "إدارة الطلاب والمعلمين والدورات" },
      { en: "Attendance tracking with weekly statistics", ar: "تتبع الحضور مع إحصائيات أسبوعية" },
      { en: "Payments and grades in one dashboard", ar: "المدفوعات والدرجات في لوحة واحدة" },
      { en: "Analytics and automated reports", ar: "تحليلات وتقارير تلقائية" },
      { en: "Secure sign-in and an Arabic/English interface", ar: "تسجيل دخول آمن وواجهة بالعربية والإنجليزية" },
    ],
    stack: ["React", "TypeScript", "Node.js", "Express", "SQL", "Tailwind CSS"],
    links: [
      { kind: "live", url: "https://edu-management-system-virid.vercel.app/landing" },
      { kind: "github", url: `${GH}/edu-management-system` },
    ],
  },
  {
    slug: "slayy",
    title: "SLAYY",
    featured: true,
    visual: { kind: "image", src: "projects/slayy.webp", overlay: "projects/slayy-shop.webp" },
    domain: "slayy-web--slayy-store.europe-west4.hosted.app",
    type: { en: "Hackathon project · Fashion e-commerce", ar: "مشروع هاكاثون · متجر أزياء" },
    summary: {
      en: "A fashion store built at a hackathon around \"Try the Look\": shoppers browse complete outfits on interactive stages and can buy the whole look as one bundle.",
      ar: "متجر أزياء بنيته في هاكاثون حول فكرة «Try the Look»: يتصفح المتسوق إطلالات كاملة على مسارح تفاعلية، ويستطيع شراء الإطلالة كاملة كباقة واحدة.",
    },
    problem: {
      en: "Online clothing stores usually show pieces one by one, so shoppers find it hard to picture a full outfit and end up buying single items.",
      ar: "متاجر الملابس الإلكترونية تعرض القطع عادةً كلاً على حدة، فيصعب على المتسوق تخيّل الإطلالة كاملة وينتهي بشراء قطعة واحدة.",
    },
    features: [
      { en: "\"Try the Look\": seven complete outfits on interactive stages, with a view button on every piece", ar: "«Try the Look»: سبع إطلالات كاملة على مسارح تفاعلية، مع زر عرض لكل قطعة" },
      { en: "Buy the whole look as a bundle with a 10% discount", ar: "شراء الإطلالة كاملة كباقة بخصم 10%" },
      { en: "Shop filtered by hoodies, T-shirts, pants and sneakers, with stage and grid views", ar: "متجر مع تصفية حسب الهوديز والتيشيرتات والبناطيل والأحذية، وعرض بنمط المسرح أو الشبكة" },
      { en: "Size selection, shopping bag and sign-in", ar: "اختيار المقاس، وسلة مشتريات، وتسجيل دخول" },
    ],
    stack: ["Next.js", "Firebase"],
    links: [{ kind: "live", url: "https://slayy-web--slayy-store.europe-west4.hosted.app/" }],
  },
  {
    slug: "find-my-ai",
    title: "Find My AI",
    featured: false,
    type: { en: "Web app", ar: "تطبيق ويب" },
    summary: { en: "Discover the right AI tool by category and use case.", ar: "اكتشف أداة الذكاء الاصطناعي المناسبة حسب الفئة والاستخدام." },
    stack: ["React", "TypeScript", "Tailwind CSS"],
    links: [
      { kind: "live", url: "https://find-my-ai-gold.vercel.app/" },
      { kind: "github", url: `${GH}/FindMyAI` },
    ],
  },
  {
    slug: "borrowbox",
    title: "BorrowBox",
    featured: false,
    type: { en: "Web app", ar: "تطبيق ويب" },
    summary: { en: "Bilingual peer-to-peer tool-sharing app built to WCAG AA.", ar: "تطبيق ثنائي اللغة لمشاركة الأدوات بين الجيران، متوافق مع WCAG AA." },
    stack: ["Next.js", "Zustand", "Zod"],
    links: [{ kind: "github", url: `${GH}/borrowbox` }],
  },
  {
    slug: "whatsapp-ai-agent",
    title: "WhatsApp AI Agent",
    featured: false,
    type: { en: "AI automation", ar: "أتمتة بالذكاء الاصطناعي" },
    summary: { en: "Multi-tenant WhatsApp assistant with memory, voice notes and reminders.", ar: "مساعد واتساب متعدد العملاء بذاكرة ورسائل صوتية وتذكيرات." },
    stack: ["n8n", "Google Gemini", "Supabase"],
    links: [{ kind: "github", url: `${GH}/whatsapp-ai-agent-n8n` }],
  },
  {
    slug: "agentic-rag-assistant",
    title: "Agentic RAG Assistant",
    featured: false,
    type: { en: "AI", ar: "ذكاء اصطناعي" },
    summary: { en: "Answers questions from documents using vector search and LLMs.", ar: "يجيب عن الأسئلة من المستندات باستخدام البحث المتجهي ونماذج اللغة." },
    stack: ["Node.js", "RAG", "LLM APIs"],
    links: [{ kind: "github", url: `${GH}/Agentic-rag-assistant` }],
  },
  {
    slug: "safemed",
    title: "SafeMed Pharmacy",
    featured: false,
    type: { en: "Web · E-commerce", ar: "ويب · متجر إلكتروني" },
    summary: { en: "Pharmacy store with cart, orders, reviews and an admin panel.", ar: "متجر صيدلية بسلة وطلبات وتقييمات ولوحة إدارة." },
    stack: ["Laravel", "PHP", "MySQL"],
    links: [{ kind: "github", url: `${GH}/SafeMed-20232022076` }],
  },
  {
    slug: "n8n-attendance-tracker",
    title: "Attendance Tracker",
    featured: false,
    type: { en: "Automation", ar: "أتمتة" },
    summary: { en: "Automated employee attendance with real-time reports.", ar: "أتمتة حضور الموظفين مع تقارير فورية." },
    stack: ["n8n", "SQL"],
    links: [{ kind: "github", url: `${GH}/n8n-employee-attendance-tracker` }],
  },
  {
    slug: "obsidian-email",
    title: "Obsidian to Email",
    featured: false,
    type: { en: "Automation", ar: "أتمتة" },
    summary: { en: "Send any Obsidian note as an email with attachments.", ar: "إرسال أي ملاحظة من Obsidian كبريد إلكتروني مع المرفقات." },
    stack: ["n8n", "Gmail"],
    links: [{ kind: "github", url: `${GH}/Send-Emails-from-Obsidian-n8n` }],
  },
];

export const featuredProjects = projects.filter((p) => p.featured);
export const moreProjects = projects.filter((p) => !p.featured);

export function getProject(slug: string): Project | undefined {
  return projects.find((p) => p.slug === slug);
}

/** The featured project after this one, wrapping to the first. */
export function nextFeatured(slug: string): Project {
  const i = featuredProjects.findIndex((p) => p.slug === slug);
  return featuredProjects[(i + 1) % featuredProjects.length];
}
