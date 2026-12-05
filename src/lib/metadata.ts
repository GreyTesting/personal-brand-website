import type { Metadata } from "next";

import { site } from "./site";

export function pageMetadata({
  title,
  description,
  href,
  placeholder = false,
}: {
  title: string;
  description: string;
  href: string;
  placeholder?: boolean;
}): Metadata {
  const pageTitle =
    (site.synthetic ? "[SYNTHETIC] " : "") +
    (href === "/" ? site.name : title + " | " + site.name);
  const url = new URL(href, site.origin);
  const index = site.indexable && !placeholder && !site.synthetic;

  return {
    title: pageTitle,
    description,
    alternates: { canonical: url },
    robots: { index, follow: index },
    openGraph: {
      type: "website",
      url,
      siteName: site.name,
      title: pageTitle,
      description,
      images: [
        {
          url: new URL("/opengraph-image.png", site.origin),
          width: 1200,
          height: 630,
          alt: site.name + ", with a plotted line drawing",
        },
      ],
    },
    twitter: { card: "summary_large_image", title: pageTitle, description },
  };
}
