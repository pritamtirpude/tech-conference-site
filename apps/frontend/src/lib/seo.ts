export const SITE_NAME = "DevConf 2026";

// Public origin (no trailing slash). Canonical/OG URLs must be absolute.
// Override with VITE_SITE_URL once a custom domain is attached.
export const SITE_URL = (
  import.meta.env.VITE_SITE_URL ?? "https://dev-horizon-site.vercel.app"
).replace(/\/$/, "");

type SeoInput = {
  title: string;
  description: string;
  path: string;
  image?: string;
};

export function seo({ title, description, path, image }: SeoInput) {
  const url = `${SITE_URL}${path}`;
  const imageUrl = image ? `${SITE_URL}${image}` : undefined;

  return {
    meta: [
      { title },
      { name: "description", content: description },
      { property: "og:title", content: title },
      { property: "og:description", content: description },
      { property: "og:url", content: url },
      ...(imageUrl ? [{ property: "og:image", content: imageUrl }] : []),
    ],
    links: [{ rel: "canonical", href: url }],
  };
}
