import { defineField, defineType } from "sanity";

export const latestUpdate = defineType({
  name: "latestUpdate",
  title: "Latest Updates",
  type: "document",
  fields: [
    defineField({
      name: "title",
      type: "string",
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: "image",
      type: "image",
      description: "JPG, PNG or WebP. A landscape photo at least 1200px wide looks best.",
      options: { accept: "image/jpeg,image/png,image/webp" },
      validation: (rule) => rule.required().assetRequired(),
    }),
    defineField({
      name: "category",
      type: "string",
      description: "Small label above the title, e.g. Mall or Residency.",
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: "year",
      type: "string",
      validation: (rule) =>
        rule.required().regex(/^\d{4}$/, { name: "four-digit year" }),
    }),
    defineField({
      name: "description",
      type: "text",
      rows: 4,
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: "href",
      title: "Learn More link",
      type: "url",
      description: "Full address, starting with https://. Opens in a new tab.",
      validation: (rule) => rule.required().uri({ scheme: ["https", "http"] }),
    }),
    defineField({
      name: "order",
      title: "Position",
      type: "number",
      description: "1 shows first, then 2, 3 and so on.",
      validation: (rule) => rule.required().integer().positive(),
    }),
  ],
  orderings: [
    {
      title: "Position",
      name: "position",
      by: [{ field: "order", direction: "asc" }],
    },
  ],
  preview: {
    select: { title: "title", subtitle: "category", media: "image" },
  },
});
