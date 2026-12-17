import { brushHeading, button, pageHero, seo, stat } from "./blocks";
import { textLink } from "./fields";
import { footer } from "./footer";
import { careerFormFields, contactFormFields } from "./form-fields";
import { developmentCard, developmentSlide, homePage, homeSections } from "./home-page";
import { careerArea, careerPage, contactPage, impactCard, milestone, ourGroupPage } from "./inner-pages";
import { latestUpdate } from "./latest-update";
import { menuCard, menuCards, menuTabs, navigation } from "./navigation";
import { gallerySlide, project, projectGallery, projectIntro } from "./project";
import { siteSettings } from "./site-settings";

/** Documents that exist exactly once. Their ID is the same as their type name. */
export const pages = [homePage, ourGroupPage, careerPage, contactPage];
export const settings = [navigation, footer, siteSettings];

export const schemaTypes = [
  ...pages,
  project,
  latestUpdate,
  ...settings,
  ...homeSections,
  brushHeading,
  button,
  careerArea,
  careerFormFields,
  contactFormFields,
  developmentCard,
  developmentSlide,
  gallerySlide,
  impactCard,
  menuCard,
  menuCards,
  menuTabs,
  milestone,
  pageHero,
  projectGallery,
  projectIntro,
  seo,
  stat,
  textLink,
];
