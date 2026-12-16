import type { Metadata } from "next";
import { getContactPage, toMetadata } from "../../sanity/pages";
import ContactBanner from "../contact-banner";
import ContactTalk from "../contact-talk";
import SiteFooter from "../site-footer";
import SiteHeader from "../site-header";

export async function generateMetadata(): Promise<Metadata> {
  return toMetadata((await getContactPage()).seo);
}

export default async function ContactPage() {
  const { heading, text, image } = await getContactPage();

  return (
    <div className="site-shell" id="top">
      <SiteHeader />
      <ContactBanner heading={heading} text={text} image={image} />
      <ContactTalk />
      <SiteFooter />
    </div>
  );
}
