import { defineArrayMember, defineField, defineType } from "sanity";
import { imageField } from "./fields";

export const footer = defineType({
  name: "footer",
  title: "Footer",
  type: "document",
  fields: [
    imageField({
      name: "photo",
      title: "Photo above the footer",
      description: "Full-width photo shown on every page. At least 1920px wide.",
    }),
    defineField({
      name: "newsletterHeading",
      type: "string",
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: "columns",
      title: "Link groups",
      type: "array",
      description: "The first four groups get a column each. Any further groups share the last column.",
      of: [
        defineArrayMember({
          name: "footerColumn",
          title: "Link group",
          type: "object",
          fields: [
            defineField({ name: "heading", type: "string", validation: (rule) => rule.required() }),
            defineField({
              name: "links",
              type: "array",
              of: [defineArrayMember({ type: "textLink" })],
              validation: (rule) => rule.required().min(1),
            }),
          ],
          preview: { select: { title: "heading" } },
        }),
      ],
      validation: (rule) => rule.required().min(1),
    }),
    defineField({
      name: "copyright",
      title: "Copyright line",
      type: "string",
      validation: (rule) => rule.required(),
    }),
  ],
  preview: { prepare: () => ({ title: "Footer" }) },
});
