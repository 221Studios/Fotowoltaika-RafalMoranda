import { IS_PREVIEW_BUILD, SITE_URL } from "@/lib/site";

export const dynamic = "force-static";

export default function robots() {
  if (IS_PREVIEW_BUILD) {
    return {
      rules: { userAgent: "*", disallow: "/" },
    };
  }

  return {
    rules: { userAgent: "*", allow: "/" },
    sitemap: `${SITE_URL}/sitemap.xml`,
    host: SITE_URL,
  };
}
