import type { MetadataRoute } from "next";
import { siteConfig } from "@/lib/site";
import { localizedPath, type AppPath } from "@/lib/paths";
import { serviceSlugs } from "@/lib/service-pages";
import { locales } from "@/types/locale";

const pages: AppPath[] = ["/", "/services", "/about", "/contact", "/privacy", "/terms", ...serviceSlugs.map((slug) => `/services/${slug}` as const)];

export default function sitemap(): MetadataRoute.Sitemap {
  return pages.flatMap((path) =>
    locales.map((locale) => ({
      url: `${siteConfig.url}${localizedPath(locale, path)}`
    }))
  );
}
