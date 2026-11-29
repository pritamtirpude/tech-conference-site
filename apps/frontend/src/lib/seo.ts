export const SITE_NAME = "DevConf 2026";

// Public origin, e.g. https://devconf.example.com (no trailing slash).
// Canonical/OG URLs must be absolute, so they're skipped when this is unset.
const SITE_URL = (import.meta.env.VITE_SITE_URL ?? "").replace(/\/$/, "");

type SeoInput = {
  title: string;
  description: string;
  path: string;
  image?: string;
};

export function seo({ title, description, path, image }: SeoInput) {
  const url = SITE_URL ? `${SITE_URL}${path}` : undefined;
  const imageUrl = image && SITE_URL ? `${SITE_URL}${image}` : undefined;

  return {
    meta: [
      { title },
      { name: "description", content: description },
      { property: "og:title", content: title },
      { property: "og:description", content: description },
      ...(url ? [{ property: "og:url", content: url }] : []),
      ...(imageUrl ? [{ property: "og:image", content: imageUrl }] : []),
    ],
    links: url ? [{ rel: "canonical", href: url }] : [],
  };
}
