import { defineArrayMember, defineField, defineType } from "sanity";
import { choice, copy, formOptions, headingLines, imageField, line, linkField, list, requiredObject } from "./fields";

const icon = (icons: { title: string; value: string }[]) =>
  defineField({ ...choice("icon", "Icon", icons), validation: (rule) => rule.required() });

export const milestone = defineType({
  name: "milestone",
  title: "Milestone",
  type: "object",
  fields: [
    line("year"),
    line("title"),
    line("caption", { description: "Small text under the title." }),
    imageField(),
    linkField(),
  ],
  preview: { select: { title: "title", subtitle: "year", media: "image" } },
});

export const impactCard = defineType({
  name: "impactCard",
  title: "Card",
  type: "object",
  fields: [
    icon([
      { title: "Building", value: "building" },
      { title: "People", value: "people" },
      { title: "Growth", value: "growth" },
    ]),
    line("title"),
    copy("text"),
  ],
  preview: { select: { title: "title" } },
});

export const careerArea = defineType({
  name: "careerArea",
  title: "Career area",
  type: "object",
  fields: [
    icon([
      { title: "Building", value: "building" },
      { title: "Briefcase", value: "briefcase" },
    ]),
    line("title"),
    copy("text"),
  ],
  preview: { select: { title: "title" } },
});

export const ourGroupPage = defineType({
  name: "ourGroupPage",
  title: "Our Group page",
  type: "document",
  groups: [
    { name: "top", title: "Top of the page", default: true },
    { name: "milestones", title: "Milestones" },
    { name: "impact", title: "Impact" },
    { name: "seo", title: "Google" },
  ],
  fields: [
    { ...imageField({ name: "heroImage", title: "Photo for computers", description: "Landscape, at least 1920px wide." }), group: "top" },
    { ...imageField({ name: "heroMobileImage", title: "Photo for phones", description: "Tall, about 1080 × 2400px." }), group: "top" },
    {
      ...line("heroTitle", {
        title: "Page title for Google",
        description: "Not visible on the page, because the photo itself carries the logo.",
      }),
      group: "top",
    },
    { ...requiredObject("statement", "Statement", "brushHeading"), group: "top" },
    defineField({
      name: "stripImages",
      title: "Moving photos",
      type: "array",
      group: "top",
      description: "At least six, so the row fills wide screens.",
      of: [defineArrayMember(imageField())],
      validation: (rule) => rule.required().min(6),
    }),
    { ...requiredObject("milestonesHeading", "Heading", "brushHeading"), group: "milestones" },
    { ...list("milestones", "Milestones", "milestone", "Newest first. Drag to change the order."), group: "milestones" },
    { ...requiredObject("impactHeading", "Heading", "brushHeading"), group: "impact" },
    { ...list("impacts", "Cards", "impactCard", "Three fit in one row."), group: "impact" },
    { ...requiredObject("seo", "Google search result", "seo"), group: "seo" },
  ],
  preview: { prepare: () => ({ title: "Our Group page" }) },
});

export const careerPage = defineType({
  name: "careerPage",
  title: "Career page",
  type: "document",
  groups: [
    { name: "top", title: "Top of the page", default: true },
    { name: "form", title: "Application form" },
    { name: "discover", title: "Career areas" },
    { name: "seo", title: "Google" },
  ],
  fields: [
    { ...requiredObject("hero", "Top of the page", "pageHero"), group: "top" },
    { ...imageField({ name: "formImage", title: "Photo beside the form", alt: true }), group: "form" },
    { ...imageField({ name: "formMobileImage", title: "Photo above the form on phones", description: "Landscape." }), group: "form" },
    { ...formOptions("locations", "Location choices"), group: "form" },
    { ...formOptions("positions", "Position choices"), group: "form" },
    { ...requiredObject("formFields", "Form fields", "careerFormFields"), group: "form" },
    { ...headingLines("discoverHeading"), group: "discover" },
    { ...copy("discoverText", { title: "Text" }), group: "discover" },
    { ...list("areas", "Career areas", "careerArea"), group: "discover" },
    { ...requiredObject("seo", "Google search result", "seo"), group: "seo" },
  ],
  preview: { prepare: () => ({ title: "Career page" }) },
});

export const contactPage = defineType({
  name: "contactPage",
  title: "Contact page",
  type: "document",
  groups: [
    { name: "top", title: "Top of the page", default: true },
    { name: "form", title: "Text and form" },
    { name: "seo", title: "Google" },
  ],
  fields: [
    { ...headingLines("heading", { title: "Title" }), group: "top" },
    { ...copy("text", { title: "Text beside the title" }), group: "top" },
    { ...imageField({ title: "Photo", description: "Landscape, at least 1920px wide." }), group: "top" },
    {
      ...headingLines("formHeading", { description: "Also shown on the home page. Press Enter to start a new line." }),
      group: "form",
    },
    {
      ...copy("formText", {
        title: "Text",
        description: "Email, phone and address are in Site settings.",
      }),
      group: "form",
    },
    { ...formOptions("enquiries", "Enquiry choices"), group: "form" },
    { ...requiredObject("formFields", "Form fields", "contactFormFields"), group: "form" },
    { ...requiredObject("seo", "Google search result", "seo"), group: "seo" },
  ],
  preview: { prepare: () => ({ title: "Contact page" }) },
});
