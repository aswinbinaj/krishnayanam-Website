"use client";

import React from "react";
import { PolicyLayout, PolicySection } from "@/components/ui/PolicyLayout";

const sections: PolicySection[] = [
  {
    title: {
      ml: "ഞങ്ങൾ ശേഖരിക്കുന്ന വിവരങ്ങൾ",
      en: "Information We Collect",
    },
    paragraphs: {
      ml: [
        "കൃഷ്ണായനം സ്പിരിച്വൽ ആന്റ് ചാരിറ്റി ഓർഗനൈസേഷന്റെ വെബ്‌സൈറ്റിലൂടെ (https://krishnayanam.org) വിവിധ പരിപാടികൾക്കായി രജിസ്റ്റർ ചെയ്യുമ്പോഴോ, കൃഷ്ണായനം നോളജ് ക്വസ്റ്റിൽ അപേക്ഷിക്കുമ്പോഴോ, സംഭാവന നൽകുമ്പോഴോ, സ്റ്റോറിൽ നിന്ന് ഉൽപ്പന്നങ്ങൾ ഓർഡർ ചെയ്യുമ്പോഴോ താഴെ പറയുന്ന വിവരങ്ങൾ ശേഖരിക്കാവുന്നതാണ്:",
      ],
      en: [
        "When you register for programs or events, apply for Krishnayanam Knowledge Quest, submit an enquiry for Punniya Theertha Yathrakal or Free Medical Camps, make a voluntary contribution, or place an order in the Sacred Store, we may collect:",
      ],
    },
    bullets: {
      ml: [
        "നിങ്ങളുടെ പൂർണ്ണ നാമം, ഫോൺ / WhatsApp നമ്പർ, ഇമെയിൽ വിലാസം",
        "സ്റ്റോർ ഡെലിവറിക്കായുള്ള തപാൽ മേൽവിലാസവും പിൻ കോഡും",
        "നോളജ് ക്വസ്റ്റ് രജിസ്ട്രേഷനുമായി ബന്ധപ്പെട്ട ജില്ല, വിഭാഗം (C1, C2, C3), വിദ്യാഭ്യാസ യോഗ്യത വിവരങ്ങൾ",
        "ബ്രൗസറിലെ പ്രാദേശിക സ്റ്റോറേജിൽ (localStorage) സൂക്ഷിക്കുന്ന ഷോപ്പിംഗ് കാർട്ട്, ഇഷ്ടപ്പെട്ട ഉൽപ്പന്നങ്ങൾ (Wishlist) എന്നിവ",
      ],
      en: [
        "Full name, phone / WhatsApp contact number, and email address",
        "Postal shipping address and PIN code for Sacred Store deliveries",
        "Candidate district, category (C1, C2, C3), and qualification details for Knowledge Quest registrations",
        "Browser-local cart and wishlist preferences stored in localStorage on your device",
      ],
    },
  },
  {
    title: {
      ml: "വിവരങ്ങൾ ഉപയോഗിക്കുന്ന രീതി",
      en: "How We Use Your Information",
    },
    bullets: {
      ml: [
        "പരിപാടികൾ, സത്സംഗങ്ങൾ, നോളജ് ക്വസ്റ്റ് എന്നിവയുടെ രജിസ്ട്രേഷൻ നടപടികളും അറിയിപ്പുകളും കൃത്യമായി നൽകുന്നതിന്",
        "ഉൽപ്പന്ന ഓർഡറുകൾ തയ്യാറാക്കി നിങ്ങളുടെ മേൽവിലാസത്തിൽ എത്തിക്കുന്നതിനും ട്രാക്കിംഗ് വിവരങ്ങൾ കൈമാറുന്നതിനും",
        "സംഭാവനകൾക്കും ട്രസ്റ്റ് സേവനങ്ങൾക്കുമുള്ള രസീതുകളും സ്ഥിരീകരണങ്ങളും നൽകുന്നതിന്",
        "കൃഷ്ണായനത്തിന്റെ ആത്മീയ സംഗമങ്ങൾ, തീർത്ഥയാത്രകൾ, സൗജന്യ മെഡിക്കൽ ക്യാമ്പുകൾ എന്നിവയെക്കുറിച്ചുള്ള അറിയിപ്പുകൾ പങ്കുവെക്കുന്നതിന്",
      ],
      en: [
        "To process event, satsang, medical camp, and Knowledge Quest registrations and share timely schedules",
        "To dispatch items ordered through the Sacred Store and share tracking updates via WhatsApp or email",
        "To acknowledge voluntary contributions and prepare official trust receipts",
        "To communicate authentic updates regarding upcoming spiritual conclaves and Punniya Theertha Yathrakal",
      ],
    },
  },
  {
    title: {
      ml: "വിവര സുരക്ഷയും സ്വകാര്യതയും",
      en: "Data Security & Non-Disclosure",
    },
    paragraphs: {
      ml: [
        "ഭക്തജനങ്ങളുടെയും ദാതാക്കളുടെയും വിദ്യാർത്ഥികളുടെയും വ്യക്തിഗത വിവരങ്ങൾ സുരക്ഷിതമായി സൂക്ഷിക്കാൻ ഞങ്ങൾ പ്രതിജ്ഞാബദ്ധരാണ്. നിങ്ങളുടെ വ്യക്തിഗത വിവരങ്ങൾ ഒരു കാരണവശാലും വാണിജ്യ താല്പര്യങ്ങൾക്കായി മൂന്നാം കക്ഷികൾക്ക് വിൽക്കുകയോ കൈമാറുകയോ ചെയ്യുന്നതല്ല.",
      ],
      en: [
        "We are committed to protecting the personal information of all devotees, donors, store patrons, and quiz participants. Under no circumstances do we sell, rent, or trade your personal details with third-party marketers.",
      ],
    },
  },
  {
    title: {
      ml: "ബന്ധപ്പെടാനുള്ള വിവരങ്ങൾ",
      en: "Privacy Enquiries & Contact",
    },
    paragraphs: {
      ml: [
        "ഈ സ്വകാര്യതാ നയത്തെക്കുറിച്ച് എന്തെങ്കിലും സംശയങ്ങളോ വിവരങ്ങൾ തിരുത്തുന്നതിനുള്ള ആവശ്യങ്ങളോ ഉണ്ടെങ്കിൽ contact@krishnayanam.org എന്ന ഇമെയിലിലോ +91 95620 39084 എന്ന ഹെൽപ്പ്‌ലൈൻ നമ്പറിലോ ബന്ധപ്പെടാവുന്നതാണ്.",
      ],
      en: [
        "If you have any questions regarding this Privacy Policy or wish to update or remove submitted enquiry details, please write to contact@krishnayanam.org or call our helpline at +91 95620 39084.",
      ],
    },
  },
];

export default function PrivacyPolicyPage() {
  return (
    <PolicyLayout
      activePath="/privacy-policy"
      badge={{ ml: "നിയമപരമായ നയം", en: "Legal Policy" }}
      title={{ ml: "സ്വകാര്യതാ നയം", en: "Privacy Policy" }}
      subtitle={{
        ml: "ഭക്തജനങ്ങളുടെയും സന്ദർശകരുടെയും സ്വകാര്യതയും വിവര സുരക്ഷയും സംബന്ധിച്ച കൃഷ്ണായനത്തിന്റെ നയം.",
        en: "How Krishnayanam Spiritual and Charity Organisation respects, protects, and handles visitor and devotee information.",
      }}
      breadcrumbLabel={{ ml: "സ്വകാര്യതാ നയം", en: "Privacy Policy" }}
      effectiveDate={{
        ml: "പ്രാബല്യ തീയതി: 1 ജനുവരി 2026 • അവസാനം പുതുക്കിയത്: ഡിസംബർ 2026",
        en: "Effective Date: 1 January 2026 • Last Updated: December 2026",
      }}
      intro={{
        ml: "കൃഷ്ണായനം സ്പിരിച്വൽ ആന്റ് ചാരിറ്റി ഓർഗനൈസേഷൻ (Reg. No. KLM/TC/576/2015), സൗത്ത് മൈനാഗപ്പള്ളി, കൊല്ലം-690519 നടത്തുന്ന https://krishnayanam.org വെബ്‌സൈറ്റ് ഉപയോഗിക്കുന്ന സന്ദർശകരുടെ സ്വകാര്യത സംരക്ഷിക്കുന്നതിനാണ് ഈ നയം രൂപപ്പെടുത്തിയിട്ടുള്ളത്.",
        en: "This Privacy Policy governs the collection and stewardship of information across https://krishnayanam.org, operated by Krishnayanam Spiritual and Charity Organisation (Reg. No. KLM/TC/576/2015), South Mynagappally, Kollam, Kerala - 690519.",
      }}
      sections={sections}
    />
  );
}
