/** Permit only attribute-free ruby markup in catalogue text inserted into HTML. */
export function rubyHtml(text: string): string {
  return text.replace(/<(?!\/?(?:ruby|rt|rp)>)/g, "&lt;");
}
