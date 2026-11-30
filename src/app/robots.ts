import { base } from "@/lib/public-study";
export default function robots() {
  return { rules: { userAgent: "*", allow: "/", disallow: "/api/" }, sitemap: base + "/sitemap.xml" };
}
