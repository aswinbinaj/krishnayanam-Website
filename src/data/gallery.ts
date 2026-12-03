import { GalleryItem, VideoItem } from "@/types";

export const galleryCategories = [
  { id: "all", label: { ml: "എല്ലാം", en: "All Moments" } },
  { id: "yagam", label: { ml: "വൈദിക യാഗങ്ങൾ", en: "Sacred Yagas" } },
  { id: "charity", label: { ml: "ജീവകാരുണ്യം", en: "Charity Seva" } },
  { id: "medical_camp", label: { ml: "മെഡിക്കൽ ക്യാമ്പുകൾ", en: "Healthcare Camps" } },
  { id: "cultural", label: { ml: "സാംസ്കാരികം & വാർഷികം", en: "Cultural Events" } },
  { id: "theerthayathra", label: { ml: "തീർത്ഥ യാത്രകൾ", en: "Pilgrim Journeys" } },
];

export const galleryItems: GalleryItem[] = [
  {
    id: "gal-1",
    title: {
      ml: "പഞ്ചമഹായാഗം 2026 - ആത്മീയ ദീപ്തി",
      en: "Panchamahayagam 2026 - Sacred Flame",
    },
    category: "yagam",
    categoryLabel: { ml: "വൈദിക യാഗം", en: "Sacred Yagam" },
    imageUrl: "https://images.unsplash.com/photo-1608755728617-aefab37d2edd?auto=format&fit=crop&w=1200&q=80",
    caption: {
      ml: "2026-ൽ നടന്ന പഞ്ചമഹായാഗത്തിൽ നിന്നുള്ള ആത്മീയ ദൃശ്യം.",
      en: "Sacred flames and Vedic chanting during Panchamahayagam 2026.",
    },
    year: 2026,
  },
  {
    id: "gal-2",
    title: {
      ml: "സാത്വിക ഭക്ഷണ സേവനവും ജീവകാരുണ്യ പ്രവർത്തനങ്ങളും",
      en: "Community Charity & Satvik Meal Seva",
    },
    category: "charity",
    categoryLabel: { ml: "ജീവകാരുണ്യം", en: "Charity Seva" },
    imageUrl: "https://images.unsplash.com/photo-1593113598332-cd288d649433?auto=format&fit=crop&w=1200&q=80",
    caption: {
      ml: "നിർദ്ധന കുടുംബങ്ങൾക്കും ഭക്തജനങ്ങൾക്കും സ്നേഹപൂർവ്വം വിളമ്പിയ സാത്വിക സദ്യ.",
      en: "Satvik meals served with love and devotion to community members and devotees.",
    },
    year: 2025,
  },
  {
    id: "gal-6",
    title: {
      ml: "ശ്രീസൂക്ത യോഗം 2024 - ദീപാരാധനയും നാമജപവും",
      en: "Sree Sooktha Yogam 2024 - Deeparadhana & Chanting",
    },
    category: "yagam",
    categoryLabel: { ml: "വൈദിക യോഗം", en: "Sacred Yogam" },
    imageUrl: "https://images.unsplash.com/photo-1545239351-ef35f43d514b?auto=format&fit=crop&w=1200&q=80",
    caption: {
      ml: "2024-ൽ നടന്ന ശ്രീസൂക്ത യോഗത്തിലെ സമൂഹ നാമജപവും ദീപാരാധനയും.",
      en: "Collective devotional prayer and oil lamp illumination during Sree Sooktha Yogam 2024.",
    },
    year: 2024,
  },
  {
    id: "gal-3",
    title: {
      ml: "സൗജന്യ നേത്ര പരിശോധനാ ക്യാമ്പ്",
      en: "Free Eye Care Diagnostics Camp",
    },
    category: "medical_camp",
    categoryLabel: { ml: "മെഡിക്കൽ ക്യാമ്പുകൾ", en: "Medical Camps" },
    imageUrl: "https://images.unsplash.com/photo-1576091160399-112ba8d25d1d?auto=format&fit=crop&w=1200&q=80",
    caption: {
      ml: "മുതിർന്ന പൗരന്മാർക്ക് സ്പെഷ്യലിസ്റ്റ് ഡോക്ടർമാരുടെ പരിശോധന.",
      en: "Specialist consultations and vision screenings provided to elderly community residents.",
    },
    year: 2024,
  },
  {
    id: "gal-4",
    title: {
      ml: "കൃഷ്ണായനം വാർഷിക ദിന സംഗീതോത്സവം",
      en: "Vaarshikam Annual Classical Music Concert",
    },
    category: "cultural",
    categoryLabel: { ml: "സാംസ്കാരികം", en: "Cultural" },
    imageUrl: "https://images.unsplash.com/photo-1514525253161-7a46d19cd819?auto=format&fit=crop&w=1200&q=80",
    caption: {
      ml: "പ്രശസ്ത സംഗീതജ്ഞരുടെ ഭക്തി കീർത്തനാലാപനം.",
      en: "Eminent Carnatic vocalists performing traditional devotional compositions.",
    },
    year: 2024,
  },
  {
    id: "gal-5",
    title: {
      ml: "കൊല്ലൂർ മൂകാംബിക പുണ്യക്ഷേത്ര ദർശനം",
      en: "Pilgrimage Darshan at Kollur Mookambika Shrine",
    },
    category: "theerthayathra",
    categoryLabel: { ml: "തീർത്ഥ യാത്രകൾ", en: "Pilgrimages" },
    imageUrl: "https://images.unsplash.com/photo-1544717305-2782549b5136?auto=format&fit=crop&w=1200&q=80",
    caption: {
      ml: "കൃഷ്ണായനം ഭക്തസംഘത്തിന്റെ കർണാടക സൗപർണ്ണികാ തീര തീർത്ഥാടനം.",
      en: "Devotee group by the banks of river Souparnika during the annual pilgrimage.",
    },
    year: 2024,
  },
  {
    id: "gal-7",
    title: {
      ml: "വിദ്യാർത്ഥികൾക്കായി പുസ്തക വിതരണം",
      en: "Educational Book Distribution for Students",
    },
    category: "charity",
    categoryLabel: { ml: "ചാരിറ്റി", en: "Charity" },
    imageUrl: "https://images.unsplash.com/photo-1488521787991-ed7bbaae773c?auto=format&fit=crop&w=1200&q=80",
    caption: {
      ml: "സാമ്പത്തികമായി പിന്നോക്കം നിൽക്കുന്ന കുട്ടികൾക്ക് പഠനോപകരണങ്ങൾ സമർപ്പിക്കുന്നു.",
      en: "Donating educational supplies and textbooks to underserved school students.",
    },
    year: 2025,
  },
  {
    id: "gal-8",
    title: {
      ml: "ആയുർവേദ ഔഷധ സസ്യ പ്രദർശനം",
      en: "Ayurvedic Medicinal Flora Exhibition",
    },
    category: "medical_camp",
    categoryLabel: { ml: "മെഡിക്കൽ ക്യാമ്പുകൾ", en: "Medical Camps" },
    imageUrl: "https://images.unsplash.com/photo-1584515979956-d9f6e5d09982?auto=format&fit=crop&w=1200&q=80",
    caption: {
      ml: "പരമ്പരാഗത നാട്ടറിവുകളും ഔഷധ സസ്യ പരിചരണവും പരിചയപ്പെടുത്തുന്നു.",
      en: "Educating families about natural healing herbs and holistic living.",
    },
    year: 2024,
  },
];

export const youtubeVideos: VideoItem[] = [
  {
    id: "vid-1",
    title: {
      ml: "കൃഷ്ണായനം വൈദിക സത്സംഗവും പ്രഭാഷണവും",
      en: "Krishnayanam Vedic Satsang & Spiritual Discourse",
    },
    youtubeId: "dQw4w9WgXcQ",
    thumbnail: "https://images.unsplash.com/photo-1608755728617-aefab37d2edd?auto=format&fit=crop&w=800&q=80",
    duration: "24:18",
  },
  {
    id: "vid-2",
    title: {
      ml: "കൃഷ്ണായനം ആത്മീയ യാത്ര: 2012 മുതൽ ഇന്നുവരെയുള്ള സേവന ചരിത്രം",
      en: "Krishnayanam's Journey of Devotion: 2012 to Today Documentary",
    },
    youtubeId: "L_LUpnjgPso",
    thumbnail: "https://images.unsplash.com/photo-1544717305-2782549b5136?auto=format&fit=crop&w=800&q=80",
    duration: "18:42",
  },
  {
    id: "vid-3",
    title: {
      ml: "വേദ മന്ത്രാക്ഷര തരംഗങ്ങൾ: പുരുഷസൂക്തം & ശ്രീ രുദ്രം ജപം",
      en: "Sacred Acoustic Resonances: Sri Rudram and Purusha Sooktham",
    },
    youtubeId: "7wtfhZwyrcc",
    thumbnail: "https://images.unsplash.com/photo-1545239351-ef35f43d514b?auto=format&fit=crop&w=800&q=80",
    duration: "35:10",
  },
];
