import type { MetadataRoute } from "next";
import { routes, siteUrl, type Language, type PageName } from "../components/pageMeta";

export const dynamic = "force-static";

// Legal pages stay reachable and indexable, but are not listed here.
const excluded: PageName[] = ["imprint", "privacy"];

export default function sitemap(): MetadataRoute.Sitemap {
  const pages = (Object.keys(routes.de) as PageName[]).filter((page) => !excluded.includes(page));
  const languages: Language[] = ["de", "it"];
  return languages.flatMap((language) =>
    pages.map((page) => ({
      url: siteUrl + routes[language][page],
      alternates: {
        languages: {
          de: siteUrl + routes.de[page],
          it: siteUrl + routes.it[page],
        },
      },
    })),
  );
}
