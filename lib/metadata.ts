import type { Metadata } from "next";
import type { StaticImageData } from "next/image";

const owner = "Kunal Kumar Soni";

type PageMetadata = {
  path: string;
  title: string;
  description: string;
  image?: StaticImageData | string;
  type?: "website" | "article";
};

export function pageMetadata({
  path,
  title,
  description,
  image,
  type = "website",
}: PageMetadata): Metadata {
  const pageTitle =
    path === "/" ? `${owner} | ${title}` : `${title} | ${owner}`;
  const preview = image
    ? typeof image === "string"
      ? { url: image, alt: title }
      : { url: image.src, width: image.width, height: image.height, alt: title }
    : { url: "/og-image.png", alt: `${owner} – Full Stack Developer` };
  const shared = { title: pageTitle, description, images: [preview] };

  return {
    title: pageTitle,
    description,
    alternates: { canonical: path },
    openGraph: { ...shared, url: path, siteName: owner, locale: "en_IN", type },
    twitter: { ...shared, card: "summary_large_image" },
  };
}
