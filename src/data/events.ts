import { EventItem } from "@/types";

export const eventsData: EventItem[] = [
  {
    id: "evt-vaarshikam",
    slug: "krishnayanam-vaarshikam-2026",
    title: {
      ml: "കൃഷ്ണായനം വാർഷികാഘോഷം 2026",
      en: "Krishnayanam Vaarshikam 2026",
    },
    tagline: {
      ml: "വാർഷിക ദിനം • 25 ഡിസംബർ 2026",
      en: "Anniversary Date • 25 December 2026",
    },
    description: {
      ml: "2015 ഡിസംബർ 25-ന് ഔദ്യോഗികമായി രജിസ്റ്റർ ചെയ്യപ്പെട്ട കൃഷ്ണായനത്തിന്റെ വാർഷിക ദിനം.",
      en: "Commemorating the official anniversary of Krishnayanam on 25 December 2026.",
    },
    category: "celebration",
    startDate: "2026-12-25",
    dateOnly: true,
    featuredImage: "https://images.unsplash.com/photo-1514525253161-7a46d19cd819?auto=format&fit=crop&w=1200&q=80",
    galleryImages: [
      "https://images.unsplash.com/photo-1514525253161-7a46d19cd819?auto=format&fit=crop&w=800&q=80",
      "https://images.unsplash.com/photo-1465847899084-d164df4dedc6?auto=format&fit=crop&w=800&q=80",
    ],
    isHighlighted: true,
    registrationUrl: "/vaarshikam",
    ctaText: {
      ml: "വാർഷിക തീയതി കാണുക",
      en: "View Anniversary Date",
    },
  },
  {
    id: "evt-quest",
    slug: "krishnayanam-quest-quiz",
    title: {
      ml: "കൃഷ്ണായനം നോളജ് ക്വസ്റ്റ് 2026",
      en: "Krishnayanam Knowledge Quest 2026",
    },
    tagline: {
      ml: "₹3 ലക്ഷത്തിലധികം ക്യാഷ് പ്രൈസ് • ഓൺലൈൻ പൊതുവിജ്ഞാന മത്സരം",
      en: "Over ₹3 Lakhs Cash Prize — All-Kerala Online Examination",
    },
    description: {
      ml: "വിദ്യാർത്ഥികൾക്കും പൊതുജനങ്ങൾക്കും PSC ഉദ്യോഗാർത്ഥികൾക്കുമായി 3 വിഭാഗങ്ങളിൽ (C1: 500, C2: 500, C3: 1000 ചോദ്യങ്ങൾ) നടത്തുന്ന ഓൺലൈൻ പരീക്ഷ. രജിസ്ട്രേഷൻ ഫീസ് ₹100 മാത്രം. അവസാന തീയതി: ഡിസംബർ 31.",
      en: "All-Kerala online examination across 3 categories (C1: 500 Qns, C2: 500 Qns, C3: 1,000 Qns) with over ₹3 Lakhs cash awards. ₹100 registration fee across district centers and online devices.",
    },
    category: "competition",
    startDate: "2026-12-31",
    startTime: "10:00 AM",
    endTime: "11:00 AM",
    venueName: {
      ml: "ഓരോ ജില്ലയിലെയും പരീക്ഷാ സെന്ററുകൾ & ഓൺലൈൻ",
      en: "Designated District Exam Centers & Online",
    },
    venueAddress: {
      ml: "കേരളത്തിലെ എല്ലാ ജില്ലകളിലും",
      en: "All 14 Districts across Kerala",
    },
    featuredImage: "https://images.unsplash.com/photo-1516321318423-f06f85e504b3?auto=format&fit=crop&w=1200&q=80",
    galleryImages: [
      "https://images.unsplash.com/photo-1516321318423-f06f85e504b3?auto=format&fit=crop&w=800&q=80",
    ],
    isHighlighted: true,
    contactHelpline: "95620 39084",
    registrationUrl: "/quest",
    ctaText: {
      ml: "ക്വസ്റ്റിൽ രജിസ്റ്റർ ചെയ്യാം",
      en: "Register for Knowledge Quest",
    },
  },
  {
    id: "evt-medical-camp",
    slug: "free-eye-medical-camp",
    title: {
      ml: "സൗജന്യ നേത്ര പരിശോധന & മെഡിക്കൽ ക്യാമ്പ്",
      en: "Free Eye Checkup & General Health Camp",
    },
    tagline: {
      ml: "ആരോഗ്യമുള്ള കണ്ണുകൾ, പ്രകാശപൂർണ്ണമായ ജീവിതം",
      en: "Restoring Vision & Health in Coastal Communities",
    },
    description: {
      ml: "സാധാരണക്കാർക്കായി സൗജന്യ നേത്ര പരിശോധന, പൊതു ആരോഗ്യ പരിശോധന, ആയുർവേദം, പ്രകൃതിചികിത്സ (Naturopathy), സൗജന്യ മരുന്ന്-കണ്ണട വിതരണം.",
      en: "Free medical camp offering specialist vision testing, general health checkups, Ayurvedic guidance, Naturopathy consultations, and essential medicine support.",
    },
    category: "camp",
    startDate: "2026-11-08",
    hideScheduleAndVenue: true,
    highlights: {
      ml: [
        "സൗജന്യ നേത്ര പരിശോധന & കണ്ണട വിതരണം",
        "വിദഗ്ദ്ധ ഡോക്ടർമാരുടെ ജനറൽ മെഡിക്കൽ പരിശോധന",
        "സൗജന്യ ആയുർവേദ കൺസൾട്ടേഷനും മരുന്നുകളും",
        "പ്രകൃതിചികിത്സ (Naturopathy)",
      ],
      en: [
        "Free Eye Checkup & Vision Screening",
        "General Medical & Specialist Health Consultations",
        "Ayurvedic Diagnosis & Complimentary Medicines",
        "Naturopathy",
      ],
    },
    featuredImage: "https://images.unsplash.com/photo-1576091160399-112ba8d25d1d?auto=format&fit=crop&w=1200&q=80",
    galleryImages: [
      "https://images.unsplash.com/photo-1576091160399-112ba8d25d1d?auto=format&fit=crop&w=800&q=80",
    ],
    isHighlighted: false,
    contactHelpline: "95620 39084",
    registrationUrl: "/contact",
    ctaText: {
      ml: "ക്യാമ്പിൽ പങ്കെടുക്കാൻ",
      en: "Join Camp",
    },
  },
  {
    id: "evt-gita-satsang",
    slug: "monthly-bhagavad-gita-satsang",
    title: {
      ml: "പ്രതിമാസ ഭഗവദ്ഗീത സത്സംഗം & നാമജപം",
      en: "Monthly Bhagavad Gita Chanting & Satsang",
    },
    tagline: {
      ml: "ഗീതാജ്ഞാനം ജീവിതത്തിലേക്ക് പകരുന്ന സായാഹ്നം",
      en: "Evening of scriptural discourse and collective devotional chanting",
    },
    description: {
      ml: "ശ്രീമദ് ഭഗവദ്ഗീതയിലെ തത്വങ്ങൾ ലളിതമായി വ്യാഖ്യാനിക്കുകയും സമൂഹ നാമജപത്തിലൂടെ മനശ്ശാന്തി കൈവരിക്കുകയും ചെയ്യുന്ന സത്സംഗം.",
      en: "A transformative session uncovering practical lessons from the Bhagavad Gita followed by serene collective chanting and prasad distribution.",
    },
    category: "satsang",
    startDate: "2026-11-15",
    startTime: "05:00 PM",
    endTime: "07:30 PM",
    venueName: {
      ml: "മതാതീത ആത്മീയ സംസ്ഥാൻ സത്സംഗ ഹാൾ",
      en: "Mathaatheetha Sansthan Satsang Hall",
    },
    venueAddress: {
      ml: "ചീലന്തി മുക്ക്, നീണ്ടകര, കൊല്ലം",
      en: "Cheelanthi Mukku, Neendakara, Kollam",
    },
    featuredImage: "https://images.unsplash.com/photo-1545239351-ef35f43d514b?auto=format&fit=crop&w=1200&q=80",
    galleryImages: [
      "https://images.unsplash.com/photo-1545239351-ef35f43d514b?auto=format&fit=crop&w=800&q=80",
    ],
    isHighlighted: false,
    contactHelpline: "90723 33297",
    registrationUrl: "/contact",
    ctaText: {
      ml: "സത്സംഗത്തിൽ ചേരൂ",
      en: "Join Satsang",
    },
  },
];
