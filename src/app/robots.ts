import type { MetadataRoute } from "next";

// Trial site: ask crawlers to stay away entirely.
export default function robots(): MetadataRoute.Robots {
  return {
    rules: { userAgent: "*", disallow: "/" },
  };
}
