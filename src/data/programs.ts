import { Program } from "@/types";

export const programCategories = [
  { id: "all", label: { ml: "എല്ലാ പദ്ധതികളും", en: "All Programs" } },
  { id: "spiritual", label: { ml: "ആത്മീയ പരിപാടികൾ", en: "Spiritual Programs" } },
  { id: "knowledge", label: { ml: "വിജ്ഞാന മത്സരങ്ങൾ", en: "Knowledge Competitions" } },
  { id: "medical", label: { ml: "മെഡിക്കൽ ക്യാമ്പ്", en: "Medical Camps" } },
  { id: "pilgrimage", label: { ml: "തീർത്ഥ യാത്രകൾ", en: "Pilgrimages" } },
];

export const programsData: Program[] = [
  {
    id: "prog-1",
    slug: "vedic-yagas-spiritual",
    title: {
      ml: "വൈദിക യാഗങ്ങളും ആത്മീയ സംഗമങ്ങളും",
      en: "Sacred Vedic Yagas & Spiritual Conclaves",
    },
    category: "spiritual",
    categoryLabel: {
      ml: "ആത്മീയ പരിപാടികൾ",
      en: "Spiritual Programs",
    },
    shortDescription: {
      ml: "2024-ൽ നടന്ന ശ്രീസൂക്ത യോഗവും 2026-ൽ നടന്ന പഞ്ചമഹായാഗവും ഉൾപ്പെടെയുള്ള ആത്മീയ യജ്ഞ സംരംഭങ്ങൾ.",
      en: "Historic Vedic conclaves and spiritual yagas including Sree Sooktha Yogam (2024) and Panchamahayagam (2026).",
    },
    fullDescription: {
      ml: "കൃഷ്ണായനം സ്പിരിച്വൽ ആന്റ് ചാരിറ്റി ഓർഗനൈസേഷന്റെ ആഭിമുഖ്യത്തിൽ ലോകശാന്തിക്കും സമൂഹ ക്ഷേമത്തിനുമായി വിവിധ കാലഘട്ടങ്ങളിൽ മഹാ വൈദിക യജ്ഞങ്ങൾ സംഘടിപ്പിച്ചു വരുന്നു. 2024-ൽ ഭക്തിനിർഭരമായി നടന്ന ശ്രീസൂക്ത യോഗവും 2026-ൽ നടന്ന പഞ്ചമഹായാഗവും കൃഷ്ണായനത്തിന്റെ ആത്മീയ യാത്രയിലെ നാഴികക്കല്ലുകളാണ്.",
      en: "Under the auspices of Krishnayanam Spiritual and Charity Organisation, sacred Vedic yagas and spiritual gatherings are conducted for universal peace and well-being. Landmark conclaves include the Sree Sooktha Yogam held in 2024 and the Panchamahayagam conducted in 2026.",
    },
    featuredImage: "https://images.unsplash.com/photo-1608755728617-aefab37d2edd?auto=format&fit=crop&w=1200&q=80",
    galleryImages: [
      "https://images.unsplash.com/photo-1608755728617-aefab37d2edd?auto=format&fit=crop&w=800&q=80",
      "https://images.unsplash.com/photo-1545239351-ef35f43d514b?auto=format&fit=crop&w=800&q=80",
      "https://images.unsplash.com/photo-1514222134-b57cbb8ce073?auto=format&fit=crop&w=800&q=80",
    ],
    objectives: {
      ml: [
        "സനാതന വൈദിക സംസ്കാരത്തിന്റെയും പാരമ്പര്യത്തിന്റെയും സംരക്ഷണം",
        "പ്രകൃതി സംരക്ഷണത്തിനും ആഗോള ശാന്തിക്കും വേണ്ടിയുള്ള സമർപ്പണം",
        "ഭക്തജനങ്ങൾക്ക് ആത്മീയ ഉണർവും മനശ്ശാന്തിയും പകരുക",
      ],
      en: [
        "Preservation of eternal Vedic rituals and authentic spiritual traditions",
        "Sacred offerings dedicated to environmental harmony and universal peace",
        "Awakening spiritual clarity and community harmony among devotees",
      ],
    },
    keyHighlights: {
      ml: [
        "ശ്രീസൂക്ത യോഗം (2024)",
        "പഞ്ചമഹായാഗം (2026)",
        "സത്സംഗങ്ങളും ഭജന പരിപാടികളും",
      ],
      en: [
        "Sree Sooktha Yogam conducted in 2024",
        "Panchamahayagam conducted in 2026",
        "Community satsangs and collective devotional chanting",
      ],
    },
  },
  {
    id: "prog-3",
    slug: "krishnayanam-quest-knowledge",
    title: {
      ml: "കൃഷ്ണായനം നോളജ് ക്വസ്റ്റ് 2026",
      en: "Krishnayanam Knowledge Quest 2026",
    },
    category: "knowledge",
    categoryLabel: {
      ml: "വിജ്ഞാന മത്സരങ്ങൾ",
      en: "Knowledge Competitions",
    },
    shortDescription: {
      ml: "₹3 ലക്ഷത്തിലധികം ക്യാഷ് പ്രൈസ് നേടാനുള്ള അവസരം! സ്കൂൾ, കോളേജ് വിദ്യാർത്ഥികൾക്കും പൊതുജനങ്ങൾക്കുമായി ഓൺലൈൻ പൊതുവിജ്ഞാന മത്സരം.",
      en: "Over ₹3 Lakhs Cash Prize — All-Kerala Online General Knowledge Exam for school & college students, public, and PSC candidates.",
    },
    fullDescription: {
      ml: "യുവതലമുറയിൽ പൊതുവിജ്ഞാനവും ഭാരതീയ സംസ്കാരത്തെക്കുറിച്ചുള്ള അറിവും വളർത്തുന്നതിനായി കൃഷ്ണായനം സംഘടിപ്പിക്കുന്ന ഓൺലൈൻ പൊതുവിജ്ഞാന മത്സരമാണ് നോളജ് ക്വസ്റ്റ് 2026. മൂന്ന് വിഭാഗങ്ങളിലായി (C1: 500 ചോദ്യങ്ങൾ, C2: 500 ചോദ്യങ്ങൾ, C3: 1000 ചോദ്യങ്ങൾ) ₹3 ലക്ഷത്തിലധികം ക്യാഷ് പ്രൈസുകൾ. രജിസ്ട്രേഷൻ ഫീസ് ₹100 മാത്രം.",
      en: "Krishnayanam Knowledge Quest 2026 is a premier online examination conducted across Kerala in 3 categories (C1: 500 Qns, C2: 500 Qns, C3: 1,000 Qns) featuring over ₹3 Lakhs cash awards. Registration fee ₹100 only.",
    },
    featuredImage: "https://images.unsplash.com/photo-1516321318423-f06f85e504b3?auto=format&fit=crop&w=1200&q=80",
    galleryImages: [
      "https://images.unsplash.com/photo-1516321318423-f06f85e504b3?auto=format&fit=crop&w=800&q=80",
      "https://images.unsplash.com/photo-1523240795612-9a054b0db644?auto=format&fit=crop&w=800&q=80",
    ],
    objectives: {
      ml: [
        "കേരളത്തിലെ വിദ്യാർത്ഥികളിലും പൊതുജനങ്ങളിലും പൊതുവിജ്ഞാനവും ആത്മവിശ്വാസവും വളർത്തുക",
        "ഭാരതീയ തത്ത്വചിന്ത, ചരിത്രം, ശാസ്ത്രം, കേരള വിജ്ഞാനം എന്നിവയെക്കുറിച്ചുള്ള അറിവ് പകരുക",
        "മെരിറ്റ് അടിസ്ഥാനത്തിൽ ₹3 ലക്ഷത്തിലധികം വിലമതിക്കുന്ന ക്യാഷ് പ്രൈസുകൾ നൽകുക",
      ],
      en: [
        "Foster general knowledge and intellectual confidence across students and candidates",
        "Ignite curiosity about Kerala heritage, Indian philosophy, civics, and modern science",
        "Award over ₹3 Lakhs in merit cash prizes across 3 competition categories",
      ],
    },
    keyHighlights: {
      ml: [
        "3 വിഭാഗങ്ങൾ: C1 (5–10 ക്ലാസ്: 500 ചോദ്യങ്ങൾ), C2 (+1, +2, കോളേജ്: 500 ചോദ്യങ്ങൾ), C3 (PG+, പൊതുജനം, PSC: 1000 ചോദ്യങ്ങൾ)",
        "MCQ ചോദ്യരീതി | 1/3 നെഗറ്റീവ് മാർക്ക്",
        "രജിസ്ട്രേഷൻ ഫീസ് ₹100 മാത്രം | confirmation code നിർബന്ധം",
      ],
      en: [
        "3 categories: C1 (Class 5–10: 500 Qns), C2 (+1/+2/College: 500 Qns), C3 (PG+, Public & PSC: 1,000 Qns)",
        "MCQ format questions with 1/3 negative marking",
        "Nominal fee of ₹100 | Hall entry requires confirmed code",
      ],
    },
  },
  {
    id: "prog-5",
    slug: "medical-camps-healthcare",
    title: {
      ml: "സൗജന്യ മെഡിക്കൽ & ആയുർവേദ ക്യാമ്പുകൾ",
      en: "Free Medical & Ayurvedic Healthcare Camps",
    },
    category: "medical",
    categoryLabel: {
      ml: "മെഡിക്കൽ ക്യാമ്പ്",
      en: "Medical Camps",
    },
    shortDescription: {
      ml: "വിദഗ്ദ്ധ ഡോക്ടർമാരുടെ നേതൃത്വത്തിൽ സൗജന്യ നേത്ര പരിശോധന, പ്രമേഹ നിർണ്ണയം, ആയുർവേദ & പ്രകൃതിചികിത്സ (Naturopathy) കൺസൾട്ടേഷൻ.",
      en: "Comprehensive health screenings, free eye care support, diabetes clinics, Ayurvedic consultations, and Naturopathy care.",
    },
    fullDescription: {
      ml: "തീരദേശ-ഗ്രാമപ്രദേശങ്ങളിലെ പാവപ്പെട്ട ജനങ്ങൾക്ക് സൗജന്യവും മികച്ചതുമായ ആരോഗ്യ പരിചരണം എത്തിക്കുകയാണ് കൃഷ്ണായനത്തിന്റെ മെഡിക്കൽ ക്യാമ്പുകളുടെ ലക്ഷ്യം. പ്രമുഖ ഹോസ്പിറ്റലുകളുമായി സഹകരിച്ച് സ്പെഷ്യലിസ്റ്റ് ഡോക്ടർമാരുടെ സേവനവും ആയുർവേദ-പ്രകൃതിചികിത്സ (Naturopathy) വിദഗ്ദ്ധ നിർദേശങ്ങളും സൗജന്യ മരുന്നുകളും വിതരണം ചെയ്യുന്നു.",
      en: "Health is the true foundation of spiritual growth. Krishnayanam conducts multi-specialty health camps in rural and coastal pockets, partnering with healthcare institutions to provide free diagnosis, Ayurvedic care, Naturopathy guidance, medications, and vision support.",
    },
    featuredImage: "https://images.unsplash.com/photo-1576091160399-112ba8d25d1d?auto=format&fit=crop&w=1200&q=80",
    galleryImages: [
      "https://images.unsplash.com/photo-1576091160399-112ba8d25d1d?auto=format&fit=crop&w=800&q=80",
      "https://images.unsplash.com/photo-1584515979956-d9f6e5d09982?auto=format&fit=crop&w=800&q=80",
    ],
    objectives: {
      ml: [
        "സാമ്പത്തിക പ്രതിസന്ധി മൂലം ചികിത്സ ലഭിക്കാത്ത രോഗികൾക്ക് തുണയാവുക",
        "ജീവിതശൈലീ രോഗങ്ങൾ മുൻകൂട്ടി കണ്ടെത്തി പ്രതിരോധം ഉറപ്പാക്കുക",
        "സൗജന്യ നേത്ര പരിശോധനകളും കണ്ണടകളും ലഭ്യമാക്കുക",
        "ആയുർവേദവും പ്രകൃതിചികിത്സയും (Naturopathy) വഴി സമ്പൂർണ്ണ ആരോഗ്യം പ്രോത്സാഹിപ്പിക്കുക",
      ],
      en: [
        "Provide direct medical relief to elderly and underprivileged residents",
        "Early detection and guidance for chronic lifestyle ailments",
        "Free eye screening and sponsorship of necessary corrective lenses",
        "Promote holistic natural wellness through Naturopathy and Ayurveda",
      ],
    },
    keyHighlights: {
      ml: [
        "സൗജന്യ രക്തപരിശോധനയും ആയുർവേദ മരുന്നുകളും",
        "വിദഗ്ദ്ധ ഡോക്ടർമാരുടെ വ്യക്തിഗത കൺസൾട്ടേഷൻ",
        "സൗജന്യ നേത്ര പരിശോധനയും ചികിത്സാ സഹായവും",
        "പ്രകൃതിചികിത്സ (Naturopathy)",
      ],
      en: [
        "Complimentary diagnostic blood panels and essential medicines",
        "One-on-one specialist consultations in cardiology, ophthalmology, and ayurveda",
        "Vision screening and corrective lens distribution",
        "Naturopathy",
      ],
    },
  },
  {
    id: "prog-6",
    slug: "theerthayathra-pilgrimage",
    title: {
      ml: "പുണ്യക്ഷേത്ര തീർത്ഥ യാത്രകൾ",
      en: "Sacred Pilgrim Journeys (Theerthayathra)",
    },
    category: "pilgrimage",
    categoryLabel: {
      ml: "തീർത്ഥ യാത്രകൾ",
      en: "Pilgrimages",
    },
    shortDescription: {
      ml: "ഭാരതത്തിലെ പുണ്യക്ഷേത്രങ്ങളിലേക്കും തീർത്ഥാടന കേന്ദ്രങ്ങളിലേക്കും ചിട്ടയായ ആത്മീയ യാത്രകൾ.",
      en: "Disciplined devotional journeys to revered sacred sanctuaries and pilgrimage destinations.",
    },
    fullDescription: {
      ml: "തീർത്ഥാടനം മനസ്സിനെ ശുദ്ധീകരിക്കുകയും ഈശ്വരീയ ചിന്തകളിലേക്ക് നയിക്കുകയും ചെയ്യുന്നു. കൃഷ്ണായനം ട്രസ്റ്റ് മുതിർന്ന പൗരന്മാർക്കും സാധാരണക്കാർക്കും തികച്ചും സാത്വികമായ അന്തരീക്ഷത്തിൽ തീർത്ഥയാത്രകൾ ഒരുക്കുന്നു. യാത്രാവേളകളിൽ ഭജന, സത്സംഗം, ക്ഷേത്ര ദർശന ചിട്ടകൾ എന്നിവ പാലിക്കപ്പെടുന്നു.",
      en: "A pilgrimage is an inner quest manifested physically. Krishnayanam organizes devotional pilgrimages designed with care for elders and families, creating a spiritually elevated ambiance with collective prayers, devotional chanting, and guided shrine darshans.",
    },
    featuredImage: "/assets/punniya-theertha-yathra.jpg",
    galleryImages: [
      "/assets/punniya-theertha-yathra.jpg",
      "https://images.unsplash.com/photo-1608755728617-aefab37d2edd?auto=format&fit=crop&w=800&q=80",
    ],
    objectives: {
      ml: [
        "മുതിർന്നവർക്ക് സുരക്ഷിതവും ചിട്ടയോടുകൂടിയതുമായ തീർത്ഥാടന സൗകര്യം",
        "സത്സംഗങ്ങളിലൂടെ ആത്മീയ ജ്ഞാനം പകരുക",
        "ഭക്തജനങ്ങൾക്ക് ഭാരതീയ പുണ്യഭൂമികൾ നേരിൽ ദർശിക്കാൻ അവസരം",
      ],
      en: [
        "Provide safe, supportive, and peaceful travel for elderly devotees",
        "Infuse sacred journeys with satsangs, meditation, and scripture discourses",
        "Make historic holy sanctuaries accessible to devoted families",
      ],
    },
    keyHighlights: {
      ml: [
        "ചിട്ടയായ ക്ഷേത്ര ദർശന സൗകര്യങ്ങൾ",
        "സാത്വിക ഭക്ഷണവും സുഖപ്രദമായ താമസവും",
        "പരിചയസമ്പന്നരായ വോളന്റിയർമാരുടെ ശ്രദ്ധയും സഹായവും",
      ],
      en: [
        "Well-guided darshan arrangements at revered sanctuaries",
        "Hygienic satvik food and comfortable rest arrangements throughout",
        "Dedicated volunteer team ensuring care and assistance",
      ],
    },
  },
];
