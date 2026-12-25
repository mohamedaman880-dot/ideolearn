export interface ReferenceLink {
  labelEn: string;
  labelAr: string;
  url: string;
}

export interface UniversityEnrichment {
  city: string;
  country: string;
  officialWebsiteUrl: string;
  shortDescEn: string;
  shortDescAr: string;
  fullDescEn: string;
  fullDescAr: string;
  facultiesEn: string[];
  facultiesAr: string[];
  generalAdmissionEn: string;
  generalAdmissionAr: string;
  referenceLinks: ReferenceLink[];
}

export const THREE_INTAKES_NOTE = {
  en: "Intakes (3 times per year):\n• January intake — admission opens 1.5 months earlier (mid-November).\n• May (Summer) intake — admission opens 1.5 months earlier (mid-March).\n• September intake — admission opens 1.5 months earlier (mid-July).",
  ar: "مواعيد القبول (3 دفعات سنوياً):\n• دفعة يناير — يُفتح التقديم قبل الموعد بشهر ونصف (منتصف نوفمبر).\n• دفعة مايو (الصيفية) — يُفتح التقديم قبل الموعد بشهر ونصف (منتصف مارس).\n• دفعة سبتمبر — يُفتح التقديم قبل الموعد بشهر ونصف (منتصف يوليو).",
};

const GENERAL_ADMISSION_BASE_EN =
  "General requirements for admission to universities in Rwanda:\n• A valid passport (at least 6 months validity).\n• A passport-size photo with a white background.\n• A secondary school certificate notarized by the Ministry of Foreign Affairs in Sudan and translated into English.\n\nChoose the program you want to view its tuition fees and specific academic requirements so you can immediately check your eligibility.";

const GENERAL_ADMISSION_BASE_AR =
  "المتطلبات العامة للقبول في الجامعات برواندا:\n• جواز سفر سارٍ لمدة لا تقل عن 6 أشهر.\n• صورة شخصية حديثة بخلفية بيضاء.\n• شهادة ثانوية موثّقة من وزارة الخارجية السودانية ومترجمة إلى اللغة الإنجليزية.\n\nاختر التخصص الذي ترغب فيه للاطلاع على الرسوم الدراسية والمتطلبات الأكاديمية الخاصة به ومعرفة مدى استيفائك لشروط القبول.";

const GENERAL_ADMISSION_EN = `${GENERAL_ADMISSION_BASE_EN}\n\n${THREE_INTAKES_NOTE.en}`;

const GENERAL_ADMISSION_AR = `${GENERAL_ADMISSION_BASE_AR}\n\n${THREE_INTAKES_NOTE.ar}`;

export const UR_SINGLE_INTAKE_NOTE = {
  en: "Intake (1 time per year):\n• Admission opens once a year in October.",
  ar: "موعد القبول (دفعة واحدة سنوياً):\n• يُفتح التقديم مرة واحدة فقط في السنة خلال شهر أكتوبر.",
};

const GENERAL_ADMISSION_COMPETITIVE_EN = `${GENERAL_ADMISSION_BASE_EN}\n\n${UR_SINGLE_INTAKE_NOTE.en}`;

const GENERAL_ADMISSION_COMPETITIVE_AR = `${GENERAL_ADMISSION_BASE_AR}\n\n${UR_SINGLE_INTAKE_NOTE.ar}`;

export const UNIVERSITY_ENRICHMENT: Record<string, UniversityEnrichment> = {
  "mount-kigali-university": {
    city: "Kigali",
    country: "Rwanda",
    officialWebsiteUrl: "https://mkur.ac.rw",
    shortDescEn:
      "Accredited private university in Kigali (chartered in 2023, originally founded in 2010) offering career-focused programs in health sciences, IT, business, education, hospitality, and social sciences.",
    shortDescAr:
      "جامعة خاصة معتمدة في كيغالي (حصلت على ميثاقها المستقل عام 2023، وتأسست أصلاً عام 2010) تقدم برامج عملية في العلوم الصحية، وتكنولوجيا المعلومات، والأعمال، والتربية، والضيافة، والعلوم الاجتماعية.",
    fullDescEn:
      "Mount Kigali University (MKUR) began operations in 2010 as a campus of Mount Kenya University and received its independent charter from the Government of Rwanda in April 2023. Located in Kigali, the university serves local and international students across multiple intakes each year.\n\nAcademic delivery spans specialized schools including Nursing & Health Sciences, Business & Economics, Computing, Informatics and Media Studies, Hospitality, Travel and Tourism Management, Education, and Social Sciences. Programs emphasize practical training, laboratories, and career readiness.",
    fullDescAr:
      "انطلقت جامعة ماونت كيغالي (MKUR) عام 2010 كفرع لجامعة ماونت كينيا، ثم حصلت على ميثاقها المستقل واعتمادها الرسمي من حكومة رواندا في أبريل 2023. تقع الجامعة في مدينة كيغالي وتستقبل الطلاب المحليين والدوليين عبر عدة دفعات سنوياً.\n\nتضم الجامعة كليات متخصصة تشمل التمريض والعلوم الصحية، والأعمال والاقتصاد، والحوسبة والمعلوماتية والدراسات الإعلامية، والضيافة والسفر وإدارة السياحة، والتربية، والعلوم الاجتماعية، مع تركيز واضح على التدريب العملي وتأهيل الطلاب لسوق العمل.",
    facultiesEn: [
      "School of Nursing & Health Sciences",
      "School of Business & Economics",
      "School of Computing, Informatics and Media Studies",
      "School of Hospitality, Travel and Tourism Management",
      "School of Education",
      "Social Sciences & Humanities",
    ],
    facultiesAr: [
      "كلية التمريض والعلوم الصحية",
      "كلية الأعمال والاقتصاد",
      "كلية الحوسبة والمعلوماتية والدراسات الإعلامية",
      "كلية الضيافة والسفر وإدارة السياحة",
      "كلية التربية",
      "العلوم الاجتماعية والإنسانية",
    ],
    generalAdmissionEn: GENERAL_ADMISSION_EN,
    generalAdmissionAr: GENERAL_ADMISSION_AR,
    referenceLinks: [],
  },

  "unilak-university": {
    city: "Kigali",
    country: "Rwanda",
    officialWebsiteUrl: "https://unilak.ac.rw",
    shortDescEn:
      "Private accredited university established in 1997 with campuses in Kigali, Rwamagana, and Nyanza, known for law, economics and management, environmental studies, and computing.",
    shortDescAr:
      "جامعة خاصة معتمدة تأسست عام 1997 ولديها فروع في كيغالي ورواماجانا ونيانزا، وتتميز ببرامج الحقوق، والعلوم الاقتصادية والإدارة، والدراسات البيئية، والحوسبة.",
    fullDescEn:
      "The University of Lay Adventists of Kigali (UNILAK) was founded in 1997 and received full government accreditation in 2009. Its main campus is in Kigali, complemented by regional campuses in Rwamagana (Eastern Province) and Nyanza (Southern Province).\n\nUNILAK welcomes a diverse community of Rwandan and international students across faculties including Law, Economic Sciences and Management, Environmental Studies, and Computing and Information Sciences, offering accessible tuition fees and supportive student services.",
    fullDescAr:
      "تأسست جامعة يونيلاك (University of Lay Adventists of Kigali - UNILAK) عام 1997، وحصلت على الاعتماد الحكومي الكامل عام 2009. يقع حرمها الرئيسي في مدينة كيغالي، إضافة إلى فرعين إقليميين في رواماجانا (المحافظة الشرقية) ونيانزا (المحافظة الجنوبية).\n\nتضم الجامعة طلاباً من رواندا ودول مختلفة، وتقدم برامجها عبر كليات الحقوق، والعلوم الاقتصادية والإدارة، والدراسات البيئية، والحوسبة وعلوم المعلومات، مع رسوم دراسية مناسبة ودعم مخصص للطلاب.",
    facultiesEn: [
      "Faculty of Law",
      "Faculty of Economic Sciences and Management",
      "Faculty of Environmental Studies",
      "Faculty of Computing and Information Sciences",
    ],
    facultiesAr: [
      "كلية الحقوق",
      "كلية العلوم الاقتصادية والإدارة",
      "كلية الدراسات البيئية",
      "كلية الحوسبة وعلوم المعلومات",
    ],
    generalAdmissionEn: GENERAL_ADMISSION_EN,
    generalAdmissionAr: GENERAL_ADMISSION_AR,
    referenceLinks: [],
  },

  "kigali-independent-university-ulk": {
    city: "Kigali",
    country: "Rwanda",
    officialWebsiteUrl: "https://ulk.ac.rw",
    shortDescEn:
      "Established in 1996, ULK is one of Rwanda's pioneering private universities with campuses in Kigali (Gisozi) and Gisenyi, plus the technical ULK Polytechnic Institute.",
    shortDescAr:
      "تأسست جامعة كيغالي المستقلة (ULK) عام 1996 وهي من أوائل الجامعات الخاصة في رواندا، ولديها حرمان في كيغالي (غيسوزي) وغيسيني، إلى جانب معهد ULK التقني.",
    fullDescEn:
      "Kigali Independent University (ULK) was founded in 1996 and is recognized and accredited within Rwanda's higher education system. It operates two campuses: the main headquarters in Gisozi, Kigali, and a second campus in Gisenyi (Rubavu District, Western Province). English is the primary language of instruction.\n\nULK offers undergraduate programs through its School of Economics and Business Studies, School of Social Sciences, School of Law, and School of Science and Technology, alongside hands-on technical engineering programs at the ULK Polytechnic Institute (UPI).",
    fullDescAr:
      "تأسست جامعة كيغالي المستقلة (ULK) عام 1996، وهي معتمدة رسمياً ضمن منظومة التعليم العالي في رواندا. تدير الجامعة حرمين جامعيين: الحرم الرئيسي في منطقة غيسوزي بكيغالي، وحرم غيسيني في مقاطعة روبافو بالمحافظة الغربية، وتُدرَّس البرامج باللغة الإنجليزية.\n\nتقدم الجامعة درجات البكالوريوس عبر كلية الاقتصاد ودراسات الأعمال، وكلية العلوم الاجتماعية، وكلية الحقوق، وكلية العلوم والتكنولوجيا، إضافة إلى البرامج الهندسية والتقنية التطبيقية في معهد ULK التقني (UPI).",
    facultiesEn: [
      "School of Economics and Business Studies",
      "School of Social Sciences",
      "School of Law",
      "School of Science and Technology",
      "ULK Polytechnic Institute",
    ],
    facultiesAr: [
      "كلية الاقتصاد ودراسات الأعمال",
      "كلية العلوم الاجتماعية",
      "كلية الحقوق",
      "كلية العلوم والتكنولوجيا",
      "معهد ULK التقني",
    ],
    generalAdmissionEn: GENERAL_ADMISSION_EN,
    generalAdmissionAr: GENERAL_ADMISSION_AR,
    referenceLinks: [],
  },

  "university-of-kigali": {
    city: "Kigali",
    country: "Rwanda",
    officialWebsiteUrl: "https://uok.ac.rw",
    shortDescEn:
      "Accredited private university founded in 2013 with campuses in Kigali (main and Remera) and Musanze, specializing in business, economics, computing, law, and education.",
    shortDescAr:
      "جامعة خاصة معتمدة تأسست عام 2013 ولديها فروع في كيغالي (الرئيسي وريميرا) وموسانزي، وتتخصص في الأعمال والاقتصاد والحوسبة والحقوق والتربية.",
    fullDescEn:
      "The University of Kigali (UoK) began operations in October 2013 and is accredited and chartered by the Government of Rwanda. It operates across its Kigali Main Campus, Remera Campus in Kigali, and Musanze Campus in the Northern Province.\n\nAcademic programs span the School of Business Management and Economics, School of Computing and Information Technology, School of Law, and School of Education, welcoming both local and international students.",
    fullDescAr:
      "بدأت جامعة كيغالي (UoK) أعمالها في أكتوبر 2013، وهي معتمدة بموجب ميثاق رسمي من حكومة رواندا. وتعمل الجامعة عبر حرمها الرئيسي في كيغالي، وحرم ريميرا في كيغالي، وحرم موسانزي في المحافظة الشمالية.\n\nتضم الجامعة كلية إدارة الأعمال والاقتصاد، وكلية الحوسبة وتكنولوجيا المعلومات، وكلية الحقوق، وكلية التربية، وتستقبل الطلاب المحليين والدوليين.",
    facultiesEn: [
      "School of Business Management and Economics",
      "School of Computing and Information Technology",
      "School of Law",
      "School of Education",
    ],
    facultiesAr: [
      "كلية إدارة الأعمال والاقتصاد",
      "كلية الحوسبة وتكنولوجيا المعلومات",
      "كلية الحقوق",
      "كلية التربية",
    ],
    generalAdmissionEn: GENERAL_ADMISSION_EN,
    generalAdmissionAr: GENERAL_ADMISSION_AR,
    referenceLinks: [],
  },

  "ines-ruhengeri-institute": {
    city: "Musanze",
    country: "Rwanda",
    officialWebsiteUrl: "https://www.ines.ac.rw",
    shortDescEn:
      "University of applied sciences founded in 2003 in Musanze, Northern Province, recognized for engineering, architecture, biotechnology, biomedical laboratory, health sciences, and applied economics.",
    shortDescAr:
      "معهد جامعي للعلوم التطبيقية تأسس عام 2003 في مدينة موسانزي بالمحافظة الشمالية، ويشتهر ببرامج الهندسة والعمارة والتكنولوجيا الحيوية والمختبرات الطبية والعلوم الصحية والاقتصاد التطبيقي.",
    fullDescEn:
      "INES-Ruhengeri (Institut d'Enseignement Supérieur de Ruhengeri) was founded in 2003 in Musanze District, Northern Province, Rwanda. Operating as a university of applied sciences, it emphasizes hands-on laboratory work, fieldwork, and practical training.\n\nIts undergraduate portfolio spans Engineering and Technology, Health Sciences, Sciences and Information Technology, Economics, Social Sciences and Management, Law and Public Administration, and Education.",
    fullDescAr:
      "تأسس معهد إينيس روهينجيري (INES-Ruhengeri) عام 2003 في مقاطعة موسانزي بالمحافظة الشمالية في رواندا. ويعمل بنموذج «جامعة العلوم التطبيقية» مع تركيز واضح على المختبرات والتدريب الميداني والعملي.\n\nتشمل كلياته الهندسة والتكنولوجيا، والعلوم الصحية، والعلوم وتكنولوجيا المعلومات، والاقتصاد والعلوم الاجتماعية والإدارة، والحقوق والإدارة العامة، والتربية.",
    facultiesEn: [
      "Faculty of Engineering and Technology",
      "Faculty of Health Sciences",
      "Faculty of Sciences and Information Technology",
      "Faculty of Economics, Social Sciences and Management",
      "Faculty of Law and Public Administration",
      "Faculty of Education",
    ],
    facultiesAr: [
      "كلية الهندسة والتكنولوجيا",
      "كلية العلوم الصحية",
      "كلية العلوم وتكنولوجيا المعلومات",
      "كلية الاقتصاد والعلوم الاجتماعية والإدارة",
      "كلية الحقوق والإدارة العامة",
      "كلية التربية",
    ],
    generalAdmissionEn: GENERAL_ADMISSION_EN,
    generalAdmissionAr: GENERAL_ADMISSION_AR,
    referenceLinks: [],
  },

  "university-of-rwanda": {
    city: "Kigali",
    country: "Rwanda",
    officialWebsiteUrl: "https://www.ur.ac.rw",
    shortDescEn:
      "Rwanda's premier public multi-campus university, formed in 2013 by merging seven public institutions. Headquartered in Kigali (Nyarugenge) with major colleges across Kigali and Huye.",
    shortDescAr:
      "الجامعة الحكومية الرائدة متعددة الفروع في رواندا، تأسست عام 2013 بدمج سبع مؤسسات تعليمية حكومية. يقع مقرها الرئيسي في كيغالي (نياروغنغي) مع كليات رئيسية في كيغالي وهويي.",
    fullDescEn:
      "The University of Rwanda (UR) was established in 2013 by merging seven previously independent public higher learning institutions, with headquarters in Nyarugenge, Kigali.\n\nIts colleges featured in this guide include CASS (Huye Campus — Arts and Social Sciences), CBE (Gikondo Campus, Kigali — Business and Economics), CMHS (Remera Campus, Kigali — Medicine and Health Sciences), and CST (Nyarugenge Campus, Kigali — Science and Technology). English is the primary language of instruction.",
    fullDescAr:
      "تأسست جامعة رواندا الوطنية (UR) عام 2013 نتيجة دمج سبع مؤسسات حكومية للتعليم العالي، ويقع مقرها الرئيسي في منطقة نياروغنغي بالعاصمة كيغالي.\n\nتضم أبرز الكليات المشمولة في هذا الدليل: كلية الآداب والعلوم الاجتماعية (CASS - حرم هويي)، وكلية الأعمال والاقتصاد (CBE - حرم غيكونـدو بكيغالي)، وكلية الطب والعلوم الصحية (CMHS - حرم ريميرا بكيغالي)، وكلية العلوم والتكنولوجيا (CST - حرم نياروغنغي بكيغالي)، وتُدرَّس البرامج باللغة الإنجليزية.",
    facultiesEn: [
      "College of Arts and Social Sciences (CASS)",
      "College of Business and Economics (CBE)",
      "College of Medicine and Health Sciences (CMHS)",
      "College of Science and Technology (CST)",
    ],
    facultiesAr: [
      "كلية الآداب والعلوم الاجتماعية (CASS)",
      "كلية الأعمال والاقتصاد (CBE)",
      "كلية الطب والعلوم الصحية (CMHS)",
      "كلية العلوم والتكنولوجيا (CST)",
    ],
    generalAdmissionEn: GENERAL_ADMISSION_COMPETITIVE_EN,
    generalAdmissionAr: GENERAL_ADMISSION_COMPETITIVE_AR,
    referenceLinks: [],
  },

  "utb-university": {
    city: "Kigali",
    country: "Rwanda",
    officialWebsiteUrl: "https://www.utb.ac.rw",
    shortDescEn:
      "Private specialized university founded in 2006 (formerly RTUC) with campuses in Kigali, Rubavu, and Ruhango, focusing on hospitality, tourism, business, IT, and IATA aviation certificates.",
    shortDescAr:
      "جامعة خاصة متخصصة تأسست عام 2006 (كلية رواندا للسياحة سابقاً) ولديها فروع في كيغالي وروبافو وروهانغو، وتركز على الضيافة والسياحة والأعمال وتكنولوجيا المعلومات وشهادات الطيران الدولية (IATA).",
    fullDescEn:
      "The University of Tourism, Technology and Business Studies (UTB) began operations in 2006 and adopted its current name in 2013. Its main campus is in Kigali, alongside regional campuses in Rubavu (Gisenyi) and Ruhango.\n\nUTB focuses on practical, industry-aligned training across three tracks: Academic undergraduate degrees (hospitality, tourism, transport & logistics, business, community development, IT, and computer engineering), short Professional hospitality programs (6–9 months), and International Aviation Certificates (IATA).",
    fullDescAr:
      "بدأت جامعة السياحة والتكنولوجيا ودراسات الأعمال (UTB) عملها عام 2006 واعتمدت اسمها الحالي عام 2013. يقع مقرها الرئيسي في مدينة كيغالي، إلى جانب فرعين في روبافو (غيسيني) وروهانغو.\n\nتركز الجامعة على التدريب العملي المرتبط بسوق العمل عبر ثلاثة مسارات رئيسية: البرامج الأكاديمية الجامعية، والبرامج المهنية القصيرة في الضيافة (6–9 أشهر)، والشهادات الدولية للطيران (IATA).",
    facultiesEn: [
      "Academic Programs",
      "Professional Programs",
      "International Aviation Certificates",
    ],
    facultiesAr: [
      "البرامج الأكاديمية",
      "البرامج المهنية",
      "الشهادات الدولية للطيران",
    ],
    generalAdmissionEn: GENERAL_ADMISSION_EN,
    generalAdmissionAr: GENERAL_ADMISSION_AR,
    referenceLinks: [],
  },
};

const BASIC_DOCS = {
  en: "Valid passport (at least 6 months validity); passport-size photo with a white background; secondary school certificate notarized by the Ministry of Foreign Affairs in Sudan and translated into English.",
  ar: "جواز سفر سارٍ لمدة لا تقل عن 6 أشهر؛ صورة شخصية حديثة بخلفية بيضاء؛ شهادة ثانوية موثّقة من وزارة الخارجية السودانية ومترجمة إلى اللغة الإنجليزية.",
};

export const REQ_DOCS_BY_UNI: Record<string, { en: string; ar: string }> = {
  "mount-kigali-university": BASIC_DOCS,
  "unilak-university": BASIC_DOCS,
  "kigali-independent-university-ulk": BASIC_DOCS,
  "university-of-kigali": BASIC_DOCS,
  "ines-ruhengeri-institute": BASIC_DOCS,
  "university-of-rwanda": BASIC_DOCS,
  "utb-university": BASIC_DOCS,
};
