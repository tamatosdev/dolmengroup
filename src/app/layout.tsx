import type { Metadata } from "next";
import { Inter } from "next/font/google";
import domenFavicon from "../../assets/domen-favicon.ico";
import { getSiteSettings } from "../sanity/site";
import "./globals.css";
import SmoothScroll from "./smooth-scroll";
import SiteLoader from "./site-loader";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

export async function generateMetadata(): Promise<Metadata> {
  const { favicon } = await getSiteSettings();
  return { ...metadata, icons: { icon: favicon?.src ?? domenFavicon.src } };
}

const metadata: Metadata = {
  title: "Dolmen Group",
  description: "Dolmen Group develops landmark malls, offices and residences across Pakistan.",
  icons: {
    icon: domenFavicon.src,
  },
  // Google Search Console ownership check.
  verification: {
    google: "iDNlr3vUrWTHjDtGRTDbyfFqbL-JcmhmlfTA6A5Zj5g",
  },
};

// Google Tag Manager / Analytics.
const gtagInit = `window.dataLayer = window.dataLayer || [];
function gtag(){dataLayer.push(arguments);}
gtag('js', new Date());`;

// Microsoft Clarity.
const clarityInit = `(function(c,l,a,r,i,t,y){
    c[a]=c[a]||function(){(c[a].q=c[a].q||[]).push(arguments)};
    t=l.createElement(r);t.async=1;t.src="https://www.clarity.ms/tag/"+i;
    y=l.getElementsByTagName(r)[0];y.parentNode.insertBefore(t,y);
})(window, document, "clarity", "script", "zls3cxjvaz");`;

export default async function RootLayout({ children }: LayoutProps<"/">) {
  const { loadingLogo } = await getSiteSettings();

  return (
    <html
      lang="en"
      className={`h-full antialiased ${inter.variable}`}
    >
      <head>
        <script async src="https://www.googletagmanager.com/gtm.js?id=GTM-KW64R6KX" />
        <script dangerouslySetInnerHTML={{ __html: gtagInit }} />
        <script type="text/javascript" dangerouslySetInnerHTML={{ __html: clarityInit }} />
      </head>
      <body className="min-h-full flex flex-col">
        <SiteLoader logo={loadingLogo} />
        <SmoothScroll>{children}</SmoothScroll>
      </body>
    </html>
  );
}
