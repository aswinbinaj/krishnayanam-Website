"use client";

import React from "react";
import { PolicyLayout, PolicySection } from "@/components/ui/PolicyLayout";

const sections: PolicySection[] = [
  {
    title: {
      ml: "ഓർഡർ പ്രോസസ്സിംഗും ഡിസ്പാച്ച് സമയവും",
      en: "Processing & Dispatch Time",
    },
    paragraphs: {
      ml: [
        "സ്റ്റോക്കിലുള്ള എല്ലാ പൂജാ സാമഗ്രികളും പുസ്തകങ്ങളും ഔഷധ ഉൽപ്പന്നങ്ങളും ഓർഡർ ലഭിച്ച് 24 മുതൽ 48 പ്രവൃത്തി മണിക്കൂറുകൾക്കുള്ളിൽ കൊല്ലം സൗത്ത് മൈനാഗപ്പള്ളി (Pin: 690519) കേന്ദ്രത്തിൽ നിന്ന് സുരക്ഷിതമായി പാക്ക് ചെയ്ത് അയക്കുന്നതാണ്.",
      ],
      en: [
        "All in-stock sacred store items, publications, and traditional preparations are carefully packed and dispatched from our center in South Mynagappally, Kollam (Pin: 690519) within 24 to 48 business hours.",
      ],
    },
  },
  {
    title: {
      ml: "പ്രതീക്ഷിക്കുന്ന ഡെലിവറി സമയം",
      en: "Estimated Delivery Timelines",
    },
    bullets: {
      ml: [
        "കേരളത്തിനുള്ളിൽ: 2 മുതൽ 4 പ്രവൃത്തി ദിവസങ്ങൾക്കുള്ളിൽ.",
        "ദക്ഷിണേന്ത്യയിലെ മറ്റ് സംസ്ഥാനങ്ങളിൽ: 3 മുതൽ 5 പ്രവൃത്തി ദിവസങ്ങൾക്കുള്ളിൽ.",
        "മറ്റ് ഇന്ത്യൻ സംസ്ഥാനങ്ങളിൽ: 5 മുതൽ 7 പ്രവൃത്തി ദിവസങ്ങൾക്കുള്ളിൽ.",
      ],
      en: [
        "Within Kerala: 2 to 4 business days.",
        "Rest of South India: 3 to 5 business days.",
        "All other Indian states & union territories: 5 to 7 business days.",
      ],
    },
  },
  {
    title: {
      ml: "ഷിപ്പിംഗ് ചാർജുകൾ",
      en: "Shipping & Delivery Charges",
    },
    paragraphs: {
      ml: [
        "₹500-ന് മുകളിലുള്ള എല്ലാ ഓർഡറുകൾക്കും ഡെലിവറി പൂർണ്ണമായും സൗജന്യമാണ്. ₹500 അല്ലെങ്കിൽ അതിൽ താഴെയുള്ള ഓർഡറുകൾക്ക് ₹50 മാത്രമാണ് ഡെലിവറി ചാർജ് ഈടാക്കുന്നത്.",
      ],
      en: [
        "Orders above ₹500 qualify for complimentary Free Delivery. For orders of ₹500 or below, a flat subsidized delivery charge of ₹50 applies.",
      ],
    },
  },
  {
    title: {
      ml: "ഓർഡർ ട്രാക്കിംഗും സഹായവും",
      en: "Order Tracking & Delivery Support",
    },
    paragraphs: {
      ml: [
        "ഉൽപ്പന്നം അയച്ചു കഴിഞ്ഞാൽ കൊറിയർ / പോസ്റ്റൽ ട്രാക്കിംഗ് ലിങ്ക് നിങ്ങളുടെ WhatsApp നമ്പറിലും ഇമെയിലിലും ലഭ്യമാക്കുന്നതാണ്. ഡെലിവറിയുമായി ബന്ധപ്പെട്ട സംശയങ്ങൾക്ക് +91 90723 33297 അല്ലെങ്കിൽ +91 95620 39084 എന്നീ നമ്പറുകളിൽ ബന്ധപ്പെടാം.",
      ],
      en: [
        "Once your parcel leaves our dispatch center, tracking details are shared via WhatsApp and email. For any delivery enquiries or address updates prior to dispatch, please reach out on +91 90723 33297 or +91 95620 39084.",
      ],
    },
  },
];

export default function ShippingPolicyPage() {
  return (
    <PolicyLayout
      activePath="/shipping-policy"
      badge={{ ml: "സ്റ്റോർ ഡെലിവറി", en: "Store Delivery" }}
      title={{ ml: "ഷിപ്പിംഗ് നയം", en: "Shipping Policy" }}
      subtitle={{
        ml: "കേരളത്തിലുടനീളവും ഇന്ത്യയിലെ മറ്റ് സംസ്ഥാനങ്ങളിലേക്കുമുള്ള ഡെലിവറി സമയക്രമവും നിരക്കുകളും.",
        en: "Dispatch schedules, estimated delivery windows across Kerala and India, and shipping fee structure.",
      }}
      breadcrumbLabel={{ ml: "ഷിപ്പിംഗ് നയം", en: "Shipping Policy" }}
      effectiveDate={{
        ml: "പ്രാബല്യ തീയതി: 1 ജനുവരി 2026 • അവസാനം പുതുക്കിയത്: ഡിസംബർ 2026",
        en: "Effective Date: 1 January 2026 • Last Updated: December 2026",
      }}
      intro={{
        ml: "കൃഷ്ണായനം ആത്മീയ സ്റ്റോറിലെ പൂജാ സാമഗ്രികൾ, ധർമ്മ ഗ്രന്ഥങ്ങൾ, സാത്വിക ഉൽപ്പന്നങ്ങൾ എന്നിവ കേരളത്തിലുടനീളവും ഇന്ത്യയിലെ എല്ലാ സംസ്ഥാനങ്ങളിലേക്കും സുരക്ഷിതമായി എത്തിച്ചു നൽകുന്നു.",
        en: "Krishnayanam Sacred Store delivers authentic pooja essentials, books, apparel, and ayurvedic wellness products safely across Kerala and every state across India.",
      }}
      sections={sections}
    />
  );
}
