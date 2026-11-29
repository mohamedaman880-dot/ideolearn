import heroCampusImg from '@/assets/photos/hero-campus.jpg'
import kigaliCityImg from '@/assets/photos/kigali-city.jpg'
import lectureClassroomImg from '@/assets/photos/lecture-classroom.jpg'
import libraryStudyImg from '@/assets/photos/library-study.jpg'
import type {
  Article,
  AuditLog,
  Faq,
  MediaAsset,
  PageSection,
  Program,
  Service,
  SiteSettings,
  University,
} from '@/types/domain'

function createSampleCrestSvg(initials: string, bg: string, accent: string): string {
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="120" height="120" viewBox="0 0 120 120" role="img" aria-label="${initials} sample emblem"><rect width="120" height="120" rx="20" fill="${bg}"/><rect x="10" y="10" width="100" height="100" rx="14" fill="none" stroke="${accent}" stroke-width="2.5" stroke-opacity="0.7"/><text x="60" y="68" text-anchor="middle" font-family="Manrope, Arial, sans-serif" font-weight="800" font-size="34" fill="#FFFFFF" letter-spacing="1">${initials}</text><text x="60" y="92" text-anchor="middle" font-family="DM Sans, Arial, sans-serif" font-weight="600" font-size="9" fill="${accent}" letter-spacing="1.5">SAMPLE</text></svg>`
  return `data:image/svg+xml;utf8,${encodeURIComponent(svg)}`
}

export const SAMPLE_MEDIA_ASSETS: MediaAsset[] = [
  {
    id: 'med-hero-campus',
    filename: 'kigali-campus-courtyard.jpg',
    storagePath: 'universities/kigali-campus-courtyard.jpg',
    publicUrl: heroCampusImg,
    mimeType: 'image/jpeg',
    sizeBytes: 1142204,
    folder: 'universities',
    altTextEn: 'Modern brick and glass university campus building in Kigali surrounded by trees',
    altTextAr: 'مبنى جامعي حديث في كيغالي محاط بالأشجار والمساحات الخضراء',
    createdAt: '2026-10-04T09:00:00Z',
  },
  {
    id: 'med-library-study',
    filename: 'academic-library-hall.jpg',
    storagePath: 'articles/academic-library-hall.jpg',
    publicUrl: libraryStudyImg,
    mimeType: 'image/jpeg',
    sizeBytes: 940080,
    folder: 'articles',
    altTextEn: 'University students reading textbooks in a sunlit wooden library',
    altTextAr: 'طلاب جامعيون يقرأون الكتب الدراسية في مكتبة جامعية مضاءة بنور الشمس',
    createdAt: '2026-10-08T11:30:00Z',
  },
  {
    id: 'med-lecture-room',
    filename: 'engineering-seminar-room.jpg',
    storagePath: 'programs/engineering-seminar-room.jpg',
    publicUrl: lectureClassroomImg,
    mimeType: 'image/jpeg',
    sizeBytes: 848015,
    folder: 'programs',
    altTextEn: 'Students collaborating in a contemporary engineering and technology seminar room',
    altTextAr: 'طلاب يتعاونون في قاعة دراسية حديثة للهندسة وتكنولوجيا المعلومات',
    createdAt: '2026-10-12T14:15:00Z',
  },
  {
    id: 'med-kigali-hills',
    filename: 'kigali-cityscape-hills.jpg',
    storagePath: 'general/kigali-cityscape-hills.jpg',
    publicUrl: kigaliCityImg,
    mimeType: 'image/jpeg',
    sizeBytes: 1059706,
    folder: 'general',
    altTextEn: 'Daytime view of green hillsides and avenues across Kigali, Rwanda',
    altTextAr: 'منظر نهاري للتلال الخضراء والشوارع المنظمة في كيغالي، رواندا',
    createdAt: '2026-10-16T08:45:00Z',
  },
]

export const INITIAL_SITE_SETTINGS: SiteSettings = {
  id: 'default',
  whatsappNumber: '+250780000000',
  phoneNumber: '+250 780 000 000 (Sample Placeholder)',
  email: 'advisory@ideolearn-placeholder.example',
  addressEn: 'Kigali, Rwanda (Sample Placeholder Address)',
  addressAr: 'كيغالي، رواندا (عنوان تجريبي توضيحي)',
  socialLinks: {
    instagram: 'https://instagram.com/ideolearn-sample',
    tiktok: 'https://tiktok.com/@ideolearn-sample',
    x: 'https://x.com/ideolearn_demo',
    linkedin: 'https://linkedin.com/company/ideolearn-sample',
    youtube: 'https://youtube.com/@ideolearn-sample',
  },
  announcementEnabled: true,
  announcementEn:
    'Sample Guidance Portal: September & January intake reference profiles are open for consultation. Verify official fees directly with each institution.',
  announcementAr:
    'بوابة إرشاد تجريبية: تتوفر ملفات استرشادية لبرامج التحاق سبتمبر ويناير. يرجى التحقق من الرسوم الرسمية مباشرة مع كل جامعة.',
  announcementLink: '/programs',
  accuracyNoticeEn:
    'All universities, tuition figures, intake months, and admission combinations displayed in this frontend build are sample demonstration data for informational preview only. Confirm official criteria directly with the institution or through IdeoLearn advisors.',
  accuracyNoticeAr:
    'جميع الجامعات والرسوم الدراسية وأشهر الالتحاق ومسارات القبول المعروضة في هذه النسخة هي بيانات تجريبية توضيحية فقط. يرجى تأكيد المتطلبات الرسمية مباشرة مع الجامعة أو عبر مستشاري ايديو ليرن.',
  legalNoticeEn:
    'IdeoLearn is an educational consultancy directory. This website does not accept online payments, submit university applications, or collect official student documents.',
  legalNoticeAr:
    'ايديو ليرن منصة استشارات ودليل تعليمي. لا يستقبل الموقع مدفوعات إلكترونية ولا يقدّم طلبات قبول رسمية أو يجمع مستندات الطلاب مباشرة.',
  articlesEnabled: true,
  faqsEnabled: true,
  updatedAt: '2026-11-20T10:00:00Z',
}

export const INITIAL_PAGE_SECTIONS: PageSection[] = [
  {
    id: 'sec-home-hero',
    pageKey: 'home',
    sectionKey: 'home_hero',
    titleEn: 'Clear academic guidance for studying in Rwanda.',
    titleAr: 'إرشاد أكاديمي واضح للدراسة الجامعية في رواندا.',
    subtitleEn:
      'Explore sample university profiles, review structured program requirements, and connect directly with an IdeoLearn advisor on WhatsApp.',
    subtitleAr:
      'استعرض ملفات الجامعات التجريبية، وقارن متطلبات البرامج الأكاديمية، وتواصل مباشرة مع مستشار ايديو ليرن عبر واتساب.',
    bodyEn:
      'Built for international and regional students comparing English-taught programs across Kigali, Huye, and Musanze.',
    bodyAr:
      'مصمم للطلاب الدوليين والإقليميين لمقارنة البرامج الدراسية المقدمة باللغة الإنجليزية في كيغالي وهويي وموسانزي.',
    ctaLabelEn: 'Explore Universities',
    ctaLabelAr: 'استكشف الجامعات',
    ctaLink: '/universities',
    imageUrl: heroCampusImg,
    displayOrder: 1,
    status: 'PUBLISHED',
    updatedAt: '2026-11-18T09:00:00Z',
  },
  {
    id: 'sec-home-steps',
    pageKey: 'home',
    sectionKey: 'home_steps',
    titleEn: 'How IdeoLearn Helps',
    titleAr: 'كيف تساعدك ايديو ليرن',
    subtitleEn: 'Four structured steps from browsing programs to preparing your arrival in Rwanda.',
    subtitleAr: 'أربع خطوات منظمة من استكشاف البرامج حتى الاستعداد للوصول إلى رواندا.',
    bodyEn: '',
    bodyAr: '',
    ctaLabelEn: 'View Support Services',
    ctaLabelAr: 'عرض خدمات الدعم',
    ctaLink: '/services',
    imageUrl: lectureClassroomImg,
    steps: [
      {
        titleEn: 'Explore universities',
        titleAr: 'استكشف الجامعات',
        descriptionEn: 'Compare sample campus profiles, academic areas, and cities across Rwanda.',
        descriptionAr: 'قارن ملفات الجامعات التجريبية والكليات والمدن الدراسية في رواندا.',
      },
      {
        titleEn: 'Understand admission requirements',
        titleAr: 'افهم متطلبات القبول',
        descriptionEn: 'Review subject combinations, required documents, duration, and study language.',
        descriptionAr: 'راجع المسارات الثانوية المقبولة والمستندات المطلوبة ومدة ولغة الدراسة.',
      },
      {
        titleEn: 'Contact IdeoLearn',
        titleAr: 'تواصل مع ايديو ليرن',
        descriptionEn: 'Start a direct WhatsApp conversation with an advisor for tailored guidance.',
        descriptionAr: 'ابدأ محادثة مباشرة عبر واتساب مع مستشار تعليمي للحصول على توجيه مخصص.',
      },
      {
        titleEn: 'Receive assistance with next steps',
        titleAr: 'احصل على مساعدة للخطوات التالية',
        descriptionEn: 'Prepare applications, student pass checklists, and arrival planning clearly.',
        descriptionAr: 'جهّز ملف التقديم وقائمة تصريح الطالب وترتيبات الوصول بوضوح.',
      },
    ],
    displayOrder: 2,
    status: 'PUBLISHED',
    updatedAt: '2026-11-18T09:00:00Z',
  },
  {
    id: 'sec-about-intro',
    pageKey: 'about',
    sectionKey: 'about_intro',
    titleEn: 'Structured information before you apply.',
    titleAr: 'معلومات منظمة قبل اتخاذ قرار التقديم.',
    subtitleEn:
      'IdeoLearn organizes bilingual university profiles, degree details, and arrival guidance into one clear reference directory.',
    subtitleAr:
      'تنظم ايديو ليرن ملفات الجامعات ثنائية اللغة وتفاصيل التخصصات وإرشادات الوصول في دليل مرجعي واحد واضح.',
    bodyEn:
      'Instead of navigating scattered PDFs or conflicting social posts, prospective students and families can inspect degree durations, indicative fee ranges, study languages, and document checklists in English or Arabic before reaching out for direct advisory support.',
    bodyAr:
      'بدلاً من البحث في ملفات متفرقة أو معلومات غير مكتملة، يمكن للطلاب وأولياء الأمور مراجعة مدة الدراسة والتكاليف الاسترشادية ولغة التدريس وقائمة المستندات باللغتين العربية والإنجليزية قبل التواصل لطلب الاستشارة.',
    ctaLabelEn: 'Browse Academic Programs',
    ctaLabelAr: 'تصفح البرامج الأكاديمية',
    ctaLink: '/programs',
    imageUrl: libraryStudyImg,
    displayOrder: 1,
    status: 'PUBLISHED',
    updatedAt: '2026-11-18T09:00:00Z',
  },
]

export const INITIAL_UNIVERSITIES: University[] = [
  {
    id: 'uni-kiat',
    slug: 'kigali-institute-of-applied-technology',
    nameEn: 'Kigali Institute of Applied Technology (Sample)',
    nameAr: 'معهد كيغالي للتكنولوجيا التطبيقية (نموذج تجريبي)',
    shortDescEn:
      'Sample Kigali technical institution focusing on software engineering, civil infrastructure, and applied data systems.',
    shortDescAr:
      'مؤسسة تقنية تجريبية في كيغالي تركز على هندسة البرمجيات والبنية التحتية ونظم البيانات التطبيقية.',
    fullDescEn:
      'Kigali Institute of Applied Technology (Sample Profile) illustrates an urban technological campus in Kigali offering studio-based engineering and computing degrees taught in English. The institution emphasizes laboratory coursework, industry capstone projects, and regional technical readiness.\n\nNote: This profile represents replaceable sample directory data for frontend demonstration.',
    fullDescAr:
      'يمثل معهد كيغالي للتكنولوجيا التطبيقية (ملف تجريبي) نموذجاً لحرم جامعي تقني في مدينة كيغالي يقدم برامج الهندسة والحوسبة باللغة الإنجليزية، مع تركيز على المختبرات العملية ومشاريع التخرج التطبيقية.\n\nملاحظة: هذه البيانات نموذجية قابلة للاستبدال لأغراض عرض الواجهة الأمامية.',
    city: 'Kigali',
    country: 'Rwanda',
    officialWebsiteUrl: 'https://example.edu/kiat-sample',
    logoUrl: createSampleCrestSvg('KIAT', '#211D43', '#FFC301'),
    coverImageUrl: heroCampusImg,
    galleryUrls: [heroCampusImg, lectureClassroomImg, libraryStudyImg],
    facultiesEn: ['Information Technology', 'Engineering', 'Business & Economics'],
    facultiesAr: ['تكنولوجيا المعلومات', 'الهندسة', 'إدارة الأعمال والاقتصاد'],
    generalAdmissionEn:
      'Sample general guideline: Applicants typically hold a recognized secondary certificate with strong passes in mathematics and physical sciences, plus English proficiency.',
    generalAdmissionAr:
      'إرشاد عام تجريبي: يُتوقع من المتقدمين حيازة شهادة ثانوية معترف بها مع درجات قوية في الرياضيات والعلوم، وإجادة اللغة الإنجليزية.',
    referenceLinks: [
      {
        labelEn: 'Sample Academic Calendar Reference',
        labelAr: 'مرجع التقويم الأكاديمي التجريبي',
        url: 'https://example.edu/kiat-sample/calendar',
      },
    ],
    isFeatured: true,
    status: 'PUBLISHED',
    createdAt: '2026-10-01T08:00:00Z',
    updatedAt: '2026-11-15T10:00:00Z',
  },
  {
    id: 'uni-mhuh',
    slug: 'mount-huye-university-of-health-and-education',
    nameEn: 'Mount Huye University of Health & Education (Sample)',
    nameAr: 'جامعة جبل هويي للعلوم الصحية والتربية (نموذج تجريبي)',
    shortDescEn:
      'Sample southern Rwanda university centered on nursing sciences, community health, and teacher preparation.',
    shortDescAr:
      'جامعة تجريبية في جنوب رواندا تركز على علوم التمريض والصحة المجتمعية وإعداد المعلمين.',
    fullDescEn:
      'Located in the quiet academic town of Huye, this sample institution combines clinical simulation labs with structured education faculties. Students benefit from lower living costs outside the capital while accessing regional teaching facilities.\n\nAll descriptions and figures remain sample placeholders pending official institutional verification.',
    fullDescAr:
      'تقع هذه المؤسسة التجريبية في مدينة هويي الجامعية الهادئة، وتجمع بين مختبرات المحاكاة السريرية وكليات التربية المنظمة، مما يتيح للطلاب بيئة دراسية هادئة وتكاليف معيشة معتدلة خارج العاصمة.\n\nجميع التفاصيل الواردة هنا بيانات توضيحية قابلة للتحديث لاحقاً.',
    city: 'Huye',
    country: 'Rwanda',
    officialWebsiteUrl: 'https://example.edu/mhu-sample',
    logoUrl: createSampleCrestSvg('MHU', '#1C355E', '#FFC301'),
    coverImageUrl: libraryStudyImg,
    galleryUrls: [libraryStudyImg, heroCampusImg],
    facultiesEn: ['Health Sciences', 'Education', 'Social Sciences'],
    facultiesAr: ['العلوم الصحية', 'التربية والتعليم', 'العلوم الاجتماعية'],
    generalAdmissionEn:
      'Sample general guideline: Biology and chemistry backgrounds are commonly expected for health sciences tracks.',
    generalAdmissionAr:
      'إرشاد عام تجريبي: يُشترط عادةً خلفية علمية في الأحياء والكيمياء لتخصصات العلوم الصحية.',
    referenceLinks: [],
    isFeatured: true,
    status: 'PUBLISHED',
    createdAt: '2026-10-03T09:00:00Z',
    updatedAt: '2026-11-12T12:00:00Z',
  },
  {
    id: 'uni-rvsb',
    slug: 'rwanda-valley-school-of-business-and-policy',
    nameEn: 'Rwanda Valley School of Business & Policy (Sample)',
    nameAr: 'كلية وادي رواندا للأعمال والسياسات (نموذج تجريبي)',
    shortDescEn:
      'Sample Kigali business and governance institution offering finance, international trade, and development policy.',
    shortDescAr:
      'كلية تجريبية للأعمال والحوكمة في كيغالي تقدم برامج المالية والتجارة الدولية وسياسات التنمية.',
    fullDescEn:
      'Rwanda Valley School of Business & Policy (Sample) showcases undergraduate and postgraduate tracks designed around East African enterprise, accounting standards, and public policy analysis.\n\nAll academic claims and fees are sample demonstration entries.',
    fullDescAr:
      'تستعرض كلية وادي رواندا للأعمال والسياسات (نموذج تجريبي) مسارات البكالوريوس والدراسات العليا المصممة حول ريادة الأعمال في شرق أفريقيا ومعايير المحاسبة وتحليل السياسات العامة.\n\nجميع البيانات والرسوم هنا أمثلة تجريبية غير رسمية.',
    city: 'Kigali',
    country: 'Rwanda',
    officialWebsiteUrl: 'https://example.edu/rvsb-sample',
    logoUrl: createSampleCrestSvg('RVSB', '#211D43', '#FFD23F'),
    coverImageUrl: kigaliCityImg,
    galleryUrls: [kigaliCityImg, lectureClassroomImg],
    facultiesEn: ['Business & Economics', 'Social Sciences', 'Information Technology'],
    facultiesAr: ['إدارة الأعمال والاقتصاد', 'العلوم الاجتماعية', 'تكنولوجيا المعلومات'],
    generalAdmissionEn: null,
    generalAdmissionAr: null,
    referenceLinks: [],
    isFeatured: true,
    status: 'PUBLISHED',
    createdAt: '2026-10-05T11:00:00Z',
    updatedAt: '2026-11-10T14:20:00Z',
  },
  {
    id: 'uni-mpc',
    slug: 'musanze-polytechnic-campus',
    nameEn: 'Musanze Polytechnic Campus (Sample)',
    nameAr: 'حرم موسانزي التقني التطبيقي (نموذج تجريبي)',
    shortDescEn:
      'Sample northern Rwanda polytechnic focused on renewable energy, civil technology, and hospitality systems.',
    shortDescAr:
      'معهد تقني تجريبي في شمال رواندا يركز على الطاقة المتجددة والتقنية المدنية وإدارة الضيافة.',
    fullDescEn:
      'Set in Musanze in northern Rwanda, this sample polytechnic demonstrates diploma and bachelor pathways tailored to hands-on technical careers and regional sustainability.',
    fullDescAr:
      'يقع هذا المعهد التجريبي في مدينة موسانزي بشمال رواندا، ويعرض مسارات الدبلوم والبكالوريوس التطبيقية المرتبطة بالمهن الهندسية والاستدامة الإقليمية.',
    city: 'Musanze',
    country: 'Rwanda',
    officialWebsiteUrl: null,
    logoUrl: createSampleCrestSvg('MPC', '#2B2657', '#FFC301'),
    coverImageUrl: lectureClassroomImg,
    galleryUrls: [lectureClassroomImg],
    facultiesEn: ['Engineering', 'Business & Economics', 'Information Technology'],
    facultiesAr: ['الهندسة', 'إدارة الأعمال والاقتصاد', 'تكنولوجيا المعلومات'],
    generalAdmissionEn:
      'Sample general guideline: Technical diploma pathways accept national secondary certificates or vocational Level 5 equivalencies.',
    generalAdmissionAr:
      'إرشاد عام تجريبي: تقبل مسارات الدبلوم التقنية الشهادة الثانوية الوطنية أو ما يعادلها من المسارات المهنية.',
    referenceLinks: [],
    isFeatured: false,
    status: 'PUBLISHED',
    createdAt: '2026-10-10T10:00:00Z',
    updatedAt: '2026-11-08T16:00:00Z',
  },
  {
    id: 'uni-gllg',
    slug: 'great-lakes-university-of-humanities',
    nameEn: 'Great Lakes University of Humanities (Sample)',
    nameAr: 'جامعة البحيرات العظمى للعلوم الإنسانية (نموذج تجريبي)',
    shortDescEn:
      'Sample liberal arts and social research university in Kigali covering international relations and education.',
    shortDescAr:
      'جامعة تجريبية للعلوم الإنسانية والبحث الاجتماعي في كيغالي تغطي العلاقات الدولية والتربية.',
    fullDescEn:
      'Great Lakes University of Humanities (Sample) presents seminar-style undergraduate and foundation programs in social policy, languages, and educational leadership in Kigali.',
    fullDescAr:
      'تقدم جامعة البحيرات العظمى للعلوم الإنسانية (نموذج تجريبي) برامج البكالوريوس والسنة التأسيسية في السياسات الاجتماعية واللغات والقيادة التربوية في كيغالي.',
    city: 'Kigali',
    country: 'Rwanda',
    officialWebsiteUrl: 'https://example.edu/gluh-sample',
    logoUrl: createSampleCrestSvg('GLUH', '#211D43', '#FFC301'),
    coverImageUrl: libraryStudyImg,
    galleryUrls: [],
    facultiesEn: ['Social Sciences', 'Education'],
    facultiesAr: ['العلوم الاجتماعية', 'التربية والتعليم'],
    generalAdmissionEn: null,
    generalAdmissionAr: null,
    referenceLinks: [],
    isFeatured: false,
    status: 'PUBLISHED',
    createdAt: '2026-10-14T13:00:00Z',
    updatedAt: '2026-11-04T09:15:00Z',
  },
  {
    id: 'uni-nyagatare-draft',
    slug: 'nyagatare-agro-engineering-institute',
    nameEn: 'Nyagatare Agro-Engineering Institute (Draft Sample)',
    nameAr: 'معهد نياغاتاري للهندسة الزراعية (مسودة تجريبية)',
    shortDescEn:
      'Unpublished draft institution record used to verify CMS draft isolation.',
    shortDescAr:
      'سجل جامعة في حالة مسودة للتحقق من عزل المسودات في نظام إدارة المحتوى.',
    fullDescEn:
      'This record is saved as DRAFT inside the Admin CMS so reviewers can test publishing and draft filtering.',
    fullDescAr:
      'تم حفظ هذا السجل كمسودة داخل لوحة الإدارة لاختبار آلية النشر وعزل المسودات عن الموقع العام.',
    city: 'Nyagatare',
    country: 'Rwanda',
    officialWebsiteUrl: null,
    logoUrl: createSampleCrestSvg('NAI', '#3A356E', '#FFC301'),
    coverImageUrl: heroCampusImg,
    galleryUrls: [],
    facultiesEn: ['Engineering'],
    facultiesAr: ['الهندسة'],
    generalAdmissionEn: null,
    generalAdmissionAr: null,
    referenceLinks: [],
    isFeatured: false,
    status: 'DRAFT',
    createdAt: '2026-11-01T08:00:00Z',
    updatedAt: '2026-11-18T11:45:00Z',
  },
]

export const INITIAL_PROGRAMS: Program[] = [
  {
    id: 'prog-bsc-se',
    universityId: 'uni-kiat',
    slug: 'bsc-software-engineering-kiat',
    nameEn: 'BSc in Software Engineering',
    nameAr: 'بكالوريوس هندسة البرمجيات',
    shortDescEn:
      'Four-year undergraduate software systems degree covering web architecture, algorithms, and cloud deployment.',
    shortDescAr:
      'برنامج بكالوريوس لمدة أربع سنوات يغطي هندسة النظم وتطوير الويب والخوارزميات والحوسبة السحابية.',
    descriptionEn:
      'This sample four-year Bachelor of Science curriculum trains students in structured software engineering, relational database design, automated testing, and team-based capstone development. Instruction is delivered in English at the Kigali campus.',
    descriptionAr:
      'يركز هذا المنهج النموذجي الممتد لأربع سنوات على هندسة البرمجيات المنظمة وتصميم قواعد البيانات والاختبار الآلي ومشاريع التخرج الجماعية باللغة الإنجليزية في حرم كيغالي.',
    degreeLevel: 'BACHELOR',
    facultyEn: 'Information Technology',
    facultyAr: 'تكنولوجيا المعلومات',
    durationYears: 4,
    durationLabelEn: '4 Years (8 Semesters)',
    durationLabelAr: '4 سنوات (8 فصول دراسية)',
    annualTuition: 2400,
    totalTuition: 9600,
    currency: 'USD',
    studyLanguageEn: 'English',
    studyLanguageAr: 'الإنجليزية',
    intakeMonths: ['January', 'September'],
    admissionRequirementsEn: [
      'Sample prerequisite: Recognized senior secondary certificate (A-Level or international equivalent).',
      'Sample prerequisite: Two principal passes including Mathematics and either Physics or Computer Science.',
      'Sample prerequisite: Proof of English language readiness for degree study.',
    ],
    admissionRequirementsAr: [
      'متطلب تجريبي: شهادة ثانوية معترف بها (الثانوية المتقدمة أو ما يعادلها دولياً).',
      'متطلب تجريبي: النجاح في مادتين رئيسيتين تشملان الرياضيات مع الفيزياء أو علوم الحاسوب.',
      'متطلب تجريبي: إثبات الاستعداد للدارسة باللغة الإنجليزية.',
    ],
    acceptedSubjectCombinationsEn: [
      'MPC (Mathematics, Physics, Computer Science)',
      'PCM (Physics, Chemistry, Mathematics)',
      'MEG (Mathematics, Economics, Geography)',
      'MCE (Mathematics, Computer Science, Economics)',
    ],
    acceptedSubjectCombinationsAr: [
      'MPC (الرياضيات، الفيزياء، علوم الحاسوب)',
      'PCM (الفيزياء، الكيمياء، الرياضيات)',
      'MEG (الرياضيات، الاقتصاد، الجغرافيا)',
      'MCE (الرياضيات، علوم الحاسوب، الاقتصاد)',
    ],
    requiredDocumentsEn: [
      'Certified secondary school academic transcripts and final certificate',
      'Valid international passport or national identification copy',
      'Recent passport-sized color photograph',
      'Equivalence verification statement (if educated outside Rwanda)',
    ],
    requiredDocumentsAr: [
      'كشف درجات المرحلة الثانوية والشهادة النهائية مصدّقة',
      'نسخة من جواز السفر الساري أو الهوية الوطنية',
      'صورة شخصية حديثة ملونة بحجم جواز السفر',
      'معادلة الشهادة الثانوية (في حال الدراسة خارج رواندا)',
    ],
    additionalInfoEn:
      'Sample note: Indicative tuition shown does not include accommodation or student pass processing fees. Verify current schedules with IdeoLearn before applying.',
    additionalInfoAr:
      'ملاحظة تجريبية: لا تشمل الرسوم التقديرية تكاليف السكن أو رسوم تصريح الطالب. يرجى التحقق من المواعيد المحدثة مع ايديو ليرن.',
    appOpenDate: '2026-06-01',
    appCloseDate: '2026-08-20',
    isFeatured: true,
    status: 'PUBLISHED',
    createdAt: '2026-10-02T10:00:00Z',
    updatedAt: '2026-11-16T09:00:00Z',
  },
  {
    id: 'prog-bsc-civil',
    universityId: 'uni-kiat',
    slug: 'bsc-civil-engineering-kiat',
    nameEn: 'BSc in Civil & Structural Engineering',
    nameAr: 'بكالوريوس الهندسة المدنية والإنشائية',
    shortDescEn:
      'Sample undergraduate engineering degree covering structural mechanics, surveying, and sustainable urban roads.',
    shortDescAr:
      'برنامج بكالوريوس تجريبي في الهندسة المدنية يغطي ميكانيكا الإنشاءات والمساحة والطرق الحضرية المستدامة.',
    descriptionEn:
      'Covers structural analysis, geotechnical labs, hydraulics, and construction project planning through studio design sessions and fieldwork across Kigali.',
    descriptionAr:
      'يتناول التحليل الإنشائي ومختبرات التربة والهيدروليكا وتخطيط مشاريع البناء عبر ورش التصميم والتدريب الميداني.',
    degreeLevel: 'BACHELOR',
    facultyEn: 'Engineering',
    facultyAr: 'الهندسة',
    durationYears: 4,
    durationLabelEn: '4 Years',
    durationLabelAr: '4 سنوات',
    annualTuition: 2650,
    totalTuition: 10600,
    currency: 'USD',
    studyLanguageEn: 'English',
    studyLanguageAr: 'الإنجليزية',
    intakeMonths: ['September'],
    admissionRequirementsEn: [
      'Sample prerequisite: Secondary completion in a science or technical engineering track.',
      'Sample prerequisite: Principal passes in Physics and Mathematics.',
    ],
    admissionRequirementsAr: [
      'متطلب تجريبي: إتمام المرحلة الثانوية في مسار علمي أو هندسي تقني.',
      'متطلب تجريبي: النجاح في مادتي الفيزياء والرياضيات.',
    ],
    acceptedSubjectCombinationsEn: [
      'PCM (Physics, Chemistry, Mathematics)',
      'MPG (Mathematics, Physics, Geography)',
    ],
    acceptedSubjectCombinationsAr: [
      'PCM (الفيزياء، الكيمياء، الرياضيات)',
      'MPG (الرياضيات، الفيزياء، الجغرافيا)',
    ],
    requiredDocumentsEn: [
      'Academic transcripts and secondary diploma',
      'Passport biodata page copy',
      'Two passport photographs',
    ],
    requiredDocumentsAr: [
      'السجل الأكاديمي والشهادة الثانوية',
      'صورة صفحة البيانات في جواز السفر',
      'صورتان شخصيتان',
    ],
    additionalInfoEn: null,
    additionalInfoAr: null,
    appOpenDate: '2026-05-15',
    appCloseDate: '2026-08-15',
    isFeatured: true,
    status: 'PUBLISHED',
    createdAt: '2026-10-03T10:00:00Z',
    updatedAt: '2026-11-14T11:00:00Z',
  },
  {
    id: 'prog-bsc-nursing',
    universityId: 'uni-mhuh',
    slug: 'bsc-nursing-sciences-huye',
    nameEn: 'BSc in Nursing Sciences',
    nameAr: 'بكالوريوس علوم التمريض',
    shortDescEn:
      'Sample clinical health degree combining anatomy labs, patient care simulation, and supervised hospital rotations.',
    shortDescAr:
      'برنامج سريري تجريبي يجمع بين مختبرات التشريح ومحاكاة رعاية المرضى والتدريب المستشفي الميداني.',
    descriptionEn:
      'Prepares undergraduate health students with foundational biomedical science, ethical clinical practice, and community health outreach across southern Rwanda.',
    descriptionAr:
      'يؤهل طلاب العلوم الصحية بالمعرفة الطبية الأساسية والممارسة السريرية الأخلاقية وخدمة صحة المجتمع في جنوب رواندا.',
    degreeLevel: 'BACHELOR',
    facultyEn: 'Health Sciences',
    facultyAr: 'العلوم الصحية',
    durationYears: 4,
    durationLabelEn: '4 Years',
    durationLabelAr: '4 سنوات',
    annualTuition: 2200,
    totalTuition: 8800,
    currency: 'USD',
    studyLanguageEn: 'English',
    studyLanguageAr: 'الإنجليزية',
    intakeMonths: ['September'],
    admissionRequirementsEn: [
      'Sample prerequisite: Science-track secondary diploma with strong Biology and Chemistry results.',
      'Sample prerequisite: Medical fitness declaration prior to clinical placements.',
    ],
    admissionRequirementsAr: [
      'متطلب تجريبي: شهادة ثانوية علمية بنتائج قوية في الأحياء والكيمياء.',
      'متطلب تجريبي: شهادة لياقة طبية قبل التدريب السريري.',
    ],
    acceptedSubjectCombinationsEn: [
      'PCB (Physics, Chemistry, Biology)',
      'BCG (Biology, Chemistry, Geography)',
      'MCB (Mathematics, Chemistry, Biology)',
    ],
    acceptedSubjectCombinationsAr: [
      'PCB (الفيزياء، الكيمياء، الأحياء)',
      'BCG (الأحياء، الكيمياء، الجغرافيا)',
      'MCB (الرياضيات، الكيمياء، الأحياء)',
    ],
    requiredDocumentsEn: [
      'Certified secondary transcripts and diploma',
      'Valid passport copy',
      'Immunization and medical clearance note (for clinical rotation stage)',
    ],
    requiredDocumentsAr: [
      'كشف الدرجات والشهادة الثانوية المصدقة',
      'نسخة جواز السفر الساري',
      'شهادة لياقة وتحصين طبي (لمرحلة التدريب السريري)',
    ],
    additionalInfoEn: 'Clinical rotation schedules are assigned directly by the health faculty.',
    additionalInfoAr: 'تُحدد جداول التدريب السريري مباشرة من قِبل كلية العلوم الصحية.',
    appOpenDate: '2026-05-01',
    appCloseDate: '2026-07-30',
    isFeatured: true,
    status: 'PUBLISHED',
    createdAt: '2026-10-04T10:00:00Z',
    updatedAt: '2026-11-12T10:00:00Z',
  },
  {
    id: 'prog-bed-stem',
    universityId: 'uni-mhuh',
    slug: 'bachelor-of-education-mathematics-science',
    nameEn: 'Bachelor of Education (Mathematics & Science)',
    nameAr: 'بكالوريوس التربية (الرياضيات والعلوم)',
    shortDescEn:
      'Sample undergraduate teacher education program uniting secondary STEM mastery with classroom pedagogy.',
    shortDescAr:
      'برنامج بكالوريوس تربية تجريبي يجمع بين التخصص في الرياضيات والعلوم وأساليب التدريس الحديثة.',
    descriptionEn:
      'Designed for prospective educators seeking structured curriculum design training, laboratory teaching methodology, and supervised school practicums.',
    descriptionAr:
      'مصمم للراغبين في العمل التربوي لاكتساب مهارات تصميم المناهج وتدريس المختبرات والتطبيق الميداني في المدارس.',
    degreeLevel: 'BACHELOR',
    facultyEn: 'Education',
    facultyAr: 'التربية والتعليم',
    durationYears: 3,
    durationLabelEn: '3 Years',
    durationLabelAr: '3 سنوات',
    annualTuition: 1450,
    totalTuition: 4350,
    currency: 'USD',
    studyLanguageEn: 'English',
    studyLanguageAr: 'الإنجليزية',
    intakeMonths: ['January', 'September'],
    admissionRequirementsEn: [
      'Sample prerequisite: Secondary school certificate with passes in two teaching subjects.',
    ],
    admissionRequirementsAr: [
      'متطلب تجريبي: شهادة ثانوية مع النجاح في مادتين من مواد التخصص التدريسي.',
    ],
    acceptedSubjectCombinationsEn: [
      'PCM (Physics, Chemistry, Mathematics)',
      'PCB (Physics, Chemistry, Biology)',
      'MPG (Mathematics, Physics, Geography)',
    ],
    acceptedSubjectCombinationsAr: [
      'PCM (الفيزياء، الكيمياء، الرياضيات)',
      'PCB (الفيزياء، الكيمياء، الأحياء)',
      'MPG (الرياضيات، الفيزياء، الجغرافيا)',
    ],
    requiredDocumentsEn: [
      'Secondary academic transcripts',
      'Passport or national ID copy',
    ],
    requiredDocumentsAr: ['كشف درجات المرحلة الثانوية', 'نسخة جواز السفر أو الهوية'],
    additionalInfoEn: null,
    additionalInfoAr: null,
    appOpenDate: '2026-10-01',
    appCloseDate: '2026-12-15',
    isFeatured: false,
    status: 'PUBLISHED',
    createdAt: '2026-10-05T10:00:00Z',
    updatedAt: '2026-11-10T10:00:00Z',
  },
  {
    id: 'prog-bba-finance',
    universityId: 'uni-rvsb',
    slug: 'bba-finance-and-international-trade',
    nameEn: 'BBA in Finance & International Trade',
    nameAr: 'بكالوريوس إدارة الأعمال في المالية والتجارة الدولية',
    shortDescEn:
      'Sample Kigali business degree focusing on corporate accounting, cross-border commerce, and financial analysis.',
    shortDescAr:
      'برنامج إدارة أعمال تجريبي في كيغالي يركز على المحاسبة المؤسسية والتجارة العابرة للحدود والتحليل المالي.',
    descriptionEn:
      'Equips undergraduate students with financial reporting principles, regional trade regulations, and quantitative business modeling.',
    descriptionAr:
      'يزوّد طلاب البكالوريوس بمبادئ التقارير المالية وأنظمة التجارة الإقليمية والنمذجة الكمية للأعمال.',
    degreeLevel: 'BACHELOR',
    facultyEn: 'Business & Economics',
    facultyAr: 'إدارة الأعمال والاقتصاد',
    durationYears: 3,
    durationLabelEn: '3 Years (Trimester System)',
    durationLabelAr: '3 سنوات (نظام ثلاثة فصول)',
    annualTuition: 1950,
    totalTuition: 5850,
    currency: 'USD',
    studyLanguageEn: 'English',
    studyLanguageAr: 'الإنجليزية',
    intakeMonths: ['January', 'May', 'September'],
    admissionRequirementsEn: [
      'Sample prerequisite: Secondary completion with Mathematics or Economics background.',
      'Sample prerequisite: English medium readiness.',
    ],
    admissionRequirementsAr: [
      'متطلب تجريبي: إتمام المرحلة الثانوية مع خلفية في الرياضيات أو الاقتصاد.',
      'متطلب تجريبي: الاستعداد للدراسة باللغة الإنجليزية.',
    ],
    acceptedSubjectCombinationsEn: [
      'MEG (Mathematics, Economics, Geography)',
      'HEG (History, Economics, Geography)',
      'MCE (Mathematics, Computer Science, Economics)',
    ],
    acceptedSubjectCombinationsAr: [
      'MEG (الرياضيات، الاقتصاد، الجغرافيا)',
      'HEG (التاريخ، الاقتصاد، الجغرافيا)',
      'MCE (الرياضيات، علوم الحاسوب، الاقتصاد)',
    ],
    requiredDocumentsEn: [
      'Certified secondary school results',
      'Valid passport copy',
      'Passport photo',
    ],
    requiredDocumentsAr: [
      'نتائج المرحلة الثانوية المصدقة',
      'نسخة جواز سفر ساري',
      'صورة شخصية',
    ],
    additionalInfoEn: null,
    additionalInfoAr: null,
    appOpenDate: '2026-10-15',
    appCloseDate: '2026-12-20',
    isFeatured: true,
    status: 'PUBLISHED',
    createdAt: '2026-10-06T10:00:00Z',
    updatedAt: '2026-11-11T10:00:00Z',
  },
  {
    id: 'prog-msc-data',
    universityId: 'uni-kiat',
    slug: 'msc-data-science-and-ai-systems',
    nameEn: 'MSc in Data Science & Applied Analytics',
    nameAr: 'ماجستير علوم البيانات والتحليلات التطبيقية',
    shortDescEn:
      'Sample postgraduate track in statistical learning, cloud data pipelines, and applied research.',
    shortDescAr:
      'مسار دراسات عليا تجريبي في التعلم الإحصائي وهندسة البيانات السحابية والبحث التطبيقي.',
    descriptionEn:
      'Designed for computing and engineering graduates seeking advanced coursework in machine learning foundations, distributed analytics, and thesis research.',
    descriptionAr:
      'مصمم لخريجي الحوسبة والهندسة الراغبين في دراسة متقدمة في التعلم الآلي وتحليل البيانات الموزعة وأطروحة الماجستير.',
    degreeLevel: 'MASTER',
    facultyEn: 'Information Technology',
    facultyAr: 'تكنولوجيا المعلومات',
    durationYears: 2,
    durationLabelEn: '2 Years',
    durationLabelAr: 'سنتان',
    annualTuition: 3200,
    totalTuition: 6400,
    currency: 'USD',
    studyLanguageEn: 'English',
    studyLanguageAr: 'الإنجليزية',
    intakeMonths: ['September'],
    admissionRequirementsEn: [
      'Sample prerequisite: Recognized Bachelor degree in Computer Science, Statistics, or Engineering.',
      'Sample prerequisite: Research statement of purpose and two academic references.',
    ],
    admissionRequirementsAr: [
      'متطلب تجريبي: شهادة بكالوريوس معترف بها في علوم الحاسوب أو الإحصاء أو الهندسة.',
      'متطلب تجريبي: خطاب نوايا بحثي وتوصيتان أكاديميتان.',
    ],
    acceptedSubjectCombinationsEn: [],
    acceptedSubjectCombinationsAr: [],
    requiredDocumentsEn: [
      'Bachelor degree certificate and official transcript',
      'Updated curriculum vitae (CV)',
      'Statement of purpose',
      'Passport copy',
    ],
    requiredDocumentsAr: [
      'شهادة البكالوريوس وكشف الدرجات الرسمي',
      'السيرة الذاتية المحدثة',
      'خطاب الدافع البحثي',
      'نسخة جواز السفر',
    ],
    additionalInfoEn:
      'Subject combinations apply only to undergraduate applicants; postgraduate entry is evaluated on undergraduate degree transcripts.',
    additionalInfoAr:
      'تركيبات المواد الثانوية تخص المتقدمين للبكالوريوس فقط؛ يتم تقييم الماجستير بناءً على كشف درجات البكالوريوس.',
    appOpenDate: null,
    appCloseDate: null,
    isFeatured: true,
    status: 'PUBLISHED',
    createdAt: '2026-10-08T10:00:00Z',
    updatedAt: '2026-11-15T10:00:00Z',
  },
  {
    id: 'prog-mba-global',
    universityId: 'uni-rvsb',
    slug: 'master-of-business-administration-kigali',
    nameEn: 'Master of Business Administration (MBA)',
    nameAr: 'ماجستير إدارة الأعمال (MBA)',
    shortDescEn:
      'Sample executive-friendly MBA focusing on strategic management, regional markets, and financial stewardship.',
    shortDescAr:
      'برنامج ماجستير إدارة أعمال تجريبي يركز على الإدارة الاستراتيجية والأسواق الإقليمية والقيادة المالية.',
    descriptionEn:
      'A two-year postgraduate program structured for early-career managers and entrepreneurs across East Africa, combining evening modules with applied consultancy projects.',
    descriptionAr:
      'برنامج دراسات عليا لمدة سنتين مخصص للمديرين ورواد الأعمال، يجمع بين المحاضرات المسائية ومشاريع الاستشارات التطبيقية.',
    degreeLevel: 'MASTER',
    facultyEn: 'Business & Economics',
    facultyAr: 'إدارة الأعمال والاقتصاد',
    durationYears: 2,
    durationLabelEn: '2 Years',
    durationLabelAr: 'سنتان',
    annualTuition: 2950,
    totalTuition: 5900,
    currency: 'USD',
    studyLanguageEn: 'English',
    studyLanguageAr: 'الإنجليزية',
    intakeMonths: ['January', 'September'],
    admissionRequirementsEn: [
      'Sample prerequisite: Recognized Bachelor degree in any discipline.',
      'Sample prerequisite: Relevant work experience may strengthen admission review.',
    ],
    admissionRequirementsAr: [
      'متطلب تجريبي: شهادة بكالوريوس معترف بها في أي تخصص.',
      'متطلب تجريبي: الخبرة العملية ذات الصلة تدعم ملف القبول.',
    ],
    acceptedSubjectCombinationsEn: [],
    acceptedSubjectCombinationsAr: [],
    requiredDocumentsEn: [
      'Bachelor diploma and transcripts',
      'CV / professional summary',
      'Passport copy',
    ],
    requiredDocumentsAr: [
      'شهادة البكالوريوس وكشوف الدرجات',
      'السيرة الذاتية',
      'نسخة جواز السفر',
    ],
    additionalInfoEn: null,
    additionalInfoAr: null,
    appOpenDate: '2026-10-01',
    appCloseDate: '2026-12-10',
    isFeatured: false,
    status: 'PUBLISHED',
    createdAt: '2026-10-09T10:00:00Z',
    updatedAt: '2026-11-12T10:00:00Z',
  },
  {
    id: 'prog-dip-renewable',
    universityId: 'uni-mpc',
    slug: 'diploma-renewable-energy-systems',
    nameEn: 'Diploma in Renewable Energy Systems',
    nameAr: 'دبلوم أنظمة الطاقة المتجددة',
    shortDescEn:
      'Sample two-year technical diploma training students in solar micro-grids, electrical wiring, and maintenance.',
    shortDescAr:
      'دبلوم تقني تجريبي لمدة سنتين للتدريب على شبكات الطاقة الشمسية المصغرة والتركيبات الكهربائية والصيانة.',
    descriptionEn:
      'Hands-on technical diploma at Musanze Polytechnic covering photovoltaic sizing, inverter safety, and off-grid power distribution for rural and urban infrastructure.',
    descriptionAr:
      'دبلوم تطبيقي في معهد موسانزي يغطي تصميم الأنظمة الشمسية وسلامة المحولات وتوزيع الطاقة.',
    degreeLevel: 'DIPLOMA',
    facultyEn: 'Engineering',
    facultyAr: 'الهندسة',
    durationYears: 2,
    durationLabelEn: '2 Years',
    durationLabelAr: 'سنتان',
    annualTuition: 1200000,
    totalTuition: 2400000,
    currency: 'RWF',
    studyLanguageEn: 'English',
    studyLanguageAr: 'الإنجليزية',
    intakeMonths: ['January', 'May', 'September'],
    admissionRequirementsEn: [
      'Sample prerequisite: Secondary completion or TVET Level 5 electrical certificate.',
    ],
    admissionRequirementsAr: [
      'متطلب تجريبي: إتمام المرحلة الثانوية أو شهادة تقنية مهنية في الكهرباء.',
    ],
    acceptedSubjectCombinationsEn: [
      'MPC (Mathematics, Physics, Computer Science)',
      'PCM (Physics, Chemistry, Mathematics)',
    ],
    acceptedSubjectCombinationsAr: [
      'MPC (الرياضيات، الفيزياء، علوم الحاسوب)',
      'PCM (الفيزياء، الكيمياء، الرياضيات)',
    ],
    requiredDocumentsEn: ['Academic certificate and transcripts', 'National ID or passport copy'],
    requiredDocumentsAr: ['الشهادة الأكاديمية وكشف الدرجات', 'نسخة الهوية أو جواز السفر'],
    additionalInfoEn: 'Tuition figure shown in RWF as a sample local-currency entry.',
    additionalInfoAr: 'الرسوم معروضة بالفرنك الرواندي كنموذج توضيحي للعملة المحلية.',
    appOpenDate: '2026-11-01',
    appCloseDate: '2026-12-28',
    isFeatured: false,
    status: 'PUBLISHED',
    createdAt: '2026-10-11T10:00:00Z',
    updatedAt: '2026-11-09T10:00:00Z',
  },
  {
    id: 'prog-ba-policy',
    universityId: 'uni-gllg',
    slug: 'ba-international-relations-and-public-policy',
    nameEn: 'BA in International Relations & Public Policy',
    nameAr: 'بكالوريوس العلاقات الدولية والسياسات العامة',
    shortDescEn:
      'Sample undergraduate social sciences program examining regional diplomacy, governance, and development.',
    shortDescAr:
      'برنامج بكالوريوس تجريبي في العلوم الاجتماعية يدرس الدبلوماسية الإقليمية والحوكمة والتنمية.',
    descriptionEn:
      'Integrates political theory, African regional integration, quantitative policy research, and seminar debate in Kigali.',
    descriptionAr:
      'يدمج النظرية السياسية والتكامل الإقليمي الأفريقي وأساليب بحث السياسات العامة في كيغالي.',
    degreeLevel: 'BACHELOR',
    facultyEn: 'Social Sciences',
    facultyAr: 'العلوم الاجتماعية',
    durationYears: 3,
    durationLabelEn: '3 Years',
    durationLabelAr: '3 سنوات',
    annualTuition: null,
    totalTuition: null,
    currency: 'USD',
    studyLanguageEn: 'English & French',
    studyLanguageAr: 'الإنجليزية والفرنسية',
    intakeMonths: ['September'],
    admissionRequirementsEn: [
      'Sample prerequisite: Secondary school certificate with strong humanities or social science grades.',
    ],
    admissionRequirementsAr: [
      'متطلب تجريبي: شهادة ثانوية مع نتائج قوية في العلوم الإنسانية والاجتماعية.',
    ],
    acceptedSubjectCombinationsEn: [
      'HEG (History, Economics, Geography)',
      'HGL (History, Geography, Literature)',
    ],
    acceptedSubjectCombinationsAr: [
      'HEG (التاريخ، الاقتصاد، الجغرافيا)',
      'HGL (التاريخ، الجغرافيا، الأدب)',
    ],
    requiredDocumentsEn: ['Certified transcripts', 'Passport copy'],
    requiredDocumentsAr: ['كشف درجات مصدق', 'نسخة جواز السفر'],
    additionalInfoEn:
      'Tuition fee is intentionally left unset in this sample record to demonstrate "Not specified" handling.',
    additionalInfoAr:
      'تركت الرسوم الدراسية دون تحديد في هذا النموذج لتوضيح عرض حالة "غير محدد".',
    appOpenDate: null,
    appCloseDate: null,
    isFeatured: false,
    status: 'PUBLISHED',
    createdAt: '2026-10-15T10:00:00Z',
    updatedAt: '2026-11-05T10:00:00Z',
  },
  {
    id: 'prog-found-academic',
    universityId: 'uni-gllg',
    slug: 'foundation-academic-english-and-university-readiness',
    nameEn: 'Foundation Year in Academic English & Study Skills',
    nameAr: 'السنة التأسيسية في اللغة الإنجليزية الأكاديمية ومهارات الدراسة',
    shortDescEn:
      'Sample preparatory pathway supporting students transitioning into English-medium undergraduate degrees.',
    shortDescAr:
      'مسار تحضيري تجريبي يدعم الطلاب للانتقال السلس إلى برامج البكالوريوس المقدمة باللغة الإنجليزية.',
    descriptionEn:
      'Focuses on academic writing, research citation, quantitative reasoning, and university presentation skills prior to first-year degree entry.',
    descriptionAr:
      'يركز على الكتابة الأكاديمية والتوثيق البحثي ومهارات العرض الجامعي قبل الالتحاق بالسنة الأولى من البكالوريوس.',
    degreeLevel: 'FOUNDATION',
    facultyEn: 'Education',
    facultyAr: 'التربية والتعليم',
    durationYears: 1,
    durationLabelEn: '1 Year (2 Semesters)',
    durationLabelAr: 'سنة واحدة (فصلان)',
    annualTuition: 1100,
    totalTuition: 1100,
    currency: 'USD',
    studyLanguageEn: 'English',
    studyLanguageAr: 'الإنجليزية',
    intakeMonths: ['January', 'May', 'September'],
    admissionRequirementsEn: [
      'Sample prerequisite: Completion of secondary education.',
      'Sample prerequisite: Placement assessment upon arrival.',
    ],
    admissionRequirementsAr: [
      'متطلب تجريبي: إتمام التعليم الثانوي.',
      'متطلب تجريبي: اختبار تحديد مستوى عند الالتحاق.',
    ],
    acceptedSubjectCombinationsEn: ['All recognized secondary tracks accepted for foundation entry'],
    acceptedSubjectCombinationsAr: ['تُقبل جميع المسارات الثانوية المعترف بها للسنة التأسيسية'],
    requiredDocumentsEn: ['Secondary school transcripts', 'Passport copy'],
    requiredDocumentsAr: ['كشف درجات الثانوية', 'نسخة جواز السفر'],
    additionalInfoEn: null,
    additionalInfoAr: null,
    appOpenDate: '2026-09-01',
    appCloseDate: '2026-12-20',
    isFeatured: false,
    status: 'PUBLISHED',
    createdAt: '2026-10-16T10:00:00Z',
    updatedAt: '2026-11-04T10:00:00Z',
  },
  {
    id: 'prog-draft-agri',
    universityId: 'uni-kiat',
    slug: 'bsc-embedded-iot-systems-draft',
    nameEn: 'BSc in Embedded & IoT Systems (Draft Sample)',
    nameAr: 'بكالوريوس الأنظمة المدمجة وإنترنت الأشياء (مسودة تجريبية)',
    shortDescEn: 'Draft program record visible only in the Admin CMS.',
    shortDescAr: 'سجل برنامج في حالة مسودة يظهر فقط داخل لوحة الإدارة.',
    descriptionEn: 'Draft program used to test CMS status filtering and publishing workflows.',
    descriptionAr: 'برنامج مسودة لاختبار فلاتر الحالة وعمليات النشر في لوحة الإدارة.',
    degreeLevel: 'BACHELOR',
    facultyEn: 'Engineering',
    facultyAr: 'الهندسة',
    durationYears: 4,
    durationLabelEn: '4 Years',
    durationLabelAr: '4 سنوات',
    annualTuition: 2500,
    totalTuition: 10000,
    currency: 'USD',
    studyLanguageEn: 'English',
    studyLanguageAr: 'الإنجليزية',
    intakeMonths: ['September'],
    admissionRequirementsEn: ['Draft requirement entry'],
    admissionRequirementsAr: ['متطلب تجريبي في المسودة'],
    acceptedSubjectCombinationsEn: ['MPC'],
    acceptedSubjectCombinationsAr: ['MPC'],
    requiredDocumentsEn: ['Transcripts'],
    requiredDocumentsAr: ['كشف الدرجات'],
    additionalInfoEn: null,
    additionalInfoAr: null,
    appOpenDate: null,
    appCloseDate: null,
    isFeatured: false,
    status: 'DRAFT',
    createdAt: '2026-11-02T10:00:00Z',
    updatedAt: '2026-11-18T10:00:00Z',
  },
]

export const INITIAL_SERVICES: Service[] = [
  {
    id: 'srv-selection',
    slug: 'university-selection-guidance',
    titleEn: 'University Selection Guidance',
    titleAr: 'إرشاد اختيار الجامعة والتخصص',
    shortDescEn:
      'Compare sample universities, study cities, and degree programs aligned with your secondary subjects and budget.',
    shortDescAr:
      'قارن الجامعات والمدن الدراسية والبرامج المتوافقة مع تخصصك الثانوي وميزانيتك.',
    descriptionEn:
      'Our advisors help prospective students understand the differences between Kigali, Huye, and Musanze campuses, compare degree durations and language requirements, and shortlist realistic programs before applying.',
    descriptionAr:
      'يساعدك مستشارونا على فهم الفروق بين الجامعات في كيغالي وهويي وموسانزي، ومقارنة مدة الدراسة ولغة التدريس، واختيار قائمة برامج مناسبة قبل التقديم.',
    featuresEn: [
      'Shortlist matching universities and degree levels',
      'Review secondary subject compatibility',
      'Compare estimated annual tuition ranges',
    ],
    featuresAr: [
      'ترشيح الجامعات والدرجات العلمية المناسبة',
      'مراجعة توافق مسارك في الثانوية العامة',
      'مقارنة الرسوم السنوية التقديرية',
    ],
    imageUrl: libraryStudyImg,
    whatsappMessageEn:
      'Hello IdeoLearn, I would like guidance on selecting a university and program in Rwanda.',
    whatsappMessageAr:
      'مرحباً ايديو ليرن، أرغب في الحصول على استشارة لاختيار الجامعة والبرنامج المناسب في رواندا.',
    displayOrder: 1,
    isFeatured: true,
    status: 'PUBLISHED',
    internalFeeNote: 'Internal CMS planning note: Initial consultation baseline (never shown publicly).',
    createdAt: '2026-10-01T09:00:00Z',
    updatedAt: '2026-11-10T09:00:00Z',
  },
  {
    id: 'srv-admission',
    slug: 'admission-assistance',
    titleEn: 'Admission Assistance',
    titleAr: 'المساعدة في متطلبات القبول',
    shortDescEn:
      'Clarify entry criteria, subject combinations, and institutional equivalence steps before submission.',
    shortDescAr:
      'توضيح معايير القبول ومطابقة المواد الدراسية وخطوات معادلة الشهادات قبل التقديم.',
    descriptionEn:
      'We walk students through program-specific admission checklists, secondary certificate equivalence procedures, and intake calendar deadlines so nothing is overlooked.',
    descriptionAr:
      'نرافق الطالب في فهم قوائم متطلبات القبول الخاصة بكل برنامج وإجراءات معادلة الشهادات الأجنبية ومواعيد التسجيل.',
    featuresEn: [
      'Program-by-program requirement breakdown',
      'Certificate equivalence readiness guidance',
      'Intake calendar awareness',
    ],
    featuresAr: [
      'تفصيل شروط القبول لكل برنامج',
      'توجيه حول جاهزية معادلة الشهادات',
      'متابعة نوافذ ومواعيد الالتحاق',
    ],
    imageUrl: lectureClassroomImg,
    whatsappMessageEn:
      'Hello IdeoLearn, I need help understanding admission requirements for universities in Rwanda.',
    whatsappMessageAr:
      'مرحباً ايديو ليرن، أحتاج مساعدة في فهم متطلبات القبول في جامعات رواندا.',
    displayOrder: 2,
    isFeatured: true,
    status: 'PUBLISHED',
    internalFeeNote: 'Internal CMS note: Tier A advisory support.',
    createdAt: '2026-10-02T09:00:00Z',
    updatedAt: '2026-11-10T09:00:00Z',
  },
  {
    id: 'srv-application',
    slug: 'application-assistance',
    titleEn: 'Application Assistance',
    titleAr: 'المتابعة وإرشاد التقديم',
    shortDescEn:
      'Step-by-step orientation on preparing complete application files and tracking institutional responses.',
    shortDescAr:
      'إرشاد خطوة بخطوة لتجهيز ملف التقديم المكتمل ومتابعة الردود الرسمية للجامعة.',
    descriptionEn:
      'Receive structured checklists to organize certified transcripts, passport copies, and statements cleanly for your chosen university admissions office.',
    descriptionAr:
      'احصل على قوائم مراجعة منظمة لترتيب كشوف الدرجات المصدقة ونسخ جواز السفر وخطابات التقديم بشكل سليم.',
    featuresEn: [
      'Document checklist verification',
      'Application timeline organization',
      'Direct communication preparation',
    ],
    featuresAr: [
      'مراجعة اكتمال قائمة المستندات',
      'تنظيم الجدول الزمني للتقديم',
      'الإعداد للتواصل مع مكتب القبول',
    ],
    imageUrl: heroCampusImg,
    whatsappMessageEn:
      'Hello IdeoLearn, I would like assistance preparing my university application checklist.',
    whatsappMessageAr:
      'مرحباً ايديو ليرن، أرغب في المساعدة لتجهيز ملف التقديم الجامعي.',
    displayOrder: 3,
    isFeatured: true,
    status: 'PUBLISHED',
    internalFeeNote: 'Internal CMS note: Tier B package.',
    createdAt: '2026-10-03T09:00:00Z',
    updatedAt: '2026-11-10T09:00:00Z',
  },
  {
    id: 'srv-student-pass',
    slug: 'student-pass-guidance',
    titleEn: 'Student Pass Guidance',
    titleAr: 'إرشاد تصريح الطالب والإقامة',
    shortDescEn:
      'Clear orientation on student pass preparation, required supporting letters, and official timelines.',
    shortDescAr:
      'توجيه واضح حول التحضير لتصريح الطالب والوثائق الداعمة والمدد الزمنية الرسمية.',
    descriptionEn:
      'Understand what international students generally prepare after receiving a university admission letter, including immigration portal orientation and renewal reminders.',
    descriptionAr:
      'تعرّف على المستندات التي يجهزها الطالب الدولي بعد الحصول على خطاب القبول الجامعي وإرشادات بوابة الهجرة والتجديد.',
    featuresEn: [
      'Post-admission document checklist',
      'Portal submission overview',
      'Timeline planning before travel',
    ],
    featuresAr: [
      'قائمة المستندات بعد القبول الجامعي',
      'شرح عام لخطوات التقديم الإلكتروني',
      'تخطيط المواعيد قبل السفر',
    ],
    imageUrl: kigaliCityImg,
    whatsappMessageEn:
      'Hello IdeoLearn, I have questions regarding student pass guidance for Rwanda.',
    whatsappMessageAr: 'مرحباً ايديو ليرن، لدي استفسارات حول إرشادات تصريح الطالب في رواندا.',
    displayOrder: 4,
    isFeatured: false,
    status: 'PUBLISHED',
    internalFeeNote: 'Internal CMS note: Standard guidance.',
    createdAt: '2026-10-04T09:00:00Z',
    updatedAt: '2026-11-10T09:00:00Z',
  },
  {
    id: 'srv-airport',
    slug: 'airport-reception',
    titleEn: 'Airport Reception',
    titleAr: 'الاستقبال في المطار',
    shortDescEn:
      'Coordinated arrival welcome at Kigali International Airport for incoming students.',
    shortDescAr:
      'تنسيق استقبال منظم للطلاب الجدد عند وصولهم إلى مطار كيغالي الدولي.',
    descriptionEn:
      'Arrange airport meet-and-greet coordination and safe local transfer to your pre-arranged accommodation upon landing in Kigali.',
    descriptionAr:
      'تنسيق الاستقبال في المطار والانتقال الآمن إلى مقر السكن المجهز مسبقاً فور الوصول إلى كيغالي.',
    featuresEn: [
      'Flight arrival coordination',
      'Transfer from Kigali International Airport',
      'Initial local connectivity orientation',
    ],
    featuresAr: [
      'تنسيق مواعيد وصول الرحلة',
      'التوصيل من مطار كيغالي الدولي',
      'توجيه أولي لشريحة الاتصال المحلية',
    ],
    imageUrl: kigaliCityImg,
    whatsappMessageEn:
      'Hello IdeoLearn, I would like to inquire about airport reception in Kigali.',
    whatsappMessageAr: 'مرحباً ايديو ليرن، أرغب في الاستفسار عن خدمة الاستقبال في مطار كيغالي.',
    displayOrder: 5,
    isFeatured: false,
    status: 'PUBLISHED',
    internalFeeNote: null,
    createdAt: '2026-10-05T09:00:00Z',
    updatedAt: '2026-11-10T09:00:00Z',
  },
  {
    id: 'srv-settling',
    slug: 'arrival-and-settling-in-assistance',
    titleEn: 'Arrival & Settling-In Assistance',
    titleAr: 'المساعدة في الوصول والاستقرار',
    shortDescEn:
      'Practical orientation during your first days in Kigali or Huye: housing guidance, transit, and campus registration.',
    shortDescAr:
      'توجيه عملي خلال أيامك الأولى في كيغالي أو هويي يشمل السكن والمواصلات وإتمام التسجيل الجامعي.',
    descriptionEn:
      'Support with understanding neighborhood options near campus, local transport cards, banking basics, and accompanying new arrivals through initial city orientation.',
    descriptionAr:
      'دعم لفهم خيارات الأحياء السكنية القريبة من الجامعة وبطاقات النقل العام وإجراءات التسجيل الأولية في المدينة.',
    featuresEn: [
      'Neighborhood & student housing orientation',
      'Local SIM and transit guidance',
      'First-week campus orientation support',
    ],
    featuresAr: [
      'التعريف بالأحياء وخيارات السكن الطلابي',
      'إرشاد شرائح الاتصال والمواصلات العامة',
      'دعم التعرف على الحرم الجامعي في الأسبوع الأول',
    ],
    imageUrl: heroCampusImg,
    whatsappMessageEn:
      'Hello IdeoLearn, I would like information about arrival and settling-in assistance in Rwanda.',
    whatsappMessageAr:
      'مرحباً ايديو ليرن، أرغب في معرفة تفاصيل المساعدة في الوصول والاستقرار في رواندا.',
    displayOrder: 6,
    isFeatured: false,
    status: 'PUBLISHED',
    internalFeeNote: null,
    createdAt: '2026-10-06T09:00:00Z',
    updatedAt: '2026-11-10T09:00:00Z',
  },
]

export const INITIAL_ARTICLES: Article[] = [
  {
    id: 'art-guide-kigali',
    slug: 'preparing-to-study-in-kigali-student-guide',
    titleEn: 'Preparing to Study in Kigali: A Practical Orientation Guide',
    titleAr: 'الاستعداد للدراسة في كيغالي: دليل عملي للطلاب الدوليين',
    excerptEn:
      'What prospective undergraduate and postgraduate students should plan ahead of arriving in Rwanda—from academic calendars to neighborhood logistics.',
    excerptAr:
      'ما الذي ينبغي على طلاب البكالوريوس والدراسات العليا التخطيط له قبل الوصول إلى رواندا، من التقويم الأكاديمي إلى تفاصيل السكن والتنقل.',
    contentEn: `Choosing a university in another country requires more than picking a degree title. Prospective students preparing to study in Kigali benefit most when they map out academic calendars, documentation, and practical living considerations well ahead of arrival.

## Aligning with Intake Windows
Most institutions in Rwanda structure primary intakes around September and January, while selected business or foundation programs also open a May cohort. Reviewing intake timelines early leaves enough room for certificate equivalence and passport preparation.

## Organizing Certified Academic Documents
Before reaching out for admissions review, ensure your secondary school transcripts, final diploma, and identification pages are clearly scanned and certified where required. If your previous schooling was completed outside Rwanda, confirm whether an academic equivalence review is needed prior to registration.

## Planning Arrival and First-Week Logistics
Kigali is widely recognized for clean streets, predictable public bus routes, and a calm study environment. Preparing airport transfer plans and reviewing housing neighborhoods near your campus helps make your first week structured and stress-free.

Note: This article is sample informational editorial content designed for demonstration purposes.`,
    contentAr: `يتطلب اختيار الدراسة الجامعية في بلد آخر تخطيطاً يتجاوز اختيار اسم التخصص فقط. يستفيد الطلاب الراغبون بالدراسة في كيغالي عندما يرتبون جدول الالتحاق والأوراق الأكاديمية وترتيبات السكن قبل موعد السفر بوقت كافٍ.

## مطابقة مواعيد الالتحاق
تعتمد معظم المؤسسات التعليمية في رواندا شهري سبتمبر ويناير كمواعيد رئيسية للالتحاق، بينما تفتح بعض برامج الأعمال والسنة التأسيسية قبولاً إضافياً في مايو. متابعة هذه المواعيد مبكراً تمنحك وقتاً كافياً لإجراءات المعادلة.

## تجهيز المستندات الأكاديمية المصدقة
احرص قبل التقديم على تجهيز نسخ واضحة ومصدقة من كشوف الدرجات والشهادة الثانوية وجواز السفر الساري، والتحقق من متطلبات معادلة الشهادات الأجنبية قبل بدء الدراسة.

## التخطيط للأسبوع الأول في كيغالي
تتميز كيغالي بشوارعها النظيفة وشبكة المواصلات المنظمة وبيئة الدراسة الهادئة. يسهم تنسيق الاستقبال من المطار ومعرفة الأحياء القريبة من الحرم الجامعي في بداية دراسية مريحة ومنظمة.

ملاحظة: هذا المقال محتوى إرشادي تجريبي لأغراض عرض المنصة.`,
    categoryEn: 'Student Life',
    categoryAr: 'الحياة الطلابية',
    coverImageUrl: kigaliCityImg,
    status: 'PUBLISHED',
    publishedAt: '2026-11-12T09:00:00Z',
    createdAt: '2026-11-10T09:00:00Z',
    updatedAt: '2026-11-12T09:00:00Z',
  },
  {
    id: 'art-subject-combinations',
    slug: 'understanding-subject-combinations-for-rwandan-degrees',
    titleEn: 'Understanding Subject Combinations for University Admissions',
    titleAr: 'فهم تركيبات المواد الثانوية للقبول الجامعي',
    excerptEn:
      'How secondary subject groupings like PCM, MPC, PCB, and MEG translate into engineering, IT, health, and business admissions.',
    excerptAr:
      'كيف ترتبط مسارات المرحلة الثانوية مثل الفيزياء والكيمياء والرياضيات أو الأحياء بتخصصات الهندسة والطب والأعمال.',
    contentEn: `When exploring degree pages on IdeoLearn, you will notice listed subject combinations such as PCM, MPC, PCB, or MEG. Understanding how these combinations relate to university faculties helps you quickly shortlist eligible programs.

## Science and Engineering Combinations
Degrees in Civil Engineering, Renewable Energy, and Software Engineering typically prioritize strong Mathematics and Physics foundations alongside Chemistry or Computer Science.

## Health Sciences Pathways
Nursing and public health tracks usually require Biology and Chemistry as core principal subjects, paired with Physics or Mathematics.

## Business and Humanities
Finance, Economics, and International Relations programs commonly align with Mathematics-Economics-Geography (MEG) or History-Economics-Geography (HEG) combinations. International applicants from different grading systems undergo subject-level equivalence comparison.

Note: Always confirm current official entry criteria directly with the target institution.`,
    contentAr: `عند تصفح صفحات البرامج في ايديو ليرن ستلاحظ مسميات مثل PCM أو MPC أو PCB أو MEG. يساعدك فهم هذه المسارات على تحديد التخصصات المتوافقة مع خلفيتك الثانوية بسرعة.

## مسارات العلوم والهندسة
تركز تخصصات الهندسة المدنية والطاقة المتجددة وهندسة البرمجيات عادةً على مادتي الرياضيات والفيزياء إلى جانب الكيمياء أو علوم الحاسوب.

## مسارات العلوم الصحية
تتطلب برامج التمريض والصحة العامة غالباً دراسة الأحياء والكيمياء كمادتين أساسيتين إلى جانب الفيزياء أو الرياضيات.

## إدارة الأعمال والعلوم الإنسانية
تتوافق برامج المالية والاقتصاد والعلاقات الدولية مع مسارات الرياضيات والاقتصاد والجغرافيا أو التاريخ والاقتصاد. ويخضع الطلاب الدوليون لمقارنة ومعادلة المواد حسب نظامهم الثانوي.

ملاحظة: يرجى التحقق دائماً من معايير القبول الرسمية لدى الجامعة المعنية.`,
    categoryEn: 'Admissions',
    categoryAr: 'القبول الجامعي',
    coverImageUrl: libraryStudyImg,
    status: 'PUBLISHED',
    publishedAt: '2026-11-05T10:00:00Z',
    createdAt: '2026-11-03T10:00:00Z',
    updatedAt: '2026-11-05T10:00:00Z',
  },
  {
    id: 'art-tuition-planning',
    slug: 'budgeting-tuition-and-living-costs-in-rwanda',
    titleEn: 'Planning Tuition & Student Living Expenses in Rwanda',
    titleAr: 'التخطيط للرسوم الدراسية وتكاليف المعيشة الطلابية في رواندا',
    excerptEn:
      'How to read annual versus total tuition estimates and compare study cities such as Kigali, Huye, and Musanze.',
    excerptAr:
      'كيفية قراءة الفروق بين الرسوم السنوية وإجمالي تكلفة الدراسة ومقارنة المدن مثل كيغالي وهويي وموسانزي.',
    contentEn: `Transparent financial planning prevents surprises halfway through a degree. Whenever comparing programs, distinguish carefully between annual tuition figures and total multi-year tuition estimates.

## Annual vs. Total Tuition
Some universities quote fees per academic year or per semester, while others list an indicative program total. Remember to ask whether registration, laboratory fees, or health insurance are billed separately.

## Comparing Cities
Kigali offers the widest concentration of business and technology campuses alongside urban amenities, while university towns like Huye and Musanze often offer quieter surroundings and lower student housing expenses.

Note: Tuition amounts displayed on IdeoLearn are sample illustrative placeholders.`,
    contentAr: `يساعد التخطيط المالي الواضح على تجنب المفاجآت أثناء سنوات الدراسة. عند مقارنة البرامج، فرّق بدقة بين الرسوم السنوية والتقدير الإجمالي لكامل مدة البرنامج.

## الرسوم السنوية مقابل الإجمالي
تعلن بعض الجامعات رسومها لكل سنة أكاديمية أو فصل دراسي، بينما تعرض جامعات أخرى إجمالي التكلفة التقديرية. تأكد من السؤال عن رسوم التسجيل أو المختبرات أو التأمين الصحي بشكل منفصل.

## مقارنة المدن الدراسية
تضم كيغالي النسبة الأكبر من جامعات التكنولوجيا والأعمال والخدمات الحضرية، بينما توفر مدن جامعية مثل هويي وموسانزي بيئة أهدأ وتكاليف سكن أقل نسبياً.

ملاحظة: الأرقام المالية المعروضة على المنصة هي أمثلة استرشادية تجريبية.`,
    categoryEn: 'Tuition & Living',
    categoryAr: 'الرسوم والمعيشة',
    coverImageUrl: lectureClassroomImg,
    status: 'PUBLISHED',
    publishedAt: '2026-10-28T14:00:00Z',
    createdAt: '2026-10-26T14:00:00Z',
    updatedAt: '2026-10-28T14:00:00Z',
  },
  {
    id: 'art-student-pass',
    slug: 'overview-of-student-pass-preparation-steps',
    titleEn: 'Student Pass Preparation: Documents to Keep Ready',
    titleAr: 'الاستعداد لتصريح الطالب: المستندات الأساسية المطلوبة',
    excerptEn:
      'A high-level checklist of documents prospective international students organize after receiving an admission offer.',
    excerptAr:
      'قائمة مرجعية عامة للمستندات التي يجهزها الطالب الدولي بعد صدور خطاب القبول الجامعي.',
    contentEn: `Once a prospective student receives a formal admission letter, the next administrative milestone is preparing student pass documentation in line with official national immigration guidelines.

## Core Items Usually Requested
- Valid international passport with sufficient remaining validity
- Official university admission or acceptance letter
- Recent passport-size photograph meeting digital specifications
- Police clearance or supporting travel records where applicable by nationality

Because procedures and fees can be updated by immigration authorities, always check the official government portal or consult an advisor before submitting.`,
    contentAr: `بعد حصول الطالب على خطاب القبول الرسمي من الجامعة، تبدأ خطوة تجهيز ملف تصريح الطالب وفق اللوائح الرسمية لإدارة الهجرة.

## الوثائق الأساسية الشائعة
- جواز سفر ساري المفعول لمدة كافية
- خطاب القبول الجامعي الرسمي
- صورة شخصية حديثة مطابقة للمواصفات المطلوبة
- شهادة حسن سيرة وسلوك أو وثائق السفر الداعمة عند الاقتضاء

نظراً لإمكانية تحديث الإجراءات من الجهات الرسمية، يُنصح دائماً بمراجعة البوابة الحكومية الرسمية أو استشارة المختصين قبل التقديم.`,
    categoryEn: 'Visas & Student Pass',
    categoryAr: 'التأشيرات وتصريح الطالب',
    coverImageUrl: heroCampusImg,
    status: 'PUBLISHED',
    publishedAt: '2026-10-20T09:00:00Z',
    createdAt: '2026-10-18T09:00:00Z',
    updatedAt: '2026-10-20T09:00:00Z',
  },
  {
    id: 'art-draft-checklist',
    slug: 'kigali-housing-options-draft-notes',
    titleEn: 'Student Housing Neighborhood Notes in Kigali (Draft)',
    titleAr: 'ملاحظات حول أحياء السكن الطلابي في كيغالي (مسودة)',
    excerptEn: 'Draft editorial guide awaiting review in the Admin CMS.',
    excerptAr: 'مقال تجريبي في حالة مسودة بانتظار المراجعة والنشر من لوحة الإدارة.',
    contentEn: 'Draft content reserved for administrator editing inside the CMS.',
    contentAr: 'محتوى مسودة مخصص لاختبار التحرير والنشر داخل لوحة الإدارة.',
    categoryEn: 'Student Life',
    categoryAr: 'الحياة الطلابية',
    coverImageUrl: kigaliCityImg,
    status: 'DRAFT',
    publishedAt: null,
    createdAt: '2026-11-15T12:00:00Z',
    updatedAt: '2026-11-18T12:00:00Z',
  },
]

export const INITIAL_FAQS: Faq[] = [
  {
    id: 'faq-1',
    questionEn: 'Can I submit my university application or pay tuition directly through IdeoLearn?',
    questionAr: 'هل يمكنني تقديم طلب القبول أو دفع الرسوم الدراسية مباشرة عبر موقع ايديو ليرن؟',
    answerEn:
      'No. IdeoLearn is an informational directory and educational consultancy. Visitors do not create accounts, upload official documents, or make payments on the website. To get guidance on your next steps, reach out directly via WhatsApp.',
    answerAr:
      'لا. ايديو ليرن منصة إرشاد ودليل تعليمي، ولا يتم من خلالها إنشاء حسابات طلابية أو رفع مستندات رسمية أو إجراء أي مدفوعات إلكترونية. يمكنك التواصل معنا مباشرة عبر واتساب لطلب التوجيه.',
    categoryKey: 'admissions',
    categoryEn: 'Admissions',
    categoryAr: 'القبول والتسجيل',
    displayOrder: 1,
    status: 'PUBLISHED',
    createdAt: '2026-10-01T10:00:00Z',
    updatedAt: '2026-11-01T10:00:00Z',
  },
  {
    id: 'faq-2',
    questionEn: 'Are the tuition fees and admission conditions on this site final official figures?',
    questionAr: 'هل الرسوم الدراسية وشروط القبول المعروضة في الموقع نهائية ورسمية؟',
    answerEn:
      'In this frontend preview, all institutions, fees, and intake dates are clearly marked sample demonstration entries. Even in live operations, tuition and admission rules are set by each university and should be confirmed directly prior to applying.',
    answerAr:
      'في هذه النسخة التجريبية، جميع الجامعات والرسوم والمواعيد هي أمثلة توضيحية. وحتى في التشغيل الفعلي، تبقى الشروط والرسوم خاضعة لتحديث كل جامعة ويجب تأكيدها مباشرة قبل التقديم.',
    categoryKey: 'tuition',
    categoryEn: 'Tuition & Living',
    categoryAr: 'الرسوم والمعيشة',
    displayOrder: 2,
    status: 'PUBLISHED',
    createdAt: '2026-10-02T10:00:00Z',
    updatedAt: '2026-11-01T10:00:00Z',
  },
  {
    id: 'faq-3',
    questionEn: 'What language are most university programs in Rwanda taught in?',
    questionAr: 'ما هي لغة التدريس في معظم برامج الجامعات في رواندا؟',
    answerEn:
      'English is the primary language of instruction across most undergraduate and postgraduate university programs in Rwanda, while a few institutions also incorporate French modules or offer a preparatory English Foundation year.',
    answerAr:
      'اللغة الإنجليزية هي لغة التدريس الأساسية في معظم برامج البكالوريوس والدراسات العليا في رواندا، مع وجود بعض البرامج التي تدمج مساقات بالفرنسية أو توفر سنة تأسيسية في اللغة الإنجليزية.',
    categoryKey: 'universities',
    categoryEn: 'Universities & Programs',
    categoryAr: 'الجامعات والبرامج',
    displayOrder: 3,
    status: 'PUBLISHED',
    createdAt: '2026-10-03T10:00:00Z',
    updatedAt: '2026-11-01T10:00:00Z',
  },
  {
    id: 'faq-4',
    questionEn: 'When do international students apply for a Rwanda Student Pass?',
    questionAr: 'متى يتقدم الطالب الدولي للحصول على تصريح الطالب في رواندا؟',
    answerEn:
      'Student pass preparation typically follows receipt of a formal admission letter from a recognized institution in Rwanda. IdeoLearn provides advisory checklists so students know which supporting papers to gather beforehand.',
    answerAr:
      'يبدأ التحضير لتصريح الطالب عادةً بعد استلام خطاب القبول الرسمي من جامعة معترف بها في رواندا، وتوفر ايديو ليرن قوائم استرشادية لتجهيز الأوراق المطلوبة.',
    categoryKey: 'visas',
    categoryEn: 'Visas & Student Pass',
    categoryAr: 'التأشيرات وتصريح الطالب',
    displayOrder: 4,
    status: 'PUBLISHED',
    createdAt: '2026-10-04T10:00:00Z',
    updatedAt: '2026-11-01T10:00:00Z',
  },
  {
    id: 'faq-5',
    questionEn: 'How do accepted subject combinations work for non-Rwandan certificates?',
    questionAr: 'كيف تُطبّق تركيبات المواد الثانوية للشهادات الصادرة من خارج رواندا؟',
    answerEn:
      'Applicants who completed secondary school outside Rwanda generally undergo academic certificate equivalence so their core subjects (such as Mathematics, Physics, Chemistry, Biology, or Economics) map cleanly to the program requirements.',
    answerAr:
      'يخضع الطلاب الذين أتموا الثانوية خارج رواندا لإجراء معادلة الشهادة الأكاديمية لمطابقة المواد الأساسية مثل الرياضيات والفيزياء والكيمياء أو الاقتصاد مع متطلبات التخصص.',
    categoryKey: 'admissions',
    categoryEn: 'Admissions',
    categoryAr: 'القبول والتسجيل',
    displayOrder: 5,
    status: 'PUBLISHED',
    createdAt: '2026-10-05T10:00:00Z',
    updatedAt: '2026-11-01T10:00:00Z',
  },
  {
    id: 'faq-6',
    questionEn: 'Why are service prices not listed publicly on the Services page?',
    questionAr: 'لماذا لا تظهر أسعار خدمات ايديو ليرن بشكل عام في صفحة الخدمات؟',
    answerEn:
      'Student support needs vary depending on the university, academic level, and arrival arrangements required. Advisors share transparent, situation-specific details directly via WhatsApp consultation.',
    answerAr:
      'تختلف احتياجات الدعم من طالب لآخر بحسب الجامعة والمرحلة الدراسية وترتيبات الوصول المطلوبة، لذلك يوضح المستشارون التفاصيل المناسبة لكل حالة مباشرة عبر واتساب.',
    categoryKey: 'tuition',
    categoryEn: 'Tuition & Living',
    categoryAr: 'الرسوم والمعيشة',
    displayOrder: 6,
    status: 'PUBLISHED',
    createdAt: '2026-10-06T10:00:00Z',
    updatedAt: '2026-11-01T10:00:00Z',
  },
  {
    id: 'faq-7',
    questionEn: 'Can IdeoLearn guarantee admission to a specific university?',
    questionAr: 'هل تضمن ايديو ليرن القبول في جامعة محددة؟',
    answerEn:
      'No educational consultancy can guarantee admission. Final admission decisions are made solely by each university based on official eligibility criteria and seat availability.',
    answerAr:
      'لا تضمن أي جهة استشارية القبول الجامعي؛ فقرارات القبول النهائية تصدر حصرياً عن كل جامعة بناءً على المعايير الرسمية وتوافر المقاعد.',
    categoryKey: 'admissions',
    categoryEn: 'Admissions',
    categoryAr: 'القبول والتسجيل',
    displayOrder: 7,
    status: 'PUBLISHED',
    createdAt: '2026-10-07T10:00:00Z',
    updatedAt: '2026-11-01T10:00:00Z',
  },
  {
    id: 'faq-8',
    questionEn: 'Are cities outside Kigali also good options for university study?',
    questionAr: 'هل المدن خارج كيغالي مناسبة للدراسة الجامعية أيضاً؟',
    answerEn:
      'Yes. University towns such as Huye and Musanze host major campuses and often offer a quieter academic atmosphere with lower living expenses compared to central Kigali.',
    answerAr:
      'نعم، تضم مدن جامعية مثل هويي وموسانزي أحراماً جامعية مهمة، وغالباً ما توفر أجواءً دراسية هادئة وتكاليف معيشة أقل مقارنة بوسط كيغالي.',
    categoryKey: 'universities',
    categoryEn: 'Universities & Programs',
    categoryAr: 'الجامعات والبرامج',
    displayOrder: 8,
    status: 'PUBLISHED',
    createdAt: '2026-10-08T10:00:00Z',
    updatedAt: '2026-11-01T10:00:00Z',
  },
  {
    id: 'faq-draft',
    questionEn: 'Draft FAQ item (visible only in Admin CMS)',
    questionAr: 'سؤال تجريبي في حالة مسودة (يظهر في لوحة الإدارة فقط)',
    answerEn: 'This FAQ entry is saved in DRAFT status.',
    answerAr: 'هذا السؤال محفوظ كمسودة.',
    categoryKey: 'visas',
    categoryEn: 'Visas & Student Pass',
    categoryAr: 'التأشيرات وتصريح الطالب',
    displayOrder: 9,
    status: 'DRAFT',
    createdAt: '2026-11-10T10:00:00Z',
    updatedAt: '2026-11-10T10:00:00Z',
  },
]

export const INITIAL_AUDIT_LOGS: AuditLog[] = [
  {
    id: 'log-1',
    adminEmail: 'admin@ideolearn-demo.example',
    action: 'UPDATE',
    entityType: 'page_section',
    entityId: 'sec-home-hero',
    details: { sectionKey: 'home_hero', status: 'PUBLISHED', note: 'Sample baseline updated' },
    createdAt: '2026-11-18T09:12:00Z',
  },
  {
    id: 'log-2',
    adminEmail: 'admin@ideolearn-demo.example',
    action: 'CREATE',
    entityType: 'program',
    entityId: 'prog-draft-agri',
    details: { slug: 'bsc-embedded-iot-systems-draft', status: 'DRAFT' },
    createdAt: '2026-11-18T10:05:00Z',
  },
  {
    id: 'log-3',
    adminEmail: 'admin@ideolearn-demo.example',
    action: 'CREATE',
    entityType: 'university',
    entityId: 'uni-nyagatare-draft',
    details: { slug: 'nyagatare-agro-engineering-institute', status: 'DRAFT' },
    createdAt: '2026-11-18T11:45:00Z',
  },
  {
    id: 'log-4',
    adminEmail: 'admin@ideolearn-demo.example',
    action: 'LOGIN',
    entityType: 'auth',
    entityId: 'admin-demo',
    details: { mode: 'frontend-simulation' },
    createdAt: '2026-11-20T08:30:00Z',
  },
]
