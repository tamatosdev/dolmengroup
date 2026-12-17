import type { Metadata } from "next";
import { imageQuery, photoQuery, type PhotoWithAlt, type SanityImage } from "./image";
import { sanityQuery } from "./query";
import { singleton } from "./singleton";

/** Heading with line breaks; `highlight` is the part underlined by the brush stroke. */
export type BrushHeading = { text: string; highlight?: string };
export type Button = { label: string; link: string };
export type Stat = { key: string; value: string; title: string; text: string };
export type ImageFocus = "center" | "top" | "bottom" | "left" | "right";
export type Seo = { title?: string; description?: string };

export type PageHero = {
  category: string;
  heading: string;
  text: string;
  image: SanityImage;
  mobileImage?: SanityImage;
  imageFocus?: ImageFocus;
  mobileImageFocus?: ImageFocus;
  tinted?: boolean;
  strongShade?: boolean;
  lightShadeRight?: boolean;
};

export type HomeHero = {
  headingTop: string;
  headingBottom: string;
  text: string;
  video: string;
  poster: SanityImage;
};
export type DevelopmentSlide = {
  key: string;
  title: string;
  link?: string;
  image: SanityImage;
  imageFocus?: "center" | "upperLeft" | "upperRight";
  shaded?: boolean;
};
export type DevelopmentCard = { key: string; title: string; caption: string; link: string; image: SanityImage };
export type HomeCareers = {
  heading: string;
  text: string;
  button: Button;
  background: SanityImage;
  photos: PhotoWithAlt[];
};

export type HomePage = {
  hero: HomeHero;
  about: { heading: BrushHeading; statement: string; text: string; button: Button; stats: Stat[] };
  latestDevelopments: { heading: string; slides: DevelopmentSlide[] };
  featuredDevelopments: { heading: string; cards: DevelopmentCard[] };
  careers: HomeCareers;
  updatesHeading: BrushHeading;
  seo: Seo;
};

export type ProjectIntro = {
  layout: "photosRight" | "photosLeft" | "photoBelow" | "textOnly";
  heading: BrushHeading;
  text: string;
  button?: Button;
  wideImage?: PhotoWithAlt;
  tallImage?: PhotoWithAlt;
};
export type ProjectGallery = {
  heading: BrushHeading;
  slides: { key: string; title: string; image: SanityImage }[];
  hideCaption?: boolean;
  phoneFocus?: "center" | "left" | "right";
};
export type Project = {
  name: string;
  hero: PageHero;
  intro: ProjectIntro;
  stats?: Stat[];
  gallery?: ProjectGallery;
  seo?: Seo;
};

export type Milestone = {
  key: string;
  year: string;
  title: string;
  caption: string;
  link: string;
  image: SanityImage;
};
type IconCard<Icon> = { key: string; icon: Icon; title: string; text: string };
export type OurGroupPage = {
  heroImage: SanityImage;
  heroMobileImage: SanityImage;
  heroTitle: string;
  statement: BrushHeading;
  stripImages: SanityImage[];
  milestonesHeading: BrushHeading;
  milestones: Milestone[];
  impactHeading: BrushHeading;
  impacts: IconCard<"building" | "people" | "growth">[];
  seo: Seo;
};

export type ContactFormFields = {
  nameLabel: string;
  namePlaceholder: string;
  phoneLabel: string;
  phonePlaceholder: string;
  emailLabel: string;
  emailPlaceholder: string;
  enquiryLabel: string;
  messageLabel: string;
  messagePlaceholder: string;
  button: string;
};
export type CareerFormFields = Omit<ContactFormFields, "enquiryLabel" | "messageLabel" | "messagePlaceholder"> & {
  locationLabel: string;
  positionLabel: string;
  resumeLabel: string;
  uploadText: string;
  uploadHint: string;
  coverLetterLabel: string;
  coverLetterPlaceholder: string;
};

export type CareerForm = {
  formImage: PhotoWithAlt;
  formMobileImage: SanityImage;
  locations: string[];
  positions: string[];
  formFields: CareerFormFields;
};
export type CareerPage = CareerForm & {
  hero: PageHero;
  discoverHeading: string;
  discoverText: string;
  areas: IconCard<"building" | "briefcase">[];
  seo: Seo;
};

export type ContactPage = {
  heading: string;
  text: string;
  image: SanityImage;
  formHeading: string;
  formText: string;
  enquiries: string[];
  formFields: ContactFormFields;
  seo: Seo;
};

const HERO_WIDTH = 2400;
const PHONE_WIDTH = 1200;
const CARD_WIDTH = 1400;

const stats = `stats[]{ "key": _key, value, title, text }`;
const pageHero = `hero{
  category, heading, text, imageFocus, mobileImageFocus, tinted, strongShade, lightShadeRight,
  "image": ${imageQuery("image", HERO_WIDTH)},
  "mobileImage": ${imageQuery("mobileImage", PHONE_WIDTH)}
}`;

export const getHomePage = () =>
  singleton<HomePage>(
    "homePage",
    `hero{ headingTop, headingBottom, text, "video": video.asset->url, "poster": ${imageQuery("poster", HERO_WIDTH)} },
    about{ heading, statement, text, button, ${stats} },
    latestDevelopments{
      heading,
      slides[]{ "key": _key, title, link, imageFocus, shaded, "image": ${imageQuery("image", HERO_WIDTH)} }
    },
    featuredDevelopments{
      heading,
      cards[]{ "key": _key, title, caption, link, "image": ${imageQuery("image", CARD_WIDTH)} }
    },
    careers{
      heading, text, button,
      "background": ${imageQuery("background", HERO_WIDTH)},
      "photos": photos[]{ "image": ${imageQuery("@", 900)}, alt }
    },
    updatesHeading, seo`,
  );

export const getProjectSlugs = () =>
  sanityQuery<string[]>(`*[_type == "project" && defined(slug.current)] | order(slug.current asc).slug.current`);

export async function getProject(slug: string): Promise<Project> {
  const project = await sanityQuery<Project | null>(`*[_type == "project" && slug.current == "${slug}"][0]{
    name, seo, ${pageHero},
    intro{
      layout, heading, text, button,
      "wideImage": ${photoQuery("wideImage", HERO_WIDTH)},
      "tallImage": ${photoQuery("tallImage", CARD_WIDTH)}
    },
    ${stats},
    gallery{
      heading, hideCaption, phoneFocus,
      slides[]{ "key": _key, title, "image": ${imageQuery("image", HERO_WIDTH)} }
    }
  }`);
  if (!project) throw new Error(`Project "${slug}" is not published in Sanity.`);
  return project;
}

export const getOurGroupPage = () =>
  singleton<OurGroupPage>(
    "ourGroupPage",
    `heroTitle, statement, milestonesHeading, impactHeading, seo,
    "heroImage": ${imageQuery("heroImage", HERO_WIDTH)},
    "heroMobileImage": ${imageQuery("heroMobileImage", PHONE_WIDTH)},
    "stripImages": stripImages[]{ "image": ${imageQuery("@", 1200)} }.image,
    milestones[]{ "key": _key, year, title, caption, link, "image": ${imageQuery("image", CARD_WIDTH)} },
    impacts[]{ "key": _key, icon, title, text }`,
  );

export const getCareerPage = () =>
  singleton<CareerPage>(
    "careerPage",
    `${pageHero}, locations, positions, formFields, discoverHeading, discoverText, seo,
    "formImage": ${photoQuery("formImage", CARD_WIDTH)},
    "formMobileImage": ${imageQuery("formMobileImage", 1600)},
    areas[]{ "key": _key, icon, title, text }`,
  );

export const getContactPage = () =>
  singleton<ContactPage>(
    "contactPage",
    `heading, text, formHeading, formText, enquiries, formFields, seo, "image": ${imageQuery("image", HERO_WIDTH)}`,
  );

export const toMetadata = (seo: Seo | null | undefined, fallback: Seo = {}): Metadata => ({
  title: seo?.title ?? fallback.title,
  description: seo?.description ?? fallback.description,
});
