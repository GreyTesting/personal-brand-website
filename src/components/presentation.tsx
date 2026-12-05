import Link from "next/link";
import type { ReactNode } from "react";

import { contact, profile } from "../content/catalog";
import { pages } from "../lib/site";

export function Copy({ children }: { children: string }) {
  return children.includes("[PLACEHOLDER:") ? (
    <span data-placeholder="">{children}</span>
  ) : (
    children
  );
}

export function Breadcrumb({
  href,
  children,
}: {
  href: string;
  children: ReactNode;
}) {
  return (
    <nav aria-label="Breadcrumb" className="breadcrumb">
      <Link href={href} prefetch={false}>
        {children}
      </Link>
    </nav>
  );
}

export function ContactBlock() {
  return (
    <section className="contact-block">
      <h2>
        <Copy>{contact.line}</Copy>
      </h2>
      <p className="secondary">
        <Copy>{profile.email}</Copy>
      </p>
      <Link className="action-link" href={pages.contact.href} prefetch={false}>
        Contact details
      </Link>
    </section>
  );
}
