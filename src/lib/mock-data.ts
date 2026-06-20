// Realistic Moroccan EdTech data for mhiCo

export interface Student {
  id: number;
  nameFr: string;
  nameAr: string;
  nameEn: string;
  email: string;
  university: string;
  level: string;
  avatar: string;
  interests: string[];
  availability: string;
  bioFr: string;
  bioAr: string;
  bioEn: string;
}

export interface Module {
  id: number;
  nameFr: string;
  nameAr: string;
  nameEn: string;
  faculty: string;
  semester: string;
  degree: string;
}

export interface Resource {
  id: number;
  titleFr: string;
  titleAr: string;
  titleEn: string;
  descriptionFr: string;
  descriptionAr: string;
  descriptionEn: string;
  type: string;
  moduleId: number;
  priceMad: number | null;
  downloadCount: number;
  fileUrl: string;
}

export interface Product {
  id: number;
  titleFr: string;
  titleAr: string;
  titleEn: string;
  descriptionFr: string;
  descriptionAr: string;
  descriptionEn: string;
  priceMad: number;
  type: string;
  moduleId: number | null;
  salesCount: number;
  rating: number;
}

export interface PartnerRequest {
  id: number;
  toId: number;
  status: 'pending' | 'accepted';
}

// Current user (Fatima Zahra)
export const currentUser: Student = {
  id: 1,
  nameFr: "Fatima Zahra El Amrani",
  nameAr: "فاطمة الزهراء العمراني",
  nameEn: "Fatima Zahra El Amrani",
  email: "fatima.zahra@um5.ac.ma",
  university: "Université Mohammed V — Rabat",
  level: "L3",
  avatar: "🦋",
  interests: ["Neurosciences", "Biologie cellulaire", "Statistiques", "Rédaction scientifique"],
  availability: "Lundi - Vendredi 17h-21h",
  bioFr: "Étudiante en Biologie, passionnée par la recherche et l'enseignement. J'aime organiser des sessions d'étude collaboratives.",
  bioAr: "طالبة في علم الأحياء، شغوفة بالبحث والتدريس. أحب تنظيم جلسات الدراسة التعاونية.",
  bioEn: "Biology student passionate about research and teaching. I love organizing collaborative study sessions.",
};

// Students for matching
export const students: Student[] = [
  currentUser,
  {
    id: 2,
    nameFr: "Youssef Benali",
    nameAr: "يوسف بنعلي",
    nameEn: "Youssef Benali",
    email: "youssef.b@fsr.ac.ma",
    university: "Université Mohammed V — Rabat",
    level: "L3",
    avatar: "🌿",
    interests: ["Biologie moléculaire", "Statistiques", "Écologie"],
    availability: "Mardi - Jeudi 18h-22h",
    bioFr: "Intéressé par la biologie computationnelle. Cherche des partenaires motivés pour réviser la biochimie.",
    bioAr: "مهتم بالبيولوجيا الحاسوبية. أبحث عن شركاء متحمسين لمراجعة الكيمياء الحيوية.",
    bioEn: "Interested in computational biology. Looking for motivated partners for biochemistry revision.",
  },
  {
    id: 3,
    nameFr: "Amina Tazi",
    nameAr: "أمينة التازي",
    nameEn: "Amina Tazi",
    email: "amina.tazi@uca.ma",
    university: "Université Cadi Ayyad — Marrakech",
    level: "M1",
    avatar: "🌸",
    interests: ["Neurosciences", "Psychologie", "Rédaction"],
    availability: "Lundi - Dimanche 16h-20h",
    bioFr: "Master en Neurosciences. Je prépare le concours de médecine. Je cherche des co-équipiers sérieux.",
    bioAr: "ماجستير في علم الأعصاب. أستعد لمسابقة الطب. أبحث عن زملاء جادين.",
    bioEn: "Neuroscience Master's student. Preparing for med school entrance. Looking for serious teammates.",
  },
  {
    id: 4,
    nameFr: "Omar Kettani",
    nameAr: "عمر القطاني",
    nameEn: "Omar Kettani",
    email: "omar.k@usmba.ac.ma",
    university: "Université Sidi Mohamed Ben Abdellah — Fès",
    level: "L2",
    avatar: "🦁",
    interests: ["Statistiques", "Probabilités", "Économie"],
    availability: "Mercredi - Samedi 15h-19h",
    bioFr: "L2 Économie appliquée. Très fort en stats. J'aime aider les autres et apprendre ensemble.",
    bioAr: "السنة الثانية اقتصاد تطبيقي. قوي جداً في الإحصاء. أحب مساعدة الآخرين والتعلم معاً.",
    bioEn: "L2 Applied Economics. Very strong in statistics. I love helping others and learning together.",
  },
  {
    id: 5,
    nameFr: "Sanae El Fassi",
    nameAr: "سناء الفاسي",
    nameEn: "Sanae El Fassi",
    email: "sanae.ef@uh2c.ac.ma",
    university: "Université Hassan II — Casablanca",
    level: "L3",
    avatar: "🌺",
    interests: ["Biologie cellulaire", "Génétique", "Recherche"],
    availability: "Lundi - Vendredi 14h-19h",
    bioFr: "Passionnée par la génétique et la recherche clinique. Je cherche des partenaires pour les révisions du semestre.",
    bioAr: "شغوفة بالوراثة والبحث السريري. أبحث عن شركاء لمراجعة الفصل الدراسي.",
    bioEn: "Passionate about genetics and clinical research. Seeking partners for semester revisions.",
  },
  {
    id: 6,
    nameFr: "Hamza Bouazza",
    nameAr: "حمزة بوعزة",
    nameEn: "Hamza Bouazza",
    email: "hamza.b@fsr.ac.ma",
    university: "Université Mohammed V — Rabat",
    level: "M2",
    avatar: "🔬",
    interests: ["Neurosciences", "Biostatistiques", "Rédaction scientifique"],
    availability: "Jeudi - Dimanche 17h-23h",
    bioFr: "En Master 2, je rédige mon mémoire sur la cognition. J'organise souvent des groupes d'étude.",
    bioAr: "في الماجستير الثاني، أكتب مذكرتي عن الإدراك. أنظم مجموعات دراسية بانتظام.",
    bioEn: "M2 student writing thesis on cognition. I often organize study groups.",
  },
];

// Modules
export const modules: Module[] = [
  { id: 1, nameFr: "Biochimie I", nameAr: "الكيمياء الحيوية I", nameEn: "Biochemistry I", faculty: "Sciences", semester: "S3", degree: "Licence" },
  { id: 2, nameFr: "Biologie Cellulaire", nameAr: "البيولوجيا الخلوية", nameEn: "Cell Biology", faculty: "Sciences", semester: "S3", degree: "Licence" },
  { id: 3, nameFr: "Statistiques pour Biologistes", nameAr: "الإحصاء لعلماء الأحياء", nameEn: "Statistics for Biologists", faculty: "Sciences", semester: "S4", degree: "Licence" },
  { id: 4, nameFr: "Génétique", nameAr: "علم الوراثة", nameEn: "Genetics", faculty: "Sciences", semester: "S5", degree: "Licence" },
  { id: 5, nameFr: "Neurosciences", nameAr: "علم الأعصاب", nameEn: "Neurosciences", faculty: "Sciences", semester: "S5", degree: "Licence" },
  { id: 6, nameFr: "Physiologie Animale", nameAr: "فسيولوجيا الحيوان", nameEn: "Animal Physiology", faculty: "Sciences", semester: "S4", degree: "Licence" },
  { id: 7, nameFr: "Microbiologie", nameAr: "علم الأحياء الدقيقة", nameEn: "Microbiology", faculty: "Sciences", semester: "S6", degree: "Licence" },
  { id: 8, nameFr: "Économie I", nameAr: "الاقتصاد I", nameEn: "Economics I", faculty: "Sciences Économiques", semester: "S1", degree: "Licence" },
  { id: 9, nameFr: "Probabilités", nameAr: "الاحتمالات", nameEn: "Probability", faculty: "Sciences", semester: "S3", degree: "Licence" },
];

// Resources
export const resources: Resource[] = [
  { id: 1, titleFr: "Cours complet — Biochimie I (S3)", titleAr: "دورة كاملة — الكيمياء الحيوية I", titleEn: "Complete Course — Biochemistry I (S3)", descriptionFr: "Cours détaillé avec schémas et exercices corrigés. 142 pages.", descriptionAr: "دورة مفصلة مع رسوم بيانية وتمارين مصححة. 142 صفحة.", descriptionEn: "Detailed course with diagrams and corrected exercises. 142 pages.", type: "pdf", moduleId: 1, priceMad: null, downloadCount: 1842, fileUrl: "#" },
  { id: 2, titleFr: "Résumé — Biologie Cellulaire", titleAr: "ملخص — البيولوجيا الخلوية", titleEn: "Summary — Cell Biology", descriptionFr: "Notes condensées et claires. Idéal pour révisions rapides.", descriptionAr: "ملاحظات موجزة وواضحة. مثالي للمراجعة السريعة.", descriptionEn: "Concise and clear notes. Perfect for quick revision.", type: "summary", moduleId: 2, priceMad: 25, downloadCount: 967, fileUrl: "#" },
  { id: 3, titleFr: "Examens corrigés — Statistiques 2022-2024", titleAr: "امتحانات مصححة — الإحصاء 2022-2024", titleEn: "Corrected Exams — Statistics 2022-2024", descriptionFr: "5 sessions d'examens avec solutions détaillées.", descriptionAr: "5 جلسات امتحانات مع الحلول التفصيلية.", descriptionEn: "5 exam sessions with detailed solutions.", type: "exam", moduleId: 3, priceMad: 45, downloadCount: 1320, fileUrl: "#" },
  { id: 4, titleFr: "Rapport de TP — Génétique", titleAr: "تقرير عملي — علم الوراثة", titleEn: "Practical Report — Genetics", descriptionFr: "TP complet sur la transmission mendélienne et les mutations.", descriptionAr: "عمل تطبيقي كامل حول النقل المندلي والطفرات.", descriptionEn: "Full practical work on Mendelian inheritance and mutations.", type: "practical", moduleId: 4, priceMad: null, downloadCount: 584, fileUrl: "#" },
  { id: 5, titleFr: "Guide de révision — Neurosciences", titleAr: "دليل المراجعة — علم الأعصاب", titleEn: "Revision Guide — Neurosciences", descriptionFr: "Tout ce qu'il faut savoir pour réussir l'examen. Avec cartes mémoire.", descriptionAr: "كل ما تحتاجه لاجتياز الامتحان. مع بطاقات الذاكرة.", descriptionEn: "Everything you need to pass the exam. Includes flashcards.", type: "guide", moduleId: 5, priceMad: 39, downloadCount: 779, fileUrl: "#" },
  { id: 6, titleFr: "Exercices corrigés — Physiologie", titleAr: "تمارين مصححة — الفسيولوجيا", titleEn: "Corrected Exercises — Physiology", descriptionFr: "30 exercices détaillés avec réponses et explications.", descriptionAr: "30 تمرين مفصل مع الإجابات والتفسيرات.", descriptionEn: "30 detailed exercises with answers and explanations.", type: "exercise", moduleId: 6, priceMad: 28, downloadCount: 421, fileUrl: "#" },
  { id: 7, titleFr: "Cours — Microbiologie Avancée", titleAr: "دورة — علم الأحياء الدقيقة المتقدم", titleEn: "Course — Advanced Microbiology", descriptionFr: "Notes de cours complètes avec illustrations.", descriptionAr: "ملاحظات دورة كاملة مع الرسوم التوضيحية.", descriptionEn: "Complete course notes with illustrations.", type: "pdf", moduleId: 7, priceMad: null, downloadCount: 692, fileUrl: "#" },
];

// Marketplace Products
export const products: Product[] = [
  { id: 1, titleFr: "Pack Résumé SNBV — Biologie", titleAr: "حزمة ملخصات SNBV — البيولوجيا", titleEn: "SNBV Summary Pack — Biology", descriptionFr: "Résumés premium des 4 modules principaux du S3. 87 pages.", descriptionAr: "ملخصات مميزة للوحدات الأربع الرئيسية للفصل الثالث. 87 صفحة.", descriptionEn: "Premium summaries of the 4 main S3 modules. 87 pages.", priceMad: 25, type: "summary-pack", moduleId: 2, salesCount: 312, rating: 4.8 },
  { id: 2, titleFr: "Pack Prépa Examens — Biochimie", titleAr: "حزمة تحضير الامتحانات — الكيمياء الحيوية", titleEn: "Exam Prep Pack — Biochemistry", descriptionFr: "Annales + résumés + fiches mémos. Tout ce qu'il faut.", descriptionAr: "الحوليات + الملخصات + بطاقات المذكرات. كل ما تحتاجه.", descriptionEn: "Past papers + summaries + flashcards. Everything you need.", priceMad: 45, type: "exam-pack", moduleId: 1, salesCount: 198, rating: 4.9 },
  { id: 3, titleFr: "Bundle Statistiques Complètes", titleAr: "حزمة الإحصاء الكاملة", titleEn: "Complete Statistics Bundle", descriptionFr: "Cours, exercices, examens et corrigés. 5 semestres.", descriptionAr: "دورات، تمارين، امتحانات ومصححات. 5 فصول.", descriptionEn: "Courses, exercises, exams and answers. 5 semesters.", priceMad: 120, type: "bundle", moduleId: 3, salesCount: 87, rating: 4.7 },
  { id: 4, titleFr: "Premium Access Mensuel", titleAr: "وصول مميز شهري", titleEn: "Monthly Premium Access", descriptionFr: "Accès illimité à toutes les ressources premium pendant 1 mois.", descriptionAr: "وصول غير محدود إلى جميع الموارد المميزة لشهر واحد.", descriptionEn: "Unlimited access to all premium resources for 1 month.", priceMad: 39, type: "premium", moduleId: null, salesCount: 421, rating: 4.6 },
  { id: 5, titleFr: "Pack Génétique + Rapports TP", titleAr: "حزمة علم الوراثة + تقارير عملية", titleEn: "Genetics + Practical Reports Pack", descriptionFr: "Résumé, exercices, 2 rapports de TP corrigés.", descriptionAr: "ملخص، تمارين، تقريران عمليان مصححان.", descriptionEn: "Summary, exercises, 2 corrected practical reports.", priceMad: 55, type: "bundle", moduleId: 4, salesCount: 145, rating: 4.8 },
  { id: 6, titleFr: "Révision Express — Neurosciences", titleAr: "مراجعة سريعة — علم الأعصاب", titleEn: "Express Revision — Neurosciences", descriptionFr: "Le minimum vital pour réussir. 25 pages ultra condensées.", descriptionAr: "الحد الأدنى الحيوي للنجاح. 25 صفحة مكثفة جداً.", descriptionEn: "The essentials for success. 25 ultra-condensed pages.", priceMad: 18, type: "summary-pack", moduleId: 5, salesCount: 276, rating: 4.5 },
];

// Current user modules & progress
export const userModules = [
  { moduleId: 1, nameFr: "Biochimie I", progress: 82, completed: false },
  { moduleId: 2, nameFr: "Biologie Cellulaire", progress: 71, completed: false },
  { moduleId: 3, nameFr: "Statistiques pour Biologistes", progress: 94, completed: true },
  { moduleId: 5, nameFr: "Neurosciences", progress: 44, completed: false },
];

// Saved resources
export const savedResourceIds = [1, 4];

// Recent resources viewed
export const recentResources = [1, 2, 5];

// Partner requests (simulated)
export const initialPartnerRequests: PartnerRequest[] = [];

// Upcoming deadlines
export const deadlines = [
  { id: 1, title: "Examen Biochimie I", date: "12 Mars", days: 4, module: "Biochimie I" },
  { id: 2, title: "Rendu TP Biologie Cellulaire", date: "15 Mars", days: 7, module: "Biologie Cellulaire" },
  { id: 3, title: "Quiz Statistiques", date: "18 Mars", days: 10, module: "Statistiques" },
];

// Testimonials
export const testimonials = [
  { id: 1, name: "Leila Mansouri", uni: "UM5 Rabat", quoteFr: "mhiCo m'a permis de trouver une partenaire géniale pour réviser la génétique. On a réussi toutes les deux !", quoteAr: "سمح لي mhiCo بالعثور على شريكة رائعة لمراجعة علم الوراثة. نجحنا معاً!", quoteEn: "mhiCo helped me find an amazing partner for genetics revision. We both passed!", avatar: "🌼" },
  { id: 2, name: "Mehdi Alaoui", uni: "UCA Marrakech", quoteFr: "Les résumés premium sont d'une qualité exceptionnelle. J'ai économisé des heures de travail.", quoteAr: "الملخصات المميزة ذات جودة استثنائية. وفرت ساعات من العمل.", quoteEn: "The premium summaries are exceptional quality. Saved me hours of work.", avatar: "🦅" },
  { id: 3, name: "Nadia Berrada", uni: "USMBA Fès", quoteFr: "Grâce aux matchs intelligents, j'ai rejoint un groupe d'étude incroyable. Je recommande à 100%.", quoteAr: "بفضل المطابقات الذكية، انضممت إلى مجموعة دراسة رائعة. أوصي بها بنسبة 100%.", quoteEn: "Thanks to smart matching, I joined an amazing study group. 100% recommend.", avatar: "🦢" },
];

// Creator stats (current user as creator too)
export const creatorStats = {
  totalRevenue: 2870,
  totalSales: 68,
  totalDownloads: 1542,
  recentSales: [
    { product: "Pack Résumé SNBV", amount: 25, date: "Aujourd'hui", buyer: "Y. Benali" },
    { product: "Bundle Statistiques", amount: 120, date: "Hier", buyer: "S. El Fassi" },
    { product: "Premium Access", amount: 39, date: "2 fév", buyer: "A. Tazi" },
  ],
};

// Faculty list
export const faculties = ["Toutes", "Sciences", "Sciences Économiques", "Lettres", "Droit"];

// Resource types
export const resourceTypes = ["Tous", "pdf", "summary", "exam", "practical", "exercise", "guide"];

// Degrees
export const degrees = ["Toutes", "Licence", "Master"];

// Semesters
export const semesters = ["Tous", "S1", "S2", "S3", "S4", "S5", "S6"];

// Helper to get localized
export function getLocalized(item: any, lang: string, key: string) {
  if (lang === 'fr') return item[`${key}Fr`];
  if (lang === 'ar') return item[`${key}Ar`];
  return item[`${key}En`];
}
