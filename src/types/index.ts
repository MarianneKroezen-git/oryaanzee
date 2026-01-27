// Re-export all types
export * from "./sanity";
export * from "./reflex-holiday";
export * from "./supabase";

// Common types
export type Locale = "nl" | "de" | "en";

// Helper type for getting localized value
export function getLocalizedValue<T>(
  obj: { nl?: T; de?: T; en?: T } | undefined,
  locale: Locale,
  fallback?: T
): T | undefined {
  if (!obj) return fallback;
  return obj[locale] ?? obj.nl ?? fallback;
}
