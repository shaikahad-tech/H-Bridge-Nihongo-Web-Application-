export function sameOrigin(request: Request): boolean {
  const source = request.headers.get("origin") ?? request.headers.get("referer");
  if (!source) return false;
  try {
    const origin = new URL(source).origin;
    const host = request.headers.get("host");
    if (process.env.VERCEL === "1") {
      return [process.env.VERCEL_URL, process.env.VERCEL_PROJECT_PRODUCTION_URL]
        .some((allowedHost) => allowedHost && host === allowedHost && origin === `https://${allowedHost}`);
    }
    const url = new URL(request.url);
    if (origin === url.origin) return true;
    return Boolean(host && /^(?:localhost|127\.0\.0\.1|\[::1\])(?::\d+)?$/.test(host) && origin === `${url.protocol}//${host}`);
  } catch {
    return false;
  }
}
