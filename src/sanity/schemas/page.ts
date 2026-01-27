import { defineType, defineField, defineArrayMember } from "sanity";

export const pageSchema = defineType({
  name: "page",
  title: "Pagina",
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
  preview: {
    select: {
      title: "title.nl",
      slug: "slug.current",
    },
    prepare({ title, slug }) {
      return {
        title,
        subtitle: `/${slug}`,
      };
    },
  },
});
