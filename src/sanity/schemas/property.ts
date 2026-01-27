import { defineType, defineField } from "sanity";

export const propertySchema = defineType({
  name: "property",
  title: "Vakantiehuis",
  type: "document",
  fields: [
    defineField({
      name: "name",
      title: "Naam",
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
      options: { source: "name.nl" },
    }),
    defineField({
      name: "description",
      title: "Beschrijving",
      type: "object",
      fields: [
        { name: "nl", title: "Nederlands", type: "text" },
        { name: "de", title: "Duits", type: "text" },
        { name: "en", title: "Engels", type: "text" },
      ],
    }),
    defineField({
      name: "mainImage",
      title: "Hoofdafbeelding",
      type: "image",
      options: { hotspot: true },
    }),
    defineField({
      name: "gallery",
      title: "Foto Galerij",
      type: "array",
      of: [{ type: "image", options: { hotspot: true } }],
    }),
    defineField({
      name: "guests",
      title: "Aantal gasten",
      type: "number",
    }),
    defineField({
      name: "bedrooms",
      title: "Slaapkamers",
      type: "number",
    }),
    defineField({
      name: "bathrooms",
      title: "Badkamers",
      type: "number",
    }),
    defineField({
      name: "pricePerNight",
      title: "Prijs per nacht (vanaf)",
      type: "number",
    }),
    defineField({
      name: "pricePerNightMax",
      title: "Prijs per nacht (tot)",
      type: "number",
    }),
    defineField({
      name: "perfectFor",
      title: "Perfect voor",
      description: "Bijv. gezinnen, koppels, groepen",
      type: "object",
      fields: [
        {
          name: "nl",
          title: "Nederlands",
          type: "array",
          of: [{ type: "string" }],
        },
        {
          name: "de",
          title: "Duits",
          type: "array",
          of: [{ type: "string" }],
        },
        {
          name: "en",
          title: "Engels",
          type: "array",
          of: [{ type: "string" }],
        },
      ],
    }),
    defineField({
      name: "highlights",
      title: "Highlights",
      description: "Korte USPs van dit huis",
      type: "object",
      fields: [
        {
          name: "nl",
          title: "Nederlands",
          type: "array",
          of: [{ type: "string" }],
        },
        {
          name: "de",
          title: "Duits",
          type: "array",
          of: [{ type: "string" }],
        },
        {
          name: "en",
          title: "Engels",
          type: "array",
          of: [{ type: "string" }],
        },
      ],
    }),
    defineField({
      name: "location",
      title: "Locatie label",
      type: "object",
      fields: [
        { name: "nl", title: "Nederlands", type: "string" },
        { name: "de", title: "Duits", type: "string" },
        { name: "en", title: "Engels", type: "string" },
      ],
    }),
    defineField({
      name: "amenities",
      title: "Voorzieningen",
      type: "array",
      of: [
        {
          type: "object",
          fields: [
            { name: "icon", title: "Icoon naam (Lucide)", type: "string" },
            { name: "nl", title: "Nederlands", type: "string" },
            { name: "de", title: "Duits", type: "string" },
            { name: "en", title: "Engels", type: "string" },
          ],
        },
      ],
    }),
    defineField({
      name: "reflexHolidayId",
      title: "Reflex Holiday ID",
      type: "string",
      description: "ID voor koppeling met Reflex Holiday API",
    }),
    defineField({
      name: "order",
      title: "Volgorde",
      type: "number",
    }),
  ],
  orderings: [
    {
      title: "Volgorde",
      name: "orderAsc",
      by: [{ field: "order", direction: "asc" }],
    },
  ],
  preview: {
    select: {
      title: "name.nl",
      media: "mainImage",
      guests: "guests",
    },
    prepare({ title, media, guests }) {
      return {
        title,
        subtitle: `${guests} gasten`,
        media,
      };
    },
  },
});
