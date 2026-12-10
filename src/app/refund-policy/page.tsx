"use client";

import React from "react";
import { PolicyLayout, PolicySection } from "@/components/ui/PolicyLayout";

const sections: PolicySection[] = [
  {
    title: {
      ml: "സ്റ്റോർ ഉൽപ്പന്നങ്ങളുടെ കേടുപാടുകൾ / മാറ്റി നൽകൽ",
      en: "Damaged or Defective Store Items",
    },
    paragraphs: {
      ml: [
        "കൃഷ്ണായനം ആത്മീയ സ്റ്റോറിൽ നിന്ന് ലഭിക്കുന്ന ഉൽപ്പന്നങ്ങൾ അയക്കുമ്പോൾ യാത്രാമധ്യേ കേടുപാടുകൾ സംഭവിക്കുകയോ തെറ്റായ ഉൽപ്പന്നം ലഭിക്കുകയോ ചെയ്താൽ ഡെലിവറി കഴിഞ്ഞ് 7 ദിവസത്തിനകം ഫോട്ടോ തെളിവ് സഹിതം contact@krishnayanam.org അല്ലെങ്കിൽ WhatsApp (+91 90723 33297) വഴി അറിയിക്കേണ്ടതാണ്.",
        "പരിശോധനയ്ക്ക് ശേഷം ഉൽപ്പന്നം സൗജന്യമായി മാറ്റി നൽകുകയോ മുഴുവൻ തുകയും തിരികെ നൽകുകയോ ചെയ്യുന്നതാണ്.",
      ],
      en: [
        "Every item from Krishnayanam Sacred Store is carefully inspected before dispatch. If you receive an item that is damaged in transit or defective, please notify us within 7 days of delivery with clear photos at contact@krishnayanam.org or WhatsApp +91 90723 33297.",
        "Upon verification, we will gladly arrange a replacement dispatch or issue a full refund to your original payment method.",
      ],
    },
  },
  {
    title: {
      ml: "പൂജാ ദ്രവ്യങ്ങളും പ്രസാദ ഉൽപ്പന്നങ്ങളും",
      en: "Consecrated Offerings & Consumables",
    },
    paragraphs: {
      ml: [
        "വിശുദ്ധിയും ശുചിത്വവും മുൻനിർത്തി ഭസ്മം, ചന്ദനം, ഔഷധ എണ്ണകൾ, പ്രസാദ വിഭവങ്ങൾ എന്നിവ പാക്കറ്റ് തുറന്നതിന് ശേഷം തിരികെ എടുക്കാൻ സാധിക്കുന്നതല്ല (ലഭിക്കുമ്പോൾ തന്നെ കേടുപാടുകൾ ഉള്ളവയൊഴികെ).",
      ],
      en: [
        "Due to sacred sanctity and hygiene considerations, opened packets of consecrated bhasmam, chandanam, herbal oils, and perishable prasadam items cannot be returned or exchanged unless received physically damaged.",
      ],
    },
  },
  {
    title: {
      ml: "ഓർഡർ റദ്ദാക്കൽ (Order Cancellation)",
      en: "Order Cancellation",
    },
    paragraphs: {
      ml: [
        "സ്റ്റോർ ഓർഡറുകൾ ഡിസ്പാച്ച് ചെയ്യുന്നതിന് മുൻപ് (സാധാരണയായി 24 മണിക്കൂറിനുള്ളിൽ) ഹെൽപ്പ്‌ലൈൻ വഴിയോ WhatsApp വഴിയോ ബന്ധപ്പെട്ട് റദ്ദാക്കാവുന്നതാണ്.",
      ],
      en: [
        "Store orders may be cancelled prior to dispatch (typically within 24 hours of order placement) by contacting our helpline desk or messaging WhatsApp +91 90723 33297 with your order reference number.",
      ],
    },
  },
  {
    title: {
      ml: "സംഭാവനകളും രജിസ്ട്രേഷൻ ഫീസുകളും",
      en: "Donations & Competition Registration Fees",
    },
    bullets: {
      ml: [
        "ജീവകാരുണ്യ-ആത്മീയ പ്രവർത്തനങ്ങൾക്കായി സ്വമേധയാ നൽകുന്ന സംഭാവനകൾ പ്രോസസ്സ് ചെയ്തുകഴിഞ്ഞാൽ തിരികെ നൽകുന്നതല്ല.",
        "സാങ്കേതിക തകരാർ മൂലം ഇരട്ടി തുക (Duplicate Transaction) കൈമാറ്റം ചെയ്യപ്പെട്ടാൽ ഇടപാട് രേഖകളുമായി ബന്ധപ്പെട്ടാൽ ഉടൻ പരിഹാരം നൽകുന്നതാണ്.",
        "നോളജ് ക്വസ്റ്റ് രജിസ്ട്രേഷൻ ഫീസ് (₹100) മത്സര നടത്തിപ്പ് ചെലവുകൾക്കായി വിനിയോഗിക്കുന്നതിനാൽ രജിസ്ട്രേഷൻ പൂർത്തിയായാൽ റീഫണ്ട് ലഭ്യമല്ല.",
      ],
      en: [
        "Voluntary charitable donations are final and non-refundable once processed.",
        "In the event of an accidental duplicate payment or failed transaction deduction, please share transaction details within 5 business days for prompt reconciliation.",
        "Krishnayanam Knowledge Quest registration fees (₹100) cover examination logistics and are non-refundable once confirmed.",
      ],
    },
  },
];

export default function RefundPolicyPage() {
  return (
    <PolicyLayout
      activePath="/refund-policy"
      badge={{ ml: "സ്റ്റോർ & ട്രസ്റ്റ് നയം", en: "Store & Trust Policy" }}
      title={{ ml: "റീഫണ്ട് & ക്യാൻസലേഷൻ നയം", en: "Refund & Cancellation Policy" }}
      subtitle={{
        ml: "സ്റ്റോർ ഉൽപ്പന്നങ്ങളുടെ മടക്കിനൽകൽ, കേടുപാടുകൾക്കുള്ള പരിഹാരം, സംഭാവനകൾ എന്നിവ സംബന്ധിച്ച നയം.",
        en: "Clear guidelines for Sacred Store returns, cancellations, replacement eligibility, and charitable contributions.",
      }}
      breadcrumbLabel={{ ml: "റീഫണ്ട് നയം", en: "Refund Policy" }}
      effectiveDate={{
        ml: "പ്രാബല്യ തീയതി: 1 ജനുവരി 2026 • അവസാനം പുതുക്കിയത്: ഡിസംബർ 2026",
        en: "Effective Date: 1 January 2026 • Last Updated: December 2026",
      }}
      intro={{
        ml: "കൃഷ്ണായനം ആത്മീയ സ്റ്റോർ ഉൽപ്പന്നങ്ങളുടെ ഗുണനിലവാരവും സുരക്ഷിതമായ വിതരണവും ഉറപ്പുവരുത്തുന്നതിനൊപ്പം സുതാര്യമായ റീഫണ്ട്-ക്യാൻസലേഷൻ നയവും ഞങ്ങൾ പിന്തുടരുന്നു.",
        en: "At Krishnayanam Sacred Store, we take utmost care to ensure the authenticity and safe delivery of every consecrated item and publication. Below are our return, cancellation, and refund terms.",
      }}
      sections={sections}
    />
  );
}
