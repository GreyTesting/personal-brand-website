import type { Metadata } from "next";

import { site } from "./site";

export function pageMetadata({
  title,
  description,
  href,
  placeholder = false,
  image = {
    href: "/opengraph-image.png",
    alt: site.name + ", with a plotted line drawing",
  },
}: {
  title: string;
  description: string;
  href: string;
  placeholder?: boolean;
  image?: { href: string; alt: string };
}): Metadata {
  // One synthetic marker per <title> (P04 N2): the fixture's own
  // "Synthetic: " label gives way to the page-level "[SYNTHETIC] ".
  const label = site.synthetic ? title.replace(/^Synthetic: /, "") : title;
  const pageTitle =
    (site.synthetic ? "[SYNTHETIC] " : "") +
    (href === "/" ? site.name : label + " | " + site.name);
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
          url: new URL(image.href, site.origin),
          width: 1200,
          height: 630,
          alt: image.alt,
        },
      ],
    },
    twitter: { card: "summary_large_image", title: pageTitle, description },
  };
}
