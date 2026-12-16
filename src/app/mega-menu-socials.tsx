import type { SocialLinks } from "../sanity/site";
import SmartLink from "./smart-link";

type MegaMenuSocialsProps = { socials: SocialLinks; onNavigate: () => void };

/** Social links along the bottom of an open menu. */
export default function MegaMenuSocials({ socials, onNavigate }: MegaMenuSocialsProps) {
  const links = [
    { label: "INSTAGRAM", href: socials.instagram },
    { label: "FACEBOOK", href: socials.facebook },
    { label: "LINKEDIN", href: socials.linkedin },
  ];
  return (
    <div className="business-mega-footer">
      <div>
        {links.map(({ label, href }) =>
          href ? (
            <SmartLink key={label} href={href} onClick={onNavigate}>
              {label}
            </SmartLink>
          ) : null,
        )}
      </div>
    </div>
  );
}
