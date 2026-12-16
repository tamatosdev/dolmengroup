import { defineArrayMember, defineField, defineType } from "sanity";
import { choice, copy, headingLines, imageField, line, linkField, list, requiredObject, switchField } from "./fields";

const MAX_VIDEO_MB = 60;

export const developmentSlide = defineType({
  name: "developmentSlide",
  title: "Full-screen photo",
  type: "object",
  fields: [
    line("title"),
    imageField({ description: "Landscape, at least 1920px wide." }),
    linkField({ required: false, description: "Opens when the photo is clicked, like /sky-towers/. Can be empty." }),
    choice("imageFocus", "Keep visible", [
      { title: "Middle", value: "center" },
      { title: "Upper left", value: "upperLeft" },
      { title: "Upper right", value: "upperRight" },
    ]),
    switchField("shaded", "Darken the photo", "For bright photos where the title is hard to read."),
  ],
  preview: { select: { title: "title", subtitle: "link", media: "image" } },
});

export const developmentCard = defineType({
  name: "developmentCard",
  title: "Card",
  type: "object",
  fields: [line("title"), line("caption", { description: "Small text under the title." }), imageField(), linkField()],
  preview: { select: { title: "title", subtitle: "caption", media: "image" } },
});

const homeHero = defineType({
  name: "homeHero",
  title: "Video at the top",
  type: "object",
  fields: [
    line("headingTop", { title: "Upper heading" }),
    line("headingBottom", { title: "Lower heading" }),
    copy("text", { title: "Text beside the lower heading" }),
    defineField({
      name: "video",
      type: "file",
      description: `MP4, at most ${MAX_VIDEO_MB} MB. The first 12 seconds play in the background.`,
      options: { accept: "video/mp4" },
      validation: (rule) =>
        rule
          .required()
          .assetRequired()
          .custom(async (value, { getClient }) => {
            if (!value?.asset?._ref) return true;
            const size = await getClient({ apiVersion: "2025-02-19" }).fetch<number | null>(
              "*[_id == $id][0].size",
              { id: value.asset._ref },
            );
            return (size ?? 0) <= MAX_VIDEO_MB * 1024 * 1024 || `The video is larger than ${MAX_VIDEO_MB} MB`;
          }),
    }),
    imageField({ name: "poster", title: "Photo shown while the video loads" }),
  ],
});

const homeAbout = defineType({
  name: "homeAbout",
  title: "About",
  type: "object",
  fields: [
    requiredObject("heading", "Heading", "brushHeading"),
    line("statement"),
    copy("text", { description: "Press Enter to start a new paragraph." }),
    requiredObject("button", "Button", "button"),
    list("stats", "Figures", "stat"),
  ],
});

const homeSlides = defineType({
  name: "homeSlides",
  title: "Latest Developments",
  type: "object",
  fields: [line("heading"), list("slides", "Photos", "developmentSlide")],
});

const homeProjects = defineType({
  name: "homeProjects",
  title: "Featured Developments",
  type: "object",
  fields: [line("heading"), list("cards", "Projects", "developmentCard", "Drag to change the order.")],
});

const homeCareers = defineType({
  name: "homeCareers",
  title: "Careers",
  type: "object",
  fields: [
    headingLines("heading"),
    copy("text"),
    requiredObject("button", "Button", "button"),
    imageField({ name: "background", title: "Background image" }),
    defineField({
      name: "photos",
      title: "Four corner photos",
      type: "array",
      description: "In this order: top left, top right, bottom left, bottom right.",
      of: [defineArrayMember({ ...imageField({ alt: true }), name: "cornerPhoto" })],
      validation: (rule) => rule.required().length(4),
    }),
  ],
});

export const homeSections = [homeHero, homeAbout, homeSlides, homeProjects, homeCareers];

export const homePage = defineType({
  name: "homePage",
  title: "Home page",
  type: "document",
  groups: [
    { name: "top", title: "Video", default: true },
    { name: "about", title: "About" },
    { name: "projects", title: "Projects" },
    { name: "other", title: "Careers and updates" },
    { name: "seo", title: "Google" },
  ],
  fields: [
    { ...requiredObject("hero", "Video at the top", "homeHero"), group: "top" },
    { ...requiredObject("about", "About", "homeAbout"), group: "about" },
    { ...requiredObject("latestDevelopments", "Latest Developments", "homeSlides"), group: "projects" },
    { ...requiredObject("featuredDevelopments", "Featured Developments", "homeProjects"), group: "projects" },
    { ...requiredObject("careers", "Careers", "homeCareers"), group: "other" },
    { ...requiredObject("updatesHeading", "Heading above Latest Updates", "brushHeading"), group: "other" },
    { ...requiredObject("seo", "Google search result", "seo"), group: "seo" },
  ],
  preview: { prepare: () => ({ title: "Home page" }) },
});
