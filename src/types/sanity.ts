import type { SanityImageSource } from "@sanity/image-url/lib/types/types";

// Localized field type
export interface LocalizedString {
  nl?: string;
  de?: string;
  en?: string;
}

export interface LocalizedText {
  nl?: string;
  de?: string;
  en?: string;
}

export interface LocalizedStringArray {
  nl?: string[];
  de?: string[];
  en?: string[];
}

// Block content (Portable Text)
export type LocalizedBlockContent = {
  nl?: unknown[];
  de?: unknown[];
  en?: unknown[];
};

// Sanity Image
export interface SanityImage {
  _type: "image";
  asset: {
    _ref: string;
    _type: "reference";
  };
  hotspot?: {
    x: number;
    y: number;
    height: number;
    width: number;
  };
  crop?: {
    top: number;
    bottom: number;
    left: number;
    right: number;
  };
}

// Slug
export interface SanitySlug {
  _type: "slug";
  current: string;
}

// Amenity
export interface Amenity {
  icon?: string;
  nl?: string;
  de?: string;
  en?: string;
}

// Property
export interface Property {
  _id: string;
  _type: "property";
  name: LocalizedString;
  slug: SanitySlug;
  description: LocalizedText;
  mainImage?: SanityImage;
  gallery?: SanityImage[];
  guests?: number;
  bedrooms?: number;
  bathrooms?: number;
  pricePerNight?: number;
  pricePerNightMax?: number;
  perfectFor?: LocalizedStringArray;
  highlights?: LocalizedStringArray;
  location?: LocalizedString;
  amenities?: Amenity[];
  reflexHolidayId?: string;
  order?: number;
}

// Site Settings
export interface SiteSettings {
  _id: string;
  _type: "siteSettings";
  siteName?: string;
  tagline?: LocalizedString;
  logo?: SanityImage;
  contact?: {
    email?: string;
    phone?: string;
    address?: string;
  };
  social?: {
    instagram?: string;
    facebook?: string;
  };
  seo?: {
    metaTitle?: LocalizedString;
    metaDescription?: LocalizedText;
    ogImage?: SanityImage;
  };
}

// Page
export interface Page {
  _id: string;
  _type: "page";
  title: LocalizedString;
  slug: SanitySlug;
  content?: LocalizedBlockContent;
  seo?: {
    metaTitle?: LocalizedString;
    metaDescription?: LocalizedText;
  };
}

// Post
export interface Post {
  _id: string;
  _type: "post";
  title: LocalizedString;
  slug: SanitySlug;
  excerpt?: LocalizedText;
  mainImage?: SanityImage;
  content?: LocalizedBlockContent;
  category?: "egmond-tips" | "restaurants" | "activiteiten" | "seizoenen" | "familie";
  publishedAt?: string;
  seo?: {
    metaTitle?: LocalizedString;
    metaDescription?: LocalizedText;
  };
}
