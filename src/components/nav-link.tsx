"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import type { ReactNode } from "react";

export function NavLink({
  href,
  children,
}: {
  href: string;
  children: ReactNode;
}) {
  const pathname = usePathname();
  const normalized = pathname.endsWith("/") ? pathname : pathname + "/";
  const current = normalized === href ? "page" : undefined;
  const section =
    href !== "/" && normalized.startsWith(href) ? "location" : undefined;
  return (
    <Link href={href} aria-current={current ?? section}>
      {children}
    </Link>
  );
}
