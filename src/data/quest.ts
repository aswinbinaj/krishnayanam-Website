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
  questionsCount: number;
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
  c1c2Questions: number;
  c3Questions: number;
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
    en: "Over ₹3 Lakhs Cash Prize — All-Kerala Online Quiz Competition",
  },
  mode: {
    ml: "ഓൺലൈൻ പൊതുവിജ്ഞാന മത്സരം (മൊബൈൽ / കമ്പ്യൂട്ടർ)",
    en: "Online General Knowledge Examination (Mobile / Desktop / Tablet)",
  },
  registrationFee: 100,
  registrationFeeText: "₹100 മാത്രം",
  categoryQuestions: {
    c1: 500,
    c2: 500,
    c3: 1000,
  },
  durationMinutes: 60,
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
      questionsCount: 500,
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
      questionsCount: 500,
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
      questionsCount: 1000,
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
          countText: { ml: "150 പേർക്ക് (ആകെ ₹15,000)", en: "150 Winners" },
        },
      ],
      color: "#F4B400",
    },
  ],

  // 11 Exam Subjects / Topics (C1 & C2: 500 Questions, C3: 1000 Questions)
  syllabusTopics: [
    { number: 1, name: { ml: "പൊതുവിജ്ഞാനം", en: "General Knowledge" }, c1c2Questions: 75, c3Questions: 150 },
    { number: 2, name: { ml: "ചരിത്രം", en: "History" }, c1c2Questions: 50, c3Questions: 100 },
    { number: 3, name: { ml: "ശാസ്ത്രവും ബഹിരാകാശവും", en: "Science & Space" }, c1c2Questions: 50, c3Questions: 100 },
    { number: 4, name: { ml: "കേരള വിജ്ഞാനം", en: "Kerala Knowledge & Heritage" }, c1c2Questions: 75, c3Questions: 150 },
    { number: 5, name: { ml: "ഭരണഘടനയും പൗരബോധവും", en: "Constitution & Civics" }, c1c2Questions: 50, c3Questions: 100 },
    { number: 6, name: { ml: "ലോക വിജ്ഞാനവും ഭൂമിശാസ്ത്രവും", en: "World & Geography" }, c1c2Questions: 50, c3Questions: 100 },
    { number: 7, name: { ml: "സാഹിത്യവും കലയും സംസ്കാരവും", en: "Literature, Art & Culture" }, c1c2Questions: 50, c3Questions: 100 },
    { number: 8, name: { ml: "ഇന്ത്യൻ തത്ത്വചിന്തയും ആത്മീയ വിജ്ഞാനവും", en: "Indian Philosophy & Spiritual Heritage" }, c1c2Questions: 50, c3Questions: 100 },
    { number: 9, name: { ml: "സമകാലിക സംഭവങ്ങൾ", en: "Current Affairs" }, c1c2Questions: 25, c3Questions: 50 },
    { number: 10, name: { ml: "കമ്പ്യൂട്ടറും സാങ്കേതികവിദ്യയും", en: "Computers & Information Technology" }, c1c2Questions: 15, c3Questions: 30 },
    { number: 11, name: { ml: "പരിസ്ഥിതിയും പ്രകൃതിയും", en: "Environment & Ecology" }, c1c2Questions: 10, c3Questions: 20 },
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
      title: { ml: "സെന്ററിൽ റിപ്പോർട്ട് ചെയ്യുക", en: "Report & Access Exam Portal" },
      desc: {
        ml: "പരീക്ഷാദിവസം നിശ്ചിത സെന്ററിൽ എത്തി മൊബൈലോ കമ്പ്യൂട്ടറോ മറ്റ് ഉപകരണങ്ങളോ ഉപയോഗിച്ച് ക്വിസ് വെബ്സൈറ്റിൽ പ്രവേശിക്കുക.",
        en: "Arrive at your district center on exam day and access the quiz portal using your mobile, tablet, or computer.",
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
      ml: "പരീക്ഷ ആരംഭിക്കുന്നതിന് മുൻപ് തന്നെ പരീക്ഷയുടെ Rules & Regulations സത്യപ്രസ്താവന (Declaration) ഉൾപ്പെടെ സ്ക്രീനിൽ കാണിക്കും.",
      en: "Before starting the exam, complete Rules & Regulations with a mandatory Declaration will be displayed on your screen.",
    },
    {
      ml: "പരീക്ഷയിൽ MCQ (Multiple Choice Questions) രീതിയിലുള്ള ചോദ്യങ്ങൾ മാത്രമേ ഉണ്ടായിരിക്കൂ — Category 1: 500 ചോദ്യങ്ങൾ, Category 2: 500 ചോദ്യങ്ങൾ, Category 3: 1000 ചോദ്യങ്ങൾ.",
      en: "Only Multiple Choice Questions (MCQ type) will be asked — Category 1: 500 Questions, Category 2: 500 Questions, Category 3: 1,000 Questions.",
    },
    {
      ml: "ഓരോ വിഭാഗത്തിനുമുള്ള നിശ്ചിത സമയക്രമം പരീക്ഷാ ഹാളിലും പോർട്ടലിലും ലഭ്യമാക്കുന്നതാണ്.",
      en: "Category-specific exam timing and schedule instructions are provided on the exam portal.",
    },
    {
      ml: "മൂന്ന് വിഭാഗങ്ങളിലായാണ് പരീക്ഷ നടക്കുന്നത് — Category 1 (5 മുതൽ 10-ാം ക്ലാസ് വരെ), Category 2 (+1, +2, കോളേജ് വിദ്യാർത്ഥികൾ), Category 3 (PSC ഉദ്യോഗാർത്ഥികൾ, പൊതുജനങ്ങൾ). ഓരോ വിഭാഗത്തിനും ചോദ്യങ്ങളുടെ രീതി വ്യത്യസ്തമായിരിക്കും; ഒരേ സമയത്ത് വ്യത്യസ്ത വിഭാഗങ്ങളിലുള്ളവർ ലോഗിൻ ചെയ്യുമ്പോൾ അതാത് വിഭാഗത്തിനുള്ള കൃത്യമായ ചോദ്യസെറ്റായിരിക്കും ലഭിക്കുക.",
      en: "Exam is conducted in 3 Categories — C1 (Class 5–10), C2 (+1/+2 & College), and C3 (PSC Candidates & General Public). Each category has a distinct question type; candidates logging in simultaneously across different categories receive the exact question set for their category.",
    },
    {
      ml: "exam-ന് login ചെയ്ത് കഴിഞ്ഞാൽ പരീക്ഷ കഴിയുന്നത് വരെ screen close ചെയ്യാനോ minimize ചെയ്യാനോ പാടില്ല. അങ്ങനെ ചെയ്താൽ exam-ൽ നിന്ന് exit ആക്കും.",
      en: "Once logged into the exam, you must NOT close or minimize the screen until the exam finishes; doing so will immediately exit you from the exam.",
    },
    {
      ml: "പരീക്ഷയിൽ എന്തെങ്കിലും തരത്തിലുള്ള ക്രമക്കേടുകൾ (Malpractice) ഉണ്ടായാൽ കർശനമായ നിയമപരമായ നടപടികൾ ഉണ്ടാകുന്നതാണ്.",
      en: "Any malpractice during the examination will lead to strict legal action.",
    },
    {
      ml: "ഒരു wrong answer-ന് 1/3 നെഗറ്റീവ് മാർക്ക് ഉണ്ടായിരിക്കും.",
      en: "Each wrong answer carries a 1/3 negative mark.",
    },
    {
      ml: "പരീക്ഷ കഴിയുമ്പോൾ തന്നെ സ്ക്രീനിൽ Total Qn Attended, Total Mark, Total Time Taken, Negative Marks എന്നിവ കാണിക്കും.",
      en: "Immediately upon finishing the exam, Total Questions Attended, Total Mark, Total Time Taken, and Negative Marks will be displayed on your screen.",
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
