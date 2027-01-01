// drugs-2.js — الدفعة الثانية (منقّحة بدون تكرار)

if (typeof DRUGS_DB !== "undefined" && Array.isArray(DRUGS_DB)) {
  DRUGS_DB.push(
    // ================== السكري (diabetes) ==================
    {
      nameAr: "ميتفورمين (جلوكوفاج)",
      nameEn: "Metformin",
      category: "diabetes",
      scientificClass: "Biguanide — منظم السكر",
      dosage: "500-2000 ملغ يومياً مع الطعام.",
      notes: "الخط الأول للنوع الثاني؛ يُمنع في القصور الكلوي الشديد.",
      organs: ["endocrine"],
      bestForOrgans: ["endocrine"],
      interactionTags: [],
      keywords: "سكري نوع ثاني جلوكوفاج"
    },

    // ================== الضغط (pressure) ==================
    {
      nameAr: "ليسينوبريل (زيستريل)",
      nameEn: "Lisinopril",
      category: "pressure",
      scientificClass: "مثبط الإنزيم المحول للأنجيوتنسين (ACEi)",
      dosage: "10-40 ملغ مرة واحدة يومياً.",
      notes: "يحمي القلب والكلى؛ قد يسبب سعالاً جافاً ويُمنع أثناء الحمل.",
      organs: ["heart", "urology"],
      bestForOrgans: ["heart"],
      interactionTags: ["ace_inhibitor"],
      keywords: "ضغط قلب كلى زيستريل"
    },

    // ================== النفسية والاكتئاب (psych) ==================
    {
      nameAr: "إسيتالوبرام (سيبرالكس)",
      nameEn: "Escitalopram",
      category: "psych",
      scientificClass: "مثبط استرداد السيروتونين الانتقائي (SSRI)",
      dosage: "10-20 ملغ مرة واحدة يومياً.",
      notes: "يحتاج 2-4 أسابيع للتحسن الكامل؛ يُحذر من إطالة فترة QT بجرعات عالية.",
      organs: ["brain"],
      bestForOrgans: ["brain"],
      interactionTags: ["ssri", "serotonergic", "qt_prolonging"],
      keywords: "اكتئاب قلق هلع سيبرالكس"
    },
    {
      nameAr: "كربونات الليثيوم",
      nameEn: "Lithium Carbonate",
      category: "psych",
      scientificClass: "مثبت مزاج لثنائي القطب",
      dosage: "600-1200 ملغ يومياً مقسمة حسب تركيز الدم.",
      notes: "يتداخل بشدة مع المسكنات (NSAIDs) وأدوية الضغط والمدرات؛ يتطلب متابعة الكلى والغدة الدرقية.",
      organs: ["brain"],
      bestForOrgans: ["brain"],
      interactionTags: ["lithium"],
      keywords: "ثنائي القطب مزاج ليثيوم"
    },

    // ================== التناسلية والجهاز البولي (urology) ==================
    {
      nameAr: "سيلدينافيل (فياجرا)",
      nameEn: "Sildenafil",
      category: "urology",
      scientificClass: "مثبط إنزيم PDE5",
      dosage: "50 ملغ قبل العلاقة بساعة (25-100 ملغ).",
      notes: "تداخل قاتل مع أدوية النيترات القلبية (مثل نيتروجليسرين وإيمدور).",
      organs: ["urology"],
      bestForOrgans: ["urology"],
      interactionTags: ["pde5"],
      keywords: "تناسلية انتصاب فياجرا"
    },
    {
      nameAr: "فلوكونازول (ديفلوكان)",
      nameEn: "Fluconazole",
      category: "urology",
      scientificClass: "مضاد فطريات جهازي (Azole)",
      dosage: "150 ملغ جرعة واحدة لفطريات المهبل، أو 100-200 ملغ يومياً حسب الحالة.",
      notes: "يرفع مستوى الوارفارين وبعض أدوية القلب والمناعة (مثبط إنزيمي).",
      organs: ["urology", "skin"],
      bestForOrgans: ["urology"],
      interactionTags: ["azole", "qt_prolonging", "cyp_inhibitor"],
      keywords: "فطريات مهبل تناسلية ديفلوكان"
    },
    {
      nameAr: "دوكسيسيكلين",
      nameEn: "Doxycycline",
      category: "urology",
      scientificClass: "مضاد حيوي تتراسيكلين",
      dosage: "100 ملغ كل 12 ساعة لمدة 7-14 يوماً.",
      notes: "للكلاميديا والتهابات الإحليل وحب الشباب؛ يؤخذ مع ماء وفير بوضعية الجلوس ويُمنع للحامل.",
      organs: ["urology", "skin", "lung"],
      bestForOrgans: ["urology"],
      interactionTags: ["tetracycline"],
      keywords: "تناسلية كلاميديا حب شباب دوكسيسيكلين"
    },

    // ================== الأدوية الجلدية (derma) ==================
    {
      nameAr: "حمض الفيوسيديك كريم ومرهم (فيوسيدين)",
      nameEn: "Fusidic Acid",
      category: "derma",
      scientificClass: "مضاد حيوي جلدي موضعي",
      dosage: "يدهن 2-3 مرات يومياً لمدة 7 أيام.",
      notes: "للدمامل والتهابات الجلد البكتيرية والجروح السطحية.",
      organs: ["skin"],
      bestForOrgans: ["skin"],
      interactionTags: [],
      keywords: "جلد فيوسيدين بكتيريا جرح دمامل"
    },
    {
      nameAr: "كلوتريمازول كريم (كانستين)",
      nameEn: "Clotrimazole Cream",
      category: "derma",
      scientificClass: "مضاد فطريات موضعي (جلدي / مهبلي)",
      dosage: "يدهن مرتين يومياً لمدة 2-4 أسابيع.",
      notes: "لفطريات الجلد والتينيا وتسلخات الفطريات والفطريات المهبلية الموضعية.",
      organs: ["skin", "urology"],
      bestForOrgans: ["skin"],
      interactionTags: [],
      keywords: "فطريات جلد تينيا كانستين"
    },
    {
      nameAr: "موميتازون كريم (إليكون)",
      nameEn: "Mometasone Topical Cream",
      category: "derma",
      scientificClass: "كورتيزون موضعي متوسط إلى قوي الفعالية",
      dosage: "يدهن مرة واحدة يومياً لمدة 5-14 يوماً.",
      notes: "للإكزيما والصدفية والحساسية الجلدية؛ يُتجنب استخدامه طويلاً على الوجه.",
      organs: ["skin", "immune"],
      bestForOrgans: ["skin"],
      interactionTags: [],
      keywords: "اكزيما صدفية حساسية جلد اليكون"
    },
    {
      nameAr: "هيدروكورتيزون كريم 1%",
      nameEn: "Hydrocortisone Topical Cream",
      category: "derma",
      scientificClass: "كورتيزون موضعي خفيف",
      dosage: "يدهن 1-2 مرة يومياً لمدة قصيرة (5-7 أيام).",
      notes: "آمن نسبياً للوجه والأطفال والتهابات الجلد الخفيفة وحساسية الحفاض.",
      organs: ["skin", "immune"],
      bestForOrgans: ["skin"],
      interactionTags: [],
      keywords: "اكزيما حساسية اطفال وجه جلد هيدروكورتيزون"
    },

    // ================== الأدوية المناعية (immune) ==================
    {
      nameAr: "ميثوتريكسات (Methotrexate)",
      nameEn: "Methotrexate",
      category: "immune",
      scientificClass: "معدّل مناعي (DMARD) ومضاد استقلاب",
      dosage: "7.5-25 ملغ مرة واحدة أسبوعياً فقط (+ حمض الفوليك).",
      notes: "للروماتويد والصدفية؛ احذر من إعطائه يومياً! يتداخل مع المسكنات وممنوع في الحمل.",
      organs: ["immune", "joints", "skin"],
      bestForOrgans: ["immune", "joints"],
      interactionTags: ["methotrexate", "immunosuppressant"],
      keywords: "روماتويد صدفية مناعة ميثوتريكسات"
    },
    {
      nameAr: "ريتوكسيماب (مابثيرا)",
      nameEn: "Rituximab",
      category: "immune",
      scientificClass: "جسم مضاد بيولوجي (Anti-CD20)",
      dosage: "بالتسريب الوريدي حسب البروتوكول العلاجي (للروماتويد أو الذئبة أو الأورام اللمفاوية).",
      notes: "يستهدف الخلايا البائية؛ يتطلب فحص التهاب الكبد الفيروسي B والسل قبل البدء.",
      organs: ["immune", "joints"],
      bestForOrgans: ["immune"],
      interactionTags: ["immunosuppressant"],
      keywords: "بيولوجي مناعة روماتويد ذئبة مابثيرا"
    },
    {
      nameAr: "دوبيلوماب (دوبيكسنت)",
      nameEn: "Dupilumab",
      category: "immune",
      scientificClass: "جسم مضاد بيولوجي (مثبط IL-4 / IL-13)",
      dosage: "600 ملغ جرعة بدئية ثم 300 ملغ تحت الجلد كل أسبوعين.",
      notes: "للإكزيما التأتبية الشديدة والربو اليوزيني والتهاب الجيوب المزمن مع اللحميات.",
      organs: ["immune", "skin", "lung", "ent"],
      bestForOrgans: ["skin", "lung"],
      interactionTags: [],
      keywords: "بيولوجي اكزيما ربو حساسية دوبيكسنت"
    },
    {
      nameAr: "الغلوبولين المناعي الوريدي (IVIG)",
      nameEn: "Intravenous Immunoglobulin (IVIG)",
      category: "immune",
      scientificClass: "أجسام مضادة وريدية مركزة",
      dosage: "0.4 غرام/كغ يومياً لمدة 5 أيام (أو حسب البروتوكول المناعي).",
      notes: "لمتلازمة غيلان باريه ونقص المناعة الأولي ونقص الصفيحات المناعي.",
      organs: ["immune", "brain"],
      bestForOrgans: ["immune", "brain"],
      interactionTags: [],
      keywords: "مناعة غيلان باريه اجسام مضادة مستشفى"
    },

    // ================== الجهاز التنفسي (respiratory) ==================
    {
      nameAr: "أزيثروميسين (زيثروماكس)",
      nameEn: "Azithromycin",
      category: "respiratory",
      scientificClass: "مضاد حيوي ماكرولايد",
      dosage: "500 ملغ مرة واحدة يومياً لمدة 3-5 أيام.",
      notes: "لالتهاب القصبات والرئة والبلعوم؛ يراقب إطالة فترة QT مع بعض أدوية القلب والنفسية.",
      organs: ["lung", "ent"],
      bestForOrgans: ["lung"],
      interactionTags: ["macrolide", "qt_prolonging"],
      keywords: "قصبات رئة سعال زيثروماكس مضاد"
    },

    // ================== المسكنات ومضادات الالتهاب (pain) ==================
    {
      nameAr: "باراسيتامول (بنادول)",
      nameEn: "Paracetamol",
      category: "pain",
      scientificClass: "مسكن ألم وخافض حرارة",
      dosage: "500-1000 ملغ كل 4-6 ساعات (بحد أقصى 4000 ملغ/يوم).",
      notes: "آمن على المعدة وفي الحمل؛ يُحذر من الجرعة الزائدة على الكبد.",
      organs: ["brain", "ent", "joints"],
      bestForOrgans: ["brain"],
      interactionTags: [],
      keywords: "مسكن صداع حرارة بنادول"
    },
    {
      nameAr: "إيبوبروفين (بروفين)",
      nameEn: "Ibuprofen",
      category: "pain",
      scientificClass: "مضاد التهاب غير ستيرويدي (NSAID)",
      dosage: "400-600 ملغ كل 6-8 ساعات بعد الأكل.",
      notes: "تجنبه مع قرحة المعدة والقصور الكلوي والوارفارين والثلث الأخير من الحمل.",
      organs: ["joints", "ent"],
      bestForOrgans: ["joints"],
      interactionTags: ["nsaid"],
      keywords: "مسكن اسنان مفاصل حرارة بروفين"
    },
    {
      nameAr: "ترامادول",
      nameEn: "Tramadol",
      category: "pain",
      scientificClass: "مسكن ألم مركزي",
      dosage: "50-100 ملغ كل 6-8 ساعات بإشراف طبي (الحد الأقصى 400 ملغ/يوم).",
      notes: "يتداخل خطيراً مع مضادات الاكتئاب SSRIs/SNRIs (خطر متلازمة السيروتونين والتشنجات).",
      organs: ["brain", "joints"],
      bestForOrgans: ["joints"],
      interactionTags: ["serotonergic", "cns_depressant", "tramadol", "opioid"],
      keywords: "مسكن قوي ترامادول الم"
    }
  );
}
