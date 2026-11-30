import { base, paths } from "@/lib/public-study";
export default function sitemap() {
  return paths.map(path => ({ url: base + path }));
}
