export interface ProgramMeta {
  facultyEn: string;
  facultyAr: string;
  descriptionEn: string;
  descriptionAr: string;
  admissionReqEn: string;
  admissionReqAr: string;
}

const GEN_ADM_EN =
  "Requires a recognized secondary school certificate translated into English meeting general university eligibility. Specific academic marks/criteria for this program will be listed here—once you decide, contact an IdeoLearn consultant on WhatsApp to start your admission process.";
const GEN_ADM_AR =
  "يتطلب شهادة ثانوية معترف بها ومترجمة إلى اللغة الإنجليزية مستوفية لشروط القبول العامة. ستُعرض هنا الدرجات والمتطلبات الأكاديمية الخاصة بهذا البرنامج—وعندما تقرر ما يناسبك، تواصل مع مستشار ايديو ليرن عبر واتساب لبدء إجراءات القبول.";

const SCI_ADM_EN =
  "Requires a recognized secondary school certificate (translated into English) with a relevant science or mathematics background. Specific academic marks/criteria for this program will be listed here—once you decide, contact an IdeoLearn consultant on WhatsApp to start your admission process.";
const SCI_ADM_AR =
  "يتطلب شهادة ثانوية معترف بها ومترجمة إلى اللغة الإنجليزية بخلفية علمية أو رياضية ذات صلة. ستُعرض هنا الدرجات والمتطلبات الأكاديمية الخاصة بهذا البرنامج—وعندما تقرر ما يناسبك، تواصل مع مستشار ايديو ليرن عبر واتساب لبدء إجراءات القبول.";

const SHORT_ADM_EN =
  "Requires a secondary school certificate (or equivalent) and basic English readiness suited for practical training. Once you decide to enroll, contact an IdeoLearn consultant on WhatsApp to start your admission process.";
const SHORT_ADM_AR =
  "يتطلب شهادة ثانوية (أو ما يعادلها) وإلماماً أساسياً باللغة الإنجليزية مناسباً للتدريب العملي. عندما تقرر التسجيل، تواصل مع مستشار ايديو ليرن عبر واتساب لبدء إجراءات القبول.";

const MKU_HEALTH_REQ = { en: SCI_ADM_EN, ar: SCI_ADM_AR };
const MKU_IT_REQ = { en: SCI_ADM_EN, ar: SCI_ADM_AR };
const MKU_GEN_REQ = { en: GEN_ADM_EN, ar: GEN_ADM_AR };

const UNILAK_GEN_REQ = { en: GEN_ADM_EN, ar: GEN_ADM_AR };
const UNILAK_IT_REQ = { en: SCI_ADM_EN, ar: SCI_ADM_AR };

const ULK_GEN_REQ = { en: GEN_ADM_EN, ar: GEN_ADM_AR };
const ULK_TECH_REQ = { en: SCI_ADM_EN, ar: SCI_ADM_AR };

const UOK_GEN_REQ = { en: GEN_ADM_EN, ar: GEN_ADM_AR };
const UOK_IT_REQ = { en: SCI_ADM_EN, ar: SCI_ADM_AR };

const INES_SCI_REQ = { en: SCI_ADM_EN, ar: SCI_ADM_AR };
const INES_GEN_REQ = { en: GEN_ADM_EN, ar: GEN_ADM_AR };

const UTB_DEG_REQ = { en: GEN_ADM_EN, ar: GEN_ADM_AR };
const UTB_SHORT_REQ = { en: SHORT_ADM_EN, ar: SHORT_ADM_AR };
const UTB_IATA_REQ = {
  en: "Requires a secondary school certificate (or equivalent) and good English communication skills. Note: IATA exam fee is paid separately from training tuition—contact IdeoLearn on WhatsApp for intakes and enrollment steps.",
  ar: "يتطلب شهادة ثانوية (أو ما يعادلها) ومهارات تواصل جيدة باللغة الإنجليزية. ملاحظة: تُسدَّد رسوم امتحان IATA بشكل منفصل عن رسوم التدريب—تواصل مع إيديو ليرن عبر واتساب لمعرفة المواعيد وخطوات التسجيل.",
};

// Faculty constants
const MKU_FAC = {
  health: { en: "School of Nursing & Health Sciences", ar: "كلية التمريض والعلوم الصحية" },
  bus: { en: "School of Business & Economics", ar: "كلية الأعمال والاقتصاد" },
  cit: { en: "School of Computing, Informatics and Media Studies", ar: "كلية الحوسبة والمعلوماتية والدراسات الإعلامية" },
  hosp: { en: "School of Hospitality, Travel and Tourism Management", ar: "كلية الضيافة والسفر وإدارة السياحة" },
  edu: { en: "School of Education", ar: "كلية التربية" },
  soc: { en: "Social Sciences & Humanities", ar: "العلوم الاجتماعية والإنسانية" },
};
const UNILAK_FAC = {
  law: { en: "Faculty of Law", ar: "كلية الحقوق" },
  econ: { en: "Faculty of Economic Sciences and Management", ar: "كلية العلوم الاقتصادية والإدارة" },
  env: { en: "Faculty of Environmental Studies", ar: "كلية الدراسات البيئية" },
  cit: { en: "Faculty of Computing and Information Sciences", ar: "كلية الحوسبة وعلوم المعلومات" },
};
const ULK_FAC = {
  bus: { en: "School of Economics and Business Studies", ar: "كلية الاقتصاد ودراسات الأعمال" },
  soc: { en: "School of Social Sciences", ar: "كلية العلوم الاجتماعية" },
  law: { en: "School of Law", ar: "كلية الحقوق" },
  tech: { en: "School of Science and Technology", ar: "كلية العلوم والتكنولوجيا" },
  upi: { en: "ULK Polytechnic Institute", ar: "معهد ULK التقني" },
};
const UOK_FAC = {
  bus: { en: "School of Business Management and Economics", ar: "كلية إدارة الأعمال والاقتصاد" },
  cit: { en: "School of Computing and Information Technology", ar: "كلية الحوسبة وتكنولوجيا المعلومات" },
  law: { en: "School of Law", ar: "كلية الحقوق" },
  edu: { en: "School of Education", ar: "كلية التربية" },
};
const INES_FAC = {
  eng: { en: "Faculty of Engineering and Technology", ar: "كلية الهندسة والتكنولوجيا" },
  health: { en: "Faculty of Health Sciences", ar: "كلية العلوم الصحية" },
  sci: { en: "Faculty of Sciences and Information Technology", ar: "كلية العلوم وتكنولوجيا المعلومات" },
  econ: { en: "Faculty of Economics, Social Sciences and Management", ar: "كلية الاقتصاد والعلوم الاجتماعية والإدارة" },
  law: { en: "Faculty of Law and Public Administration", ar: "كلية الحقوق والإدارة العامة" },
  edu: { en: "Faculty of Education", ar: "كلية التربية" },
};
const UTB_FAC = {
  acad: { en: "Academic Programs", ar: "البرامج الأكاديمية" },
  prof: { en: "Professional Programs", ar: "البرامج المهنية" },
  iata: { en: "International Aviation Certificates", ar: "الشهادات الدولية للطيران" },
};

function make(
  fac: { en: string; ar: string },
  descriptionEn: string,
  descriptionAr: string,
  req: { en: string; ar: string }
): ProgramMeta {
  return {
    facultyEn: fac.en,
    facultyAr: fac.ar,
    descriptionEn,
    descriptionAr,
    admissionReqEn: req.en,
    admissionReqAr: req.ar,
  };
}

export const PROGRAMS_ENRICHMENT_A: Record<string, ProgramMeta> = {
  // === Mount Kigali University (20) ===
  "mku-nursing": make(
    MKU_FAC.health,
    "Prepares students with clinical, ethical, and patient-care competencies across medical, surgical, maternal, and community nursing settings through classroom instruction and supervised clinical rotations.",
    "يؤهل الطالب بمهارات الرعاية السريرية والتمريض الباطني والجراحي وصحة الأم والمجتمع، مع تدريب عملي وإشراف سريري في المرافق الصحية.",
    MKU_HEALTH_REQ
  ),
  "mku-public-health": make(
    MKU_FAC.health,
    "Focuses on epidemiology, disease prevention, environmental health, biostatistics, and health policy to prepare graduates for public health agencies, NGOs, and community health programs.",
    "يركز على الوبائيات والوقاية من الأمراض والصحة البيئية والإحصاء الحيوي والسياسات الصحية، لتأهيل الخريجين للعمل في المؤسسات الصحية والمنظمات غير الحكومية.",
    MKU_HEALTH_REQ
  ),
  "mku-medical-laboratory": make(
    MKU_FAC.health,
    "Trains laboratory specialists in clinical chemistry, hematology, microbiology, parasitology, and diagnostic quality control using modern medical laboratory techniques.",
    "يدرّب أخصائيي المختبرات الطبية في الكيمياء السريرية وأمراض الدم والأحياء الدقيقة والطفيليات وضبط الجودة التشخيصية.",
    MKU_HEALTH_REQ
  ),
  "mku-counseling-psychology": make(
    MKU_FAC.soc,
    "Develops foundational knowledge in human behavior, psychological assessment, counseling theories, ethics, and mental-health support for schools, clinics, and community organizations.",
    "يبني معرفة أساسية في السلوك الإنساني والتقييم النفسي ونظريات الإرشاد وأخلاقيات المهنة لدعم الصحة النفسية في المدارس والعيادات والمجتمع.",
    MKU_GEN_REQ
  ),
  "mku-information-technology": make(
    MKU_FAC.cit,
    "Covers networking, systems administration, databases, web development, cybersecurity fundamentals, and IT project management for modern digital enterprises.",
    "يغطي الشبكات وإدارة الأنظمة وقواعد البيانات وتطوير الويب وأساسيات الأمن السيبراني وإدارة مشاريع تقنية المعلومات.",
    MKU_IT_REQ
  ),
  "mku-commerce": make(
    MKU_FAC.bus,
    "Builds broad commercial expertise across accounting, finance, marketing, taxation, and business law, preparing graduates for corporate, banking, and entrepreneurial careers.",
    "يبني خبرة تجارية شاملة في المحاسبة والمالية والتسويق والضرائب والقانون التجاري، لتأهيل الخريجين للقطاع المؤسسي والمصرفي وريادة الأعمال.",
    MKU_GEN_REQ
  ),
  "mku-hospitality-tourism-management": make(
    MKU_FAC.hosp,
    "Combines hotel operations, food and beverage service, tour operations, destination marketing, and sustainable tourism management in Rwanda's growing hospitality sector.",
    "يجمع بين إدارة الفنادق وخدمات الأغذية والمشروبات وتنظيم الرحلات وتسويق الوجهات والسياحة المستدامة ضمن قطاع الضيافة المتنامي في رواندا.",
    MKU_GEN_REQ
  ),
  "mku-mass-media-communication": make(
    MKU_FAC.cit,
    "Equips students with practical skills in journalism, broadcasting, digital media production, public relations, and media ethics for newsrooms and corporate communications.",
    "يزود الطالب بمهارات عملية في الصحافة والبث الإذاعي والتلفزيوني وإنتاج الإعلام الرقمي والعلاقات العامة وأخلاقيات الإعلام.",
    MKU_GEN_REQ
  ),
  "mku-business-administration": make(
    MKU_FAC.bus,
    "Develops leadership, strategic management, operations, finance, human resources, and marketing capabilities applicable across private companies, public institutions, and startups.",
    "ينمّي قدرات القيادة والإدارة الاستراتيجية والعمليات والمالية والموارد البشرية والتسويق للعمل في الشركات الخاصة والمؤسسات العامة والمشاريع الناشئة.",
    MKU_GEN_REQ
  ),
  "mku-development-studies": make(
    MKU_FAC.soc,
    "Examines social, economic, and environmental development, project planning, monitoring and evaluation, and community transformation across East Africa and developing regions.",
    "يتناول قضايا التنمية الاجتماعية والاقتصادية والبيئية وتخطيط المشاريع والمتابعة والتقييم وتحول المجتمعات في شرق أفريقيا والدول النامية.",
    MKU_GEN_REQ
  ),
  "mku-computer-science": make(
    MKU_FAC.cit,
    "Emphasizes algorithms, data structures, software engineering, operating systems, artificial intelligence foundations, and computing theory for software and technology careers.",
    "يركز على الخوارزميات وهياكل البيانات وهندسة البرمجيات وأنظمة التشغيل وأساسيات الذكاء الاصطناعي ونظرية الحوسبة.",
    MKU_IT_REQ
  ),
  "mku-security-studies-criminology": make(
    MKU_FAC.soc,
    "Explores criminology, criminal justice systems, conflict resolution, intelligence principles, and security policy for roles in public safety, governance, and humanitarian agencies.",
    "يدرس علم الجريمة وأنظمة العدالة الجنائية وحل النزاعات ومبادئ الأمن والسياسات الأمنية للعمل في السلامة العامة والحوكمة والمنظمات الإنسانية.",
    MKU_GEN_REQ
  ),
  "mku-education-economics-entrepreneurship": make(
    MKU_FAC.edu,
    "Trains secondary-school educators combining pedagogical methods and curriculum design with subject mastery in economics and entrepreneurship.",
    "يؤهل معلمي المرحلة الثانوية من خلال الجمع بين طرائق التدريس وتصميم المناهج والتخصص في الاقتصاد وريادة الأعمال.",
    MKU_GEN_REQ
  ),
  "mku-education-mathematics-physics": make(
    MKU_FAC.edu,
    "Prepares science teachers with strong quantitative foundations in mathematics and physics alongside classroom instruction, laboratory management, and educational assessment.",
    "يعدّ معلمي العلوم بأساس متين في الرياضيات والفيزياء إلى جانب مهارات التدريس وإدارة المختبرات والتقويم التربوي.",
    MKU_GEN_REQ
  ),
  "mku-education-history-geography": make(
    MKU_FAC.edu,
    "Equips future teachers with pedagogy and academic grounding in regional and world history alongside physical, human, and environmental geography.",
    "يزوّد المعلمين المستقبليين بمهارات التربية وأساس أكاديمي في التاريخ الإقليمي والعالمي والجغرافيا الطبيعية والبشرية والبيئية.",
    MKU_GEN_REQ
  ),
  "mku-education-chemistry-biology": make(
    MKU_FAC.edu,
    "Combines teacher training, science laboratory safety, and assessment skills with core content in chemistry and biological sciences for secondary education.",
    "يجمع بين إعداد المعلمين وسلامة المختبرات والتقويم التربوي والمحتوى الأساسي في الكيمياء والعلوم البيولوجية للتعليم الثانوي.",
    MKU_GEN_REQ
  ),
  "mku-statistics-economics": make(
    MKU_FAC.bus,
    "Merges statistical modeling, probability, and econometrics with macroeconomic and microeconomic analysis for careers in banking, research, planning, and policy analysis.",
    "يدمج النمذجة الإحصائية والاحتمالات والاقتصاد القياسي مع التحليل الاقتصادي الكلي والجزئي للعمل في المصارف والبحوث والتخطيط.",
    MKU_IT_REQ
  ),
  "mku-education-in-art": make(
    MKU_FAC.edu,
    "Prepares art educators and creative practitioners in visual arts, design fundamentals, art history, and instructional methodologies for schools and cultural institutions.",
    "يؤهل معلمي التربية الفنية والممارسين المبدعين في الفنون البصرية وأساسيات التصميم وتاريخ الفن وطرائق التدريس.",
    MKU_GEN_REQ
  ),
  "mku-business-and-it": make(
    MKU_FAC.cit,
    "Bridges business management with enterprise information systems, software tools, data analytics, and e-commerce so graduates can manage technology-enabled organizations.",
    "يربط بين إدارة الأعمال ونظم المعلومات المؤسسية وأدوات البرمجيات وتحليل البيانات والتجارة الإلكترونية لقيادة المؤسسات المعتمدة على التقنية.",
    MKU_IT_REQ
  ),
  "mku-information-science": make(
    MKU_FAC.cit,
    "Covers information organization, digital libraries, records and archives management, knowledge systems, and information retrieval for academic, public, and corporate institutions.",
    "يغطي تنظيم المعلومات والمكتبات الرقمية وإدارة السجلات والأرشيف وأنظمة المعرفة واسترجاع المعلومات في المؤسسات التعليمية والعامة والخاصة.",
    MKU_GEN_REQ
  ),

  // === UNILAK (13) ===
  "unilak-law": make(
    UNILAK_FAC.law,
    "Provides comprehensive grounding in constitutional, civil, criminal, commercial, and international law alongside legal research, writing, and advocacy skills.",
    "يوفر تأهيلاً شاملاً في القانون الدستوري والمدني والجنائي والتجاري والدولي، مع مهارات البحث والصياغة القانونية والمرافعة.",
    UNILAK_GEN_REQ
  ),
  "unilak-ba-cooperative-management-accounting": make(
    UNILAK_FAC.econ,
    "Combines cooperative governance, rural finance, and agribusiness organization with core financial accounting, auditing, and reporting practices.",
    "يجمع بين حوكمة الجمعيات التعاونية والتمويل الريفي وتنظيم المشاريع مع مبادئ المحاسبة المالية والتدقيق وإعداد التقارير.",
    UNILAK_GEN_REQ
  ),
  "unilak-ba-economics": make(
    UNILAK_FAC.econ,
    "Studies microeconomics, macroeconomics, quantitative methods, public finance, and economic policy to prepare analysts for government, finance, and development organizations.",
    "يدرس الاقتصاد الجزئي والكلي والأساليب الكمية والمالية العامة والسياسات الاقتصادية لتأهيل محللين للقطاع الحكومي والمالي والتنموي.",
    UNILAK_GEN_REQ
  ),
  "unilak-business-administration-finance": make(
    UNILAK_FAC.econ,
    "Focuses on corporate finance, investment analysis, banking operations, financial markets, and risk management alongside core business administration.",
    "يركز على التمويل المؤسسي وتحليل الاستثمار والعمليات المصرفية والأسواق المالية وإدارة المخاطر ضمن إطار إدارة الأعمال.",
    UNILAK_GEN_REQ
  ),
  "unilak-business-administration-marketing": make(
    UNILAK_FAC.econ,
    "Develops skills in market research, consumer behavior, brand management, digital marketing, and sales strategy for competitive commercial environments.",
    "ينمّي مهارات بحوث السوق وسلوك المستهلك وإدارة العلامة التجارية والتسويق الرقمي واستراتيجيات المبيعات.",
    UNILAK_GEN_REQ
  ),
  "unilak-business-administration-human-resource": make(
    UNILAK_FAC.econ,
    "Covers talent acquisition, performance management, labor law, compensation, training, and organizational development for HR leadership roles.",
    "يغطي استقطاب الكفاءات وإدارة الأداء وقانون العمل والأجور والتدريب والتطوير التنظيمي للعمل في قيادة الموارد البشرية.",
    UNILAK_GEN_REQ
  ),
  "unilak-rural-development": make(
    UNILAK_FAC.env,
    "Addresses agricultural transformation, community empowerment, food security, project design, and sustainable livelihoods in rural areas.",
    "يتناول التحول الزراعي وتمكين المجتمعات والأمن الغذائي وتصميم المشاريع وسبل العيش المستدامة في المناطق الريفية.",
    UNILAK_GEN_REQ
  ),
  "unilak-emergency-disaster-environmental": make(
    UNILAK_FAC.env,
    "Prepares specialists in hazard assessment, disaster preparedness, climate-risk mitigation, humanitarian response, and environmental recovery planning.",
    "يؤهل متخصصين في تقييم المخاطر والاستعداد للكوارث والحد من مخاطر المناخ والاستجابة الإنسانية والتخطيط للتعافي البيئي.",
    UNILAK_GEN_REQ
  ),
  "unilak-environment-management-conservation": make(
    UNILAK_FAC.env,
    "Focuses on natural resource management, biodiversity conservation, environmental impact assessment, waste management, and sustainable policy.",
    "يركز على إدارة الموارد الطبيعية والحفاظ على التنوع البيولوجي وتقييم الأثر البيئي وإدارة النفايات والسياسات المستدامة.",
    UNILAK_GEN_REQ
  ),
  "unilak-software-engineering": make(
    UNILAK_FAC.cit,
    "Trains students across the software development lifecycle: programming, architecture, web and mobile applications, testing, databases, and agile teamwork.",
    "يدرّب الطلاب على دورة تطوير البرمجيات الكاملة: البرمجة والمعمارية وتطبيقات الويب والجوال والاختبار وقواعد البيانات والعمل الجماعي.",
    UNILAK_IT_REQ
  ),
  "unilak-information-system-management": make(
    UNILAK_FAC.cit,
    "Integrates enterprise software systems, database administration, business process analysis, and IT governance to support organizational decision-making.",
    "يدمج أنظمة المعلومات المؤسسية وإدارة قواعد البيانات وتحليل العمليات وحوكمة تقنية المعلومات لدعم اتخاذ القرار.",
    UNILAK_IT_REQ
  ),
  "unilak-information-technology-networking": make(
    UNILAK_FAC.cit,
    "Specializes in computer networks, routing and switching, server administration, wireless infrastructure, and network security operations.",
    "يتخصص في شبكات الحاسوب والتوجيه والتبديل وإدارة الخوادم والبنية اللاسلكية وعمليات أمن الشبكات.",
    UNILAK_IT_REQ
  ),
  "unilak-information-technology-multimedia": make(
    UNILAK_FAC.cit,
    "Combines IT fundamentals with graphic design, audio-video production, animation, interactive media, and digital content creation.",
    "يجمع بين أساسيات تقنية المعلومات والتصميم الجرافيكي وإنتاج الصوت والفيديو والرسوم المتحركة وصناعة المحتوى الرقمي.",
    UNILAK_IT_REQ
  ),

  // === ULK (16) ===
  "ulk-business-administration-economics": make(
    ULK_FAC.bus,
    "Combines core business administration with economic theory, development economics, public finance, and quantitative policy analysis.",
    "يجمع بين إدارة الأعمال والنظرية الاقتصادية واقتصاديات التنمية والمالية العامة وتحليل السياسات الكمية.",
    ULK_GEN_REQ
  ),
  "ulk-business-administration-finance": make(
    ULK_FAC.bus,
    "Focuses on corporate financial management, banking, investment appraisal, budgeting, and financial risk analysis within an intensive trimester structure.",
    "يركز على الإدارة المالية للشركات والعمل المصرفي وتقييم الاستثمار وإعداد الميزانيات وتحليل المخاطر المالية ضمن نظام فصلي مكثف.",
    ULK_GEN_REQ
  ),
  "ulk-business-administration-accounting": make(
    ULK_FAC.bus,
    "Trains future accountants in financial reporting, cost and management accounting, auditing, taxation, and accounting information systems.",
    "يدرّب المحاسبين المستقبليين على التقارير المالية ومحاسبة التكاليف والإدارة والتدقيق والضرائب وأنظمة المعلومات المحاسبية.",
    ULK_GEN_REQ
  ),
  "ulk-rural-development": make(
    ULK_FAC.soc,
    "Equips students with tools in community mobilization, rural project management, sustainable agriculture linkages, and poverty-reduction strategies.",
    "يزوّد الطالب بأدوات تنمية المجتمع وإدارة المشاريع الريفية ودعم الزراعة المستدامة واستراتيجيات الحد من الفقر.",
    ULK_GEN_REQ
  ),
  "ulk-international-relations": make(
    ULK_FAC.soc,
    "Covers diplomacy, foreign policy, international organizations, regional integration, conflict studies, and global political economy.",
    "يغطي الدبلوماسية والسياسة الخارجية والمنظمات الدولية والتكامل الإقليمي ودراسات النزاعات والاقتصاد السياسي العالمي.",
    ULK_GEN_REQ
  ),
  "ulk-development-studies": make(
    ULK_FAC.soc,
    "Examines development theories, project planning, monitoring and evaluation, governance, and social policy for NGOs and public-sector careers.",
    "يدرس نظريات التنمية وتخطيط المشاريع والمتابعة والتقييم والحوكمة والسياسات الاجتماعية للعمل في المنظمات والقطاع العام.",
    ULK_GEN_REQ
  ),
  "ulk-sociology": make(
    ULK_FAC.soc,
    "Analyzes social structures, research methods, social change, gender, urban/rural dynamics, and community welfare interventions.",
    "يحلل البنى الاجتماعية ومناهج البحث والتغير الاجتماعي وديناميكيات المدن والأرياف وبرامج الرعاية المجتمعية.",
    ULK_GEN_REQ
  ),
  "ulk-population-studies": make(
    ULK_FAC.soc,
    "Trains specialists in demography, population statistics, public health planning, migration analysis, and census/survey research.",
    "يؤهل متخصصين في الديموغرافيا والإحصاءات السكانية وتخطيط الصحة العامة وتحليل الهجرة وأبحاث التعدادات والمسوحات.",
    ULK_GEN_REQ
  ),
  "ulk-law": make(
    ULK_FAC.law,
    "Delivers rigorous instruction in public, private, commercial, and international law, legal drafting, moot court practice, and ethics.",
    "يقدم دراسة متعمقة في القانون العام والخاص والتجاري والدولي والصياغة القانونية والتدريب على المحاكم الصورية وأخلاقيات المهنة.",
    ULK_GEN_REQ
  ),
  "ulk-networking": make(
    ULK_FAC.tech,
    "Builds practical competence in enterprise network design, switching and routing, Linux/Windows server administration, cloud basics, and network security.",
    "يبني كفاءة عملية في تصميم الشبكات المؤسسية والتبديل والتوجيه وإدارة الخوادم وأساسيات السحابة وأمن الشبكات.",
    ULK_TECH_REQ
  ),
  "ulk-software-engineering": make(
    ULK_FAC.tech,
    "Covers programming, system design, web and mobile engineering, database systems, quality assurance, and collaborative software delivery.",
    "يغطي البرمجة وتصميم الأنظمة وهندسة الويب والجوال وقواعد البيانات وضمان الجودة وتسليم البرمجيات ضمن فرق العمل.",
    ULK_TECH_REQ
  ),
  "ulk-data-science": make(
    ULK_FAC.tech,
    "Combines statistics, Python/data programming, database management, machine learning fundamentals, and data visualization for analytical decision-making.",
    "يجمع بين الإحصاء والبرمجة لتحليل البيانات وإدارة قواعد البيانات وأساسيات تعلم الآلة وتصوير البيانات لدعم اتخاذ القرار.",
    ULK_TECH_REQ
  ),
  "ulk-electrical-technology": make(
    ULK_FAC.upi,
    "Hands-on polytechnic engineering program covering electrical installations, power distribution, motor control, renewable energy systems, and industrial maintenance.",
    "برنامج تقني تطبيقي في معهد ULK التقني يغطي التمديدات الكهربائية وتوزيع الطاقة والتحكم في المحركات وأنظمة الطاقة المتجددة والصيانة الصناعية.",
    ULK_TECH_REQ
  ),
  "ulk-electronics-telecommunication": make(
    ULK_FAC.upi,
    "Practical engineering track in analog and digital electronics, signal processing, embedded systems, fiber/wireless communications, and telecom maintenance.",
    "مسار هندسي عملي في الإلكترونيات التناظرية والرقمية ومعالجة الإشارات والأنظمة المدمجة واتصالات الألياف واللاسلكي وصيانة شبكات الاتصالات.",
    ULK_TECH_REQ
  ),
  "ulk-construction-technology": make(
    ULK_FAC.upi,
    "Applied polytechnic training in building construction, structural drawing, materials testing, site supervision, quantity estimation, and safety standards.",
    "تدريب تطبيقي في تشييد المباني والرسم الإنشائي واختبار المواد والإشراف على المواقع وحساب الكميات ومعايير السلامة.",
    ULK_TECH_REQ
  ),
  "ulk-land-survey-engineering": make(
    ULK_FAC.upi,
    "Technical training in cadastral surveying, GPS/GNSS positioning, GIS mapping, photogrammetry, and boundary measurement for construction and land projects.",
    "تدريب تقني في المساحة العقارية وتحديد المواقع عبر GPS/GNSS وخرائط GIS والمسح التصويري وقياس الحدود لمشاريع البناء والأراضي.",
    ULK_TECH_REQ
  ),

  // === University of Kigali (11) ===
  "uok-accounting": make(
    UOK_FAC.bus,
    "Prepares graduates in financial accounting, auditing, taxation, cost management, and international reporting standards for accounting firms, banks, and corporates.",
    "يؤهل الخريجين في المحاسبة المالية والتدقيق والضرائب وإدارة التكاليف ومعايير التقارير الدولية للعمل في مكاتب المحاسبة والبنوك والشركات.",
    UOK_GEN_REQ
  ),
  "uok-business-information-technology": make(
    UOK_FAC.cit,
    "Combines core business management with software applications, databases, systems analysis, e-business, and IT project management.",
    "يجمع بين أساسيات إدارة الأعمال وتطبيقات البرمجيات وقواعد البيانات وتحليل الأنظمة والأعمال الإلكترونية وإدارة مشاريع التقنية.",
    UOK_IT_REQ
  ),
  "uok-economics": make(
    UOK_FAC.bus,
    "Develops strong analytical foundations in microeconomics, macroeconomics, econometrics, trade, and development policy.",
    "يبني أسساً تحليلية متينة في الاقتصاد الجزئي والكلي والاقتصاد القياسي والتجارة الدولية وسياسات التنمية.",
    UOK_GEN_REQ
  ),
  "uok-finance": make(
    UOK_FAC.bus,
    "Covers corporate finance, investment management, banking operations, financial markets, insurance, and risk assessment.",
    "يغطي التمويل المؤسسي وإدارة الاستثمار والعمليات المصرفية والأسواق المالية والتأمين وتقييم المخاطر.",
    UOK_GEN_REQ
  ),
  "uok-computer-science": make(
    UOK_FAC.cit,
    "Focuses on programming, algorithms, software engineering, database design, operating systems, and intelligent computing foundations.",
    "يركز على البرمجة والخوارزميات وهندسة البرمجيات وتصميم قواعد البيانات وأنظمة التشغيل وأساسيات الحوسبة الذكية.",
    UOK_IT_REQ
  ),
  "uok-information-technology": make(
    UOK_FAC.cit,
    "Equips students with applied skills in networks, systems administration, web technologies, cloud services, and cybersecurity.",
    "يزوّد الطلاب بمهارات تطبيقية في الشبكات وإدارة الأنظمة وتقنيات الويب والخدمات السحابية والأمن السيبراني.",
    UOK_IT_REQ
  ),
  "uok-marketing": make(
    UOK_FAC.bus,
    "Prepares marketing professionals in consumer insights, brand strategy, digital marketing, advertising, sales management, and service marketing.",
    "يؤهل متخصصي التسويق في فهم المستهلك واستراتيجية العلامة التجارية والتسويق الرقمي والإعلان وإدارة المبيعات وتسويق الخدمات.",
    UOK_GEN_REQ
  ),
  "uok-public-administration-local-governance": make(
    UOK_FAC.bus,
    "Examines public policy, public sector management, decentralization, ethics, local governance, and civic service delivery.",
    "يدرس السياسات العامة وإدارة القطاع العام واللامركزية والأخلاقيات والحوكمة المحلية وتقديم الخدمات العامة.",
    UOK_GEN_REQ
  ),
  "uok-supplies-procurement-management": make(
    UOK_FAC.bus,
    "Covers strategic sourcing, public and private procurement laws, inventory control, logistics, contract management, and supply chain efficiency.",
    "يغطي التوريد الاستراتيجي وقوانين المشتريات العامة والخاصة وإدارة المخزون واللوجستيات وإدارة العقود وكفاءة سلاسل الإمداد.",
    UOK_GEN_REQ
  ),
  "uok-law": make(
    UOK_FAC.law,
    "Bachelor of Laws (LL.B. Hons) covering jurisprudence, constitutional, criminal, civil, commercial, and international law with practical advocacy training.",
    "بكالوريوس القانون (LL.B) يغطي أصول القانون والدستوري والجنائي والمدني والتجاري والدولي مع تدريب عملي على المرافعة والبحث القانوني.",
    UOK_GEN_REQ
  ),
  "uok-early-childhood-development-education": make(
    UOK_FAC.edu,
    "Prepares educators in child psychology, early literacy and numeracy, play-based pedagogy, nutrition/welfare awareness, and inclusive preschool management.",
    "يعدّ معلمين متخصصين في علم نفس الطفل ومهارات القراءة والحساب المبكرة والتعلم باللعب وإدارة رياض الأطفال الشاملة.",
    UOK_GEN_REQ
  ),

  // === INES-Ruhengeri (22) ===
  "ines-architecture": make(
    INES_FAC.eng,
    "Five-year applied architecture degree combining architectural design studios, urban planning, building technology, sustainability, and CAD/BIM modeling.",
    "برنامج تطبيقي لمدة 5 سنوات يجمع بين استوديوهات التصميم المعماري والتخطيط العمراني وتقنيات البناء والاستدامة ونمذجة CAD/BIM.",
    INES_SCI_REQ
  ),
  "ines-civil-engineering": make(
    INES_FAC.eng,
    "Hands-on engineering program covering structural design, concrete and steel works, geotechnical engineering, roads, construction management, and lab testing.",
    "برنامج هندسي عملي يغطي التصميم الإنشائي وأعمال الخرسانة والصلب والجيوتقنية والطرق وإدارة التشييد والاختبارات المختبرية.",
    INES_SCI_REQ
  ),
  "ines-water-engineering": make(
    INES_FAC.eng,
    "Focuses on hydrology, water supply systems, sanitation, irrigation, hydraulic structures, and integrated water resource management.",
    "يركز على الهيدرولوجيا وأنظمة إمداد المياه والصرف الصحي والري والمنشآت الهيدروليكية والإدارة المتكاملة للموارد المائية.",
    INES_SCI_REQ
  ),
  "ines-biomedical-laboratory-science": make(
    INES_FAC.health,
    "Trains diagnostic laboratory professionals in microbiology, clinical biochemistry, hematology, immunology, histopathology, and biosafety.",
    "يدرّب أخصائيي المختبرات الطبية في الأحياء الدقيقة والكيمياء الحيوية السريرية وأمراض الدم والمناعة وعلم الأنسجة والسلامة الحيوية.",
    INES_SCI_REQ
  ),
  "ines-applied-statistics-economy": make(
    INES_FAC.econ,
    "Applies statistical modeling, econometrics, data analysis, and survey methodology to economic planning, banking, and public policy research.",
    "يطبق النمذجة الإحصائية والاقتصاد القياسي وتحليل البيانات ومنهجيات المسح في التخطيط الاقتصادي والبنوك وأبحاث السياسات العامة.",
    INES_GEN_REQ
  ),
  "ines-food-biotechnology": make(
    INES_FAC.sci,
    "Blends microbiology, biochemistry, food processing, quality assurance, fermentation, and food safety innovation for agro-industry careers.",
    "يمزج بين الأحياء الدقيقة والكيمياء الحيوية وتصنيع الأغذية وضمان الجودة والتخمير وسلامة الغذاء للعمل في الصناعات الغذائية.",
    INES_SCI_REQ
  ),
  "ines-plant-biotechnology": make(
    INES_FAC.sci,
    "Covers plant tissue culture, genetics, crop improvement, molecular biology, and sustainable agricultural biotechnology applications.",
    "يغطي زراعة الأنسجة النباتية وعلم الوراثة وتحسين المحاصيل والبيولوجيا الجزيئية وتطبيقات التكنولوجيا الحيوية الزراعية المستدامة.",
    INES_SCI_REQ
  ),
  "ines-land-survey": make(
    INES_FAC.eng,
    "Practical surveying program focused on topography, geodesy, GNSS/GPS, remote sensing, GIS mapping, and cadastral boundary engineering.",
    "برنامج مساحي عملي يركز على الطبوغرافيا والجيوديسيا وتقنيات GNSS/GPS والاستشعار عن بُعد ونظم المعلومات الجغرافية GIS والمساحة العقارية.",
    INES_SCI_REQ
  ),
  "ines-software-engineering": make(
    INES_FAC.sci,
    "Emphasizes practical software design, web and mobile development, databases, testing, DevOps basics, and project-based engineering.",
    "يركز على تصميم البرمجيات العملي وتطوير تطبيقات الويب والجوال وقواعد البيانات والاختبار والهندسة القائمة على المشاريع.",
    INES_SCI_REQ
  ),
  "ines-networking-engineering": make(
    INES_FAC.sci,
    "Trains engineers in network architecture, routing, switching, wireless systems, server administration, and network security troubleshooting.",
    "يدرّب المهندسين على معمارية الشبكات والتوجيه والتبديل والأنظمة اللاسلكية وإدارة الخوادم واستكشاف أعطال أمن الشبكات.",
    INES_SCI_REQ
  ),
  "ines-industrial-information-technology": make(
    INES_FAC.sci,
    "Bridges computing, automation, industrial control systems, sensors/IoT, and enterprise IT infrastructure for manufacturing and engineering sectors.",
    "يربط بين الحوسبة والأتمتة وأنظمة التحكم الصناعي والمستشعرات/إنترنت الأشياء والبنية التحتية الرقمية لقطاعات التصنيع والهندسة.",
    INES_SCI_REQ
  ),
  "ines-land-administration-management": make(
    INES_FAC.sci,
    "Covers land law, cadastre systems, property valuation, land-use planning, GIS mapping, and sustainable urban/rural land governance.",
    "يغطي قوانين الأراضي وأنظمة السجل العقاري وتقييم الممتلكات وتخطيط استخدام الأراضي وخرائط GIS وحوكمة الأراضي.",
    INES_GEN_REQ
  ),
  "ines-international-economics": make(
    INES_FAC.econ,
    "Examines global trade, exchange rates, international finance, regional economic integration, and macroeconomic policy analysis.",
    "يتناول التجارة العالمية وأسعار الصرف والتمويل الدولي والتكامل الاقتصادي الإقليمي وتحليل السياسات الاقتصادية الكلية.",
    INES_GEN_REQ
  ),
  "ines-information-science-library-management": make(
    INES_FAC.sci,
    "Prepares information specialists in cataloging, digital repositories, archives, records governance, and academic or institutional library services.",
    "يؤهل متخصصي المعلومات في الفهرسة والمستودعات الرقمية والأرشيف وحوكمة السجلات وخدمات المكتبات الجامعية والمؤسسية.",
    INES_GEN_REQ
  ),
  "ines-financial-economics": make(
    INES_FAC.econ,
    "Integrates economic analysis with banking, capital markets, monetary policy, corporate finance, and investment risk modeling.",
    "يدمج التحليل الاقتصادي مع العمل المصرفي وأسواق المال والسياسة النقدية والتمويل المؤسسي ونمذجة مخاطر الاستثمار.",
    INES_GEN_REQ
  ),
  "ines-accounting": make(
    INES_FAC.econ,
    "Focuses on financial accounting, auditing, tax compliance, cost analysis, and computerized accounting systems for business and public finance.",
    "يركز على المحاسبة المالية والتدقيق والضرائب وتحليل التكاليف وأنظمة المحاسبة المحوسبة لقطاعات الأعمال والمالية العامة.",
    INES_GEN_REQ
  ),
  "ines-law": make(
    INES_FAC.law,
    "Covers foundational and applied legal studies in constitutional, civil, criminal, administrative, commercial, and international law.",
    "يغطي الدراسات القانونية الأساسية والتطبيقية في القانون الدستوري والمدني والجنائي والإداري والتجاري والدولي.",
    INES_GEN_REQ
  ),
  "ines-english-french-with-education": make(
    INES_FAC.edu,
    "Trains bilingual secondary-school teachers combining English and French linguistics, literature, and communication with modern teaching pedagogy.",
    "يؤهل معلمين ثنائيي اللغة للمرحلة الثانوية بدمج لغويات وأدب الإنجليزية والفرنسية مع طرائق التدريس الحديثة.",
    INES_GEN_REQ
  ),
  "ines-enterprise-management": make(
    INES_FAC.econ,
    "Equips students with practical skills in business planning, SME operations, marketing, leadership, finance, and entrepreneurship.",
    "يزوّد الطالب بمهارات عملية في تخطيط الأعمال وإدارة المشاريع الصغيرة والمتوسطة والتسويق والقيادة والمالية وريادة الأعمال.",
    INES_GEN_REQ
  ),
  "ines-general-nursing": make(
    INES_FAC.health,
    "Clinical nursing program combining medical-surgical care, community health, maternal/child nursing, pharmacology, and supervised hospital placements.",
    "برنامج تمريض سريري يجمع بين الرعاية الباطنية والجراحية وصحة المجتمع وتمريض الأم والطفل وعلم الأدوية والتدريب المستمر بالمستشفيات.",
    INES_SCI_REQ
  ),
  "ines-pharmacy": make(
    INES_FAC.health,
    "Covers pharmacology, pharmaceutics, medicinal chemistry, clinical pharmacy, drug regulation, and patient counseling for pharmaceutical practice.",
    "يغطي علم الأدوية والصيدلانيات والكيمياء الدوائية والصيدلة السريرية وتنظيم الدواء وتقديم المشورة الدوائية للمرضى.",
    INES_SCI_REQ
  ),
  "ines-anaesthesia": make(
    INES_FAC.health,
    "Trains healthcare practitioners in perioperative patient monitoring, anesthesia pharmacology, airway management, critical care, and surgical safety.",
    "يدرّب ممارسي الرعاية الصحية على مراقبة المرضى قبل وأثناء وبعد العمليات، وأدوية التخدير، وإدارة مجرى الهواء، والعناية المركزة.",
    INES_SCI_REQ
  ),

  // === UTB (21) ===
  "utb-hotel-restaurant-management-hrm": make(
    UTB_FAC.acad,
    "Three-year bachelor's degree covering hotel operations, front office, food and beverage management, housekeeping standards, hospitality finance, and guest relations. See confirmation note for per-semester tuition breakdown.",
    "بكالوريوس لمدة 3 سنوات يغطي عمليات الفنادق والمكاتب الأمامية وإدارة الأغذية والمشروبات والتدبير الفندقي ومالية الضيافة وخدمة النزلاء. راجع ملاحظة التأكيد لتفاصيل الرسوم الفصلية.",
    UTB_DEG_REQ
  ),
  "utb-travel-tourism-management-ttm": make(
    UTB_FAC.acad,
    "Three-year bachelor's degree focusing on tour operations, destination development, ecotourism, travel agency management, and tourism marketing. See confirmation note for per-semester tuition breakdown.",
    "بكالوريوس لمدة 3 سنوات يركز على تنظيم الرحلات وتطوير الوجهات والسياحة البيئية وإدارة وكالات السفر والتسويق السياحي. راجع ملاحظة التأكيد لتفاصيل الرسوم الفصلية.",
    UTB_DEG_REQ
  ),
  "utb-transport-logistics-management-tlm": make(
    UTB_FAC.acad,
    "Three-year degree covering freight forwarding, fleet and aviation logistics, customs procedures, warehousing, and supply chain management. See confirmation note for per-semester tuition breakdown.",
    "بكالوريوس لمدة 3 سنوات يغطي شحن البضائع ولوجستيات الأساطيل والطيران والإجراءات الجمركية والمستودعات وإدارة سلاسل الإمداد. راجع ملاحظة التأكيد لتفاصيل الرسوم الفصلية.",
    UTB_DEG_REQ
  ),
  "utb-business-management-bbm": make(
    UTB_FAC.acad,
    "Three-year business degree covering management, accounting, marketing, entrepreneurship, human resources, and business strategy. See confirmation note for per-semester tuition breakdown.",
    "بكالوريوس أعمال لمدة 3 سنوات يغطي الإدارة والمحاسبة والتسويق وريادة الأعمال والموارد البشرية والاستراتيجية المؤسسية. راجع ملاحظة التأكيد لتفاصيل الرسوم الفصلية.",
    UTB_DEG_REQ
  ),
  "utb-community-development-cd": make(
    UTB_FAC.acad,
    "Three-year degree addressing participatory project planning, social mobilization, local governance, monitoring and evaluation, and NGO management. See confirmation note for per-semester tuition breakdown.",
    "بكالوريوس لمدة 3 سنوات يتناول تخطيط المشاريع التشاركية وتعبئة المجتمع والحوكمة المحلية والمتابعة والتقييم وإدارة المنظمات. راجع ملاحظة التأكيد لتفاصيل الرسوم الفصلية.",
    UTB_DEG_REQ
  ),
  "utb-information-technology-bit": make(
    UTB_FAC.acad,
    "Three-year IT degree combining programming, web development, networking, database administration, and applied digital solutions. See confirmation note for per-semester tuition breakdown.",
    "بكالوريوس تقنية معلومات لمدة 3 سنوات يجمع بين البرمجة وتطوير الويب والشبكات وإدارة قواعد البيانات والحلول الرقمية التطبيقية. راجع ملاحظة التأكيد لتفاصيل الرسوم الفصلية.",
    UTB_DEG_REQ
  ),
  "utb-computer-engineering-ce": make(
    UTB_FAC.acad,
    "Three-year degree covering computer hardware, embedded systems, digital electronics, networking, and systems software engineering. See confirmation note for per-semester tuition breakdown.",
    "بكالوريوس لمدة 3 سنوات يغطي عتاد الحاسوب والأنظمة المدمجة والإلكترونيات الرقمية والشبكات وهندسة برمجيات الأنظمة. راجع ملاحظة التأكيد لتفاصيل الرسوم الفصلية.",
    UTB_DEG_REQ
  ),
  "utb-food-beverage-operations-fbo-9m": make(
    UTB_FAC.prof,
    "Extended nine-month intensive practical program preparing students for restaurant, banquet, bar, and hotel food-and-beverage service operations with hands-on kitchen and dining-room training.",
    "برنامج مهني مكثف لمدة 9 أشهر يؤهل المتدربين للعمل في عمليات الأغذية والمشروبات بالمطاعم والفنادق والحفلات مع تدريب عملي مباشر.",
    UTB_SHORT_REQ
  ),
  "utb-front-office-housekeeping-services-fhs-9m": make(
    UTB_FAC.prof,
    "Nine-month combined vocational program covering hotel reception, reservations, guest relations, room-division standards, laundry, and housekeeping supervision.",
    "برنامج مهني مدمج لمدة 9 أشهر يغطي الاستقبال والحجوزات وخدمة النزلاء ومعايير الغرف والتدبير الفندقي والغسيل.",
    UTB_SHORT_REQ
  ),
  "utb-food-production-operations-fo-6m": make(
    UTB_FAC.prof,
    "Six-month culinary training program focused on kitchen hygiene, food preparation methods, menu execution, plating, and safe food production workflows.",
    "برنامج تدريبي مهني لمدة 6 أشهر يركز على سلامة المطبخ وطرق إعداد الطعام وتنفيذ القوائم والتقديم الاحترافي.",
    UTB_SHORT_REQ
  ),
  "utb-beverage-operations-bo-6m": make(
    UTB_FAC.prof,
    "Six-month hands-on program covering beverage preparation, coffee/tea service, mocktails, bar hygiene, inventory control, and responsible hospitality service.",
    "برنامج عملي لمدة 6 أشهر يغطي تحضير المشروبات وخدمة القهوة والشاي والنظافة وضبط المخزون وخدمة الضيافة الاحترافية.",
    UTB_SHORT_REQ
  ),
  "utb-housekeeping-services-hs-6m": make(
    UTB_FAC.prof,
    "Six-month vocational training in hotel room servicing, cleaning chemicals and safety, linen management, public-area upkeep, and inspection standards.",
    "تدريب مهني لمدة 6 أشهر في خدمة الغرف الفندقية وسلامة مواد التنظيف وإدارة المفروشات وصيانة المرافق العامة ومعايير التفتيش.",
    UTB_SHORT_REQ
  ),
  "utb-front-office-services-fs-6m": make(
    UTB_FAC.prof,
    "Six-month training preparing front-desk staff in guest check-in/out, reservation systems, telephone etiquette, billing basics, and complaint handling.",
    "برنامج لمدة 6 أشهر يؤهل موظفي الاستقبال في تسجيل الوصول والمغادرة وأنظمة الحجز وآداب التواصل والفوترة ومعالجة الشكاوى.",
    UTB_SHORT_REQ
  ),
  "utb-food-beverage-operations-fbo-6m": make(
    UTB_FAC.prof,
    "Accelerated six-month practical program focusing on core dining-room service, table setup, order taking, hygiene, and guest hospitality operations.",
    "برنامج عملي مسرّع لمدة 6 أشهر يركز على أساسيات خدمة الطعام وتجهيز الطاولات وأخذ الطلبات والنظافة وخدمة النزلاء.",
    UTB_SHORT_REQ
  ),
  "utb-iata-airport-operations": make(
    UTB_FAC.iata,
    "Six-month IATA-aligned certificate covering terminal management, airside safety, security, baggage handling, and airport stakeholder coordination. Training fee and IATA exam fee are charged separately (see confirmation note).",
    "شهادة معتمدة وفق منهج IATA لمدة 6 أشهر تغطي إدارة المباني وسلامة ساحة الطيران والأمن ومناولة الأمتعة والتنسيق الميداني. رسوم التدريب منفصلة عن رسوم امتحان IATA (راجع ملاحظة التأكيد).",
    UTB_IATA_REQ
  ),
  "utb-iata-air-cabin-crew": make(
    UTB_FAC.iata,
    "Six-month aviation certificate preparing aspiring flight attendants in inflight safety, emergency procedures, first aid, passenger care, and grooming standards. Training fee and IATA exam fee are charged separately (see confirmation note).",
    "شهادة طيران لمدة 6 أشهر تؤهل أطقم الضيافة الجوية في سلامة الرحلات وإجراءات الطوارئ والإسعافات الأولية وخدمة المسافرين. رسوم التدريب منفصلة عن رسوم امتحان IATA (راجع ملاحظة التأكيد).",
    UTB_IATA_REQ
  ),
  "utb-iata-air-cargo-handling": make(
    UTB_FAC.iata,
    "Six-month aviation logistics certificate covering airfreight documentation, airway bills, dangerous goods awareness, loading rules, and cargo security. Training fee and IATA exam fee are charged separately (see confirmation note).",
    "شهادة لوجستيات طيران لمدة 6 أشهر تغطي وثائق الشحن الجوي وبوالص الشحن والمواد الخطرة وقواعد التحميل وأمن البضائع. رسوم التدريب منفصلة عن رسوم امتحان IATA (راجع ملاحظة التأكيد).",
    UTB_IATA_REQ
  ),
  "utb-iata-air-ticketing-fares": make(
    UTB_FAC.iata,
    "Six-month IATA/UFTAA foundation certificate covering travel agency operations, fare calculation, international ticketing, routing rules, and passenger services. Training fee and IATA exam fee are charged separately (see confirmation note).",
    "شهادة تأسيسية IATA/UFTAA لمدة 6 أشهر تغطي أعمال وكالات السفر واحتساب الأسعار وإصدار التذاكر الدولية وقواعد المسارات وخدمة المسافرين. رسوم التدريب منفصلة عن رسوم امتحان IATA (راجع ملاحظة التأكيد).",
    UTB_IATA_REQ
  ),
  "utb-iata-global-distribution-systems-amadeus": make(
    UTB_FAC.iata,
    "Six-month hands-on GDS certificate training travel consultants to search flights, manage reservations, quote fares, and issue tickets using Amadeus. Training fee and IATA exam fee are charged separately (see confirmation note).",
    "شهادة عملية لمدة 6 أشهر في أنظمة التوزيع العالمية (Amadeus) للبحث عن الرحلات وإدارة الحجوزات والتسعير وإصدار التذاكر. رسوم التدريب منفصلة عن رسوم امتحان IATA (راجع ملاحظة التأكيد).",
    UTB_IATA_REQ
  ),
  "utb-iata-aircraft-passenger-handling-amadeus-dcs": make(
    UTB_FAC.iata,
    "Six-month departure-control training covering check-in workflows, boarding, seating, special-assistance passengers, and irregularity handling in Amadeus DCS. Training fee and IATA exam fee are charged separately (see confirmation note).",
    "برنامج لمدة 6 أشهر في أنظمة مراقبة المغادرة (Amadeus DCS) يشمل إنهاء إجراءات السفر والصعود وتخصيص المقاعد وذوي الاحتياجات والحالات الطارئة. رسوم التدريب منفصلة عن رسوم امتحان IATA (راجع ملاحظة التأكيد).",
    UTB_IATA_REQ
  ),
  "utb-iata-ground-operations-management": make(
    UTB_FAC.iata,
    "Six-month certificate addressing airline turnaround coordination, ramp safety, load control basics, ground support equipment, and regulatory compliance. Training fee and IATA exam fee are charged separately (see confirmation note).",
    "شهادة لمدة 6 أشهر تغطي تنسيق تجهيز الطائرات وسلامة الساحة وأساسيات التحكم في الحمولة ومعدات الدعم الأرضي والامتثال التنظيمي. رسوم التدريب منفصلة عن رسوم امتحان IATA (راجع ملاحظة التأكيد).",
    UTB_IATA_REQ
  ),
};
