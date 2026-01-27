import { defineType, defineField, defineArrayMember } from "sanity";

export const postSchema = defineType({
  name: "post",
  title: "Blog Post",
  type: "document",
  fields: [
    defineField({
      name: "title",
      title: "Titel",
      type: "object",
      fields: [
        { name: "nl", title: "Nederlands", type: "string" },
        { name: "de", title: "Duits", type: "string" },
        { name: "en", title: "Engels", type: "string" },
      ],
    }),
    defineField({
      name: "slug",
      title: "Slug",
      type: "slug",
      options: { source: "title.nl" },
    }),
    defineField({
      name: "excerpt",
      title: "Excerpt",
      type: "object",
      fields: [
        { name: "nl", title: "Nederlands", type: "text", rows: 3 },
        { name: "de", title: "Duits", type: "text", rows: 3 },
        { name: "en", title: "Engels", type: "text", rows: 3 },
      ],
    }),
    defineField({
      name: "mainImage",
      title: "Hoofdafbeelding",
      type: "image",
      options: { hotspot: true },
    }),
    defineField({
      name: "content",
      title: "Content",
      type: "object",
      fields: [
        {
          name: "nl",
          title: "Nederlands",
          type: "array",
          of: [
            defineArrayMember({ type: "block" }),
            defineArrayMember({ type: "image", options: { hotspot: true } }),
          ],
        },
        {
          name: "de",
          title: "Duits",
          type: "array",
          of: [
            defineArrayMember({ type: "block" }),
            defineArrayMember({ type: "image", options: { hotspot: true } }),
          ],
        },
        {
          name: "en",
          title: "Engels",
          type: "array",
          of: [
            defineArrayMember({ type: "block" }),
            defineArrayMember({ type: "image", options: { hotspot: true } }),
          ],
        },
      ],
    }),
    defineField({
      name: "category",
      title: "Categorie",
      type: "string",
      options: {
        list: [
          { title: "Egmond Tips", value: "egmond-tips" },
          { title: "Restaurants", value: "restaurants" },
          { title: "Activiteiten", value: "activiteiten" },
          { title: "Seizoenen", value: "seizoenen" },
          { title: "Familie", value: "familie" },
        ],
      },
    }),
    defineField({
      name: "publishedAt",
      title: "Publicatiedatum",
      type: "datetime",
    }),
    defineField({
      name: "seo",
      title: "SEO",
      type: "object",
      fields: [
        {
          name: "metaTitle",
          title: "Meta Title",
          type: "object",
          fields: [
            { name: "nl", title: "Nederlands", type: "string" },
            { name: "de", title: "Duits", type: "string" },
            { name: "en", title: "Engels", type: "string" },
          ],
        },
        {
          name: "metaDescription",
          title: "Meta Description",
          type: "object",
          fields: [
            { name: "nl", title: "Nederlands", type: "text" },
            { name: "de", title: "Duits", type: "text" },
            { name: "en", title: "Engels", type: "text" },
          ],
        },
      ],
    }),
  ],
  orderings: [
    {
      title: "Publicatiedatum (nieuwste eerst)",
      name: "publishedAtDesc",
      by: [{ field: "publishedAt", direction: "desc" }],
    },
  ],
  preview: {
    select: {
      title: "title.nl",
      media: "mainImage",
      date: "publishedAt",
    },
    prepare({ title, media, date }) {
      return {
        title,
        subtitle: date ? new Date(date).toLocaleDateString("nl-NL") : "Niet gepubliceerd",
        media,
      };
    },
  },
});
