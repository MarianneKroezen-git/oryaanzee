// Supabase Database Types

export interface ContactMessage {
  id: string;
  name: string;
  email: string;
  phone?: string;
  message: string;
  property_slug?: string;
  created_at: string;
}

export interface NewsletterSubscriber {
  id: string;
  email: string;
  locale: string;
  subscribed_at: string;
  unsubscribed_at?: string;
}

export interface Review {
  id: string;
  name: string;
  email?: string;
  property_slug: string;
  rating: number;
  title?: string;
  content: string;
  stay_date?: string;
  locale: string;
  approved: boolean;
  created_at: string;
}

// Form Input Types
export interface ContactFormInput {
  name: string;
  email: string;
  phone?: string;
  message: string;
  property_slug?: string;
}

export interface NewsletterFormInput {
  email: string;
  locale?: string;
}

export interface ReviewFormInput {
  name: string;
  email?: string;
  property_slug: string;
  rating: number;
  title?: string;
  content: string;
  stay_date?: string;
  locale?: string;
}
