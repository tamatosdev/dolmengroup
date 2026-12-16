import { getMenuItems, getSiteSettings } from "../sanity/site";
import SiteHeaderNav from "./site-header-nav";

export default async function SiteHeader() {
  const [items, { headerLogo, instagram, facebook, linkedin }] = await Promise.all([
    getMenuItems(),
    getSiteSettings(),
  ]);
  return <SiteHeaderNav items={items} logo={headerLogo} socials={{ instagram, facebook, linkedin }} />;
}
