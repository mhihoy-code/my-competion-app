export type Language = 'fr' | 'ar' | 'en';

export const languages: { code: Language; label: string; flag: string }[] = [
  { code: 'fr', label: 'Français', flag: '🇫🇷' },
  { code: 'ar', label: 'العربية', flag: '🇲🇦' },
  { code: 'en', label: 'English', flag: '🇬🇧' },
];

export interface Translations {
  // Navigation
  nav: {
    home: string;
    dashboard: string;
    resources: string;
    partners: string;
    marketplace: string;
    creator: string;
    profile: string;
    login: string;
  };
  // Homepage
  home: {
    heroTitle: string;
    heroSubtitle: string;
    heroCtaPrimary: string;
    heroCtaSecondary: string;
    searchPlaceholder: string;
    statsStudents: string;
    statsResources: string;
    statsUniversities: string;
    statsPartners: string;
    featuredBundles: string;
    popularResources: string;
    testimonials: string;
    findPartnersCta: string;
  };
  // Common
  common: {
    search: string;
    filter: string;
    sort: string;
    free: string;
    mad: string;
    viewAll: string;
    connect: string;
    download: string;
    buy: string;
    save: string;
    sendRequest: string;
    cancel: string;
    confirm: string;
    close: string;
    findPartner: string;
    loading: string;
  };
  // Dashboard
  dashboard: {
    welcome: string;
    currentModules: string;
    recentResources: string;
    savedDocs: string;
    recommendedPartners: string;
    learningProgress: string;
    upcomingDeadlines: string;
    progressLabel: string;
  };
  // Resources
  resources: {
    title: string;
    subtitle: string;
    filters: string;
    faculty: string;
    degree: string;
    semester: string;
    module: string;
    type: string;
    all: string;
    results: string;
    sortNewest: string;
    sortPopular: string;
    sortPriceLow: string;
  };
  // Partners
  partners: {
    title: string;
    subtitle: string;
    findPartner: string;
    matchingTitle: string;
    matchingSubtitle: string;
    profile: string;
    availability: string;
    sharedModules: string;
    sendRequest: string;
    requestSent: string;
    requestAccepted: string;
    filterByModule: string;
    filterByUniversity: string;
    noMatches: string;
    successMatch: string;
  };
  // Marketplace
  marketplace: {
    title: string;
    subtitle: string;
    allProducts: string;
    premium: string;
    bundles: string;
    summaries: string;
    exams: string;
    priceRange: string;
    purchase: string;
    purchased: string;
    checkout: string;
    thankYou: string;
    purchaseSuccess: string;
  };
  // Creator
  creator: {
    title: string;
    subtitle: string;
    uploadContent: string;
    manageProducts: string;
    revenue: string;
    totalSales: string;
    downloads: string;
    analytics: string;
    recentSales: string;
    uploadForm: string;
    productTitle: string;
    price: string;
    description: string;
    publish: string;
    performance: string;
  };
  // Profile
  profile: {
    title: string;
    academicInfo: string;
    interests: string;
    completedModules: string;
    purchasedResources: string;
    achievements: string;
    level: string;
    university: string;
    editProfile: string;
    badges: string;
  };
}

export const translations: Record<Language, Translations> = {
  fr: {
    nav: {
      home: 'Accueil',
      dashboard: 'Tableau de bord',
      resources: 'Ressources',
      partners: 'Partenaires d\'étude',
      marketplace: 'Marketplace',
      creator: 'Espace Créateur',
      profile: 'Profil',
      login: 'Se connecter',
    },
    home: {
      heroTitle: 'mhiCo — Apprendre ensemble au Maroc',
      heroSubtitle: 'La plateforme EdTech marocaine qui connecte les étudiants universitaires avec les meilleures ressources académiques, des partenaires d\'étude intelligents et des contenus premium abordables.',
      heroCtaPrimary: 'Explorer les ressources',
      heroCtaSecondary: 'Trouver un partenaire',
      searchPlaceholder: 'Rechercher un module, une ressource ou une faculté...',
      statsStudents: 'Étudiants actifs',
      statsResources: 'Ressources académiques',
      statsUniversities: 'Universités partenaires',
      statsPartners: 'Matchs réussis',
      featuredBundles: 'Packs de cours populaires',
      popularResources: 'Ressources les plus consultées',
      testimonials: 'Ce que disent nos étudiants',
      findPartnersCta: 'Trouver mon partenaire d\'étude maintenant',
    },
    common: {
      search: 'Rechercher',
      filter: 'Filtrer',
      sort: 'Trier',
      free: 'Gratuit',
      mad: 'MAD',
      viewAll: 'Voir tout',
      connect: 'Se connecter',
      download: 'Télécharger',
      buy: 'Acheter',
      save: 'Enregistrer',
      sendRequest: 'Envoyer une demande',
      cancel: 'Annuler',
      confirm: 'Confirmer',
      close: 'Fermer',
      findPartner: 'Trouver un partenaire',
      loading: 'Chargement...',
    },
    dashboard: {
      welcome: 'Bonjour',
      currentModules: 'Mes modules actuels',
      recentResources: 'Ressources consultées récemment',
      savedDocs: 'Documents sauvegardés',
      recommendedPartners: 'Partenaires d\'étude recommandés',
      learningProgress: 'Progression d\'apprentissage',
      upcomingDeadlines: 'Prochains examens',
      progressLabel: 'Progression',
    },
    resources: {
      title: 'Bibliothèque de Ressources',
      subtitle: 'Accédez à des milliers de cours, résumés, examens et guides pour vos modules universitaires.',
      filters: 'Filtres',
      faculty: 'Faculté',
      degree: 'Diplôme',
      semester: 'Semestre',
      module: 'Module',
      type: 'Type',
      all: 'Tous',
      results: 'résultats',
      sortNewest: 'Plus récents',
      sortPopular: 'Plus populaires',
      sortPriceLow: 'Prix croissant',
    },
    partners: {
      title: 'Trouver un Partenaire d\'Étude',
      subtitle: 'Connectez-vous avec des étudiants de votre université qui suivent les mêmes modules. Apprenez ensemble, progressez plus vite.',
      findPartner: 'Trouver un partenaire',
      matchingTitle: 'Matchs intelligents',
      matchingSubtitle: 'Nos algorithmes vous mettent en relation avec les meilleurs partenaires selon vos modules et vos disponibilités.',
      profile: 'Profil',
      availability: 'Disponibilité',
      sharedModules: 'Modules en commun',
      sendRequest: 'Envoyer une demande',
      requestSent: 'Demande envoyée !',
      requestAccepted: 'Partenariat accepté',
      filterByModule: 'Filtrer par module',
      filterByUniversity: 'Filtrer par université',
      noMatches: 'Aucun partenaire trouvé. Essayez de modifier vos filtres.',
      successMatch: 'Demande envoyée avec succès. Le partenaire recevra une notification.',
    },
    marketplace: {
      title: 'Marketplace Éducative',
      subtitle: 'Achetez des résumés premium, packs d\'examens et bundles complets créés par des étudiants et enseignants marocains.',
      allProducts: 'Tous les produits',
      premium: 'Premium',
      bundles: 'Packs',
      summaries: 'Résumés',
      exams: 'Examens',
      priceRange: 'Prix',
      purchase: 'Acheter maintenant',
      purchased: 'Acheté',
      checkout: 'Passer à la caisse',
      thankYou: 'Merci pour votre achat !',
      purchaseSuccess: 'Le contenu a été ajouté à votre bibliothèque. Vous pouvez le télécharger immédiatement.',
    },
    creator: {
      title: 'Espace Créateur',
      subtitle: 'Partagez vos ressources, vendez du contenu premium et suivez vos performances.',
      uploadContent: 'Publier du contenu',
      manageProducts: 'Gérer mes produits',
      revenue: 'Revenus totaux',
      totalSales: 'Ventes',
      downloads: 'Téléchargements',
      analytics: 'Analytique',
      recentSales: 'Ventes récentes',
      uploadForm: 'Publier un nouveau produit',
      productTitle: 'Titre du produit',
      price: 'Prix (MAD)',
      description: 'Description',
      publish: 'Publier',
      performance: 'Performance des produits',
    },
    profile: {
      title: 'Mon Profil',
      academicInfo: 'Informations académiques',
      interests: 'Intérêts et passions',
      completedModules: 'Modules terminés',
      purchasedResources: 'Ressources achetées',
      achievements: 'Réalisations',
      level: 'Niveau',
      university: 'Université',
      editProfile: 'Modifier le profil',
      badges: 'Badges',
    },
  },
  ar: {
    nav: {
      home: 'الرئيسية',
      dashboard: 'لوحة التحكم',
      resources: 'المكتبة',
      partners: 'شركاء الدراسة',
      marketplace: 'السوق',
      creator: 'مساحة المبدعين',
      profile: 'الملف الشخصي',
      login: 'تسجيل الدخول',
    },
    home: {
      heroTitle: 'mhiCo — نتعلم معاً في المغرب',
      heroSubtitle: 'منصة EdTech المغربية التي تربط الطلاب الجامعيين بأفضل الموارد الأكاديمية وشركاء الدراسة الأذكياء والمحتوى المميز بأسعار معقولة.',
      heroCtaPrimary: 'استكشف الموارد',
      heroCtaSecondary: 'ابحث عن شريك',
      searchPlaceholder: 'ابحث عن وحدة أو مورد أو كلية...',
      statsStudents: 'طالب نشط',
      statsResources: 'مورد أكاديمي',
      statsUniversities: 'جامعة شريكة',
      statsPartners: 'مطابقة ناجحة',
      featuredBundles: 'حزم الدورات الشائعة',
      popularResources: 'الموارد الأكثر مشاهدة',
      testimonials: 'ماذا يقول طلابنا',
      findPartnersCta: 'ابحث عن شريك الدراسة الآن',
    },
    common: {
      search: 'بحث',
      filter: 'تصفية',
      sort: 'ترتيب',
      free: 'مجاني',
      mad: 'درهم',
      viewAll: 'عرض الكل',
      connect: 'تواصل',
      download: 'تحميل',
      buy: 'شراء',
      save: 'حفظ',
      sendRequest: 'إرسال طلب',
      cancel: 'إلغاء',
      confirm: 'تأكيد',
      close: 'إغلاق',
      findPartner: 'العثور على شريك',
      loading: 'جار التحميل...',
    },
    dashboard: {
      welcome: 'مرحباً',
      currentModules: 'وحداتي الحالية',
      recentResources: 'الموارد التي تمت زيارتها مؤخراً',
      savedDocs: 'المستندات المحفوظة',
      recommendedPartners: 'شركاء الدراسة الموصى بهم',
      learningProgress: 'تقدم التعلم',
      upcomingDeadlines: 'الامتحانات القادمة',
      progressLabel: 'التقدم',
    },
    resources: {
      title: 'مكتبة الموارد',
      subtitle: 'الوصول إلى آلاف الدورات والملخصات والامتحانات والأدلة لوحداتك الجامعية.',
      filters: 'التصفية',
      faculty: 'الكلية',
      degree: 'الشهادة',
      semester: 'الفصل الدراسي',
      module: 'الوحدة',
      type: 'النوع',
      all: 'الكل',
      results: 'نتيجة',
      sortNewest: 'الأحدث',
      sortPopular: 'الأكثر شعبية',
      sortPriceLow: 'السعر الأقل',
    },
    partners: {
      title: 'العثور على شريك دراسة',
      subtitle: 'تواصل مع طلاب جامعتك الذين يدرسون نفس الوحدات. تعلموا معاً وتقدموا أسرع.',
      findPartner: 'ابحث عن شريك',
      matchingTitle: 'مطابقات ذكية',
      matchingSubtitle: 'توصلك خوارزمياتنا بأفضل الشركاء حسب وحداتك وتوافرك.',
      profile: 'الملف الشخصي',
      availability: 'التوافر',
      sharedModules: 'الوحدات المشتركة',
      sendRequest: 'إرسال طلب',
      requestSent: 'تم إرسال الطلب!',
      requestAccepted: 'تم قبول الشراكة',
      filterByModule: 'تصفية حسب الوحدة',
      filterByUniversity: 'تصفية حسب الجامعة',
      noMatches: 'لم يتم العثور على شركاء. جرب تعديل الفلاتر.',
      successMatch: 'تم إرسال الطلب بنجاح. سيتلقى الشريك إشعاراً.',
    },
    marketplace: {
      title: 'سوق الموارد التعليمية',
      subtitle: 'اشترِ ملخصات مميزة وحزم امتحانات ومجموعات كاملة من إنشاء طلاب وأساتذة مغاربة.',
      allProducts: 'جميع المنتجات',
      premium: 'مميز',
      bundles: 'الحزم',
      summaries: 'الملخصات',
      exams: 'الامتحانات',
      priceRange: 'السعر',
      purchase: 'اشترِ الآن',
      purchased: 'تم الشراء',
      checkout: 'الدفع',
      thankYou: 'شكراً لشرائك!',
      purchaseSuccess: 'تمت إضافة المحتوى إلى مكتبتك. يمكنك تحميله الآن.',
    },
    creator: {
      title: 'مساحة المبدعين',
      subtitle: 'شارك مواردك، وبِع المحتوى المميز وتابع أداءك.',
      uploadContent: 'نشر المحتوى',
      manageProducts: 'إدارة منتجاتي',
      revenue: 'إجمالي الإيرادات',
      totalSales: 'المبيعات',
      downloads: 'التحميلات',
      analytics: 'التحليلات',
      recentSales: 'المبيعات الأخيرة',
      uploadForm: 'نشر منتج جديد',
      productTitle: 'عنوان المنتج',
      price: 'السعر (درهم)',
      description: 'الوصف',
      publish: 'نشر',
      performance: 'أداء المنتجات',
    },
    profile: {
      title: 'ملفي الشخصي',
      academicInfo: 'المعلومات الأكاديمية',
      interests: 'الاهتمامات',
      completedModules: 'الوحدات المكتملة',
      purchasedResources: 'الموارد المشتراة',
      achievements: 'الإنجازات',
      level: 'المستوى',
      university: 'الجامعة',
      editProfile: 'تعديل الملف',
      badges: 'الشارات',
    },
  },
  en: {
    nav: {
      home: 'Home',
      dashboard: 'Dashboard',
      resources: 'Resources',
      partners: 'Study Partners',
      marketplace: 'Marketplace',
      creator: 'Creator Hub',
      profile: 'Profile',
      login: 'Log in',
    },
    home: {
      heroTitle: 'mhiCo — Learn Together in Morocco',
      heroSubtitle: 'The Moroccan EdTech platform connecting university students with the best academic resources, smart study partners, and affordable premium educational content.',
      heroCtaPrimary: 'Explore Resources',
      heroCtaSecondary: 'Find a Partner',
      searchPlaceholder: 'Search for a module, resource or faculty...',
      statsStudents: 'Active Students',
      statsResources: 'Academic Resources',
      statsUniversities: 'Partner Universities',
      statsPartners: 'Successful Matches',
      featuredBundles: 'Popular Course Bundles',
      popularResources: 'Most Viewed Resources',
      testimonials: 'What Our Students Say',
      findPartnersCta: 'Find My Study Partner Now',
    },
    common: {
      search: 'Search',
      filter: 'Filter',
      sort: 'Sort',
      free: 'Free',
      mad: 'MAD',
      viewAll: 'View all',
      connect: 'Connect',
      download: 'Download',
      buy: 'Buy',
      save: 'Save',
      sendRequest: 'Send Request',
      cancel: 'Cancel',
      confirm: 'Confirm',
      close: 'Close',
      findPartner: 'Find Partner',
      loading: 'Loading...',
    },
    dashboard: {
      welcome: 'Hello',
      currentModules: 'My Current Modules',
      recentResources: 'Recently Viewed Resources',
      savedDocs: 'Saved Documents',
      recommendedPartners: 'Recommended Study Partners',
      learningProgress: 'Learning Progress',
      upcomingDeadlines: 'Upcoming Deadlines',
      progressLabel: 'Progress',
    },
    resources: {
      title: 'Academic Resource Library',
      subtitle: 'Access thousands of courses, summaries, past exams and study guides for your university modules.',
      filters: 'Filters',
      faculty: 'Faculty',
      degree: 'Degree',
      semester: 'Semester',
      module: 'Module',
      type: 'Type',
      all: 'All',
      results: 'results',
      sortNewest: 'Newest',
      sortPopular: 'Most popular',
      sortPriceLow: 'Price low to high',
    },
    partners: {
      title: 'Find Study Partners',
      subtitle: 'Connect with classmates from your university who are taking the same modules. Learn together, progress faster.',
      findPartner: 'Find a Partner',
      matchingTitle: 'Smart Matching',
      matchingSubtitle: 'Our algorithms match you with the best partners based on your modules, availability and learning style.',
      profile: 'Profile',
      availability: 'Availability',
      sharedModules: 'Shared Modules',
      sendRequest: 'Send Collaboration Request',
      requestSent: 'Request Sent!',
      requestAccepted: 'Partnership Accepted',
      filterByModule: 'Filter by Module',
      filterByUniversity: 'Filter by University',
      noMatches: 'No partners found. Try adjusting your filters.',
      successMatch: 'Request sent successfully. Your partner will receive a notification.',
    },
    marketplace: {
      title: 'Educational Marketplace',
      subtitle: 'Purchase premium summaries, exam prep packs and complete bundles created by Moroccan students and professors.',
      allProducts: 'All Products',
      premium: 'Premium',
      bundles: 'Bundles',
      summaries: 'Summaries',
      exams: 'Exams',
      priceRange: 'Price',
      purchase: 'Buy Now',
      purchased: 'Purchased',
      checkout: 'Checkout',
      thankYou: 'Thank you for your purchase!',
      purchaseSuccess: 'Content added to your library. You can download it instantly.',
    },
    creator: {
      title: 'Creator Hub',
      subtitle: 'Share your resources, sell premium content and track your performance.',
      uploadContent: 'Upload Content',
      manageProducts: 'Manage Products',
      revenue: 'Total Revenue',
      totalSales: 'Sales',
      downloads: 'Downloads',
      analytics: 'Analytics',
      recentSales: 'Recent Sales',
      uploadForm: 'Publish New Product',
      productTitle: 'Product Title',
      price: 'Price (MAD)',
      description: 'Description',
      publish: 'Publish',
      performance: 'Product Performance',
    },
    profile: {
      title: 'My Profile',
      academicInfo: 'Academic Information',
      interests: 'Interests & Passions',
      completedModules: 'Completed Modules',
      purchasedResources: 'Purchased Resources',
      achievements: 'Achievements',
      level: 'Level',
      university: 'University',
      editProfile: 'Edit Profile',
      badges: 'Badges',
    },
  },
};

export function getTranslation(lang: Language): Translations {
  return translations[lang];
}
