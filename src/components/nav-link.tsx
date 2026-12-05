"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import type { ReactNode } from "react";

export function NavLink({
  href,
  children,
  className,
  label,
}: {
  href: string;
  children: ReactNode;
  className?: string;
  label?: string;
}) {
  const pathname = usePathname();
  const normalized = pathname.endsWith("/") ? pathname : pathname + "/";
  const current = normalized === href ? "page" : undefined;
  const section =
    href !== "/" && normalized.startsWith(href) ? "location" : undefined;

  return (
    <Link
      href={href}
      prefetch={false}
      className={className}
      aria-label={label}
      aria-current={current ?? section}
    >
      {children}
    </Link>
  );
}
