import { Product } from "@/types";

export const productCategories = [
  { id: "all", label: { ml: "എല്ലാം", en: "All Products" } },
  { id: "pooja", label: { ml: "പൂജാ സാമഗ്രികൾ", en: "Pooja Essentials" } },
  { id: "books", label: { ml: "ആത്മീയ ഗ്രന്ഥങ്ങൾ", en: "Sacred Books" } },
  { id: "apparel", label: { ml: "സാത്വിക വസ്ത്രങ്ങൾ", en: "Temple Apparel" } },
  { id: "wellness", label: { ml: "പ്രസാദവും ഔഷധങ്ങളും", en: "Prasadam & Wellness" } },
  { id: "audio_video", label: { ml: "ഓഡിയോ & വീഡിയോ", en: "Audio & Media" } },
  { id: "gifts", label: { ml: "മംഗള സമ്മാനങ്ങൾ", en: "Spiritual Gifts" } },
];

export const productsData: Product[] = [
  {
    id: "prod-1",
    slug: "panchamahayagam-special-bhasmam",
    name: {
      ml: "പഞ്ചമഹായജ്ഞ പവിത്ര ഭസ്മം (സവിശേഷ പ്രസാദം)",
      en: "Panchamahayagam Consecrated Bhasmam (Sacred Ash)",
    },
    price: 150,
    compareAtPrice: 200,
    rating: 4.9,
    reviewsCount: 128,
    category: "pooja",
    categoryName: {
      ml: "പൂജാ സാമഗ്രികൾ",
      en: "Pooja Essentials",
    },
    images: [
      "https://images.unsplash.com/photo-1608755728617-aefab37d2edd?auto=format&fit=crop&w=800&q=80",
      "https://images.unsplash.com/photo-1545239351-ef35f43d514b?auto=format&fit=crop&w=800&q=80",
      "https://images.unsplash.com/photo-1608755728617-aefab37d2edd?auto=format&fit=crop&w=800&q=80",
    ],
    shortDescription: {
      ml: "നാടൻ പശുവിന്റെ ചാണകത്തിൽ നിന്ന് ശാസ്ത്രീയമായി ചുട്ടെടുത്ത പവിത്ര ഭസ്മം. യജ്ഞ കുണ്ഡത്തിൽ ഹോമിച്ച ഔഷധക്കൂട്ടുകൾ ചേർന്നത്.",
      en: "Pure cow dung vibhuti consecrated through authentic Vedic homas and medicinal herb oblations.",
    },
    longDescription: {
      ml: "കൊല്ലൂർ തന്ത്രിമാരുടെ സാന്നിധ്യത്തിൽ നടന്ന വിശുദ്ധ യജ്ഞാഗ്നിയിൽ സമർപ്പിച്ച ദർഭയും സമിത്തുകളും ഔഷധ കൂട്ടുകളും ഉൾച്ചേർന്ന അതിവിശിഷ്ട ഭസ്മം. നെറ്റിയിൽ ധരിക്കുന്നത് മനസ്സിന് ശാന്തിയും ഏകാഗ്രതയും സത്വരജോഗുണ സന്തുലിതാവസ്ഥയും പ്രദാനം ചെയ്യുന്നു.",
      en: "Prepared following ancient Agamic recipes using indigenous Desi cow dung ash and infused with aromatic herbs during sacred homas. Applying this sacred vibhuti purifies the mind, activates the Ajna chakra, and keeps negative energies at bay.",
    },
    inStock: true,
    stockCount: 150,
    tags: ["bhasmam", "vibhuti", "pooja", "prasadam", "consecrated"],
    variants: [
      { id: "100g", name: { ml: "100 ഗ്രാം പാക്കറ്റ്", en: "100g Pouch" }, sku: "BHAS-100G" },
      { id: "250g", name: { ml: "250 ഗ്രാം ബോക്സ്", en: "250g Gift Box" }, sku: "BHAS-250G", priceModifier: 120 },
    ],
    details: [
      { label: { ml: "ഘടകങ്ങൾ", en: "Ingredients" }, value: { ml: "ശുദ്ധ നാടൻ പശുവിന്റെ വിഭൂതി, തുളസി, ചന്ദന ഭസ്മം", en: "Desi cow dung vibhuti, Tulsi, Sandalwood ash" } },
      { label: { ml: "തയ്യാറാക്കിയത്", en: "Prepared By" }, value: { ml: "കൃഷ്ണായനം ആത്മീയ ആശ്രമം", en: "Krishnayanam Ashram Vedic Dept." } },
      { label: { ml: "ഉത്ഭവം", en: "Origin" }, value: { ml: "നീണ്ടകര, കൊല്ലം", en: "Neendakara, Kollam, Kerala" } },
    ],
    shippingInfo: {
      ml: "ഓർഡർ ചെയ്ത് 2 മുതൽ 4 ദിവസത്തിനകം കേരളത്തിൽ ഡെലിവറി ലഭ്യമാകും.",
      en: "Dispatched within 24 hours. Delivered across Kerala in 2-4 business days.",
    },
  },
  {
    id: "prod-2",
    slug: "pure-kerala-sandalwood-chandanam",
    name: {
      ml: "മാറയൂർ ശുദ്ധ ചന്ദന തിരികളും പേസ്റ്റും",
      en: "Marayoor Pure Sandalwood Incense & Paste",
    },
    price: 320,
    compareAtPrice: 380,
    rating: 5.0,
    reviewsCount: 84,
    category: "pooja",
    categoryName: {
      ml: "പൂജാ സാമഗ്രികൾ",
      en: "Pooja Essentials",
    },
    images: [
      "https://images.unsplash.com/photo-1545239351-ef35f43d514b?auto=format&fit=crop&w=800&q=80",
      "https://images.unsplash.com/photo-1608755728617-aefab37d2edd?auto=format&fit=crop&w=800&q=80",
      "https://images.unsplash.com/photo-1608755728617-aefab37d2edd?auto=format&fit=crop&w=800&q=80",
    ],
    shortDescription: {
      ml: "മാറയൂർ കാടുകളിൽ നിന്നുള്ള ശുദ്ധ ചന്ദനത്തടിയിൽ നിർമ്മിച്ച പ്രകൃതിദത്ത തിരികളും ചന്ദനമുട്ടിയും.",
      en: "Authentic Marayoor natural sandalwood sticks and paste for tranquil temple poojas and meditation.",
    },
    longDescription: {
      ml: "യാതൊരുവിധ കൃത്രിമ രാസവസ്തുക്കളും ചേർക്കാത്ത സ്വാഭാവിക സുഗന്ധം. പൂജാമുറികളിൽ ദിവ്യവും പ്രശാന്തവുമായ അന്തരീക്ഷം സൃഷ്ടിക്കാൻ അത്യുത്തമം.",
      en: "Handcrafted using mature heartwood from Kerala's legendary Marayoor sandalwood groves. Spreads an uplifting divine aura ideal for meditation and daily rituals.",
    },
    inStock: true,
    stockCount: 80,
    tags: ["sandalwood", "marayoor", "chandanam", "incense", "meditation"],
    variants: [
      { id: "box-50", name: { ml: "50 എണ്ണം തിരികൾ", en: "50 Sticks Pack" }, sku: "SAN-50" },
      { id: "box-100", name: { ml: "100 എണ്ണം പ്രീമിയം", en: "100 Sticks Premium" }, sku: "SAN-100", priceModifier: 250 },
    ],
    details: [
      { label: { ml: "സുഗന്ധം", en: "Fragrance" }, value: { ml: "സ്വാഭാവിക ചന്ദനം", en: "Natural Sandalwood Heartwood" } },
      { label: { ml: "കത്തുന്ന സമയം", en: "Burn Time" }, value: { ml: "ഓരോന്നിനും 45 മിനിറ്റ്", en: "45 minutes per stick" } },
    ],
    shippingInfo: {
      ml: "കേരളത്തിനകത്ത് സൗജന്യ ഷിപ്പിംഗ്.",
      en: "Free shipping across Kerala on this item.",
    },
  },
  {
    id: "prod-3",
    slug: "shrimad-bhagavad-gita-malayalam-commentary",
    name: {
      ml: "ശ്രീമദ് ഭഗവദ്ഗീത (മലയാള വ്യാഖ്യാനം - ഡോ. രാമചന്ദ്ര അഡിഗ ആമുഖം)",
      en: "Srimad Bhagavad Gita (Malayalam & English Comprehensive Edition)",
    },
    price: 450,
    compareAtPrice: 550,
    rating: 4.9,
    reviewsCount: 210,
    category: "books",
    categoryName: {
      ml: "ആത്മീയ ഗ്രന്ഥങ്ങൾ",
      en: "Sacred Books",
    },
    images: [
      "https://images.unsplash.com/photo-1544717305-2782549b5136?auto=format&fit=crop&w=800&q=80",
      "https://images.unsplash.com/photo-1516321318423-f06f85e504b3?auto=format&fit=crop&w=800&q=80",
      "https://images.unsplash.com/photo-1523240795612-9a054b0db644?auto=format&fit=crop&w=800&q=80",
    ],
    shortDescription: {
      ml: "ശ്ലോകങ്ങളും പദച്ഛേദവും ലളിതമായ മലയാള അർത്ഥവും അടങ്ങിയ സമഗ്ര ആത്മീയ കൈപ്പുസ്തകം.",
      en: "Word-by-word meaning, lyrical Malayalam translation, and practical philosophical insights for modern living.",
    },
    longDescription: {
      ml: "കൃഷ്ണായനം ആത്മീയ സത്സംഗങ്ങൾക്കായി പ്രത്യേകം പ്രസിദ്ധീകരിച്ച വിശിഷ്ട ഗ്രന്ഥം. നിത്യജീവിതത്തിലെ പ്രതിസന്ധികളെ ധർമ്മബോധത്തോടെ നേരിടാൻ സഹായിക്കുന്ന കൃഷ്ണോപദേശങ്ങൾ ലളിതമായി പ്രതിപാദിക്കുന്നു.",
      en: "A treasured collector's hardcover edition of the Gita, edited with painstaking clarity. Features Sanskrit verses, Malayalam phonetic breakdown, English summary, and practical guidance.",
    },
    inStock: true,
    stockCount: 120,
    tags: ["books", "gita", "bhagavad-gita", "krishna", "scripture"],
    details: [
      { label: { ml: "പേജുകൾ", en: "Pages" }, value: { ml: "560 പേജുകൾ (ഹാർഡ് ബൗണ്ട്)", en: "560 Pages (Hardcover Deluxe)" } },
      { label: { ml: "ഭാഷ", en: "Language" }, value: { ml: "സംസ്കൃതം, മലയാളം, ഇംഗ്ലീഷ്", en: "Sanskrit, Malayalam & English" } },
      { label: { ml: "പതിപ്പ്", en: "Edition" }, value: { ml: "2026 പുതിയ എഡിഷൻ", en: "2026 Consecrated Edition" } },
    ],
    shippingInfo: {
      ml: "സുരക്ഷിതമായി പൊതിഞ്ഞ് 3 ദിവസത്തിനകം എത്തിക്കുന്നു.",
      en: "Safely bubble-wrapped and delivered within 3 business days.",
    },
  },
  {
    id: "prod-4",
    slug: "traditional-kerala-nilavilakku-brass",
    name: {
      ml: "തനത് വെങ്കല നിലവിളക്ക് (കേരള പരമ്പരാഗത കാസ്റ്റിംഗ്)",
      en: "Traditional Kerala Bell Metal Nilavilakku (Handcrafted Brass Lamp)",
    },
    price: 1850,
    compareAtPrice: 2200,
    rating: 4.8,
    reviewsCount: 65,
    category: "pooja",
    categoryName: {
      ml: "പൂജാ സാമഗ്രികൾ",
      en: "Pooja Essentials",
    },
    images: [
      "https://images.unsplash.com/photo-1608755728617-aefab37d2edd?auto=format&fit=crop&w=800&q=80",
      "https://images.unsplash.com/photo-1545239351-ef35f43d514b?auto=format&fit=crop&w=800&q=80",
      "https://images.unsplash.com/photo-1608755728617-aefab37d2edd?auto=format&fit=crop&w=800&q=80",
    ],
    shortDescription: {
      ml: "മണ്ണാർശാല-മാന്നാർ പാരമ്പര്യത്തിൽ ശുദ്ധ വെങ്കലത്തിൽ കൈകൊണ്ട് വാർത്ത നിലവിളക്ക്.",
      en: "Hand-cast authentic bell metal Nilavilakku from the master craft artisans of Mannar, Kerala.",
    },
    longDescription: {
      ml: "ഐശ്വര്യത്തിന്റെയും പ്രകാശത്തിന്റെയും പ്രതീകമായ പരമ്പരാഗത അഞ്ചു തിരി നിലവിളക്ക്. വീടുകളിലെ പൂജാമുറിക്കും ശുഭകാര്യങ്ങൾക്കും പ്രൗഢിയേകുന്ന മംഗള ദീപം.",
      en: "Symbolizing radiant spiritual enlightenment and prosperity, this 5-wick traditional Kerala oil lamp is forged with heavy virgin brass and bell metal alloy for generations of devotion.",
    },
    inStock: true,
    stockCount: 45,
    tags: ["nilavilakku", "brass", "lamp", "kerala-traditional", "pooja"],
    variants: [
      { id: "12-inch", name: { ml: "12 ഇഞ്ച് (1.2 കിലോഗ്രാം)", en: "12 inches (1.2 kg)" }, sku: "LAMP-12" },
      { id: "18-inch", name: { ml: "18 ഇഞ്ച് (2.4 കിലോഗ്രാം)", en: "18 inches (2.4 kg)" }, sku: "LAMP-18", priceModifier: 950 },
    ],
    details: [
      { label: { ml: "മെറ്റീരിയൽ", en: "Material" }, value: { ml: "ഹൈ-ഗ്രേഡ് പിച്ചള / വെങ്കലം", en: "High-grade Brass & Bronze alloy" } },
      { label: { ml: "പാരമ്പര്യം", en: "Craft Tradition" }, value: { ml: "മാന്നാർ, കേരളം", en: "Mannar Bell Metal Cluster" } },
    ],
    shippingInfo: {
      ml: "കനത്ത ബോക്സ് പാക്കിംഗിൽ സുരക്ഷിതമായി ഡെലിവറി ചെയ്യുന്നു.",
      en: "Heavy-duty shockproof packaging with transit insurance.",
    },
  },
  {
    id: "prod-5",
    slug: "panchamrit-chyawanprash-ayurvedic",
    name: {
      ml: "കൃഷ്ണായനം അമൃതപ്രാശം (പഞ്ചാമൃത ആയുർവേദ രസായനം)",
      en: "Krishnayanam Amritaprasham (Vedic Ayurvedic Rasayana)",
    },
    price: 380,
    compareAtPrice: 420,
    rating: 4.9,
    reviewsCount: 94,
    category: "wellness",
    categoryName: {
      ml: "പ്രസാദവും ഔഷധങ്ങളും",
      en: "Prasadam & Wellness",
    },
    images: [
      "https://images.unsplash.com/photo-1584515979956-d9f6e5d09982?auto=format&fit=crop&w=800&q=80",
      "https://images.unsplash.com/photo-1576091160399-112ba8d25d1d?auto=format&fit=crop&w=800&q=80",
      "https://images.unsplash.com/photo-1545239351-ef35f43d514b?auto=format&fit=crop&w=800&q=80",
    ],
    shortDescription: {
      ml: "കാട്ടുനെല്ലിക്ക, ശുദ്ധ തേൻ, പശുവിൻ നെയ്യ്, 48 അപൂർവ്വ ആയുർവേദ ഔഷധങ്ങൾ ചേർത്ത പരമ്പരാഗത ലേഹ്യം.",
      en: "Wild gooseberry (Amla), raw forest honey, A2 ghee, and 48 rare herbs brewed according to Sahasrayogam.",
    },
    longDescription: {
      ml: "രോഗപ്രതിരോധ ശേഷിയും ശാരീരിക ഊർജ്ജവും വർദ്ധിപ്പിക്കാൻ കൃഷ്ണായനം മെഡിക്കൽ വിങ് മേൽനോട്ടത്തിൽ തയ്യാറാക്കിയ ആയുർവേദ ജീവാമൃതം.",
      en: "A deeply nourishing immunity formulation that balances Tridoshas, enhances respiratory wellness, and strengthens longevity. Prepared under clinical Ayurvedic supervision.",
    },
    inStock: true,
    stockCount: 95,
    tags: ["ayurveda", "wellness", "amla", "chyawanprash", "immunity"],
    details: [
      { label: { ml: "അളവ്", en: "Weight" }, value: { ml: "500 ഗ്രാം", en: "500 grams" } },
      { label: { ml: "നിർമ്മാണം", en: "Formulation" }, value: { ml: "ക്ലാസിക്കൽ ആയുർവേദ വിധി", en: "Classical Ayurvedic Rasayana" } },
    ],
    shippingInfo: {
      ml: "കേരളത്തിനകത്ത് 48 മണിക്കൂറിനകം അയയ്ക്കുന്നു.",
      en: "Shipped within 48 hours in sealed food-grade jars.",
    },
  },
  {
    id: "prod-6",
    slug: "kerala-kasavu-spiritual-veshti-set",
    name: {
      ml: "കേരള തനിമയുള്ള കസവ് മുണ്ടും മേൽമുണ്ടും (സാത്വിക കോട്ടൺ)",
      en: "Kerala Pure Cotton Kasavu Veshti & Angavastram Set",
    },
    price: 980,
    compareAtPrice: 1250,
    rating: 4.7,
    reviewsCount: 52,
    category: "apparel",
    categoryName: {
      ml: "സാത്വിക വസ്ത്രങ്ങൾ",
      en: "Temple Apparel",
    },
    images: [
      "https://images.unsplash.com/photo-1465847899084-d164df4dedc6?auto=format&fit=crop&w=800&q=80",
      "https://images.unsplash.com/photo-1514525253161-7a46d19cd819?auto=format&fit=crop&w=800&q=80",
      "https://images.unsplash.com/photo-1544717305-2782549b5136?auto=format&fit=crop&w=800&q=80",
    ],
    shortDescription: {
      ml: "ബൽറാംപുരം പരമ്പരാഗത നെയ്ത്ത് കേന്ദ്രത്തിൽ തയാറാക്കിയ ഗോൾഡൻ ബോർഡർ സാത്വിക കോട്ടൺ വസ്ത്രക്കൂട്ടം.",
      en: "Traditional Balaramapuram handloom fine cotton dhoti with golden zari border for temple rituals.",
    },
    longDescription: {
      ml: "ക്ഷേത്ര ദർശനത്തിനും പൂജാ കർമ്മങ്ങൾക്കും പഞ്ചമഹായജ്ഞത്തിൽ പങ്കെടുക്കുന്ന ഭക്തർക്കും അനുയോജ്യമായ പ്രകൃതിദത്ത ശുദ്ധ പരുത്തി വസ്ത്രം.",
      en: "Crafted by heritage weavers of Kerala using pure breathable combed cotton and auspicious golden kasavu detailing. Imparts solemn elegance and comfort during temple hours.",
    },
    inStock: true,
    stockCount: 60,
    tags: ["kasavu", "dhoti", "veshti", "cotton", "temple-wear"],
    variants: [
      { id: "single-mundu", name: { ml: "ഒറ്റമുണ്ട് & അങ്കവസ്ത്രം", en: "Single Mundu & Angavastram" }, sku: "KAS-SGL" },
      { id: "double-mundu", name: { ml: "ഡബിൾ മുണ്ട് സെറ്റ്", en: "Double Mundu Set" }, sku: "KAS-DBL", priceModifier: 350 },
    ],
    details: [
      { label: { ml: "തുണിത്തരം", en: "Fabric" }, value: { ml: "100% ശുദ്ധ കോട്ടൺ", en: "100% Handloom Cotton" } },
      { label: { ml: "ബോർഡർ", en: "Zari Border" }, value: { ml: "സ്വർണ്ണക്കസവ് 3 ഇഞ്ച്", en: "3 inch Golden Kasavu" } },
    ],
    shippingInfo: {
      ml: "സൗജന്യ ഷിപ്പിംഗ്.",
      en: "Complimentary shipping across South India.",
    },
  },
  {
    id: "prod-7",
    slug: "krishnayanam-mandala-brass-wall-medallion",
    name: {
      ml: "കൃഷ്ണായനം മണ്ഡല വെങ്കല വാൾ പ്ലേക്ക് (മംഗള ചിഹ്നം)",
      en: "Krishnayanam Sacred Lotus Mandala Wall Medallion",
    },
    price: 1450,
    compareAtPrice: 1750,
    rating: 5.0,
    reviewsCount: 38,
    category: "gifts",
    categoryName: {
      ml: "മംഗള സമ്മാനങ്ങൾ",
      en: "Spiritual Gifts",
    },
    images: [
      "https://images.unsplash.com/photo-1608755728617-aefab37d2edd?auto=format&fit=crop&w=800&q=80",
      "https://images.unsplash.com/photo-1608755728617-aefab37d2edd?auto=format&fit=crop&w=800&q=80",
      "https://images.unsplash.com/photo-1545239351-ef35f43d514b?auto=format&fit=crop&w=800&q=80",
    ],
    shortDescription: {
      ml: "കൃഷ്ണായനത്തിന്റെ താമര മണ്ഡല മുദ്രയുള്ള കൊത്തുപണികൾ നിറഞ്ഞ ശുദ്ധ പിച്ചള ചുവർ അലങ്കാര ഫലകം.",
      en: "Intricately cast brass wall medallion featuring the sacred lotus mandala of Krishnayanam.",
    },
    longDescription: {
      ml: "ഭവനങ്ങളിൽ വാസ്തു ഐശ്വര്യവും ആത്മീയ പോസിറ്റീവ് എനർജിയും നിറയ്ക്കാൻ ഭിത്തിയിലോ പൂജാമുറിയിലോ സ്ഥാപിക്കാവുന്ന വിശിഷ്ട ഫലകം. ഗൃഹപ്രവേശം, വിവാഹം എന്നിവയ്ക്ക് മംഗള സമ്മാനമായി നൽകാം.",
      en: "This solid brass decorative emblem radiates positive vastu vibrations. Polished with an antique temple finish, making it a thoughtful spiritual gift for housewarmings and milestones.",
    },
    inStock: true,
    stockCount: 40,
    tags: ["mandala", "brass", "wall-art", "gift", "sacred-geometry"],
    details: [
      { label: { ml: "വ്യാസം", en: "Diameter" }, value: { ml: "8 ഇഞ്ച് (20 സെ.മീ)", en: "8 inches (20 cm)" } },
      { label: { ml: "ഭാരം", en: "Weight" }, value: { ml: "850 ഗ്രാം", en: "850 grams" } },
    ],
    shippingInfo: {
      ml: "പ്രത്യേക ഗിഫ്റ്റ് ബോക്സിൽ ഡെലിവറി ചെയ്യും.",
      en: "Delivered in a bespoke velvet-lined presentation box.",
    },
  },
  {
    id: "prod-8",
    slug: "panchamahayagam-chants-vedic-audio-pen-drive",
    name: {
      ml: "പഞ്ചമഹായജ്ഞ വേദമന്ത്രങ്ങൾ & സ്തോത്രമാല (ഓഡിയോ ആൽബം)",
      en: "Panchamahayagam Sacred Chants & Vedic Stotras (Lossless Audio USB)",
    },
    price: 499,
    compareAtPrice: 650,
    rating: 4.8,
    reviewsCount: 77,
    category: "audio_video",
    categoryName: {
      ml: "ഓഡിയോ & വീഡിയോ",
      en: "Audio & Media",
    },
    images: [
      "https://images.unsplash.com/photo-1514525253161-7a46d19cd819?auto=format&fit=crop&w=800&q=80",
      "https://images.unsplash.com/photo-1516321318423-f06f85e504b3?auto=format&fit=crop&w=800&q=80",
      "https://images.unsplash.com/photo-1544717305-2782549b5136?auto=format&fit=crop&w=800&q=80",
    ],
    shortDescription: {
      ml: "ഡോ. രാമചന്ദ്ര അഡിഗയും പ്രമുഖ വേദ പണ്ഡിതന്മാരും ചൊല്ലിയ പുരുഷസൂക്തം, രുദ്രം, സരസ്വതീ സ്തോത്രങ്ങളുടെ റെക്കോർഡിംഗ്.",
      en: "High-fidelity lossless studio recording of Vedic chants, Purusha Sooktham, Sri Rudram, and Saraswathi hymns.",
    },
    longDescription: {
      ml: "ഭവനങ്ങളിലും ധ്യാനവേളകളിലും ശ്രവിക്കാൻ സാധിക്കുന്ന അതിശക്തമായ വൈദിക ശബ്ദതരംഗങ്ങൾ. സ്വർണ്ണ പെൻഡ്രൈവിൽ ലഭ്യമാക്കിയിരിക്കുന്നു.",
      en: "Preserving the pristine acoustic resonances of sacred Sanskrit metres. Compatible with cars, televisions, and sound bars for daily morning sanctification.",
    },
    inStock: true,
    stockCount: 110,
    tags: ["audio", "chants", "mantras", "rudram", "meditation"],
    details: [
      { label: { ml: "ഫോർമാറ്റ്", en: "Format" }, value: { ml: "32GB ഗോൾഡൻ മെറ്റൽ പെൻഡ്രൈവ് (FLAC + MP3)", en: "32GB Metallic Pen Drive (Lossless FLAC & 320kbps MP3)" } },
      { label: { ml: "ദൈർഘ്യം", en: "Runtime" }, value: { ml: "8 മണിക്കൂർ ആകെ", en: "8 Hours Total Chants" } },
    ],
    shippingInfo: {
      ml: "ഡിജിറ്റൽ ആക്സസ് ലിങ്ക് സഹിതം വേഗത്തിൽ അയയ്ക്കുന്നു.",
      en: "Ships within 24 hours with immediate streaming backup link.",
    },
  },
  {
    id: "prod-9",
    slug: "natural-rudraksha-japamala-panchamukhi",
    name: {
      ml: "ശുദ്ധ പഞ്ചമുഖി രുദ്രാക്ഷ ജപമാല (108 മണികൾ)",
      en: "Consecrated 5-Mukhi Himalayan Rudraksha Japa Mala (108+1 Beads)",
    },
    price: 650,
    compareAtPrice: 850,
    rating: 4.9,
    reviewsCount: 142,
    category: "pooja",
    categoryName: {
      ml: "പൂജാ സാമഗ്രികൾ",
      en: "Pooja Essentials",
    },
    images: [
      "https://images.unsplash.com/photo-1608755728617-aefab37d2edd?auto=format&fit=crop&w=800&q=80",
      "https://images.unsplash.com/photo-1608755728617-aefab37d2edd?auto=format&fit=crop&w=800&q=80",
      "https://images.unsplash.com/photo-1545239351-ef35f43d514b?auto=format&fit=crop&w=800&q=80",
    ],
    shortDescription: {
      ml: "ഹിമാലയൻ താഴ്‌വരകളിൽ നിന്നുള്ള സ്വാഭാവിക 5-മുഖി രുദ്രാക്ഷ മണികളിൽ കോർത്ത ജപമാല. മന്ത്രോച്ചാരണത്തിനും ധ്യാനത്തിനും.",
      en: "Authentic five-faced Rudraksha beads strung in pure silk knotting, consecrated in the Shiva sanctum.",
    },
    longDescription: {
      ml: "മനസ്സിന്റെ ഉത്കണ്ഠ കുറയ്ക്കാനും രക്തസമ്മർദ്ദം നിയന്ത്രിക്കാനും നാമജപത്തിൽ ഏകാഗ്രത നിലനിർത്താനും ഉത്തമം.",
      en: "Known for promoting calm, focus, and spiritual receptivity. Tested for authenticity with natural bead fissures and silk tassel finish.",
    },
    inStock: true,
    stockCount: 75,
    tags: ["rudraksha", "japa", "mala", "meditation", "pooja"],
    details: [
      { label: { ml: "മണികളുടെ എണ്ണം", en: "Beads Count" }, value: { ml: "108 + 1 ബിന്ദു മണി", en: "108 + 1 Guru Bead" } },
      { label: { ml: "വലിപ്പം", en: "Bead Size" }, value: { ml: "8 എം.എം", en: "8mm Diameter" } },
    ],
    shippingInfo: {
      ml: "സുരക്ഷിത പാക്കിംഗിൽ 3 ദിവസത്തിനകം.",
      en: "Dispatched in consecrated fabric pouch within 3 days.",
    },
  },
  {
    id: "prod-10",
    slug: "organically-harvested-kerala-turmeric-manjal",
    name: {
      ml: "വയനാടൻ ശുദ്ധ കസ്തൂരി മഞ്ഞൾ & പൂജാ മഞ്ഞൾപ്പൊടി",
      en: "Wayanad Wild Kasturi Turmeric & Organic Pooja Haldi",
    },
    price: 240,
    compareAtPrice: 290,
    rating: 4.8,
    reviewsCount: 88,
    category: "wellness",
    categoryName: {
      ml: "പ്രസാദവും ഔഷധങ്ങളും",
      en: "Prasadam & Wellness",
    },
    images: [
      "https://images.unsplash.com/photo-1584515979956-d9f6e5d09982?auto=format&fit=crop&w=800&q=80",
      "https://images.unsplash.com/photo-1576091160399-112ba8d25d1d?auto=format&fit=crop&w=800&q=80",
      "https://images.unsplash.com/photo-1545239351-ef35f43d514b?auto=format&fit=crop&w=800&q=80",
    ],
    shortDescription: {
      ml: "വയനാടൻ മലനിരകളിൽ നിന്ന് ജൈവരീതിയിൽ വിളവെടുത്ത ഔഷധ സമ്പുഷ്ടമായ കസ്തൂരി മഞ്ഞൾപ്പൊടി.",
      en: "High-curcumin aromatic wild Kasturi turmeric for skin wellness, abhishekams, and pooja offerings.",
    },
    longDescription: {
      ml: "ദേവീ പൂജകൾക്കും, പ്രകൃതിദത്ത ചർമ്മ സംരക്ഷണത്തിനും അത്യുത്തമമായ തികച്ചും രാസവസ്തുരഹിതമായ കസ്തൂരി മഞ്ഞൾ.",
      en: "Sourced directly from indigenous organic tribal cooperatives in Wayanad, sun-dried and stone-ground to preserve volatile oils.",
    },
    inStock: true,
    stockCount: 130,
    tags: ["turmeric", "haldi", "kasturi", "ayurveda", "pooja"],
    details: [
      { label: { ml: "തൂക്കം", en: "Net Weight" }, value: { ml: "200 ഗ്രാം", en: "200 grams" } },
      { label: { ml: "വിളവ്", en: "Harvest" }, value: { ml: "വയനാട്, കേരളം", en: "Wayanad Highlands, Kerala" } },
    ],
    shippingInfo: {
      ml: "കേരളത്തിനകത്ത് 2-3 ദിവസത്തിനകം.",
      en: "Fast delivery in 2-3 days across Kerala.",
    },
  },
  {
    id: "prod-11",
    slug: "devi-saraswathi-brass-idol",
    name: {
      ml: "ധാരണാ സരസ്വതി വെങ്കല വിഗ്രഹം (വിദ്യാ സമൃദ്ധി)",
      en: "Consecrated Dharana Saraswathi Idol in Bell Metal",
    },
    price: 2600,
    compareAtPrice: 3100,
    rating: 5.0,
    reviewsCount: 31,
    category: "gifts",
    categoryName: {
      ml: "മംഗള സമ്മാനങ്ങൾ",
      en: "Spiritual Gifts",
    },
    images: [
      "https://images.unsplash.com/photo-1608755728617-aefab37d2edd?auto=format&fit=crop&w=800&q=80",
      "https://images.unsplash.com/photo-1545239351-ef35f43d514b?auto=format&fit=crop&w=800&q=80",
      "https://images.unsplash.com/photo-1608755728617-aefab37d2edd?auto=format&fit=crop&w=800&q=80",
    ],
    shortDescription: {
      ml: "വീണയും ജപമാലയും ധരിച്ച ജ്ഞാനദേവതയുടെ ശാന്ത ഗംഭീര രൂപം. പഠനമുറികൾക്കും പൂജാമുറികൾക്കും അനുയോജ്യം.",
      en: "Exquisite Panchaloha-style bell metal sculpture of Goddess Saraswathi holding the Veena and Vedic manuscript.",
    },
    longDescription: {
      ml: "ധാരണാ സരസ്വതീ യജ്ഞത്തിന്റെ പ്രസാദ ചൈതന്യമുള്ള വിഗ്രഹം. കുട്ടികളിൽ പഠന താല്പര്യവും ഏകാഗ്രതയും കലാവാസനയും ഉണർത്താൻ ഉത്തമം.",
      en: "Hand-finished with classical South Indian iconographic proportions. An auspicious emblem for study rooms, music studios, and sanctums.",
    },
    inStock: true,
    stockCount: 25,
    tags: ["saraswathi", "idol", "brass", "vidyarambham", "gift"],
    details: [
      { label: { ml: "ഉയരം", en: "Height" }, value: { ml: "6.5 ഇഞ്ച് (16.5 സെ.മീ)", en: "6.5 inches (16.5 cm)" } },
      { label: { ml: "ഭാരം", en: "Weight" }, value: { ml: "1.1 കിലോഗ്രാം", en: "1.1 kg" } },
    ],
    shippingInfo: {
      ml: "ഫോം സുരക്ഷിത പാക്കിംഗിൽ.",
      en: "Custom molded foam encasement with insured transit.",
    },
  },
  {
    id: "prod-12",
    slug: "krishnayanam-vedic-daily-calendar-diary",
    name: {
      ml: "കൃഷ്ണായനം ആത്മീയ പഞ്ചാംഗ ഡയറി & കലണ്ടർ",
      en: "Krishnayanam Vedic Panchangam & Spiritual Journal",
    },
    price: 250,
    compareAtPrice: 300,
    rating: 4.8,
    reviewsCount: 110,
    category: "books",
    categoryName: {
      ml: "ആത്മീയ ഗ്രന്ഥങ്ങൾ",
      en: "Sacred Books",
    },
    images: [
      "https://images.unsplash.com/photo-1544717305-2782549b5136?auto=format&fit=crop&w=800&q=80",
      "https://images.unsplash.com/photo-1516321318423-f06f85e504b3?auto=format&fit=crop&w=800&q=80",
      "https://images.unsplash.com/photo-1523240795612-9a054b0db644?auto=format&fit=crop&w=800&q=80",
    ],
    shortDescription: {
      ml: "നക്ഷത്രങ്ങൾ, തിഥികൾ, രാഹുകാലം, ആത്മീയ ചിന്തകൾ എന്നിവ അടങ്ങിയ സമഗ്ര വാർഷിക ഡയറി.",
      en: "Comprehensive almanac containing daily Nakshatras, Thithis, temple festival dates, and inspirational shlokas.",
    },
    longDescription: {
      ml: "ഓരോ ദിവസവും ആത്മീയ ഉണർവോടെ ആരംഭിക്കാൻ കൃഷ്ണായനം തയ്യാറാക്കിയ ഡയറി. സാധനാ രേഖപ്പെടുത്തലുകൾക്കായി പ്രത്യേക താളുകൾ.",
      en: "Combines functional daily appointment scheduling with deep Vedic astronomical wisdom. Printed on smooth acid-free paper.",
    },
    inStock: true,
    stockCount: 180,
    tags: ["diary", "calendar", "panchangam", "stationery"],
    details: [
      { label: { ml: "ബൈൻഡിംഗ്", en: "Binding" }, value: { ml: "ഹാർഡ് ബൗണ്ട് വിത്ത് ഗോൾഡ് ഫോയിൽ", en: "Hardbound with Gold Foil Emblem" } },
      { label: { ml: "വർഷം", en: "Year" }, value: { ml: "2026 - 2027", en: "2026 - 2027 Almanac" } },
    ],
    shippingInfo: {
      ml: "24 മണിക്കൂറിനകം അയയ്ക്കുന്നു.",
      en: "Ready to ship immediately.",
    },
  },
  {
    id: "prod-yaga-saraswathi-ghee",
    slug: "saraswathi-yagam-poojicha-ghee",
    name: {
      ml: "സരസ്വതിയാഗത്തിലെ പൂജിച്ച നെയ്യ് (വിദ്യാർത്ഥികൾക്ക്)",
      en: "Blessed Ghee from Saraswathi Yagam (for Students)",
    },
    price: 50,
    rating: 5.0,
    reviewsCount: 89,
    category: "wellness",
    categoryName: {
      ml: "പ്രസാദവും ഔഷധങ്ങളും",
      en: "Prasadam & Wellness",
    },
    images: [
      "https://images.unsplash.com/photo-1608755728617-aefab37d2edd?auto=format&fit=crop&w=800&q=80",
    ],
    shortDescription: {
      ml: "വിദ്യാർത്ഥികളുടെ ബുദ്ധിശക്തിക്കും ഓർമ്മശക്തിക്കും പഠന മികവിനുമായി സരസ്വതീ യജ്ഞത്തിൽ വിശേഷാൽ പൂജിച്ച പവിത്ര നെയ്യ്.",
      en: "Specially consecrated in the Saraswathi fire oblations for student memory, concentration, and wisdom.",
    },
    longDescription: {
      ml: "പഞ്ചമഹായാഗത്തിലെ ധാരണാ സരസ്വതി യജ്ഞാഗ്നിയിൽ മന്ത്രജപത്തോടെ സമർപ്പിച്ചു പൂജിച്ച ശുദ്ധ നാടൻ പശുവിൻ നെയ്യ്. പഠനത്തിൽ ശ്രദ്ധയും ഓർമ്മശക്തിയും വർദ്ധിപ്പിക്കാൻ നിത്യവും തുളസി ഇലയോടൊപ്പം സേവിക്കാം.",
      en: "Consecrated pure Desi cow ghee energized during the Saraswathi Yagam with sacred Vedic mantras. Ideal for daily morning consumption for students.",
    },
    inStock: true,
    stockCount: 500,
    tags: ["saraswathi", "ghee", "students", "panchamahayagam", "prasadam"],
    details: [
      { label: { ml: "പൂജിച്ചത്", en: "Consecration" }, value: { ml: "സരസ്വതി യാഗം", en: "Saraswathi Yagam" } },
      { label: { ml: "ഉള്ളടക്കം", en: "Contents" }, value: { ml: "ശുദ്ധ നാടൻ പശുവിൻ നെയ്യ്", en: "Pure Desi Cow Ghee" } },
    ],
    shippingInfo: {
      ml: "യാഗശാലയിൽ നേരിട്ടോ തപാലിലൂടെയോ ലഭ്യമാണ്.",
      en: "Available at Yagashala sanctum or dispatched by post.",
    },
  },
  {
    id: "prod-yaga-rudraksha-mala",
    slug: "poojicha-rudraksha-mala-panchamahayagam",
    name: {
      ml: "പഞ്ചമഹായാഗത്തിൽ പൂജിച്ച രുദ്രാക്ഷമാല",
      en: "Consecrated Rudraksha Mala (Panchamahayagam)",
    },
    price: 400,
    compareAtPrice: 550,
    rating: 4.9,
    reviewsCount: 110,
    category: "pooja",
    categoryName: {
      ml: "പൂജാ സാമഗ്രികൾ",
      en: "Pooja Essentials",
    },
    images: [
      "https://images.unsplash.com/photo-1608755728617-aefab37d2edd?auto=format&fit=crop&w=800&q=80",
    ],
    shortDescription: {
      ml: "രുദ്രയാഗത്തിലും നവഗ്രഹയാഗത്തിലും വെച്ച് പ്രത്യേകം പൂജിച്ച നാച്ചുറൽ രുദ്രാക്ഷമാല.",
      en: "Natural sacred Rudraksha beads mala energized through Maha Rudra fire ceremonies.",
    },
    longDescription: {
      ml: "ഭഗവാൻ പരമശിവന്റെ പ്രീതിക്കായി രുദ്രയാഗത്തിലെ 121 ആവർത്തി രുദ്രമന്ത്രങ്ങളാൽ സവിശേഷമായി പൂജിച്ചു സിദ്ധിവരുത്തിയത്.",
      en: "Sanctified amidst continuous Sri Rudram chantings and ghee oblations during the 5 days of Panchamahayagam.",
    },
    inStock: true,
    stockCount: 120,
    tags: ["rudraksha", "mala", "panchamahayagam", "shiva"],
    details: [
      { label: { ml: "മണികൾ", en: "Beads" }, value: { ml: "108 മണികൾ", en: "108 Sacred Beads" } },
      { label: { ml: "പൂജിച്ചത്", en: "Consecration" }, value: { ml: "രുദ്രയാഗം", en: "Rudra Yagam" } },
    ],
    shippingInfo: {
      ml: "പ്രത്യേക പവിത്ര വസ്ത്ര സഞ്ചിയോടെ അയയ്ക്കുന്നു.",
      en: "Dispatched in consecrated fabric pouch.",
    },
  },
  {
    id: "prod-yaga-karingali-mala",
    slug: "poojicha-karingali-mala",
    name: {
      ml: "പൂജിച്ച കരിങ്ങാലിമാല (രക്ഷാകവചം)",
      en: "Consecrated Karingali Ebony Mala",
    },
    price: 600,
    compareAtPrice: 750,
    rating: 5.0,
    reviewsCount: 76,
    category: "pooja",
    categoryName: {
      ml: "പൂജാ സാമഗ്രികൾ",
      en: "Pooja Essentials",
    },
    images: [
      "https://images.unsplash.com/photo-1608755728617-aefab37d2edd?auto=format&fit=crop&w=800&q=80",
    ],
    shortDescription: {
      ml: "നെഗറ്റീവ് ഊർജ്ജങ്ങളിൽ നിന്നും ദൃഷ്ടിദോഷങ്ങളിൽ നിന്നും സംരക്ഷണം നൽകുന്ന പൂജിച്ച സ്വാഭാവിക കരിങ്ങാലി മാല.",
      en: "Pure Ebony wood (Karingali) beads energized against negative energies, evil eye, and astrological doshas.",
    },
    longDescription: {
      ml: "മഹാ രുദ്രയാഗത്തിലും നവഗ്രഹ പൂജയിലും വെച്ച് പ്രത്യേക രക്ഷാമന്ത്രങ്ങളാൽ പൂജിച്ച സ്വാഭാവിക കരിങ്ങാലി തടിയിൽ നിർമ്മിച്ച മാല.",
      en: "Natural ebony wood beads mala traditionally revered for energy shielding and grounding spiritual focus.",
    },
    inStock: true,
    stockCount: 80,
    tags: ["karingali", "ebony", "mala", "raksha"],
    details: [
      { label: { ml: "മെറ്റീരിയൽ", en: "Material" }, value: { ml: "സ്വാഭാവിക കരിങ്ങാലി തടി", en: "Pure Ebony Wood" } },
    ],
    shippingInfo: {
      ml: "കേരളത്തിൽ ഉടനീളം 3 ദിവസത്തിനകം.",
      en: "Delivered across Kerala within 3 days.",
    },
  },
  {
    id: "prod-yaga-shop-kubera-yantram",
    slug: "shop-business-kubera-yantram",
    name: {
      ml: "കടകളിൽ സ്ഥാപിക്കുന്നതിനുള്ള കുബേരയന്ത്രം",
      en: "Kubera Yantram for Commercial Shops & Business",
    },
    price: 550,
    compareAtPrice: 700,
    rating: 4.9,
    reviewsCount: 94,
    category: "pooja",
    categoryName: {
      ml: "പൂജാ സാമഗ്രികൾ",
      en: "Pooja Essentials",
    },
    images: [
      "https://images.unsplash.com/photo-1514525253161-7a46d19cd819?auto=format&fit=crop&w=800&q=80",
    ],
    shortDescription: {
      ml: "വ്യാപാര സ്ഥാപനങ്ങളിലും കടകളിലും സ്ഥാപിക്കാവുന്ന പൂജിച്ച താമ്ര കുബേര യന്ത്രം. ധനാഭിവൃദ്ധിക്കും ഉപഭോക്തൃ ആകർഷണത്തിനും.",
      en: "Consecrated copper Kubera Yantra designed for business counters, retail shops, and commercial offices.",
    },
    longDescription: {
      ml: "കുബേരയാഗത്തിൽ ലക്ഷ്മി-കുബേര മന്ത്രങ്ങളാൽ ആവാഹിച്ചു പൂജിച്ച വിശിഷ്ട യന്ത്രം. വ്യാപാര സ്ഥാപനങ്ങളിൽ വടക്കുഭാഗത്തോ ക്യാഷ് കൗണ്ടറിലോ സ്ഥാപിക്കാം.",
      en: "Energized during the Kubera Yagam with Lakshmi Kubera moola mantras for commercial prosperity and financial stability.",
    },
    inStock: true,
    stockCount: 150,
    tags: ["kubera", "yantram", "business", "shop", "prosperity"],
    details: [
      { label: { ml: "മെറ്റീരിയൽ", en: "Material" }, value: { ml: "താമ്ര തകിട് (ചെമ്പ്)", en: "Consecrated Copper Plate" } },
    ],
    shippingInfo: {
      ml: "ഫ്രെയിം ചെയ്ത യന്ത്രം സുരക്ഷിതമായി അയയ്ക്കുന്നു.",
      en: "Safely packaged and dispatched.",
    },
  },
  {
    id: "prod-yaga-brass-coin",
    slug: "lakshmi-kubera-brass-coin",
    name: {
      ml: "ലക്ഷ്മി കുബേര ബ്രാസ് Coin (പേഴ്സിൽ വെക്കാൻ)",
      en: "Lakshmi Kubera Brass Coin (Wallet Talisman)",
    },
    price: 100,
    compareAtPrice: 150,
    rating: 4.8,
    reviewsCount: 215,
    category: "pooja",
    categoryName: {
      ml: "പൂജാ സാമഗ്രികൾ",
      en: "Pooja Essentials",
    },
    images: [
      "https://images.unsplash.com/photo-1514525253161-7a46d19cd819?auto=format&fit=crop&w=800&q=80",
    ],
    shortDescription: {
      ml: "പേഴ്സിലോ പണപ്പെട്ടിയിലോ വെക്കാവുന്ന പൂജിച്ച ലക്ഷ്മി കുബേര പിത്തള കോയിൻ. ഐശ്വര്യത്തിനും ധന സംരക്ഷണത്തിനും.",
      en: "Consecrated brass coin embossed with Lakshmi and Kubera emblems for wallets, safes, and cash boxes.",
    },
    longDescription: {
      ml: "കുബേരയാഗത്തിൽ പൂജിച്ച പവിത്ര ബ്രാസ് നാണയം. എപ്പോഴും പേഴ്സിലോ പോക്കറ്റിലോ കൊണ്ടുനടക്കാവുന്ന പോക്കറ്റ് യന്ത്രം പോലെ പ്രവർത്തിക്കുന്നു.",
      en: "Sanctified during Kubera Yagam oblations to bring financial stability, positive money energy, and auspiciousness.",
    },
    inStock: true,
    stockCount: 300,
    tags: ["coin", "brass", "lakshmi", "kubera", "wallet"],
    details: [
      { label: { ml: "മെറ്റീരിയൽ", en: "Material" }, value: { ml: "ശുദ്ധ പിത്തള (Brass)", en: "Solid Brass" } },
    ],
    shippingInfo: {
      ml: "24 മണിക്കൂറിനകം അയയ്ക്കുന്നു.",
      en: "Dispatched within 24 hours.",
    },
  },
];
