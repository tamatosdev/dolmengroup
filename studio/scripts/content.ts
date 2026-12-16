/** Content that was hardcoded in the site, as Sanity documents. Used by seed.ts. */

/** Stands for an image file in the assets folder; seed.ts uploads it. */
export type ImageFile = { _imageFile: string };
const image = (file: string): ImageFile => ({ _imageFile: file });

const link = (label: string, href: string) => ({ _type: "textLink", label, link: href });
const card = (title: string, href: string, file: string) => ({
  _type: "menuCard",
  title,
  link: href,
  image: image(file),
});
const tab = (label: string, cards: ReturnType<typeof card>[]) => ({ _type: "menuTab", label, cards });
const column = (heading: string, links: ReturnType<typeof link>[]) => ({
  _type: "footerColumn",
  heading,
  links,
});

export type SeedDocument = { _id: string; _type: string; [field: string]: unknown };

export const documents: SeedDocument[] = [
  {
    _id: "siteSettings",
    _type: "siteSettings",
    email: "info@dolmengroup.com",
    phone: "+92 (21) 35296062",
    address:
      "Head Office, 17th Floor, The Harbour Front, Dolmen City, HC-3, Block 4 Clifton, Karachi.",
    officeImage: image("contact-section-imge.jpg"),
    // The site had no Instagram or Facebook address yet, only these placeholders.
    instagram: "#instagram",
    facebook: "#facebook",
    linkedin: "https://www.linkedin.com/company/dolmengroup/",
    headerLogo: image("domen-logo.png"),
    footerLogo: image("footer-logo.png"),
    loadingLogo: image("dark-Logo.png"),
  },
  {
    _id: "navigation",
    _type: "navigation",
    items: [
      link("Our Group", "/our-group/"),
      {
        _type: "menuTabs",
        label: "Projects",
        tabs: [
          tab("Community", [
            card("Dolmen City Karachi", "/dolmen-city-karachi/", "dolmen-city-karachi-2.jpg"),
            card("Dolmen City Islamabad", "/dolmen-city-islamabad/", "Dolmen City Islamabad page/web/menu.jpg"),
          ]),
          tab("Malls", [
            card("Dolmen Mall Lahore", "/dolmen-mall-lahore/", "dolmenmal-lahore-new.jpg"),
            card("Dolmen Mall Clifton", "/dolmen-mall-clifton/", "dolmen-mall-cliftan-new.jpg"),
            card("Dolmen Mall Tariq Road", "/dolmen-mall-tariq-road/", "dolmenmall-tariqroad-new.jpg"),
            card("Dolmen Mall Hyderi", "/dolmen-mall-hyderi/", "dolmenmall-hyderi-new.jpg"),
          ]),
          tab("Offices", [
            card("The Harbour Front", "/the-harbour-front/", "harbour-front-new.jpg"),
            card("Sky Towers", "/sky-towers/", "sky-towe-new.jpg"),
            card("Corporate Office Block", "/corporate-office-block/", "corporate-office-new.jpg"),
            card("Executive Tower", "/executive-tower/", "executive-tower-new.jpg"),
          ]),
          tab("Residence", [
            card("The Grove Residency", "/the-grove-residency/", "grove-new.jpg"),
            card(
              "Dolmen Residences Islamabad",
              "/dolmen-residences-islamabad/",
              "dolmen-residences-islamabad-new.jpg",
            ),
          ]),
        ],
      },
      {
        _type: "menuCards",
        label: "Entertainment",
        cards: [card("Sindbad's Wonderland", "/sindbads-wonderland/", "sindbad-logo-image.jpg")],
      },
      {
        _type: "menuCards",
        label: "Retail",
        cards: [
          card("Giordano", "/giordano/", "giordano-logo-image.jpg"),
          card("Bala Bala", "/bala-bala/", "balabala-logo-image.jpg"),
        ],
      },
      link("Careers", "/career/"),
      link("Contact", "/contact/"),
    ],
  },
  {
    _id: "footer",
    _type: "footer",
    photo: image("footer-image.jpg"),
    newsletterHeading: "Stay Updated",
    columns: [
      column("Company", [
        link("About", "/our-group/"),
        link("REIT", "#reit"),
        link("Updates", "/#updates"),
        link("Careers", "/career/"),
        link("Contact", "/contact/"),
      ]),
      column("Malls", [
        link("Dolmen Mall Clifton", "/dolmen-mall-clifton/"),
        link("Dolmen Mall Lahore", "/dolmen-mall-lahore/"),
        link("Dolmen Mall Tariq Road", "/dolmen-mall-tariq-road/"),
        link("Dolmen Mall Hyderi", "/dolmen-mall-hyderi/"),
      ]),
      column("Offices", [
        link("The Harbour Front", "/the-harbour-front/"),
        link("Sky Towers", "/sky-towers/"),
        link("Corporate Office Block", "/corporate-office-block/"),
        link("Executive Tower", "/executive-tower/"),
      ]),
      column("Residences", [
        link("The Grove Residency", "/the-grove-residency/"),
        link("Dolmen City Karachi", "/dolmen-city-karachi/"),
        link("Dolmen City Islamabad", "/dolmen-city-islamabad/"),
        link("Dolmen Residences Islamabad", "/dolmen-residences-islamabad/"),
      ]),
      column("Entertainment", [link("Sindbad's Wonderland", "/sindbads-wonderland/")]),
      column("Retail", [link("Giordano", "/giordano/"), link("Bala Bala", "/bala-bala/")]),
    ],
    copyright: "© 2026 Dolmen Group. All rights reserved.",
  },
];
