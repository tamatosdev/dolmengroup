import { imageQuery, type SanityImage } from "./image";
import { sanityQuery } from "./query";

export type TextLink = { key: string; label: string; link: string };
export type MenuCard = { key: string; title: string; link: string; image: SanityImage };
export type MenuTab = { key: string; label: string; cards: MenuCard[] };
export type MenuItem =
  | ({ type: "textLink" } & TextLink)
  | { type: "menuCards"; key: string; label: string; cards: MenuCard[] }
  | { type: "menuTabs"; key: string; label: string; tabs: MenuTab[] };

export type SocialLinks = { instagram?: string; facebook?: string; linkedin?: string };

export type SiteSettings = SocialLinks & {
  email: string;
  phone: string;
  address: string;
  officeImage: SanityImage;
  headerLogo: SanityImage;
  footerLogo: SanityImage;
  loadingLogo: SanityImage;
};

export type Footer = {
  photo: SanityImage;
  newsletterHeading: string;
  columns: { key: string; heading: string; links: TextLink[] }[];
  copyright: string;
};

const cards = `cards[]{ "key": _key, title, link, "image": ${imageQuery("image", 900)} }`;

/** Reads a document the site cannot be built without. */
async function singleton<T>(id: string, fields: string): Promise<T> {
  const document = await sanityQuery<T | null>(`*[_id == "${id}"][0]{${fields}}`);
  if (!document) {
    throw new Error(`"${id}" is not published in Sanity. Run "npm run seed" in the studio folder.`);
  }
  return document;
}

export const getSiteSettings = () =>
  singleton<SiteSettings>(
    "siteSettings",
    `email, phone, address, instagram, facebook, linkedin,
    "officeImage": ${imageQuery("officeImage", 1600)},
    "headerLogo": ${imageQuery("headerLogo")},
    "footerLogo": ${imageQuery("footerLogo")},
    "loadingLogo": ${imageQuery("loadingLogo")}`,
  );

export const getMenuItems = async () => {
  const { items } = await singleton<{ items: MenuItem[] }>(
    "navigation",
    `items[]{
      "type": _type, "key": _key, label,
      _type == "textLink" => { link },
      _type == "menuCards" => { ${cards} },
      _type == "menuTabs" => { tabs[]{ "key": _key, label, ${cards} } }
    }`,
  );
  return items;
};

export const getFooter = () =>
  singleton<Footer>(
    "footer",
    `newsletterHeading, copyright,
    "photo": ${imageQuery("photo", 2400)},
    columns[]{ "key": _key, heading, links[]{ "key": _key, label, link } }`,
  );
