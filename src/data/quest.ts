export interface PrizeTier {
  place: {
    ml: string;
    en: string;
  };
  amount: string;
  countText?: {
    ml: string;
    en: string;
  };
  highlight?: boolean;
}

export interface QuestCategory {
  id: string;
  code: string;
  name: {
    ml: string;
    en: string;
  };
  targetGroup: {
    ml: string;
    en: string;
  };
  firstPrize: string;
  prizes: PrizeTier[];
  color: string;
}

export interface ExamTopic {
  number: number;
  name: {
    ml: string;
    en: string;
  };
  questionsCount: number;
}

export const questData = {
  organisation: {
    name: "Krishnayanam Spiritual and Charity Organisation",
    fullNameMalayalam: "കൃഷ്ണായനം സ്പിരിച്വൽ ആന്റ് ചാരിറ്റി ഓർഗനൈസേഷൻ",
    regNo: "KLM/TC/576/2015",
    address: {
      ml: "മണ്ണൂർക്കാവ് ക്ഷേത്രത്തിനു സമീപം, തോട്ടുമുഖം പി. ഒ., സൗത്ത് മൈനാഗപ്പള്ളി, കൊല്ലം, Pin: 690519",
      en: "Near Mannoorkavu Temple, Thottamukham P.O., South Mynagappally, Kollam, Pin: 690519",
    },
    pin: "690519",
  },
  title: {
    ml: "കൃഷ്ണായനം നോളജ് ക്വസ്റ്റ് 2026",
    en: "Krishnayanam Knowledge Quest 2026",
  },
  tagline: {
    ml: "₹3 ലക്ഷത്തിലധികം ക്യാഷ് പ്രൈസ് നേടാനുള്ള സുവർണ്ണാവസരം!",
    en: "Over ₹3 Lakhs Cash Prize — All-Kerala Mobile Online Quiz Competition",
  },
  mode: {
    ml: "മൊബൈൽ ഓൺലൈൻ പൊതുവിജ്ഞാന മത്സരം",
    en: "Mobile Online General Knowledge Examination",
  },
  registrationFee: 100,
  registrationFeeText: "₹100 മാത്രം",
  totalQuestions: 100,
  durationMinutes: 60,
  secondsPerQuestion: 36,
  registrationLastDate: {
    ml: "ഡിസംബർ 31",
    en: "December 31",
  },
  googleFormUrl: "https://docs.google.com/forms/d/e/1FAIpQLSc_krishnayanam_quest/viewform",

  // 3 Distinct Categories
  categories: [
    {
      id: "c1",
      code: "C1",
      name: {
        ml: "വിഭാഗം 1 (Category 1)",
        en: "Category 1 (C1)",
      },
      targetGroup: {
        ml: "5–10 ക്ലാസ് വിദ്യാർത്ഥികൾ",
        en: "Class 5 to 10 Students",
      },
      firstPrize: "₹25,000",
      prizes: [
        {
          place: { ml: "ഒന്നാം സമ്മാനം", en: "1st Prize" },
          amount: "₹25,000",
          countText: { ml: "ഒരാൾക്ക്", en: "1 Winner" },
          highlight: true,
        },
        {
          place: { ml: "രണ്ടാം സമ്മാനം", en: "2nd Prize" },
          amount: "₹5,000 വീതം",
          countText: { ml: "2 പേർക്ക് (ആകെ ₹10,000)", en: "2 Winners" },
        },
        {
          place: { ml: "മൂന്നാം സമ്മാനം", en: "3rd Prize" },
          amount: "₹1,000 വീതം",
          countText: { ml: "10 പേർക്ക് (ആകെ ₹10,000)", en: "10 Winners" },
        },
        {
          place: { ml: "നാലാം സമ്മാനം", en: "4th Prize" },
          amount: "₹500 വീതം",
          countText: { ml: "20 പേർക്ക് (ആകെ ₹10,000)", en: "20 Winners" },
        },
        {
          place: { ml: "അഞ്ചാം സമ്മാനം", en: "5th Prize" },
          amount: "₹100 വീതം",
          countText: { ml: "100 പേർക്ക് (ആകെ ₹10,000)", en: "100 Winners" },
        },
      ],
      color: "#3E7D32",
    },
    {
      id: "c2",
      code: "C2",
      name: {
        ml: "വിഭാഗം 2 (Category 2)",
        en: "Category 2 (C2)",
      },
      targetGroup: {
        ml: "പ്ലസ് വൺ, പ്ലസ് ടു, കോളേജ് വിദ്യാർത്ഥികൾ",
        en: "+1, +2 & College Students",
      },
      firstPrize: "₹50,000",
      prizes: [
        {
          place: { ml: "ഒന്നാം സമ്മാനം", en: "1st Prize" },
          amount: "₹50,000",
          countText: { ml: "ഒരാൾക്ക്", en: "1 Winner" },
          highlight: true,
        },
        {
          place: { ml: "രണ്ടാം സമ്മാനം", en: "2nd Prize" },
          amount: "₹5,000 വീതം",
          countText: { ml: "2 പേർക്ക് (ആകെ ₹10,000)", en: "2 Winners" },
        },
        {
          place: { ml: "മൂന്നാം സമ്മാനം", en: "3rd Prize" },
          amount: "₹1,000 വീതം",
          countText: { ml: "10 പേർക്ക് (ആകെ ₹10,000)", en: "10 Winners" },
        },
        {
          place: { ml: "നാലാം സമ്മാനം", en: "4th Prize" },
          amount: "₹500 വീതം",
          countText: { ml: "20 പേർക്ക് (ആകെ ₹10,000)", en: "20 Winners" },
        },
        {
          place: { ml: "അഞ്ചാം സമ്മാനം", en: "5th Prize" },
          amount: "₹100 വീതം",
          countText: { ml: "100 പേർക്ക് (ആകെ ₹10,000)", en: "100 Winners" },
        },
      ],
      color: "#D99A00",
    },
    {
      id: "c3",
      code: "C3",
      name: {
        ml: "വിഭാഗം 3 (Category 3)",
        en: "Category 3 (C3)",
      },
      targetGroup: {
        ml: "പി. ജി & Above, പൊതുജനങ്ങൾ, PSC ഉദ്യോഗാർത്ഥികൾ",
        en: "PG & Above, General Public & PSC Aspirants",
      },
      firstPrize: "₹1,00,000",
      prizes: [
        {
          place: { ml: "ഒന്നാം സമ്മാനം", en: "1st Prize (Mega Champion)" },
          amount: "₹1,00,000",
          countText: { ml: "ഒരാൾക്ക്", en: "1 Winner" },
          highlight: true,
        },
        {
          place: { ml: "രണ്ടാം സമ്മാനം", en: "2nd Prize" },
          amount: "₹5,00,0 വീതം",
          countText: { ml: "2 പേർക്ക് (ആകെ ₹10,000)", en: "2 Winners" },
        },
        {
          place: { ml: "മൂന്നാം സമ്മാനം", en: "3rd Prize" },
          amount: "₹1,000 വീതം",
          countText: { ml: "10 പേർക്ക് (ആകെ ₹10,000)", en: "10 Winners" },
        },
        {
          place: { ml: "നാലാം സമ്മാനം", en: "4th Prize" },
          amount: "₹500 വീതം",
          countText: { ml: "20 പേർക്ക് (ആകെ ₹10,000)", en: "20 Winners" },
        },
        {
          place: { ml: "അഞ്ചാം സമ്മാനം", en: "5th Prize" },
          amount: "₹100 വീതം",
          countText: { ml: "150 പേർക്ക് (ആകെ ₹15,000)", en: "150 Winners" },
        },
      ],
      color: "#F4B400",
    },
  ],

  // 11 Exam Subjects / Topics (100 Questions)
  syllabusTopics: [
    { number: 1, name: { ml: "പൊതുവിജ്ഞാനം", en: "General Knowledge" }, questionsCount: 15 },
    { number: 2, name: { ml: "ചരിത്രം", en: "History" }, questionsCount: 10 },
    { number: 3, name: { ml: "ശാസ്ത്രവും ബഹിരാകാശവും", en: "Science & Space" }, questionsCount: 10 },
    { number: 4, name: { ml: "കേരള വിജ്ഞാനം", en: "Kerala Knowledge & Heritage" }, questionsCount: 15 },
    { number: 5, name: { ml: "ഭരണഘടനയും പൗരബോധവും", en: "Constitution & Civics" }, questionsCount: 10 },
    { number: 6, name: { ml: "ലോക വിജ്ഞാനവും ഭൂമിശാസ്ത്രവും", en: "World & Geography" }, questionsCount: 10 },
    { number: 7, name: { ml: "സാഹിത്യവും കലയും സംസ്കാരവും", en: "Literature, Art & Culture" }, questionsCount: 10 },
    { number: 8, name: { ml: "ഇന്ത്യൻ തത്ത്വചിന്തയും ആത്മീയ വിജ്ഞാനവും", en: "Indian Philosophy & Spiritual Heritage" }, questionsCount: 10 },
    { number: 9, name: { ml: "സമകാലിക സംഭവങ്ങൾ", en: "Current Affairs" }, questionsCount: 5 },
    { number: 10, name: { ml: "കമ്പ്യൂട്ടറും സാങ്കേതികവിദ്യയും", en: "Computers & Information Technology" }, questionsCount: 3 },
    { number: 11, name: { ml: "പരിസ്ഥിതിയും പ്രകൃതിയും", en: "Environment & Ecology" }, questionsCount: 2 },
  ],

  // 7-Step Registration & Exam Process
  registrationSteps: [
    {
      step: 1,
      title: { ml: "ലിങ്ക് തുറക്കുക", en: "Open Registration Link" },
      desc: {
        ml: "ആദ്യം നൽകുന്ന Google Form ലിങ്ക് തുറക്കുക.",
        en: "Open the designated official online Google Form registration link.",
      },
    },
    {
      step: 2,
      title: { ml: "വിവരങ്ങൾ നൽകുക", en: "Submit Candidate Details" },
      desc: {
        ml: "ആവശ്യപ്പെട്ട വ്യക്തിഗത വിവരങ്ങളും വിഭാഗവും നൽകി ഫോം Submit ചെയ്യുക.",
        en: "Fill in candidate name, category (C1, C2, or C3), phone, and district details.",
      },
    },
    {
      step: 3,
      title: { ml: "രജിസ്ട്രേഷൻ ഫീസ്", en: "Pay Registration Fee" },
      desc: {
        ml: "രജിസ്ട്രേഷൻ ഫീസ് ₹100 അടയ്ക്കുന്നതിനുള്ള നിർദേശങ്ങൾ പാലിക്കുക.",
        en: "Complete the nominal registration fee payment of ₹100 via UPI/QR code.",
      },
    },
    {
      step: 4,
      title: { ml: "Confirmation Code സൂക്ഷിക്കുക", en: "Save Confirmation Code" },
      desc: {
        ml: "രജിസ്ട്രേഷൻ പൂർത്തിയായാൽ ലഭിക്കുന്ന confirmation code നിർബന്ധമായും സൂക്ഷിക്കുക. Quiz competition ഹാളിൽ കയറണമെങ്കിൽ രജിസ്റ്റർ confirmation കോഡ് കാണിക്കേണ്ടതാണ്.",
        en: "Safely preserve your registration confirmation code. Entry to the examination hall requires this code.",
      },
      important: true,
    },
    {
      step: 5,
      title: { ml: "ജില്ലാതല സെന്റർ വിവരങ്ങൾ", en: "District Center Allotment" },
      desc: {
        ml: "പരീക്ഷയ്ക്കുള്ള ജില്ലാതല സെന്റർ വിവരങ്ങൾ രജിസ്ട്രേഷൻ അവസാന തീയതി കഴിഞ്ഞു രജിസ്റ്റർ ചെയ്തവരെ നേരിട്ട് അറിയിക്കും.",
        en: "District examination centers will be assigned and notified to all registered candidates after deadline.",
      },
    },
    {
      step: 6,
      title: { ml: "സെന്ററിൽ റിപ്പോർട്ട് ചെയ്യുക", en: "Report at Center with Mobile" },
      desc: {
        ml: "പരീക്ഷാദിവസം നിശ്ചിത സെന്ററിൽ എത്തി സ്വന്തം മൊബൈൽ ഫോൺ ഉപയോഗിച്ച് ക്വിസ് വെബ്സൈറ്റിൽ പ്രവേശിക്കുക.",
        en: "Arrive at your district center with your charged mobile smartphone and access the test portal.",
      },
    },
    {
      step: 7,
      title: { ml: "ലോഗിൻ ചെയ്ത് പരീക്ഷ എഴുതുക", en: "Live Exam with Hall Credentials" },
      desc: {
        ml: "ക്വിസ് സമയത്ത് നൽകുന്ന ലിങ്കിലൂടെ വെബ്സൈറ്റിൽ കയറി exam ഹാളിൽ നൽകുന്ന ID, പാസ്വേഡ് ഉപയോഗിച്ച് ലോഗിൻ ചെയ്ത് പരീക്ഷ എഴുതുക.",
        en: "Sign in using unique hall login credentials (ID & password) issued right at test time.",
      },
    },
  ],

  // Key Guidelines
  keyGuidelines: [
    {
      ml: "രജിസ്ട്രേഷൻ ഫീസ്: ₹100 മാത്രം.",
      en: "Registration Fee: ₹100 only.",
    },
    {
      ml: "പരീക്ഷയിൽ 100 ഒബ്ജക്റ്റീവ് ചോദ്യങ്ങൾ ഉണ്ടായിരിക്കും.",
      en: "Total of 100 multiple-choice questions.",
    },
    {
      ml: "പരീക്ഷാസമയം: കൃത്യം 60 മിനിറ്റ് (1 മണിക്കൂർ).",
      en: "Total exam duration: 60 minutes (1 hour).",
    },
    {
      ml: "ഓരോ ചോദ്യത്തിനും ശരാശരി 36 സെക്കൻഡ് സമയം ലഭിക്കും.",
      en: "Average time available per question: 36 seconds.",
    },
    {
      ml: "പരീക്ഷ മൊബൈൽ ഫോൺ ഉപയോഗിച്ച് നിശ്ചിത ജില്ലാ സെന്ററിൽ വെച്ച് ഓൺലൈനായി എഴുതണം.",
      en: "Exam must be taken on mobile phone at the assigned district center.",
    },
    {
      ml: "പരീക്ഷയ്ക്കുള്ള ലിങ്കിൽ ID, പാസ്വേഡ് എന്നിവ നൽകി (exam ഹാളിൽ നൽകുന്നതാണ്) വെബ്സൈറ്റിൽ പ്രവേശിക്കണം.",
      en: "Exam hall access ID and password will be handed out directly in the hall.",
    },
    {
      ml: "തെറ്റായ ഉത്തരങ്ങൾക്ക് നെഗറ്റീവ് മാർക്ക് ഉണ്ടായിരിക്കും.",
      en: "Negative marking applies for wrong answers.",
    },
    {
      ml: "പരീക്ഷ പൂർത്തിയാക്കിയശേഷം വെബ്സൈറ്റിൽ സ്വന്തം മാർക്ക് തത്സമയം കാണാൻ സാധിക്കും.",
      en: "Instant display of candidate marks on screen upon exam completion.",
    },
    {
      ml: "തുല്യ മാർക്ക് ലഭിക്കുന്ന സാഹചര്യത്തിൽ വിജയിയെ തീരുമാനിക്കുന്ന രീതി ഔദ്യോഗിക മത്സരനിയമങ്ങളിൽ വ്യക്തമാക്കുന്നതാണ്.",
      en: "Tie-breaker resolution strictly complies with official contest regulatory criteria.",
    },
    {
      ml: "പരീക്ഷാ സെന്റർ, തീയതി, സമയം എന്നിവ രജിസ്റ്റർ ചെയ്തവരെ നേരിട്ട് അറിയിക്കും.",
      en: "Exact venue address, date, and timings will be conveyed directly to registered participants.",
    },
    {
      ml: "രജിസ്ട്രേഷൻ അവസാന തീയതി: ഡിസംബർ 31.",
      en: "Final deadline for candidate registrations: December 31.",
    },
  ],
};
