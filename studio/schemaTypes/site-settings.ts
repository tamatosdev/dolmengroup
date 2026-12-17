import { defineField, defineType } from "sanity";
import { imageField, linkField } from "./fields";

const socialHint = "Full address starting with https://. Leave empty to hide the icon.";

export const siteSettings = defineType({
  name: "siteSettings",
  title: "Site settings",
  type: "document",
  groups: [
    { name: "contact", title: "Contact details", default: true },
    { name: "social", title: "Social media" },
    { name: "logos", title: "Logos" },
  ],
  fields: [
    defineField({
      name: "email",
      type: "string",
      group: "contact",
      description: "Shown on the site. It does not change where form messages are sent.",
      validation: (rule) => rule.required().email(),
    }),
    defineField({
      name: "phone",
      type: "string",
      group: "contact",
      validation: (rule) =>
        rule.required().regex(/^\+?[\d\s()-]+$/, { name: "phone number" }),
    }),
    defineField({
      name: "address",
      type: "text",
      rows: 3,
      group: "contact",
      validation: (rule) => rule.required(),
    }),
    {
      ...imageField({ name: "officeImage", title: "Office location image" }),
      group: "contact",
    },
    { ...linkField({ name: "instagram", title: "Instagram", description: socialHint, required: false }), group: "social" },
    { ...linkField({ name: "facebook", title: "Facebook", description: socialHint, required: false }), group: "social" },
    { ...linkField({ name: "linkedin", title: "LinkedIn", description: socialHint, required: false }), group: "social" },
    { ...imageField({ name: "headerLogo", title: "Menu logo" }), group: "logos" },
    { ...imageField({ name: "footerLogo", title: "Footer logo" }), group: "logos" },
    { ...imageField({ name: "loadingLogo", title: "Loading screen logo" }), group: "logos" },
    defineField({
      name: "favicon",
      title: "Browser tab icon (favicon)",
      type: "image",
      group: "logos",
      description: "Square PNG, at least 192 × 192px. Leave empty to keep the current icon.",
      options: { accept: "image/png" },
    }),
  ],
  preview: { prepare: () => ({ title: "Site settings" }) },
});
