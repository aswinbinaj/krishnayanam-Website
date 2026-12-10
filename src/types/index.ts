export type Locale = 'ml' | 'en';

export interface LocalizedString {
  ml: string;
  en: string;
}

export interface Program {
  id: string;
  slug: string;
  title: LocalizedString;
  shortDescription: LocalizedString;
  fullDescription: LocalizedString;
  category: 'spiritual' | 'charity' | 'knowledge' | 'medical' | 'pilgrimage';
  categoryLabel: LocalizedString;
  featuredImage: string;
  galleryImages: string[];
  schedule?: LocalizedString;
  venue?: LocalizedString;
  objectives: {
    ml: string[];
    en: string[];
  };
  keyHighlights: {
    ml: string[];
    en: string[];
  };
}

export interface EventScheduleItem {
  time: string;
  title: LocalizedString;
  description?: LocalizedString;
}

export interface EventItem {
  id: string;
  slug: string;
  title: LocalizedString;
  tagline: LocalizedString;
  description: LocalizedString;
  category: 'yagam' | 'celebration' | 'competition' | 'camp' | 'satsang';
  startDate: string; // ISO format: YYYY-MM-DD
  endDate?: string;
  startTime?: string;
  endTime?: string;
  venueName?: LocalizedString;
  venueAddress?: LocalizedString;
  dateOnly?: boolean;
  hideScheduleAndVenue?: boolean;
  highlights?: {
    ml: string[];
    en: string[];
  };
  featuredImage: string;
  galleryImages: string[];
  isHighlighted?: boolean;
  scheduleTimeline?: EventScheduleItem[];
  registrationUrl?: string;
  ctaText?: LocalizedString;
  contactHelpline?: string;
}

export interface ProductVariant {
  id: string;
  name: LocalizedString;
  sku: string;
  priceModifier?: number;
}

export interface Product {
  id: string;
  slug: string;
  name: LocalizedString;
  price: number;
  compareAtPrice?: number;
  rating?: number;
  reviewsCount?: number;
  images: string[];
  shortDescription: LocalizedString;
  longDescription: LocalizedString;
  category: 'pooja' | 'books' | 'apparel' | 'wellness' | 'audio_video' | 'gifts';
  categoryName: LocalizedString;
  tags: string[];
  inStock: boolean;
  stockCount: number;
  variants?: ProductVariant[];
  details: {
    label: LocalizedString;
    value: LocalizedString;
  }[];
  shippingInfo: LocalizedString;
}

export interface CartItem {
  productId: string;
  slug: string;
  name: LocalizedString;
  price: number;
  image: string;
  quantity: number;
  selectedVariant?: string;
}

export interface GalleryItem {
  id: string;
  title: LocalizedString;
  category: 'all' | 'yagam' | 'charity' | 'medical_camp' | 'cultural' | 'theerthayathra';
  categoryLabel: LocalizedString;
  imageUrl: string;
  caption: LocalizedString;
  year: number;
}

export interface VideoItem {
  id: string;
  title: LocalizedString;
  youtubeId: string;
  thumbnail: string;
  duration: string;
}

export interface TeamMember {
  id: string;
  name: LocalizedString;
  role: LocalizedString;
  image: string;
  bio: LocalizedString;
  category: 'patron' | 'trustee' | 'advisory' | 'coordinator';
}

export interface BlogPost {
  id: string;
  slug: string;
  title: LocalizedString;
  excerpt: LocalizedString;
  content: LocalizedString;
  featuredImage: string;
  author: LocalizedString;
  date: string;
  readingTime: string;
  category: LocalizedString;
}
