import type { MetadataRoute } from "next";
import { NAV, SITE_URL } from "@/lib/site";

const sitemap = (): MetadataRoute.Sitemap =>
  NAV.map((item) => ({ url: `${SITE_URL}${item.href === "/" ? "" : item.href}` }));

export default sitemap;
