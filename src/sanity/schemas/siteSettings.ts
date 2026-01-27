import { defineType, defineField } from "sanity";

export const siteSettingsSchema = defineType({
  name: "siteSettings",
  title: "Site Instellingen",
  type: "document",
  fields: [
    defineField({
      name: "siteName",
      title: "Site Naam",
      type: "string",
      initialValue: "Ory aan Zee",
    }),
    defineField({
      name: "tagline",
      title: "Tagline",
      type: "object",
      fields: [
        { name: "nl", title: "Nederlands", type: "string" },
        { name: "de", title: "Duits", type: "string" },
        { name: "en", title: "Engels", type: "string" },
      ],
    }),
    defineField({
      name: "logo",
      title: "Logo",
      type: "image",
    }),
    defineField({
      name: "contact",
      title: "Contact Gegevens",
      type: "object",
      fields: [
        { name: "email", title: "E-mail", type: "string" },
        { name: "phone", title: "Telefoon", type: "string" },
        { name: "address", title: "Adres", type: "text" },
      ],
    }),
    defineField({
      name: "social",
      title: "Social Media",
      type: "object",
      fields: [
        { name: "instagram", title: "Instagram URL", type: "url" },
        { name: "facebook", title: "Facebook URL", type: "url" },
      ],
    }),
    defineField({
      name: "seo",
      title: "SEO Defaults",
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
        { name: "ogImage", title: "Open Graph Image", type: "image" },
      ],
    }),
  ],
  preview: {
    prepare() {
      return {
        title: "Site Instellingen",
      };
    },
  },
});
