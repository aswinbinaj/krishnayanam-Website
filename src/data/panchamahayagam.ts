export interface YajamananCategory {
  id: string;
  peetamNumber: number;
  title: {
    ml: string;
    en: string;
  };
  amount: number;
  membersCount: number;
  yagaDaysCount: number;
  features: {
    ml: string[];
    en: string[];
  };
  highlight?: boolean;
}

export interface PoojaOffering {
  id: string;
  title: {
    ml: string;
    en: string;
  };
  amount: number;
  category: "prathishta" | "archana" | "yantra" | "samarpana" | "seva";
  iconName?: string;
  note?: {
    ml: string;
    en: string;
  };
}

export interface SingleDayYagaOption {
  id: string;
  title: {
    ml: string;
    en: string;
  };
  amount: number;
  desc: {
    ml: string;
    en: string;
  };
}

export const panchamahayagamData = {
  title: {
    ml: "കൃഷ്ണായനം പഞ്ചമഹായാഗം 2026",
    en: "Krishnayanam Panchamahayagam 2026",
  },
  dates: {
    startDate: "2026-11-19",
    endDate: "2026-11-23",
    display: {
      ml: "2026 നവംബർ 19 മുതൽ 23 വരെ",
      en: "November 19 to 23, 2026",
    },
  },
  tagline: {
    ml: "നവഗ്രഹയാഗം, പുരുഷസൂക്തയാഗം, രുദ്രയാഗം, സരസ്വതിയാഗം, കുബേരയാഗം എന്നിവ ഉൾപ്പെടുന്ന ദിവ്യ പഞ്ചമഹായാഗം",
    en: "Navagraha Yagam, Purushasooktha Yagam, Rudra Yagam, Saraswathi Yagam & Kubera Yagam",
  },
  fourMainCategories: [
    {
      id: "cat-yajamanan",
      number: "1️⃣",
      title: { ml: "യാഗയജമാനനാകാൻ", en: "Become a Yaga Yajamanan" },
      startingPrice: 4000,
      priceLabel: { ml: "₹4,000 മുതൽ", en: "From ₹4,000" },
      desc: {
        ml: "യാഗശാലയിലെ വിശിഷ്ട പീഠം, കുടുംബാംഗങ്ങളുടെ പേരും നാളും ഉൾപ്പെടുത്തൽ, ദിവ്യ യാഗകിറ്റ്.",
        en: "Consecrated Peedam in Yagashala, family sankalpa inclusions, and blessed Yagakit.",
      },
      anchor: "#yajamanan",
    },
    {
      id: "cat-poojas",
      number: "2️⃣",
      title: { ml: "പൂജകളും സമർപ്പണങ്ങളും", en: "Poojas & Consecrated Offerings" },
      startingPrice: 30,
      priceLabel: { ml: "₹30 മുതൽ", en: "From ₹30" },
      desc: {
        ml: "പങ്കാളിത്തം, വിദ്യാർത്ഥികൾക്ക് സരസ്വതീ നെയ്യ്, നവഗ്രഹ പൂജ, യന്ത്രങ്ങൾ, അന്നദാന സംഭാവന.",
        en: "Participation, Saraswathi Ghee for students, Navagraha poojas, sacred yantras & Annadanam seva.",
      },
      anchor: "#offerings",
    },
    {
      id: "cat-single-day",
      number: "3️⃣",
      title: { ml: "ഒരു ദിവസത്തെ യാഗം / യാഗപൂജ", en: "Single Day Yaga / Pooja" },
      startingPrice: 300,
      priceLabel: { ml: "₹300 മുതൽ", en: "From ₹300" },
      desc: {
        ml: "നിങ്ങളുടെ കുടുംബത്തിന്റെ പേരിൽ ഒരു ദിവസത്തെ വിശേഷാൽ യാഗമോ യാഗപൂജയോ സമർപ്പിക്കാം.",
        en: "Sponsor a full day sacred Yaga or Yagapooja consecrated in your family's name.",
      },
      anchor: "#single-day",
    },
    {
      id: "cat-sarvvadhikari",
      number: "4️⃣",
      title: { ml: "പഞ്ചമഹായാഗ സർവ്വാധികാരി", en: "Panchamahayagam Sarvvadhikari" },
      startingPrice: 500000,
      priceLabel: { ml: "₹5,00,000", en: "₹5,00,000" },
      desc: {
        ml: "പൂർണ്ണകുംഭം നൽകുന്നതു മുതൽ സമാപ്തിയിലെ പൂർണ്ണാഹുതി വരെയുള്ള ചടങ്ങുകൾക്ക് നേതൃത്വം വഹിക്കാനുള്ള പരമോന്നത പദവി.",
        en: "Supreme patron privilege leading rituals from Poornakumbha reception to the grand final Poornahuti.",
      },
      anchor: "#sarvvadhikari",
    },
  ],

  // 6 Yajamanan Tiers
  yajamananTiers: [
    {
      id: "mukhya-yajamanan",
      peetamNumber: 1,
      title: {
        ml: "യാഗമുഖ്യ യജമാനൻ",
        en: "Yaga Mukhya Yajamanan",
      },
      amount: 25000,
      membersCount: 5,
      yagaDaysCount: 5,
      features: {
        ml: [
          "യാഗശാലയിലെ ഒന്നാം പീഠം യാഗമുഖ്യ യജമാനന് ഉള്ളതാണ്.",
          "5 ദിവസ യാഗത്തിലും പൂജയിലും വീട്ടിലെ 5 അംഗങ്ങളുടെ പേരും നക്ഷത്രവും ഉൾപ്പെടുത്തും.",
          "പ്രത്യേക യാഗശാലാ പ്രവേശനവും ആചാര്യ സ്വീകരണവും.",
          "സമ്പൂർണ്ണ വിശേഷാൽ പഞ്ചമഹായാഗ കിറ്റും ദിവ്യ പ്രസാദങ്ങളും.",
        ],
        en: [
          "1st Sacred Peedam reserved in the Yagashala.",
          "Names and birth stars (Nakshatram) of 5 family members included in all 5 days of Yaga & Poojas.",
          "Special Yagashala reception and Acharya blessings.",
          "Comprehensive Panchamahayagam Kit and consecrated prasadam.",
        ],
      },
      highlight: true,
    },
    {
      id: "saha-yajamanan",
      peetamNumber: 2,
      title: {
        ml: "യാഗസഹ യജമാനൻ",
        en: "Yaga Saha Yajamanan",
      },
      amount: 20000,
      membersCount: 4,
      yagaDaysCount: 5,
      features: {
        ml: [
          "യാഗശാലയിലെ രണ്ടാം പീഠം യാഗസഹ യജമാനന് ഉള്ളതാണ്.",
          "5 ദിവസ യാഗത്തിലും പൂജയിലും വീട്ടിലെ 4 അംഗങ്ങളുടെ പേരും നക്ഷത്രവും ഉൾപ്പെടുത്തും.",
          "വിശിഷ്ട യാഗശാലാ ഇരിപ്പിടം.",
          "പഞ്ചമഹായാഗ സവിശേഷ കിറ്റും പ്രസാദവും.",
        ],
        en: [
          "2nd Sacred Peedam reserved in the Yagashala.",
          "Names and birth stars of 4 family members included across all 5 days of Yaga & Poojas.",
          "Dedicated priority seating inside Yagashala.",
          "Special Panchamahayagam Kit and consecrated prasadam.",
        ],
      },
      highlight: false,
    },
    {
      id: "dravya-yajamanan",
      peetamNumber: 3,
      title: {
        ml: "യാഗദ്രവ്യ യജമാനൻ",
        en: "Yaga Dravya Yajamanan",
      },
      amount: 15000,
      membersCount: 3,
      yagaDaysCount: 5,
      features: {
        ml: [
          "യാഗശാലയിലെ മൂന്നാം പീഠം യാഗദ്രവ്യ യജമാനന് ഉള്ളതാണ്.",
          "5 ദിവസ യാഗത്തിലും പൂജയിലും വീട്ടിലെ 3 അംഗങ്ങളുടെ പേരും നക്ഷത്രവും ഉൾപ്പെടുത്തും.",
          "യാഗ ദ്രവ്യ സമർപ്പണത്തിൽ നേരിട്ടുള്ള പങ്കാളിത്തം.",
          "യാഗ കിറ്റും പ്രസാദവും.",
        ],
        en: [
          "3rd Sacred Peedam reserved in the Yagashala.",
          "Names and birth stars of 3 family members included across all 5 days of Yaga & Poojas.",
          "Direct participation during Yaga Dravya sacred oblations.",
          "Consecrated Yagakit and blessed prasadam.",
        ],
      },
      highlight: false,
    },
    {
      id: "dakshina-yajamanan",
      peetamNumber: 4,
      title: {
        ml: "യാഗദക്ഷിണാ യജമാനൻ",
        en: "Yaga Dakshina Yajamanan",
      },
      amount: 10000,
      membersCount: 2,
      yagaDaysCount: 5,
      features: {
        ml: [
          "യാഗശാലയിലെ നാലാം പീഠം യാഗദക്ഷിണാ യജമാനന് ഉള്ളതാണ്.",
          "5 ദിവസ യാഗത്തിലും പൂജയിലും വീട്ടിലെ 2 അംഗങ്ങളുടെ പേരും നക്ഷത്രവും ഉൾപ്പെടുത്തും.",
          "ഋത്വിക് ദക്ഷിണാ സമർപ്പണത്തിൽ പ്രത്യേക ആദരവ്.",
          "യാഗ കിറ്റും പ്രസാദവും.",
        ],
        en: [
          "4th Sacred Peedam reserved in the Yagashala.",
          "Names and birth stars of 2 family members included across all 5 days of Yaga & Poojas.",
          "Honored role in Ritwik Dakshina presentation.",
          "Consecrated Yagakit and blessed prasadam.",
        ],
      },
      highlight: false,
    },
    {
      id: "shala-yajamanan",
      peetamNumber: 5,
      title: {
        ml: "യാഗശാലാ യജമാനൻ",
        en: "Yagashala Yajamanan",
      },
      amount: 5000,
      membersCount: 1,
      yagaDaysCount: 5,
      features: {
        ml: [
          "യാഗശാലയിലെ അഞ്ചാം പീഠം യാഗശാലാ യജമാനന് ഉള്ളതാണ്.",
          "5 ദിവസ യാഗത്തിലും പൂജയിലും വീട്ടിലെ ഒരാളുടെ പേരും നക്ഷത്രവും ഉൾപ്പെടുത്തും.",
          "യാഗശാലയിലെ സവിശേഷ ഇരിപ്പിടം.",
          "പ്രത്യേക യാഗ കിറ്റും പ്രസാദവും.",
        ],
        en: [
          "5th Sacred Peedam reserved in the Yagashala.",
          "Name and birth star of 1 family member included across all 5 days of Yaga & Poojas.",
          "Reserved sacred seating inside Yagashala.",
          "Consecrated Yagakit and blessed prasadam.",
        ],
      },
      highlight: false,
    },
    {
      id: "annadana-yajamanan",
      peetamNumber: 6,
      title: {
        ml: "യാഗ അന്നദാന യജമാനൻ",
        en: "Yaga Annadana Yajamanan",
      },
      amount: 4000,
      membersCount: 1,
      yagaDaysCount: 4,
      features: {
        ml: [
          "യാഗശാലയിലെ ആറാം പീഠം യാഗ അന്നദാന യജമാനന് ഉള്ളതാണ്.",
          "4 ദിവസ യാഗത്തിലും പൂജയിലും വീട്ടിലെ ഒരാളുടെ പേരും നക്ഷത്രവും ഉൾപ്പെടുത്തും.",
          "മഹാ അന്നദാന സേവനത്തിൽ മുഖ്യ പങ്കാളിത്തം.",
          "യാഗ കിറ്റും അന്നദാന പ്രസാദവും.",
        ],
        en: [
          "6th Sacred Peedam reserved in the Yagashala.",
          "Name and birth star of 1 family member included in 4 days of Yaga & Poojas.",
          "Honored patron role in the Maha Annadanam seva.",
          "Consecrated Yagakit and blessed Annadanam prasad.",
        ],
      },
      highlight: false,
    },
  ],

  facilitiesNote: {
    ml: "യാഗശാലയിലെ ഇരിപ്പിടം, കുടുംബാംഗങ്ങളുടെ പേരും നാളും ഉൾപ്പെടുത്തൽ, യാഗകിറ്റ് തുടങ്ങിയ സൗകര്യങ്ങൾ തിരഞ്ഞെടുക്കുന്ന വിഭാഗത്തിനനുസരിച്ച് വ്യത്യാസപ്പെടും.",
    en: "Yagashala seating, family member sankalpa registrations, and Yagakit inclusions vary according to the selected tier.",
  },

  // 18 Poojas and Offerings
  poojasAndOfferings: [
    {
      id: "yaga-participation",
      title: { ml: "പഞ്ചമഹായാഗ പങ്കാളിത്തം", en: "Panchamahayagam Participation" },
      amount: 30,
      category: "samarpana",
      iconName: "Flame",
    },
    {
      id: "saraswathi-ghee",
      title: {
        ml: "സരസ്വതിയാഗത്തിലെ പൂജിച്ച നെയ്യ് (വിദ്യാർത്ഥികൾക്ക്)",
        en: "Blessed Ghee from Saraswathi Yagam (for Students)",
      },
      amount: 50,
      category: "samarpana",
      note: {
        ml: "വിദ്യാർത്ഥികളുടെ ബുദ്ധിശക്തിക്കും ഓർമ്മശക്തിക്കും പഠന മികവിനുമായി വിശേഷാൽ പൂജിച്ചത്.",
        en: "Specially consecrated for memory retention, scholastic focus, and wisdom.",
      },
      iconName: "Sparkles",
    },
    {
      id: "navagraha-single-planet",
      title: { ml: "ഓരോ ഗ്രഹത്തിന്റെയും പൂജ", en: "Individual Planetary Pooja (Per Graha)" },
      amount: 100,
      category: "archana",
      iconName: "Sun",
    },
    {
      id: "charadu-japam",
      title: { ml: "ചരട് ജപം", en: "Consecrated Sacred Thread (Charadu Japam)" },
      amount: 20,
      category: "samarpana",
      iconName: "Shield",
    },
    {
      id: "archana-rudraksha",
      title: { ml: "അർച്ചന + രുദ്രാക്ഷം", en: "Archana + Blessed Rudraksha" },
      amount: 100,
      category: "archana",
      iconName: "CircleDot",
    },
    {
      id: "archana-sudarshana-yantram",
      title: { ml: "അർച്ചന + സുദർശനയന്ത്രം", en: "Archana + Sudarshana Yantram" },
      amount: 350,
      category: "yantra",
      iconName: "Sun",
    },
    {
      id: "archana-lakshmi-coin",
      title: { ml: "അർച്ചന + ലക്ഷ്മി കോയിൻ", en: "Archana + Consecrated Lakshmi Coin" },
      amount: 250,
      category: "archana",
      iconName: "Coins",
    },
    {
      id: "archana-navadhanyam",
      title: { ml: "അർച്ചന + പൂജിച്ച നവധാന്യം", en: "Archana + Consecrated Navadhanyam" },
      amount: 150,
      category: "archana",
      iconName: "Wheat",
    },
    {
      id: "archana-kubera-yantram",
      title: { ml: "അർച്ചന + കുബേരയന്ത്രം", en: "Archana + Kubera Yantram" },
      amount: 350,
      category: "yantra",
      iconName: "Gem",
    },
    {
      id: "archana-saraswathi-yantram",
      title: { ml: "അർച്ചന + സരസ്വതിയന്ത്രം", en: "Archana + Saraswathi Yantram" },
      amount: 350,
      category: "yantra",
      iconName: "BookOpen",
    },
    {
      id: "rudraksha-mala",
      title: { ml: "പൂജിച്ച രുദ്രാക്ഷമാല", en: "Consecrated Rudraksha Mala" },
      amount: 400,
      category: "prathishta",
      iconName: "CircleDot",
    },
    {
      id: "rudraksha-bracelet",
      title: { ml: "പൂജിച്ച രുദ്രാക്ഷ ബ്രേസ്ലെറ്റ്", en: "Consecrated Rudraksha Bracelet" },
      amount: 200,
      category: "prathishta",
      iconName: "CircleDot",
    },
    {
      id: "karingali-mala",
      title: { ml: "പൂജിച്ച കരിങ്ങാലിമാല", en: "Consecrated Karingali Mala" },
      amount: 600,
      category: "prathishta",
      iconName: "Shield",
    },
    {
      id: "annadanam-seva",
      title: { ml: "പഞ്ചമഹായാഗ അന്നദാന സംഭാവന", en: "Panchamahayagam Annadanam Seva" },
      amount: 500,
      category: "seva",
      iconName: "Heart",
    },
    {
      id: "agnihotram-learning",
      title: { ml: "അഗ്നിഹോത്രം പഠനം", en: "Agnihotram Practical Learning Workshop" },
      amount: 1000,
      category: "seva",
      note: {
        ml: "വീടുകളിൽ ദിവസവും ചെയ്യാനാവുന്ന നിത്യ അഗ്നിഹോത്ര വിധി പഠനം.",
        en: "Guided practical initiation into performing daily home Agnihotra homam.",
      },
      iconName: "Flame",
    },
    {
      id: "shop-kubera-yantram",
      title: { ml: "കടകളിൽ സ്ഥാപിക്കുന്നതിനുള്ള കുബേരയന്ത്രം", en: "Kubera Yantram for Commercial Shops & Business" },
      amount: 550,
      category: "yantra",
      iconName: "Store",
    },
    {
      id: "brass-lakshmi-kubera-coin",
      title: { ml: "ലക്ഷ്മി കുബേര ബ്രാസ് Coin (പേഴ്സിൽ വെക്കാൻ)", en: "Lakshmi Kubera Brass Coin (Wallet Sacred Talisman)" },
      amount: 100,
      category: "archana",
      iconName: "Coins",
    },
    {
      id: "chamatha-samarppanam",
      title: { ml: "ചമത സമർപ്പണം (1 കെട്ട് 9 പീസ്)", en: "Chamatha Samarppanam (1 Bundle - 9 Pieces)" },
      amount: 200,
      category: "samarpana",
      iconName: "Flame",
    },
  ],

  // Single Day Offerings
  singleDayOptions: [
    {
      id: "single-day-pooja",
      title: { ml: "ഒരു ദിവസത്തെ യാഗപൂജ മാത്രം", en: "Single Day Yaga Pooja Only" },
      amount: 300,
      desc: {
        ml: "തിരഞ്ഞെടുത്ത ഒരു ദിവസത്തെ യാഗപൂജയിൽ കുടുംബാംഗങ്ങളുടെ പേരിൽ പ്രത്യേക സങ്കല്പം.",
        en: "Special family sankalpa archana during the morning or evening poojas of the chosen day.",
      },
    },
    {
      id: "single-day-yagam",
      title: { ml: "ഒരു ദിവസത്തെ യാഗം മാത്രം", en: "Single Day Yagam Oblations Only" },
      amount: 700,
      desc: {
        ml: "നിങ്ങളുടെ പേരിൽ അന്നത്തെ പ്രധാന യാഗത്തിൽ ഹോമദ്രവ്യങ്ങളും ആഹൂതികളും സമർപ്പിക്കൽ.",
        en: "Sacred homa dravya oblations offered into the consecrated fire in your name.",
      },
    },
    {
      id: "single-day-full",
      title: { ml: "ഒരു ദിവസത്തെ യാഗവും പൂജയും", en: "Full Single Day Yagam & Pooja Combined" },
      amount: 1000,
      desc: {
        ml: "ഒരു ദിവസത്തെ യാഗത്തിലും മുഴുവൻ പൂജകളിലും സമ്പൂർണ്ണ കുടുംബ പങ്കാളിത്തം.",
        en: "Complete whole-day participation including morning homam, archana, naivedyam & prasad.",
      },
    },
  ],

  // Sarvvadhikari
  sarvvadhikari: {
    title: {
      ml: "പഞ്ചമഹായാഗ സർവ്വാധികാരി",
      en: "Panchamahayagam Sarvvadhikari",
    },
    amount: 500000,
    amountText: "₹5,00,000",
    description: {
      ml: "യാഗപുരോഹിതന് പൂർണ്ണകുംഭം നൽകുന്നതു മുതൽ യാഗസമാപ്തിയിലെ പൂർണ്ണാഹുതി വരെയുള്ള ചടങ്ങുകൾക്ക് നേതൃത്വം വഹിക്കുന്നതിനുള്ള പ്രത്യേക പദവി.",
      en: "Supreme honorary patron privilege leading the sacred rituals from welcoming the chief Vedic tantri with Poornakumbha to guiding the concluding Maha Poornahuti.",
    },
  },
};
