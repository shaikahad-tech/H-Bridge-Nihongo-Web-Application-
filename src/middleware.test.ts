import { expect, it, vi } from "vitest";
import { NextRequest } from "next/server";
import { middleware } from "./middleware";
import { exchangeRefreshToken } from "@/lib/firebase/refresh-token";
import { LEGAL_COOKIE, LEGAL_VERSION } from "@/lib/legal";

vi.mock("@/lib/firebase/refresh-token", () => ({ exchangeRefreshToken: vi.fn() }));

it("renews an expired navigation token for the current request and the next visit", async () => {
  const now = Math.floor(Date.now() / 1000);
  const fresh = "e30." + Buffer.from(JSON.stringify({ exp: now + 3600, auth_time: now - 10 })).toString("base64url") + ".x";
  vi.mocked(exchangeRefreshToken).mockResolvedValue({ idToken: fresh, refreshToken: "rotated" });
  const req = new NextRequest("https://example.test/grammar", { headers: {
    cookie: `hbridge_refresh_token=old; ${LEGAL_COOKIE}=${LEGAL_VERSION}`,
  } });
  const res = await middleware(req);
  expect(res.cookies.get("hbridge_id_token")).toMatchObject({ value: fresh, httpOnly: true });
  expect(res.cookies.get("hbridge_refresh_token")?.value).toBe("rotated");
  expect(res.headers.get("x-middleware-request-cookie")).toContain(fresh);
  expect(res.headers.get("cache-control")).toContain("no-store");
  req.cookies.set("hbridge_id_token", fresh);
  await middleware(req);
  expect(exchangeRefreshToken).toHaveBeenCalledTimes(1);
});
