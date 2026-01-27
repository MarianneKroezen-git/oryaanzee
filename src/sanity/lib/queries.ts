import { defineQuery } from "next-sanity";

// Properties
export const PROPERTIES_QUERY = defineQuery(`
  *[_type == "property"] | order(order asc) {
    _id,
    name,
    slug,
    description,
    mainImage,
    guests,
    bedrooms,
    bathrooms,
    pricePerNight,
    pricePerNightMax,
    perfectFor,
    highlights,
    location,
    reflexHolidayId
  }
`);

export const PROPERTY_BY_SLUG_QUERY = defineQuery(`
  *[_type == "property" && slug.current == $slug][0] {
    _id,
    name,
    slug,
    description,
    mainImage,
    gallery,
    guests,
    bedrooms,
    bathrooms,
    pricePerNight,
    pricePerNightMax,
    perfectFor,
    highlights,
    location,
    amenities,
    reflexHolidayId
  }
`);

// Site Settings
export const SITE_SETTINGS_QUERY = defineQuery(`
  *[_type == "siteSettings"][0] {
    siteName,
    tagline,
    logo,
    contact,
    social,
    seo
  }
`);

// Pages
export const PAGE_BY_SLUG_QUERY = defineQuery(`
  *[_type == "page" && slug.current == $slug][0] {
    _id,
    title,
    slug,
    content,
    seo
  }
`);

// Blog Posts
export const POSTS_QUERY = defineQuery(`
  *[_type == "post" && defined(publishedAt)] | order(publishedAt desc) {
    _id,
    title,
    slug,
    excerpt,
    mainImage,
    category,
    publishedAt
  }
`);

export const POSTS_BY_CATEGORY_QUERY = defineQuery(`
  *[_type == "post" && category == $category && defined(publishedAt)] | order(publishedAt desc) {
    _id,
    title,
    slug,
    excerpt,
    mainImage,
    category,
    publishedAt
  }
`);

export const POST_BY_SLUG_QUERY = defineQuery(`
  *[_type == "post" && slug.current == $slug][0] {
    _id,
    title,
    slug,
    excerpt,
    mainImage,
    content,
    category,
    publishedAt,
    seo
  }
`);

// Recent posts for sidebar/footer
export const RECENT_POSTS_QUERY = defineQuery(`
  *[_type == "post" && defined(publishedAt)] | order(publishedAt desc)[0...3] {
    _id,
    title,
    slug,
    mainImage,
    publishedAt
  }
`);
