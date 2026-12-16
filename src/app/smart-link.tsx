import Link from "next/link";
import type { ComponentProps } from "react";

type SmartLinkProps = Omit<ComponentProps<"a">, "href"> & { href: string };

/** Link to a page on this site, an #anchor, or another site (opens in a new tab). */
export default function SmartLink({ href, ...props }: SmartLinkProps) {
  if (href.startsWith("/")) return <Link href={href} {...props} />;
  if (/^https?:/.test(href)) return <a href={href} target="_blank" rel="noopener noreferrer" {...props} />;
  return <a href={href} {...props} />;
}
