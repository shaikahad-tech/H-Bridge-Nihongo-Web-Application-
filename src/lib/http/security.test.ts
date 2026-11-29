import { describe, expect, it } from "vitest";
import { sameOrigin } from "./same-origin";

describe("same-origin request guard", () => {
  const request = (headers: HeadersInit) => new Request("https://hbridge.example/api/tutor", { headers });

  it("accepts a matching Origin or Referer", () => {
    expect(sameOrigin(request({ Origin: "https://hbridge.example" }))).toBe(true);
    expect(sameOrigin(request({ Referer: "https://hbridge.example/study" }))).toBe(true);
  });

  it("accepts the local browser address when Next normalizes the request URL", () => {
    const request = new Request("http://localhost:3917/api/auth/session", {
      headers: { host: "127.0.0.1:3917", origin: "http://127.0.0.1:3917" },
    });
    expect(sameOrigin(request)).toBe(true);
  });

  it("rejects missing, malformed, and cross-origin sources", () => {
    expect(sameOrigin(request({}))).toBe(false);
    expect(sameOrigin(request({ Origin: "not-a-url" }))).toBe(false);
    expect(sameOrigin(request({ Origin: "https://attacker.example" }))).toBe(false);
    expect(sameOrigin(request({ Origin: "https://attacker.example", Referer: "https://hbridge.example/study" }))).toBe(false);
  });
});
