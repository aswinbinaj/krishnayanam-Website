"use client";

import React from "react";
import { PolicyLayout, PolicySection } from "@/components/ui/PolicyLayout";

const sections: PolicySection[] = [
  {
    title: {
      ml: "വെബ്‌സൈറ്റിന്റെ ലക്ഷ്യവും ഉപയോഗവും",
      en: "Purpose of the Platform",
    },
    paragraphs: {
      ml: [
        "കൊല്ലം ജില്ലയിലെ സൗത്ത് മൈനാഗപ്പള്ളി ആസ്ഥാനമായി പ്രവർത്തിക്കുന്ന കൃഷ്ണായനം സ്പിരിച്വൽ ആന്റ് ചാരിറ്റി ഓർഗനൈസേഷന്റെ ആത്മീയ, സാംസ്കാരിക, വിദ്യാഭ്യാസ, ജീവകാരുണ്യ പ്രവർത്തനങ്ങൾ പൊതുജനങ്ങളിലേക്ക് എത്തിക്കുന്നതിനായാണ് ഈ വെബ്‌സൈറ്റ് തയ്യാറാക്കിയിട്ടുള്ളത്.",
      ],
      en: [
        "This website serves as the official digital platform of Krishnayanam Spiritual and Charity Organisation (Kollam, Kerala) to share information on spiritual initiatives, charitable camps, cultural events, educational quizzes, pilgrimage updates, and sacred store offerings.",
      ],
    },
  },
  {
    title: {
      ml: "കൃഷ്ണായനം നോളജ് ക്വസ്റ്റ് പരീക്ഷാ നിബന്ധനകൾ",
      en: "Krishnayanam Knowledge Quest Rules",
    },
    bullets: {
      ml: [
        "പ്രത്യേക പരീക്ഷാ പോർട്ടലിൽ ലോഗിൻ ചെയ്യുന്നതിന് മുൻപ് നിർബന്ധിത നിയമങ്ങളും സത്യപ്രസ്താവനയും (Declaration) അംഗീകരിക്കേണ്ടതാണ്.",
        "പരീക്ഷയ്ക്ക് ലോഗിൻ ചെയ്ത ശേഷം പരീക്ഷ കഴിയുന്നത് വരെ സ്ക്രീൻ ക്ലോസ് ചെയ്യാനോ മിനിമൈസ് ചെയ്യാനോ പാടില്ല; അങ്ങനെ ചെയ്താൽ പരീക്ഷയിൽ നിന്ന് exit ആക്കുന്നതാണ്.",
        "പരീക്ഷയിൽ MCQ ചോദ്യങ്ങൾ മാത്രമേ ഉണ്ടാകൂ. ഒരു തെറ്റായ ഉത്തരത്തിന് 1/3 നെഗറ്റീവ് മാർക്ക് ബാധകമായിരിക്കും.",
        "ഏതെങ്കിലും തരത്തിലുള്ള ക്രമക്കേടുകൾ (Malpractice) ഉണ്ടായാൽ കർശനമായ നിയമപരമായ നടപടികൾ സ്വീകരിക്കുന്നതാണ്.",
      ],
      en: [
        "Candidates must review and accept all pre-exam rules and the mandatory declaration before starting the exam on the designated exam portal.",
        "Once logged in, closing or minimizing the screen before finishing is strictly prohibited and will immediately exit the candidate from the exam.",
        "Questions are strictly MCQ format across 3 categories (C1, C2, C3), with 1/3 negative marking deducted for each wrong answer.",
        "Any form of malpractice during the examination will lead to strict legal action.",
      ],
    },
  },
  {
    title: {
      ml: "സ്വമേധയായുള്ള സംഭാവനകൾ",
      en: "Voluntary Contributions",
    },
    paragraphs: {
      ml: [
        "കൃഷ്ണായനത്തിന്റെ ആത്മീയ യജ്ഞങ്ങൾ, സൗജന്യ മെഡിക്കൽ & പ്രകൃതിചികിത്സാ ക്യാമ്പുകൾ, വിദ്യാഭ്യാസ സഹായങ്ങൾ എന്നിവയ്ക്കായി നൽകുന്ന സംഭാവനകൾ പൂർണ്ണമായും സ്വമേധയാ ഉള്ളവയാണ്.",
      ],
      en: [
        "All donations contributed toward Krishnayanam's medical & naturopathy camps, educational assistance, and spiritual initiatives are purely voluntary charitable offerings.",
      ],
    },
  },
  {
    title: {
      ml: "ബൗദ്ധിക സ്വത്തവകാശവും നിയമപരിധിയും",
      en: "Intellectual Property & Jurisdiction",
    },
    paragraphs: {
      ml: [
        "ഈ വെബ്‌സൈറ്റിലെ ലോഗോ, മണ്ഡല ചിഹ്നം, ചിത്രങ്ങൾ, ലേഖനങ്ങൾ, സിലബസ് ഉള്ളടക്കം എന്നിവ കൃഷ്ണായനം സ്പിരിച്വൽ ആന്റ് ചാരിറ്റി ഓർഗനൈസേഷന്റെ സ്വത്താണ്. മുൻകൂർ അനുമതിയില്ലാതെ ഇവ വാണിജ്യ ആവശ്യങ്ങൾക്ക് പകർത്താൻ പാടില്ല.",
        "വെബ്‌സൈറ്റുമായി ബന്ധപ്പെട്ട ഏതൊരു നിയമതർക്കവും ഭാരതീയ നിയമങ്ങൾക്കും കേരളത്തിലെ കൊല്ലം കോടതികളുടെ അധികാരപരിധിക്കും വിധേയമായിരിക്കും.",
      ],
      en: [
        "All sacred mandala emblems, logos, articles, event flows, and multimedia assets belong to Krishnayanam Spiritual and Charity Organisation and may not be reproduced commercially without prior written consent.",
        "Any legal matters or disputes arising from use of this website shall be governed by the laws of India under the exclusive jurisdiction of the courts in Kollam, Kerala.",
      ],
    },
  },
];

export default function TermsPage() {
  return (
    <PolicyLayout
      activePath="/terms"
      badge={{ ml: "നിയമപരമായ നിബന്ധനകൾ", en: "Terms & Conditions" }}
      title={{ ml: "ഉപയോഗ നിബന്ധനകൾ", en: "Terms of Service" }}
      subtitle={{
        ml: "കൃഷ്ണായനം വെബ്‌സൈറ്റും അനുബന്ധ സേവനങ്ങളും ഉപയോഗിക്കുന്നതിനുള്ള നിബന്ധനകളും ചട്ടങ്ങളും.",
        en: "Terms, conditions, and competition guidelines governing the use of Krishnayanam's website and initiatives.",
      }}
      breadcrumbLabel={{ ml: "നിബന്ധനകൾ", en: "Terms of Service" }}
      effectiveDate={{
        ml: "പ്രാബല്യ തീയതി: 1 ജനുവരി 2026 • അവസാനം പുതുക്കിയത്: ഡിസംബർ 2026",
        en: "Effective Date: 1 January 2026 • Last Updated: December 2026",
      }}
      intro={{
        ml: "കൃഷ്ണായനം വെബ്‌സൈറ്റ് സന്ദർശിക്കുകയും ഞങ്ങളുടെ പരിപാടികളിലും സേവനങ്ങളിലും പങ്കാളികളാവുകയും ചെയ്യുന്നതിലൂടെ താഴെ പറയുന്ന നിബന്ധനകൾ നിങ്ങൾ അംഗീകരിക്കുന്നതായി കണക്കാക്കും.",
        en: "Welcome to Krishnayanam. By accessing this website, registering for initiatives, or ordering from the Sacred Store, you agree to comply with and be bound by the following Terms of Service.",
      }}
      sections={sections}
    />
  );
}
