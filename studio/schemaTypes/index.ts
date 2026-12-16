import { textLink } from "./fields";
import { footer } from "./footer";
import { latestUpdate } from "./latest-update";
import { menuCard, menuCards, menuTabs, navigation } from "./navigation";
import { siteSettings } from "./site-settings";

/** Documents that exist exactly once. Their ID is the same as their type name. */
export const singletons = [navigation, footer, siteSettings];

export const schemaTypes = [latestUpdate, ...singletons, textLink, menuCard, menuCards, menuTabs];
