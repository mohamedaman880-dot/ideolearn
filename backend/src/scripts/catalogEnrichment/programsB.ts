import type { ProgramMeta } from "./programsA";

const UR_FAC = {
  cass: {
    en: "College of Arts and Social Sciences (CASS)",
    ar: "كلية الآداب والعلوم الاجتماعية (CASS)",
  },
  cbe: {
    en: "College of Business and Economics (CBE)",
    ar: "كلية الأعمال والاقتصاد (CBE)",
  },
  cmhs: {
    en: "College of Medicine and Health Sciences (CMHS)",
    ar: "كلية الطب والعلوم الصحية (CMHS)",
  },
  cst: {
    en: "College of Science and Technology (CST)",
    ar: "كلية العلوم والتكنولوجيا (CST)",
  },
};

const UR_GEN_EN =
  "Requires a recognized secondary school certificate translated into English meeting general university eligibility. Specific academic marks/criteria for this program will be listed here—once you decide, contact an IdeoLearn consultant on WhatsApp to start your admission process.";
const UR_GEN_AR =
  "يتطلب شهادة ثانوية معترف بها ومترجمة إلى اللغة الإنجليزية مستوفية لشروط القبول العامة. ستُعرض هنا الدرجات والمتطلبات الأكاديمية الخاصة بهذا البرنامج—وعندما تقرر ما يناسبك، تواصل مع مستشار ايديو ليرن عبر واتساب لبدء إجراءات القبول.";

const UR_SCI_EN =
  "Requires a recognized secondary school certificate (translated into English) with a relevant science or mathematics background. Specific academic marks/criteria for this program will be listed here—once you decide, contact an IdeoLearn consultant on WhatsApp to start your admission process.";
const UR_SCI_AR =
  "يتطلب شهادة ثانوية معترف بها ومترجمة إلى اللغة الإنجليزية بخلفية علمية أو رياضية ذات صلة. ستُعرض هنا الدرجات والمتطلبات الأكاديمية الخاصة بهذا البرنامج—وعندما تقرر ما يناسبك، تواصل مع مستشار ايديو ليرن عبر واتساب لبدء إجراءات القبول.";

const UR_COMP_EN =
  "Competitive program requiring a strong science-track secondary school certificate translated into English; additional screening may apply. Specific academic marks/criteria will be listed here—once you decide, contact an IdeoLearn consultant on WhatsApp to start your admission process.";
const UR_COMP_AR =
  "برنامج تنافسي يتطلب شهادة ثانوية علمية قوية مترجمة إلى اللغة الإنجليزية، وقد تُطبق إجراءات فرز إضافية. ستُعرض هنا الدرجات والمتطلبات الأكاديمية الخاصة بهذا البرنامج—وعندما تقرر ما يناسبك، تواصل مع مستشار ايديو ليرن عبر واتساب لبدء إجراءات القبول.";

const UR_CASS_REQ = { en: UR_GEN_EN, ar: UR_GEN_AR };
const UR_CBE_REQ = { en: UR_GEN_EN, ar: UR_GEN_AR };
const UR_CMHS_COMPETITIVE_REQ = { en: UR_COMP_EN, ar: UR_COMP_AR };
const UR_CMHS_REQ = { en: UR_SCI_EN, ar: UR_SCI_AR };
const UR_CST_ENG_REQ = { en: UR_SCI_EN, ar: UR_SCI_AR };
const UR_CST_CS_REQ = { en: UR_SCI_EN, ar: UR_SCI_AR };
const UR_CST_SCI_REQ = { en: UR_SCI_EN, ar: UR_SCI_AR };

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

export const PROGRAMS_ENRICHMENT_B: Record<string, ProgramMeta> = {
  // === UR - CASS (15) ===
  "ur-cass-ba-linguistics-literature": make(
    UR_FAC.cass,
    "Explores language structure, applied linguistics, sociolinguistics, and literary analysis across English, African, and world literatures for education, media, and editorial careers.",
    "يدرس بنية اللغة واللغويات التطبيقية والاجتماعية وتحليل الأدب الإنجليزي والأفريقي والعالمي للعمل في التعليم والإعلام والتحرير.",
    UR_CASS_REQ
  ),
  "ur-cass-ba-translation-interpreting": make(
    UR_FAC.cass,
    "Trains multilingual specialists in written translation, consecutive and simultaneous interpreting, terminology, and cross-cultural communication.",
    "يؤهل متخصصين متعددي اللغات في الترجمة التحريرية والترجمة الفورية والتتبعية وإدارة المصطلحات والتواصل بين الثقافات.",
    UR_CASS_REQ
  ),
  "ur-cass-ba-linguistics-literature-musanze-huye": make(
    UR_FAC.cass,
    "Offered across UR's Musanze and Huye campus tracks, combining linguistics theory, academic writing, and comparative literary studies.",
    "يُقدَّم ضمن مساري موسانزي وهويي بجامعة رواندا، جامعاً بين نظريات اللغويات والكتابة الأكاديمية والدراسات الأدبية المقارنة.",
    UR_CASS_REQ
  ),
  "ur-cass-ba-arts-publishing": make(
    UR_FAC.cass,
    "Covers book and digital publishing, editing, typography, intellectual property, and editorial production for publishing houses and cultural institutions.",
    "يغطي النشر الورقي والرقمي والتحرير والإخراج الفني وحقوق الملكية الفكرية وإدارة دور النشر والمؤسسات الثقافية.",
    UR_CASS_REQ
  ),
  "ur-cass-ba-arts-creative-industry": make(
    UR_FAC.cass,
    "Develops creative expression, visual storytelling, design, cultural entrepreneurship, and production management for Rwanda's creative economy.",
    "ينمّي الإبداع البصري والسرد الفني والتصميم وريادة الأعمال الثقافية وإدارة الإنتاج ضمن الصناعات الإبداعية.",
    UR_CASS_REQ
  ),
  "ur-cass-ba-history-heritage-studies": make(
    UR_FAC.cass,
    "Examines Rwandan, African, and world history, archival research, museum curation, and cultural heritage preservation.",
    "يدرس التاريخ الرواندي والأفريقي والعالمي والبحث الأرشيفي وإدارة المتاحف والحفاظ على التراث الثقافي.",
    UR_CASS_REQ
  ),
  "ur-cass-ba-professional-police-studies": make(
    UR_FAC.cass,
    "Specialized academic track integrating policing ethics, law enforcement administration, criminology, human rights, and community safety (confirm eligibility with UR/RNP).",
    "مسار أكاديمي متخصص يدمج أخلاقيات العمل الشرطي وإدارة إنفاذ القانون وعلم الجريمة وحقوق الإنسان وسلامة المجتمع (تُؤكَّد الأهلية مع الجامعة).",
    UR_CASS_REQ
  ),
  "ur-cass-bss-social-military-sciences": make(
    UR_FAC.cass,
    "Interdisciplinary degree combining social sciences, strategic studies, leadership, and defense/security analysis (often linked to Rwanda's military academy cohort—confirm eligibility with UR).",
    "تخصص متعدد المجالات يجمع بين العلوم الاجتماعية والدراسات الاستراتيجية والقيادة وتحليل الأمن والدفاع (تُؤكَّد شروط الأهلية مع الجامعة).",
    UR_CASS_REQ
  ),
  "ur-cass-bss-sociology": make(
    UR_FAC.cass,
    "Analyzes society, social institutions, inequality, qualitative/quantitative research, and policy interventions across African and global contexts.",
    "يحلل المجتمع والمؤسسات الاجتماعية والتفاوت والبحوث الكمية والنوعية وتدخلات السياسات الاجتماعية.",
    UR_CASS_REQ
  ),
  "ur-cass-bss-social-work": make(
    UR_FAC.cass,
    "Prepares frontline social workers in case management, child and family welfare, counseling foundations, community development, and fieldwork placements.",
    "يعدّ الأخصائيين الاجتماعيين في إدارة الحالات ورعاية الأسرة والطفل وأساسيات الإرشاد والتنمية المجتمعية والتدريب الميداني.",
    UR_CASS_REQ
  ),
  "ur-cass-bss-political-science": make(
    UR_FAC.cass,
    "Studies political theory, comparative politics, public institutions, elections, governance, and policy analysis.",
    "يدرس النظرية السياسية والسياسة المقارنة والمؤسسات العامة والانتخابات والحوكمة وتحليل السياسات.",
    UR_CASS_REQ
  ),
  "ur-cass-bss-international-relations": make(
    UR_FAC.cass,
    "Covers diplomacy, international law, foreign policy analysis, regional integration, peacebuilding, and global organizations.",
    "يغطي الدبلوماسية والقانون الدولي وتحليل السياسة الخارجية والتكامل الإقليمي وبناء السلام والمنظمات الدولية.",
    UR_CASS_REQ
  ),
  "ur-cass-bss-development-studies": make(
    UR_FAC.cass,
    "Focuses on socioeconomic transformation, project planning, monitoring and evaluation, poverty analysis, and sustainable development policy.",
    "يركز على التحول الاجتماعي والاقتصادي وتخطيط المشاريع والمتابعة والتقييم وتحليل الفقر وسياسات التنمية المستدامة.",
    UR_CASS_REQ
  ),
  "ur-cass-bss-governance-studies": make(
    UR_FAC.cass,
    "Examines public accountability, decentralization, civic participation, ethics, institutional reform, and local government management.",
    "يدرس المساءلة العامة واللامركزية والمشاركة المدنية والأخلاقيات والإصلاح المؤسسي وإدارة الحكومات المحلية.",
    UR_CASS_REQ
  ),
  "ur-cass-ba-journalism-communication": make(
    UR_FAC.cass,
    "Develops multimedia journalism, newsroom reporting, broadcasting, public relations, digital storytelling, and media law and ethics.",
    "ينمّي مهارات الصحافة متعددة الوسائط والتحرير الإخباري والبث والعلاقات العامة والسرد الرقمي وقانون وأخلاقيات الإعلام.",
    UR_CASS_REQ
  ),

  // === UR - CBE (15) ===
  "ur-cbe-bsc-economics-monetary": make(
    UR_FAC.cbe,
    "Specializes in central banking, monetary policy, financial intermediation, inflation dynamics, and quantitative macroeconomics.",
    "يتخصص في المصارف المركزية والسياسة النقدية والوساطة المالية وديناميكيات التضخم والاقتصاد الكلي الكمي.",
    UR_CBE_REQ
  ),
  "ur-cbe-bsc-economics-international": make(
    UR_FAC.cbe,
    "Focuses on international trade theory, balance of payments, exchange rates, regional trade blocs, and global economic policy.",
    "يركز على نظريات التجارة الدولية وميزان المدفوعات وأسعار الصرف والتكتلات التجارية والسياسات الاقتصادية العالمية.",
    UR_CBE_REQ
  ),
  "ur-cbe-bsc-economics-development": make(
    UR_FAC.cbe,
    "Addresses growth economics, poverty reduction, agricultural and industrial policy, and empirical impact evaluation in developing economies.",
    "يتناول اقتصاديات النمو والحد من الفقر والسياسات الزراعية والصناعية وتقييم الأثر في الاقتصادات النامية.",
    UR_CBE_REQ
  ),
  "ur-cbe-bsc-applied-statistics-actuarial": make(
    UR_FAC.cbe,
    "Combines probability, statistical inference, financial mathematics, survival models, and risk pricing for insurance and pension industries.",
    "يجمع بين الاحتمالات والاستدلال الإحصائي والرياضيات المالية ونماذج المخاطر للعمل في قطاع التأمين والمعاشات.",
    UR_CBE_REQ
  ),
  "ur-cbe-bsc-applied-statistics-demography": make(
    UR_FAC.cbe,
    "Trains quantitative specialists in population dynamics, fertility/mortality modeling, census design, and demographic policy planning.",
    "يدرّب متخصصين كميين في الديناميكيات السكانية ونماذج المواليد والوفيات وتصميم التعدادات وتخطيط السياسات السكانية.",
    UR_CBE_REQ
  ),
  "ur-cbe-bsc-applied-statistics-economic-statistics": make(
    UR_FAC.cbe,
    "Applies econometrics, time-series analysis, national accounts, and official survey design to support ministries, banks, and research agencies.",
    "يطبق الاقتصاد القياسي وتحليل السلاسل الزمنية والحسابات القومية وتصميم المسوحات لدعم الوزارات والبنوك ومراكز البحوث.",
    UR_CBE_REQ
  ),
  "ur-cbe-bba-finance": make(
    UR_FAC.cbe,
    "Prepares finance graduates in corporate finance, capital budgeting, portfolio management, financial markets, and valuation.",
    "يؤهل خريجي المالية في التمويل المؤسسي والموازنة الرأسمالية وإدارة المحافظ وأسواق المال والتقييم المالي.",
    UR_CBE_REQ
  ),
  "ur-cbe-bba-banking": make(
    UR_FAC.cbe,
    "Focuses on commercial banking operations, credit analysis, bank regulation, treasury management, and financial inclusion.",
    "يركز على عمليات البنوك التجارية وتحليل الائتمان والتنظيم المصرفي وإدارة الخزينة والشمول المالي.",
    UR_CBE_REQ
  ),
  "ur-cbe-bba-insurance": make(
    UR_FAC.cbe,
    "Covers underwriting, claims management, reinsurance, risk management, and insurance regulations for financial-services careers.",
    "يغطي الاكتتاب وإدارة المطالبات وإعادة التأمين وإدارة المخاطر وتشريعات التأمين في قطاع الخدمات المالية.",
    UR_CBE_REQ
  ),
  "ur-cbe-bba-marketing": make(
    UR_FAC.cbe,
    "Equips students with marketing strategy, market research, digital branding, sales force management, and customer-value creation.",
    "يزوّد الطلاب باستراتيجيات التسويق وبحوث السوق والعلامة الرقمية وإدارة المبيعات وبناء قيمة العملاء.",
    UR_CBE_REQ
  ),
  "ur-cbe-bba-human-resource-management": make(
    UR_FAC.cbe,
    "Develops HR competencies in recruitment, training, employee relations, compensation, labor law, and organizational performance.",
    "ينمّي كفاءات الموارد البشرية في التوظيف والتدريب وعلاقات الموظفين والتعويضات وقانون العمل والأداء المؤسسي.",
    UR_CBE_REQ
  ),
  "ur-cbe-bsc-accounting": make(
    UR_FAC.cbe,
    "Provides rigorous training in financial reporting, auditing, taxation, management accounting, and professional accounting standards (IFRS).",
    "يوفر تأهيلاً رصيناً في التقارير المالية والتدقيق والضرائب والمحاسبة الإدارية والمعايير الدولية لإعداد التقارير المالية (IFRS).",
    UR_CBE_REQ
  ),
  "ur-cbe-bsc-business-information-technology": make(
    UR_FAC.cbe,
    "Integrates business administration with enterprise software, database management, systems analysis, e-commerce, and digital transformation.",
    "يدمج إدارة الأعمال مع البرمجيات المؤسسية وإدارة قواعد البيانات وتحليل الأنظمة والتجارة الإلكترونية والتحول الرقمي.",
    UR_CBE_REQ
  ),
  "ur-cbe-bsc-procurement-supply-chain": make(
    UR_FAC.cbe,
    "Covers public and private procurement, vendor management, warehousing, inventory optimization, and end-to-end supply chain operations.",
    "يغطي المشتريات العامة والخاصة وإدارة الموردين والمستودعات وتحسين المخزون وعمليات سلاسل الإمداد الكاملة.",
    UR_CBE_REQ
  ),
  "ur-cbe-bsc-transport-management": make(
    UR_FAC.cbe,
    "Focuses on multimodal transport systems, freight economics, fleet planning, logistics hubs, and transport policy and safety.",
    "يركز على أنظمة النقل متعدد الوسائط واقتصاديات الشحن وتخطيط الأساطيل ومراكز اللوجستيات وسياسات النقل والسلامة.",
    UR_CBE_REQ
  ),

  // === UR - CMHS (15) ===
  "ur-cmhs-bachelor-medicine-surgery": make(
    UR_FAC.cmhs,
    "Five-year medical program (MBChB) combining foundational biomedical sciences with progressive hospital rotations across internal medicine, surgery, pediatrics, and obstetrics/gynecology.",
    "برنامج طب وجراحة لمدة 5 سنوات يجمع بين العلوم الطبية الأساسية والتدريب السريري المتدرج في الباطنية والجراحة والأطفال والنساء والتوليد.",
    UR_CMHS_COMPETITIVE_REQ
  ),
  "ur-cmhs-bachelor-dental-surgery": make(
    UR_FAC.cmhs,
    "Five-year dental program (DDS/BDS) training clinicians in oral anatomy, restorative dentistry, oral surgery, orthodontics basics, and community oral health.",
    "برنامج طب وجراحة الأسنان لمدة 5 سنوات يؤهل الأطباء في تشريح الفم والعلاج التحفظي وجراحة الفم وأساسيات التقويم وصحة الفم المجتمعية.",
    UR_CMHS_COMPETITIVE_REQ
  ),
  "ur-cmhs-bsc-pharmacy": make(
    UR_FAC.cmhs,
    "Covers pharmaceutics, pharmacology, clinical pharmacy, pharmacognosy, drug quality assurance, and hospital/community pharmacy practice.",
    "يغطي الصيدلانيات وعلم الأدوية والصيدلة السريرية والعقاقير وضمان جودة الدواء وممارسة صيدلة المستشفيات والمجتمع.",
    UR_CMHS_COMPETITIVE_REQ
  ),
  "ur-cmhs-bsc-dental-therapy": make(
    UR_FAC.cmhs,
    "Prepares oral health practitioners in preventive dentistry, dental screening, scaling, basic restorative care, and school/community oral health education.",
    "يؤهل ممارسي صحة الفم في طب الأسنان الوقائي والفحص والتنظيف والعلاج الأساسي والتثقيف بصحة الفم في المدارس والمجتمع.",
    UR_CMHS_REQ
  ),
  "ur-cmhs-bsc-nursing": make(
    UR_FAC.cmhs,
    "Trains registered nurses in clinical assessment, medical-surgical care, maternal/child health, mental health, and community nursing. Note: duration ranges 2–4 years depending on direct vs upgrading track (see confirmation note).",
    "يؤهل الممرضين في التقييم السريري والرعاية الباطنية والجراحية وصحة الأم والطفل والصحة النفسية وتمريض المجتمع. تتراوح المدة بين 2–4 سنوات حسب مسار القبول المباشر أو الترقية (راجع ملاحظة التأكيد).",
    UR_CMHS_REQ
  ),
  "ur-cmhs-bsc-midwifery": make(
    UR_FAC.cmhs,
    "Equips midwives with evidence-based competencies in antenatal care, normal and complicated deliveries, neonatal resuscitation, and reproductive health.",
    "يزوّد القابلات بكفاءات مبنية على الأدلة في رعاية الحوامل والولادة الطبيعية والحرجة وإنعاش حديثي الولادة والصحة الإنجابية.",
    UR_CMHS_REQ
  ),
  "ur-cmhs-bsc-anaesthesia": make(
    UR_FAC.cmhs,
    "Trains anesthesia professionals in perioperative care, airway management, monitoring, pain control, pharmacology, and intensive-care support.",
    "يدرّب أخصائيي التخدير على الرعاية المحيطة بالجراحة وإدارة مجرى الهواء والمراقبة والتحكم بالألم ودعم العناية المركزة.",
    UR_CMHS_REQ
  ),
  "ur-cmhs-bsc-clinical-medicine-comm-health": make(
    UR_FAC.cmhs,
    "Combines clinical diagnosis and primary medical care with epidemiology, health promotion, and community-based disease prevention.",
    "يجمع بين التشخيص السريري والرعاية الأولية مع الوبائيات وتعزيز الصحة والوقاية من الأمراض على مستوى المجتمع.",
    UR_CMHS_REQ
  ),
  "ur-cmhs-bsc-medical-imaging-sciences": make(
    UR_FAC.cmhs,
    "Prepares radiographers and imaging specialists in X-ray, ultrasound, CT, MRI principles, radiation protection, and diagnostic image quality.",
    "يؤهل أخصائيي الأشعة والتصوير الطبي في الأشعة السينية والموجات فوق الصوتية والمقطعية والرنين المغناطيسي والحماية الإشعاعية.",
    UR_CMHS_REQ
  ),
  "ur-cmhs-bsc-biomedical-laboratory-sciences": make(
    UR_FAC.cmhs,
    "Trains diagnostic laboratory scientists in clinical chemistry, hematology, microbiology, molecular diagnostics, immunology, and laboratory management.",
    "يدرّب علماء المختبرات الطبية في الكيمياء السريرية وأمراض الدم والأحياء الدقيقة والتشخيص الجزيئي والمناعة وإدارة المختبرات.",
    UR_CMHS_REQ
  ),
  "ur-cmhs-bsc-occupational-therapy": make(
    UR_FAC.cmhs,
    "Focuses on enabling patients with physical, cognitive, or developmental conditions to regain independence in daily living, work, and community participation.",
    "يركز على تمكين المرضى ذوي الحالات الجسدية أو الإدراكية أو النمائية من استعادة استقلاليتهم في الحياة اليومية والعمل والمجتمع.",
    UR_CMHS_REQ
  ),
  "ur-cmhs-bsc-physiotherapy": make(
    UR_FAC.cmhs,
    "Covers musculoskeletal, neurological, cardiopulmonary, and pediatric rehabilitation through therapeutic exercise, manual therapy, and clinical placements.",
    "يغطي التأهيل العضلي الهيكلي والعصبي والقلبي التنفسي وتأهيل الأطفال عبر التمارين العلاجية والعلاج اليدوي والتدريب السريري.",
    UR_CMHS_REQ
  ),
  "ur-cmhs-bsc-environmental-health-sciences": make(
    UR_FAC.cmhs,
    "Examines water and sanitation safety, occupational health, food hygiene, vector control, pollution monitoring, and public-health legislation.",
    "يتناول سلامة المياه والصرف الصحي والصحة المهنية وسلامة الغذاء ومكافحة النواقل ورصد التلوث وتشريعات الصحة العامة.",
    UR_CMHS_REQ
  ),
  "ur-cmhs-bsc-human-nutrition-dietetics": make(
    UR_FAC.cmhs,
    "Trains nutritionists and dietitians in clinical nutrition therapy, maternal/child nutrition, public health nutrition programs, and food science.",
    "يؤهل أخصائيي التغذية والحميات في التغذية العلاجية وتغذية الأم والطفل وبرامج التغذية المجتمعية وعلوم الغذاء.",
    UR_CMHS_REQ
  ),
  "ur-cmhs-bsc-clinical-psychology": make(
    UR_FAC.cmhs,
    "Prepares mental-health practitioners in psychological assessment, psychopathology, trauma-informed therapy, psychotherapy models, and clinical supervision.",
    "يعدّ ممارسي الصحة النفسية في التقييم النفسي وعلم الأمراض النفسية والعلاج النفسي والتدخل في الصدمات والإشراف السريري.",
    UR_CMHS_REQ
  ),

  // === UR - CST (29) ===
  "ur-cst-bachelor-architecture": make(
    UR_FAC.cst,
    "Five-year studio-based architecture degree uniting architectural design, urbanism, structural systems, climate-responsive building, and professional practice.",
    "برنامج بكالوريوس عمارة لمدة 5 سنوات يدمج استوديوهات التصميم المعماري والعمران والأنظمة الإنشائية والبناء الملائم للمناخ والممارسة المهنية.",
    UR_CST_ENG_REQ
  ),
  "ur-cst-bsc-quantity-surveying": make(
    UR_FAC.cst,
    "Trains construction cost consultants in measurement, tendering, bills of quantities, contract administration, procurement, and project economics.",
    "يؤهل مهندسي حساب الكميات والتكاليف في القياس والمناقصات وجداول الكميات وإدارة العقود والمشتريات واقتصاديات المشاريع.",
    UR_CST_ENG_REQ
  ),
  "ur-cst-bsc-estate-management-valuation": make(
    UR_FAC.cst,
    "Covers property valuation, real estate economics, land law, facilities management, investment appraisal, and housing policy.",
    "يغطي تقييم العقارات واقتصاديات السوق العقاري وقوانين الأراضي وإدارة المرافق وتقييم الاستثمار وسياسات الإسكان.",
    UR_CST_ENG_REQ
  ),
  "ur-cst-bsc-geography-environmental-planning": make(
    UR_FAC.cst,
    "Applies GIS, remote sensing, climatology, and environmental impact assessment to land stewardship and sustainable environmental planning.",
    "يطبق نظم المعلومات الجغرافية والاستشعار عن بُعد وعلم المناخ وتقييم الأثر البيئي في التخطيط البيئي المستدام.",
    UR_CST_SCI_REQ
  ),
  "ur-cst-bsc-geography-urban-regional-planning": make(
    UR_FAC.cst,
    "Focuses on spatial planning, urban design, transport corridors, housing development, and GIS-supported regional growth strategies.",
    "يركز على التخطيط المكاني والتصميم الحضري ومحاور النقل وتطوير الإسكان واستراتيجيات التنمية الإقليمية بدعم GIS.",
    UR_CST_SCI_REQ
  ),
  "ur-cst-civil-engineering": make(
    UR_FAC.cst,
    "Covers structural engineering, hydraulics, geotechnics, materials, construction engineering, and infrastructure design for public and private works.",
    "يغطي الهندسة الإنشائية والهيدروليك والجيوتقنية والمواد وهندسة التشييد وتصميم مشاريع البنية التحتية.",
    UR_CST_ENG_REQ
  ),
  "ur-cst-transportation-engineering": make(
    UR_FAC.cst,
    "Specializes in highway design, traffic engineering, pavement materials, transit systems, road safety, and transport infrastructure planning.",
    "يتخصص في تصميم الطرق وهندسة المرور ومواد الرصف وأنظمة النقل الجماعي والسلامة المرورية وتخطيط البنية التحتية.",
    UR_CST_ENG_REQ
  ),
  "ur-cst-surveying-geomatics-engineering": make(
    UR_FAC.cst,
    "Integrates geodesy, GNSS positioning, photogrammetry, satellite remote sensing, GIS, and engineering/cadastral surveying.",
    "يدمج الجيوديسيا وتحديد المواقع GNSS والمسح التصويري والاستشعار عن بُعد ونظم GIS والمساحة الهندسية والعقارية.",
    UR_CST_ENG_REQ
  ),
  "ur-cst-mechanical-engineering-production": make(
    UR_FAC.cst,
    "Focuses on manufacturing processes, CAD/CAM, industrial automation, machine design, production planning, and quality control.",
    "يركز على عمليات التصنيع وتقنيات CAD/CAM والأتمتة الصناعية وتصميم الآلات وتخطيط الإنتاج وضبط الجودة.",
    UR_CST_ENG_REQ
  ),
  "ur-cst-mechanical-engineering-plant": make(
    UR_FAC.cst,
    "Trains engineers in industrial plant maintenance, thermodynamics, power machinery, HVAC, reliability engineering, and factory operations.",
    "يؤهل المهندسين في صيانة المصانع والديناميكا الحرارية وآلات الطاقة والتكييف وهندسة الموثوقية وتشغيل المنشآت.",
    UR_CST_ENG_REQ
  ),
  "ur-cst-energy-engineering": make(
    UR_FAC.cst,
    "Addresses renewable energy (solar, hydro, wind, bioenergy), thermal systems, energy efficiency, grid integration, and energy policy.",
    "يتناول الطاقة المتجددة (الشمسية والمائية والرياح والحيوية) والأنظمة الحرارية وكفاءة الطاقة ودمج الشبكات وسياسات الطاقة.",
    UR_CST_ENG_REQ
  ),
  "ur-cst-electrical-power-engineering": make(
    UR_FAC.cst,
    "Covers power generation, high-voltage transmission, distribution networks, electrical machines, protection systems, and power electronics.",
    "يغطي توليد الطاقة والنقل عالي الجهد وشبكات التوزيع والآلات الكهربائية وأنظمة الحماية وإلكترونيات القدرة.",
    UR_CST_ENG_REQ
  ),
  "ur-cst-electronics-telecommunication-eng": make(
    UR_FAC.cst,
    "Focuses on electronic circuits, signal processing, wireless and optical networks, RF engineering, embedded hardware, and telecom systems.",
    "يركز على الدوائر الإلكترونية ومعالجة الإشارات والشبكات اللاسلكية والضوئية والترددات الراديوية والأنظمة المدمجة والاتصالات.",
    UR_CST_ENG_REQ
  ),
  "ur-cst-bsc-physics-atmospheric-climate": make(
    UR_FAC.cst,
    "Studies atmospheric physics, meteorology, climate modeling, weather observation, and environmental monitoring for climate-resilient planning.",
    "يدرس فيزياء الغلاف الجوي والأرصاد الجوية ونمذجة المناخ والرصد الجوي والمراقبة البيئية.",
    UR_CST_SCI_REQ
  ),
  "ur-cst-bsc-physics-material-science": make(
    UR_FAC.cst,
    "Explores solid-state physics, nanomaterials, semiconductors, ceramics, polymers, and material characterization for research and industry.",
    "يستكشف فيزياء الحالة الصلبة والمواد النانوية وأشباه الموصلات والسيراميك والبوليمرات وتوصيف المواد للبحث والصناعة.",
    UR_CST_SCI_REQ
  ),
  "ur-cst-bsc-mathematics-applied": make(
    UR_FAC.cst,
    "Develops rigorous skills in differential equations, numerical analysis, optimization, mathematical modeling, and scientific computing.",
    "ينمّي مهارات متينة في المعادلات التفاضلية والتحليل العددي والأمثلية والنمذجة الرياضية والحوسبة العلمية.",
    UR_CST_SCI_REQ
  ),
  "ur-cst-bsc-mathematics-statistics": make(
    UR_FAC.cst,
    "Covers probability theory, statistical inference, regression, stochastic processes, and computational data analysis across science and industry.",
    "يغطي نظرية الاحتمالات والاستدلال الإحصائي والانحدار والعمليات العشوائية وتحليل البيانات الحسابي في العلوم والصناعة.",
    UR_CST_SCI_REQ
  ),
  "ur-cst-bsc-biology-biochemistry": make(
    UR_FAC.cst,
    "Examines biomolecules, enzymology, metabolism, cell signaling, and molecular laboratory methods relevant to health, biotech, and research.",
    "يدرس الجزيئات الحيوية والإنزيمات والأيض وإشارات الخلايا وأساليب المختبر الجزيئي للصحة والتقنية الحيوية والبحث العلمي.",
    UR_CST_SCI_REQ
  ),
  "ur-cst-bsc-biology-biotechnology": make(
    UR_FAC.cst,
    "Focuses on genetic engineering, molecular biology, microbial applications, bioinformatics basics, and industrial/agricultural biotechnology.",
    "يركز على الهندسة الوراثية والبيولوجيا الجزيئية والتطبيقات الميكروبية وأساسيات المعلوماتية الحيوية والتقنية الحيوية الصناعية والزراعية.",
    UR_CST_SCI_REQ
  ),
  "ur-cst-bsc-biology-botany-conservation": make(
    UR_FAC.cst,
    "Studies plant biology, ecology, taxonomy, biodiversity monitoring, and conservation strategies for ecosystems and protected areas.",
    "يدرس بيولوجيا النبات والبيئة والتصنيف ورصد التنوع البيولوجي واستراتيجيات صون النظم البيئية والمحميات.",
    UR_CST_SCI_REQ
  ),
  "ur-cst-bsc-biology-zoology": make(
    UR_FAC.cst,
    "Covers animal physiology, ecology, evolution, wildlife biology, parasitology, and biodiversity conservation fieldwork.",
    "يغطي فسيولوجيا الحيوان والبيئة والتطور وبيولوجيا الحياة البرية والطفيليات والعمل الميداني لحفظ التنوع الحيوي.",
    UR_CST_SCI_REQ
  ),
  "ur-cst-bsc-chemistry-bio-organic": make(
    UR_FAC.cst,
    "Combines organic synthesis, natural-products chemistry, bio-organic mechanisms, and spectroscopy for pharmaceutical and chemical research.",
    "يجمع بين التخليق العضوي وكيمياء المنتجات الطبيعية والآليات الحيوية العضوية والتحليل الطيفي للأبحاث الدوائية والكيميائية.",
    UR_CST_SCI_REQ
  ),
  "ur-cst-bsc-chemistry-environmental": make(
    UR_FAC.cst,
    "Addresses analytical chemistry, water/air/soil pollution monitoring, toxicology, waste remediation, and environmental compliance.",
    "يتناول الكيمياء التحليلية ورصد تلوث المياه والهواء والتربة وعلم السموم ومعالجة النفايات والامتثال البيئي.",
    UR_CST_SCI_REQ
  ),
  "ur-cst-bsc-information-technology": make(
    UR_FAC.cst,
    "Practical computing degree spanning networking, web engineering, systems administration, databases, cloud deployment, and IT security.",
    "درجة حوسبة عملية تغطي الشبكات وهندسة الويب وإدارة الأنظمة وقواعد البيانات والنشر السحابي وأمن المعلومات.",
    UR_CST_CS_REQ
  ),
  "ur-cst-bsc-computer-science": make(
    UR_FAC.cst,
    "Core computing program in algorithms, software engineering, artificial intelligence, operating systems, computer architecture, and data structures.",
    "برنامج حوسبة أساسي في الخوارزميات وهندسة البرمجيات والذكاء الاصطناعي وأنظمة التشغيل ومعمارية الحاسوب وهياكل البيانات.",
    UR_CST_CS_REQ
  ),
  "ur-cst-bsc-computer-engineering": make(
    UR_FAC.cst,
    "Unites hardware engineering, digital logic, embedded microcontrollers, computer architecture, networking, and low-level systems software.",
    "يوحّد هندسة العتاد والمنطق الرقمي والمتحكمات المدمجة ومعمارية الحاسوب والشبكات وبرمجيات الأنظمة.",
    UR_CST_CS_REQ
  ),
  "ur-cst-bsc-information-systems": make(
    UR_FAC.cst,
    "Connects software engineering, database design, enterprise architecture, and business analysis to deliver reliable organizational information systems.",
    "يربط هندسة البرمجيات وتصميم قواعد البيانات والمعمارية المؤسسية وتحليل الأعمال لبناء أنظمة معلومات موثوقة.",
    UR_CST_CS_REQ
  ),
  "ur-cst-bsc-mining-engineering": make(
    UR_FAC.cst,
    "Covers mineral extraction, mine planning, rock mechanics, drilling and blasting, ore processing, mine safety, and responsible resource development.",
    "يغطي استخراج المعادن وتخطيط المناجم وميكانيكا الصخور والحفر والتفجير ومعالجة الخامات وسلامة التعدين والتطوير المسؤول للموارد.",
    UR_CST_ENG_REQ
  ),
  "ur-cst-bsc-applied-geology": make(
    UR_FAC.cst,
    "Trains geologists in mineralogy, structural geology, hydrogeology, geological mapping, mineral exploration, and geotechnical site investigation.",
    "يؤهل الجيولوجيين في علم المعادن والجيولوجيا البنيوية والهيدروجيولوجيا والخرائط الجيولوجية واستكشاف المعادن والتحقيق الجيوتقني.",
    UR_CST_SCI_REQ
  ),
};
