import Image from "next/image";
import Link from "next/link";
import arrowUp from "../../assets/arrow-up.svg";
import { getFooter, getSiteSettings, type Footer } from "../sanity/site";
import FutureMarquee from "./future-marquee";
import NewsletterForm from "./newsletter-form";
import SmartLink from "./smart-link";

function FacebookIcon() {
  return (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <path
        d="M13.5 21v-7.5h2.53l.38-2.94H13.5V8.69c0-.85.24-1.43 1.46-1.43h1.54V4.63a21 21 0 0 0-2.26-.13c-2.24 0-3.77 1.37-3.77 3.88v2.18H7.94v2.94h2.53V21h3.03Z"
        fill="currentColor"
      />
    </svg>
  );
}

function InstagramIcon() {
  return (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <rect x="3.2" y="3.2" width="17.6" height="17.6" rx="5" stroke="currentColor" strokeWidth="1.8" />
      <circle cx="12" cy="12" r="4.1" stroke="currentColor" strokeWidth="1.8" />
      <circle cx="17.2" cy="6.8" r="1.15" fill="currentColor" />
    </svg>
  );
}

function LinkedInIcon() {
  return (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <path
        d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286ZM5.337 7.433a2.062 2.062 0 1 1 0-4.125 2.062 2.062 0 0 1 0 4.125Zm1.782 13.019H3.555V9h3.564v11.452Z"
        fill="currentColor"
      />
    </svg>
  );
}

function LinkGroup({ heading, links }: Footer["columns"][number]) {
  return (
    <div className="footer-link-group">
      <h2>{heading}</h2>
      {links.map(({ key, label, link }) => (
        <SmartLink key={key} href={link}>
          {label}
        </SmartLink>
      ))}
    </div>
  );
}

export default async function SiteFooter() {
  const [{ photo, newsletterHeading, columns, copyright }, { footerLogo, instagram, facebook, linkedin }] =
    await Promise.all([getFooter(), getSiteSettings()]);
  const socials = [
    { label: "Facebook", href: facebook, icon: <FacebookIcon /> },
    { label: "Instagram", href: instagram, icon: <InstagramIcon /> },
    { label: "LinkedIn", href: linkedin, icon: <LinkedInIcon /> },
  ];

  return (
    <>
      {/* Every page gets the same Dolmen Mall photo strip above the footer. */}
      <FutureMarquee image={photo} />
      <footer className="site-footer" id="site-footer">
        <div className="footer-top">
          <Link className="footer-brand" href="/" aria-label="Dolmen home">
            <Image
              src={footerLogo.src}
              width={footerLogo.width}
              height={footerLogo.height}
              alt="Dolmen - Building a better future"
            />
          </Link>

          <div className="newsletter">
            <h2>{newsletterHeading}</h2>
            <NewsletterForm />
          </div>
        </div>

        <nav className="footer-nav" aria-label="Footer">
          {columns.slice(0, 4).map((column) => (
            <LinkGroup {...column} key={column.key} />
          ))}

          {/* Further groups share the last column, one above the other. */}
          {columns.length > 4 && (
            <div className="footer-nav-stack">
              {columns.slice(4).map((column) => (
                <LinkGroup {...column} key={column.key} />
              ))}
            </div>
          )}
        </nav>

        <div className="footer-bottom">
          <div className="footer-socials">
            {socials.map(({ label, href, icon }) =>
              href ? (
                <SmartLink key={label} href={href} aria-label={label}>
                  {icon}
                </SmartLink>
              ) : null,
            )}
          </div>

          <span className="footer-copy">
            {copyright} Designed and Developed by{" "}
            <a className="footer-credit" href="https://tamatos.com/" target="_blank" rel="noopener noreferrer">
              tamatos
            </a>
          </span>

          <a className="back-to-top" href="#top" aria-label="Back to top">
            <Image src={arrowUp} alt="" aria-hidden="true" />
          </a>
        </div>
      </footer>
    </>
  );
}
