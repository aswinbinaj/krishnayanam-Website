import { Program } from "@/types";

export const programCategories = [
  { id: "all", label: { ml: "എല്ലാ പദ്ധതികളും", en: "All Programs" } },
  { id: "spiritual", label: { ml: "ആത്മീയ പരിപാടികൾ", en: "Spiritual Programs" } },
  { id: "charity", label: { ml: "ചാരിറ്റി പ്രവർത്തനങ്ങൾ", en: "Charity Activities" } },
  { id: "knowledge", label: { ml: "വിജ്ഞാന മത്സരങ്ങൾ", en: "Knowledge Competitions" } },
  { id: "cultural", label: { ml: "സാംസ്കാരിക സംരംഭങ്ങൾ", en: "Cultural Initiatives" } },
  { id: "medical", label: { ml: "മെഡിക്കൽ ക്യാമ്പ്", en: "Medical Camps" } },
  { id: "pilgrimage", label: { ml: "തീർത്ഥ യാത്രകൾ", en: "Pilgrimages" } },
];

export const programsData: Program[] = [
  {
    id: "prog-1",
    slug: "panchamahayagam-spiritual",
    title: {
      ml: "പഞ്ചമഹായജ്ഞം - വേദ തന്ത്ര വിജ്ഞാന സംഗമം",
      en: "Panchamahayagam - Vedic Tantric Conclave",
    },
    category: "spiritual",
    categoryLabel: {
      ml: "ആത്മീയ പരിപാടികൾ",
      en: "Spiritual Programs",
    },
    shortDescription: {
      ml: "വിശ്വശാന്തിക്കായി കൊല്ലൂർ മൂകാംബിക തന്ത്രിയുടെ മുഖ്യ കാർമ്മികത്വത്തിൽ അഞ്ച് മഹാ യജ്ഞങ്ങൾ ഒരൊറ്റ വേദിയിൽ.",
      en: "Five transcendental Vedic Yagas conducted simultaneously under the guidance of Kollur Mookambika Temple Tantri.",
    },
    fullDescription: {
      ml: "കൃഷ്ണായനത്തിന്റെ ആഭിമുഖ്യത്തിൽ വിശ്വക്ഷേമത്തിനും പ്രകൃതി സമൃദ്ധിക്കും ജനങ്ങളുടെ സമഗ്ര ഐശ്വര്യത്തിനുമായി നടത്തുന്ന ചരിത്രപരമായ വേദ തന്ത്ര യജ്ഞമാണ് പഞ്ചമഹായജ്ഞം. നവഗ്രഹ യജ്ഞം, പുരുഷസൂക്ത യജ്ഞം, രുദ്ര യജ്ഞം, ധാരണാ സരസ്വതീ യജ്ഞം, കുബേര യജ്ഞം എന്നീ അഞ്ച് ദിവ്യ യജ്ഞങ്ങളാണ് ഒരേ യാഗശാലയിൽ സമ്പൂർണ്ണ ശാസ്ത്രവിധികളോടെ ആചരിക്കുന്നത്.",
      en: "Panchamahayagam is a historic spiritual milestone conducted under the auspices of Krishnayanam Trust for universal peace and prosperity. It unites five venerable Vedic sacrifices: Navagraha Yagam, Purusha Sooktha Yagam, Rudra Yagam, Dharana Saraswathi Yagam, and Kubera Yagam in a specially consecrated Yagashala.",
    },
    featuredImage: "https://images.unsplash.com/photo-1609766857041-ed402ea8069a?auto=format&fit=crop&w=1200&q=80",
    galleryImages: [
      "https://images.unsplash.com/photo-1609766857041-ed402ea8069a?auto=format&fit=crop&w=800&q=80",
      "https://images.unsplash.com/photo-1545239351-ef35f43d514b?auto=format&fit=crop&w=800&q=80",
      "https://images.unsplash.com/photo-1608755728617-aefab37d2edd?auto=format&fit=crop&w=800&q=80",
    ],
    schedule: {
      ml: "19 – 23 നവംബർ 2026 (രാവിലെ 05:00 മുതൽ രാത്രി 09:30 വരെ)",
      en: "19 – 23 November 2026 (05:00 AM to 09:30 PM daily)",
    },
    venue: {
      ml: "മതാതീത ആത്മീയ സംസ്ഥാൻ, ചീലന്തി മുക്ക്, നീണ്ടകര, കൊല്ലം",
      en: "Mathaatheetha Aathmeeya Sansthan, Cheelanthi Mukku, Neendakara, Kollam",
    },
    objectives: {
      ml: [
        "സനാതന വൈദിക സംസ്കാരത്തിന്റെയും തന്ത്ര പാരമ്പര്യത്തിന്റെയും പുനരുജ്ജീവനം",
        "പ്രകൃതി സംരക്ഷണത്തിനും ആഗോള ശാന്തിക്കും വേണ്ടിയുള്ള യജ്ഞ സമർപ്പണം",
        "ഭക്തജനങ്ങൾക്ക് സർവ്വ ഗ്രഹദോഷ നിവൃത്തിയും കുടുംബ ഐശ്വര്യവും പ്രദാനം ചെയ്യുക",
      ],
      en: [
        "Revival of eternal Vedic rituals and authentic tantric traditions",
        "Sacred offerings dedicated to environmental harmony and universal peace",
        "Blessing devotees with astrological harmony, health, and spiritual clarity",
      ],
    },
    keyHighlights: {
      ml: [
        "ഡോ. രാമചന്ദ്ര അഡിഗ (കൊല്ലൂർ മൂകാംബിക തന്ത്രി) മുഖ്യ കാർമ്മികൻ",
        "നൂറ്റമ്പതിലധികം ഋത്വിക്കുകളുടെ വേദമന്ത്രാലപനം",
        "അഞ്ച് ദിവസവും ഭക്തർക്ക് അന്നദാന പ്രസാദം",
      ],
      en: [
        "Chief Tantric Guidance by Dr. Ramachandra Adiga of Kollur Mookambika Temple",
        "Continuous Vedic chanting by over 150 accredited priests (Ritwiks)",
        "Sacred Annadanam consecrated meal service for thousands daily",
      ],
    },
  },
  {
    id: "prog-2",
    slug: "annadanam-charity",
    title: {
      ml: "നിത്യ അന്നദാനം - വിശപ്പില്ലാത്ത നാളേക്കായി",
      en: "Nitya Annadanam - Food for Every Soul",
    },
    category: "charity",
    categoryLabel: {
      ml: "ചാരിറ്റി പ്രവർത്തനങ്ങൾ",
      en: "Charity Activities",
    },
    shortDescription: {
      ml: "ആശുപത്രികൾ, തെരുവുകൾ, നിരാലംബ ഭവനങ്ങൾ എന്നിവ കേന്ദ്രീകരിച്ച് വിശക്കുന്ന വയറുകൾക്ക് സാന്ത്വനമേകുന്ന സമർപ്പണം.",
      en: "Daily satvik meals served with pure love to destitute families, hospital attendants, and elder homes.",
    },
    fullDescription: {
      ml: "അന്നദാനം മഹാദാനമെന്ന ഭാരതീയ ചിന്ത ഉൾക്കൊണ്ട് കൊല്ലം ജില്ലയിലെ ഗവൺമെന്റ് ആശുപത്രികളിലെ കൂട്ടിരിപ്പുകാർക്കും, അശരണരായ വൃദ്ധജനങ്ങൾക്കും കൃഷ്ണായനം ട്രസ്റ്റ് തുടർച്ചയായി അന്നം വിതരണം ചെയ്യുന്നു. ഓരോ ഭക്ഷണപ്പൊതിയിലും പോഷകസമൃദ്ധമായ സാത്വിക ആഹാരം ശുചിത്വത്തോടെ തയ്യാറാക്കി എത്തിക്കുന്നു.",
      en: "Embodying the sacred Vedic precept of 'Atithi Devo Bhava', Krishnayanam's Annadanam initiative provides fresh, wholesome vegetarian meals to patient bystanders at district hospitals, palliative care patients, and elderly homeless individuals across Kollam.",
    },
    featuredImage: "https://images.unsplash.com/photo-1593113598332-cd288d649433?auto=format&fit=crop&w=1200&q=80",
    galleryImages: [
      "https://images.unsplash.com/photo-1593113598332-cd288d649433?auto=format&fit=crop&w=800&q=80",
      "https://images.unsplash.com/photo-1488521787991-ed7bbaae773c?auto=format&fit=crop&w=800&q=80",
    ],
    schedule: {
      ml: "പ്രതിദിനം ഉച്ചയ്ക്ക് 12:00 മണിക്ക്",
      en: "Everyday at 12:00 PM",
    },
    venue: {
      ml: "കൃഷ്ണായനം അന്നപൂർണ്ണ കേന്ദ്രം & കൊല്ലം ജില്ലാ ആശുപത്രി പരിസരം",
      en: "Krishnayanam Annapoorna Seva Hub & Kollam District Hospital premises",
    },
    objectives: {
      ml: [
        "വിശപ്പുരഹിതമായ ഒരു സമൂഹ നിർമ്മിതി",
        "ഗുണനിലവാരവും ശുചിത്വവുമുള്ള പോഷകാഹാരം ഉറപ്പാക്കുക",
        "സാമൂഹിക സഹാനുഭൂതിയും സേവന സംസ്കാരവും വളർത്തുക",
      ],
      en: [
        "A hunger-free and empathetic community",
        "Guaranteed hygienic, nutritious meals for the under-privileged",
        "Cultivating grassroots spirit of voluntary community service",
      ],
    },
    keyHighlights: {
      ml: [
        "പ്രതിവർഷം 50,000-ൽ അധികം ഭക്ഷണപ്പൊതികൾ വിതരണം",
        "പൂർണ്ണമായും സാത്വിക പച്ചക്കറി വിഭവങ്ങൾ",
        "പരിസ്ഥിതി സൗഹൃദ പായ്ക്കിംഗ്",
      ],
      en: [
        "Over 50,000 warm meals distributed every year",
        "100% vegetarian satvik preparations",
        "Biodegradable leaf & paper eco-friendly food packaging",
      ],
    },
  },
  {
    id: "prog-3",
    slug: "krishnayanam-quest-knowledge",
    title: {
      ml: "കൃഷ്ണായനം ക്വസ്റ്റ് - വിജ്ഞാന മത്സരങ്ങൾ",
      en: "Krishnayanam Quest - All Kerala Knowledge Quiz",
    },
    category: "knowledge",
    categoryLabel: {
      ml: "വിജ്ഞാന മത്സരങ്ങൾ",
      en: "Knowledge Competitions",
    },
    shortDescription: {
      ml: "കേരളത്തിലെ സ്കൂൾ-കോളേജ് വിദ്യാർത്ഥികൾക്കായി സനാതന ധർമ്മം, ഇതിഹാസങ്ങൾ, ശാസ്ത്ര ചിന്തകൾ എന്നിവ ആസ്പദമാക്കി സംസ്ഥാനതല ക്വിസ്.",
      en: "State-wide intellectual competition for students covering Indian heritage, epics, philosophy, and scientific history.",
    },
    fullDescription: {
      ml: "യുവതലമുറയിൽ ഭാരതീയ സംസ്കാരത്തെക്കുറിച്ചും ഇതിഹാസ പുരാണങ്ങളിലെ മാനവിക ദർശനങ്ങളെക്കുറിച്ചും ആഴത്തിലുള്ള അറിവ് വളർത്തുന്നതിനായി കൃഷ്ണായനം നടത്തുന്ന മെഗാ ക്വിസ് മത്സരമാണ് കൃഷ്ണായനം ക്വസ്റ്റ്. കേരളത്തിലെ 14 ജില്ലകളിൽ നിന്നുമുള്ള പ്രതിഭകൾ മാറ്റുരയ്ക്കുന്നു.",
      en: "Krishnayanam Quest is an intellectually stimulating competition designed to connect Kerala's youth with their rich cultural heritage, philosophical masterpieces, and historical scientific achievements. Featuring multi-round interactive quizzes and attractive scholarships.",
    },
    featuredImage: "https://images.unsplash.com/photo-1516321318423-f06f85e504b3?auto=format&fit=crop&w=1200&q=80",
    galleryImages: [
      "https://images.unsplash.com/photo-1516321318423-f06f85e504b3?auto=format&fit=crop&w=800&q=80",
      "https://images.unsplash.com/photo-1523240795612-9a054b0db644?auto=format&fit=crop&w=800&q=80",
    ],
    schedule: {
      ml: "വർഷം തോറും (തീയതി ഉടൻ അറിയിക്കും)",
      en: "Annual Edition (Date to be confirmed)",
    },
    venue: {
      ml: "ഓൺലൈൻ പ്രിലിമിനറി & കൊല്ലം ഫൈനൽ ഓഡിറ്റോറിയം",
      en: "Online Prelims & Grand Finale at Kollam Auditorium",
    },
    objectives: {
      ml: [
        "യുവതലമുറയിൽ ഭാരതീയ വിജ്ഞാന ശാഖകളെക്കുറിച്ചുള്ള അവബോധം സൃഷ്ടിക്കുക",
        "വിദ്യാർത്ഥികളിൽ സദ്ചിന്തകളും ആത്മവിശ്വാസവും വളർത്തുക",
        "മികച്ച പ്രതിഭകൾക്ക് പഠന സഹായ സ്കോളർഷിപ്പുകൾ സമ്മാനിക്കുക",
      ],
      en: [
        "Ignite curiosity about classical Indian literature and scientific contributions",
        "Encourage ethical thinking and intellectual pride among students",
        "Award valuable academic merit scholarships and trophies",
      ],
    },
    keyHighlights: {
      ml: [
        "കേരളത്തിലെ എല്ലാ സ്കൂളുകൾക്കും കോളേജുകൾക്കും സൗജന്യ പ്രവേശനം",
        "പ്രമുഖ ക്വിസ് മാസ്റ്റർമാർ നയിക്കുന്ന സവിശേഷ റൗണ്ടുകൾ",
        "ആകർഷകമായ ക്യാഷ് അവാർഡുകളും സർട്ടിഫിക്കറ്റുകളും",
      ],
      en: [
        "Open to all registered schools and colleges across Kerala",
        "Curated by renowned quiz masters with audio-visual rounds",
        "Cash prizes up to ₹1,00,000, mementos, and merit certificates",
      ],
    },
  },
  {
    id: "prog-4",
    slug: "cultural-initiatives",
    title: {
      ml: "സനാതന സാംസ്കാരിക സംരംഭങ്ങൾ & വാർഷികം",
      en: "Cultural Initiatives & Annual Festivities",
    },
    category: "cultural",
    categoryLabel: {
      ml: "സാംസ്കാരിക സംരംഭങ്ങൾ",
      en: "Cultural Initiatives",
    },
    shortDescription: {
      ml: "പരമ്പരാഗത ക്ഷേത്ര കലകൾ, കർണ്ണാടക സംഗീത കച്ചേരികൾ, കഥകളി, സോപാനസംഗീതം എന്നിവയുടെ പ്രോത്സാഹനം.",
      en: "Preserving and nurturing Kerala's classical heritage, Carnatic recitals, Sopana Sangeetham, and temple art forms.",
    },
    fullDescription: {
      ml: "കേരളത്തിന്റെ തനത് ക്ഷേത്രകലകളെയും പാരമ്പര്യ കലാരൂപങ്ങളെയും സംരക്ഷിക്കുന്നതിനായി കൃഷ്ണായനം വർഷം തോറും സാംസ്കാരിക ഉത്സവങ്ങൾ സംഘടിപ്പിക്കുന്നു. ഡിസംബർ 25-ന് നടക്കുന്ന കൃഷ്ണായനം വാർഷികാഘോഷം (സ്ഥാപിത ദിനം) ഇതിൽ പ്രമുഖമാണ്.",
      en: "Dedicated to the enduring grace of classical Indian arts, Krishnayanam regularly curates musical evenings, classical dance workshops, and our grand annual foundation day celebration (Vaarshikam) on December 25th.",
    },
    featuredImage: "https://images.unsplash.com/photo-1514525253161-7a46d19cd819?auto=format&fit=crop&w=1200&q=80",
    galleryImages: [
      "https://images.unsplash.com/photo-1514525253161-7a46d19cd819?auto=format&fit=crop&w=800&q=80",
      "https://images.unsplash.com/photo-1465847899084-d164df4dedc6?auto=format&fit=crop&w=800&q=80",
    ],
    schedule: {
      ml: "ഡിസംബർ 25 (വാർഷിക ദിനം) & ഉത്സവ സീസണുകൾ",
      en: "December 25 (Vaarshikam) & Seasonal Festival Dates",
    },
    venue: {
      ml: "മതാതീത ആത്മീയ സംസ്ഥാൻ സാംസ്കാരിക വേദി, നീണ്ടകര",
      en: "Mathaatheetha Cultural Auditorium, Neendakara",
    },
    objectives: {
      ml: [
        "പരമ്പരാഗത ക്ഷേത്രകലാകാരന്മാർക്ക് വേദിയും അർഹമായ ആദരവും നൽകുക",
        "സംഗീതത്തിലൂടെയും നൃത്തത്തിലൂടെയും ഭക്തിമാർഗ്ഗം ജനകീയമാക്കുക",
        "കലാ പഠനത്തിനായി സാമ്പത്തികമായി പിന്നോക്കം നിൽക്കുന്ന കുട്ടികൾക്ക് പ്രോത്സാഹനം",
      ],
      en: [
        "Honor and support traditional classical musicians and dancers",
        "Make Bhakti-infused devotional arts accessible to the common public",
        "Sponsor deserving young learners in Carnatic vocal and instrument training",
      ],
    },
    keyHighlights: {
      ml: [
        "പ്രശസ്ത സംഗീതജ്ഞരുടെ ത്യാഗരാജ-സ്വാതിതിരുനാൾ കീർത്തനാലാപനം",
        "യുവ പ്രതിഭകൾക്കായി കലാ പുരസ്കാരങ്ങൾ",
        "സൗജന്യ പ്രവേശനവും സാത്വിക അന്നദാനവും",
      ],
      en: [
        "Soul-stirring Carnatic performances by celebrated vidwans",
        "Annual cultural excellence honours conferred to young artists",
        "Free admission for all devotees with consecrated refreshments",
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
      ml: "വിദഗ്ദ്ധ ഡോക്ടർമാരുടെ നേതൃത്വത്തിൽ സൗജന്യ നേത്ര പരിശോധന, പ്രമേഹ നിർണ്ണയം, ആയുർവേദ മരുന്ന് വിതരണം.",
      en: "Comprehensive health screenings, free eye surgeries, diabetes clinics, and natural Ayurvedic consultations.",
    },
    fullDescription: {
      ml: "തീരദേശ-ഗ്രാമപ്രദേശങ്ങളിലെ പാവപ്പെട്ട ജനങ്ങൾക്ക് സൗജന്യവും മികച്ചതുമായ ആരോഗ്യ പരിചരണം എത്തിക്കുകയാണ് കൃഷ്ണായനത്തിന്റെ മെഡിക്കൽ ക്യാമ്പുകളുടെ ലക്ഷ്യം. പ്രമുഖ ഹോസ്പിറ്റലുകളുമായി സഹകരിച്ച് സ്പെഷ്യലിസ്റ്റ് ഡോക്ടർമാരുടെ സേവനവും സൗജന്യ മരുന്നുകളും കണ്ണടകളും വിതരണം ചെയ്യുന്നു.",
      en: "Health is the true foundation of spiritual growth. Krishnayanam conducts regular multi-specialty health camps in rural and coastal pockets around Kollam, partnering with top healthcare institutions to provide free diagnosis, medications, and vision spectacles.",
    },
    featuredImage: "https://images.unsplash.com/photo-1576091160399-112ba8d25d1d?auto=format&fit=crop&w=1200&q=80",
    galleryImages: [
      "https://images.unsplash.com/photo-1576091160399-112ba8d25d1d?auto=format&fit=crop&w=800&q=80",
      "https://images.unsplash.com/photo-1584515979956-d9f6e5d09982?auto=format&fit=crop&w=800&q=80",
    ],
    schedule: {
      ml: "മാസത്തിലെ രണ്ടാം ശനിയാഴ്ചകളിൽ (രാവിലെ 08:30 - ഉച്ചയ്ക്ക് 02:00)",
      en: "Second Saturdays of every month (08:30 AM - 02:00 PM)",
    },
    venue: {
      ml: "നീണ്ടകര, ചവറ, ശക്തികുളങ്ങര കമ്മ്യൂണിറ്റി ഹാളുകൾ",
      en: "Neendakara, Chavara & Sakthikulangara Community Centers",
    },
    objectives: {
      ml: [
        "സാമ്പത്തിക പ്രതിസന്ധി മൂലം ചികിത്സ ലഭിക്കാത്ത രോഗികൾക്ക് തുണയാവുക",
        "ജീവിതശൈലീ രോഗങ്ങൾ മുൻകൂട്ടി കണ്ടെത്തി പ്രതിരോധം ഉറപ്പാക്കുക",
        "സൗജന്യ നേത്ര തിമിര ശസ്ത്രക്രിയകളും കണ്ണടകളും ലഭ്യമാക്കുക",
      ],
      en: [
        "Provide direct medical relief to elderly and underprivileged residents",
        "Early detection and guidance for chronic lifestyle ailments",
        "Free cataract screening and sponsorship of necessary corrective lenses",
      ],
    },
    keyHighlights: {
      ml: [
        "12,000-ൽ പരം ആളുകൾക്ക് ഇതിനോടകം പ്രയോജനം ലഭിച്ചു",
        "സൗജന്യ രക്തപരിശോധനയും ആയുർവേദ മരുന്നുകളും",
        "വിദഗ്ദ്ധ ഡോക്ടർമാരുടെ വ്യക്തിഗത കൺസൾട്ടേഷൻ",
      ],
      en: [
        "Benefited over 12,000 patients across coastal Kollam",
        "Complimentary diagnostic blood panels and essential medicines",
        "One-on-one specialist consultations in cardiology, ophthalmology, and ayurveda",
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
      ml: "കൊല്ലൂർ മൂകാംബിക, ശബരിമാല, വാരണാസി, കേദാർനാഥ് പുണ്യക്ഷേത്രങ്ങളിലേക്ക് ചിട്ടയായ ആത്മീയ യാത്രകൾ.",
      en: "Disciplined devotional journeys to sacred sanctuaries including Kollur Mookambika, Sabarimala, and the Himalayas.",
    },
    fullDescription: {
      ml: "തീർത്ഥാടനം മനസ്സിനെ ശുദ്ധീകരിക്കുകയും ഈശ്വരീയ ചിന്തകളിലേക്ക് നയിക്കുകയും ചെയ്യുന്നു. കൃഷ്ണായനം ട്രസ്റ്റ് മുതിർന്ന പൗരന്മാർക്കും സാധാരണക്കാർക്കും മിതമായ ചിലവിൽ തികച്ചും സാത്വികമായ അന്തരീക്ഷത്തിൽ തീർത്ഥയാത്രകൾ ഒരുക്കുന്നു. യാത്രാവേളകളിൽ ഭജന, സത്സംഗം, ക്ഷേത്ര ദർശന ചിട്ടകൾ എന്നിവ പാലിക്കപ്പെടുന്നു.",
      en: "A pilgrimage is an inner quest manifested physically. Krishnayanam organizes devotional pilgrimages designed with immense care for elders and families, creating a spiritually elevated ambiance with collective prayers, devotional chanting, and guided shrine darshans.",
    },
    featuredImage: "https://images.unsplash.com/photo-1544717305-2782549b5136?auto=format&fit=crop&w=1200&q=80",
    galleryImages: [
      "https://images.unsplash.com/photo-1544717305-2782549b5136?auto=format&fit=crop&w=800&q=80",
      "https://images.unsplash.com/photo-1608755728617-aefab37d2edd?auto=format&fit=crop&w=800&q=80",
    ],
    schedule: {
      ml: "സീസണൽ യാത്രകൾ (വർഷത്തിൽ 4 തവണ)",
      en: "Quarterly Scheduled Journeys (4 times a year)",
    },
    venue: {
      ml: "കൊല്ലം നീണ്ടകരയിൽ നിന്ന് പുറപ്പെടുന്നു",
      en: "Departing from Mathaatheetha Sansthan, Neendakara",
    },
    objectives: {
      ml: [
        "മുതിർന്നവർക്ക് സുരക്ഷിതവും ചിട്ടയോടുകൂടിയതുമായ തീർത്ഥാടന സൗകര്യം",
        "സത്സംഗങ്ങളിലൂടെ ആത്മീയ ജ്ഞാനം പകരുക",
        "സാധാരണക്കാർക്ക് ഭാരതീയ പുണ്യഭൂമികൾ നേരിൽ ദർശിക്കാൻ അവസരം",
      ],
      en: [
        "Provide safe, supportive, and peaceful travel for elderly devotees",
        "Infuse sacred journeys with satsangs, meditation, and scripture discourses",
        "Make historic holy sanctuaries accessible and affordable to all",
      ],
    },
    keyHighlights: {
      ml: [
        "കൊല്ലൂർ മൂകാംബിക തന്ത്രി ഡോ. രാമചന്ദ്ര അഡിഗയുടെ സവിശേഷ അനുഗ്രഹ സന്ദർശനം",
        "സാത്വിക ഭക്ഷണവും സുഖപ്രദമായ താമസവും",
        "പരിചയസമ്പന്നരായ വോളന്റിയർമാരുടെ 24 മണിക്കൂർ ശ്രദ്ധ",
      ],
      en: [
        "Privileged blessings and guidance at Kollur Mookambika Shrine",
        "Hygienic satvik food and comfortable rest arrangements throughout",
        "Dedicated volunteer team ensuring 24/7 care and assistance",
      ],
    },
  },
];
