"use client";

import Image from "next/image";
import { useLenis } from "lenis/react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import type { SanityImage } from "../sanity/image";
import type { MenuItem, SocialLinks } from "../sanity/site";
import CardsMegaMenu from "./cards-mega-menu";
import SmartLink from "./smart-link";
import TabsMegaMenu from "./tabs-mega-menu";

type SiteHeaderNavProps = { items: MenuItem[]; logo: SanityImage; socials: SocialLinks };

const trimPath = (path: string) => path.replace(/\/+$/, "") || "/";

export default function SiteHeaderNav({ items, logo, socials }: SiteHeaderNavProps) {
  const pathname = usePathname();
  const lenis = useLenis();
  const [isMobileNavOpen, setIsMobileNavOpen] = useState(false);
  const isMobileNavOpenRef = useRef(false);
  const restoreMobileNavRef = useRef(false);

  useEffect(() => {
    isMobileNavOpenRef.current = isMobileNavOpen;
  }, [isMobileNavOpen]);

  useEffect(() => {
    const handleMegaOpen = () => {
      if (isMobileNavOpenRef.current) {
        restoreMobileNavRef.current = true;
      }
      setIsMobileNavOpen(false);
    };

    const handleMegaClose = () => {
      if (
        restoreMobileNavRef.current &&
        window.matchMedia("(max-width: 1024px)").matches
      ) {
        setIsMobileNavOpen(true);
      }
      restoreMobileNavRef.current = false;
    };

    const closeMobileNav = () => {
      restoreMobileNavRef.current = false;
      setIsMobileNavOpen(false);
    };

    const handleResize = () => {
      if (window.matchMedia("(min-width: 1025px)").matches) {
        restoreMobileNavRef.current = false;
        setIsMobileNavOpen(false);
      }
    };

    window.addEventListener("mega-menu-open", handleMegaOpen);
    window.addEventListener("mega-menu-close", handleMegaClose);
    window.addEventListener("mobile-nav-close", closeMobileNav);
    window.addEventListener("resize", handleResize);

    return () => {
      window.removeEventListener("mega-menu-open", handleMegaOpen);
      window.removeEventListener("mega-menu-close", handleMegaClose);
      window.removeEventListener("mobile-nav-close", closeMobileNav);
      window.removeEventListener("resize", handleResize);
    };
  }, []);

  useEffect(() => {
    document.body.classList.toggle("mobile-nav-open", isMobileNavOpen);
    return () => document.body.classList.remove("mobile-nav-open");
  }, [isMobileNavOpen]);

  useEffect(() => {
    if (!isMobileNavOpen) {
      return;
    }

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        restoreMobileNavRef.current = false;
        setIsMobileNavOpen(false);
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [isMobileNavOpen]);

  return (
    <header className={`site-header${isMobileNavOpen ? " is-mobile-open" : ""}`}>
      <div className="site-header-bar">
        <Link className="brand" href="/" aria-label="Dolmen home">
          <Image src={logo.src} width={logo.width} height={logo.height} alt="Dolmen" priority />
        </Link>

        <button
          className={`mobile-nav-toggle${isMobileNavOpen ? " is-open" : ""}`}
          type="button"
          aria-expanded={isMobileNavOpen}
          aria-controls="primary-navigation"
          aria-label={isMobileNavOpen ? "Close menu" : "Open menu"}
          onClick={() => {
            restoreMobileNavRef.current = false;
            setIsMobileNavOpen((open) => !open);
          }}
        >
          <span />
          <span />
          <span />
        </button>
      </div>

      <nav
        className={`site-nav${isMobileNavOpen ? " is-open" : ""}`}
        id="primary-navigation"
        aria-label="Primary navigation"
      >
        <ul className="navigation-list">
          {items.map((item) => {
            if (item.type === "menuTabs") {
              return <TabsMegaMenu key={item.key} menuKey={item.key} label={item.label} tabs={item.tabs} socials={socials} />;
            }
            if (item.type === "menuCards") {
              return <CardsMegaMenu key={item.key} menuKey={item.key} label={item.label} cards={item.cards} socials={socials} />;
            }
            return (
              <li key={item.key}>
                <SmartLink
                  href={item.link}
                  onClick={(event) => {
                    restoreMobileNavRef.current = false;
                    setIsMobileNavOpen(false);
                    // Already on this page: glide back to the top instead.
                    if (pathname && trimPath(pathname) === trimPath(item.link)) {
                      event.preventDefault();
                      if (lenis) lenis.scrollTo(0);
                      else window.scrollTo({ top: 0, behavior: "smooth" });
                    }
                  }}
                >
                  {item.label.toUpperCase()}
                </SmartLink>
              </li>
            );
          })}
        </ul>
      </nav>

      {isMobileNavOpen && (
        <button
          className="mobile-nav-backdrop"
          type="button"
          aria-label="Close menu"
          onClick={() => {
            restoreMobileNavRef.current = false;
            setIsMobileNavOpen(false);
          }}
        />
      )}
    </header>
  );
}
