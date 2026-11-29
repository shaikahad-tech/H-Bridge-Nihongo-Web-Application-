import { afterEach, beforeEach, expect, it, vi } from "vitest";
import { cookies } from "next/headers";
import { jwtVerify } from "jose";
import { hasLegalAcceptance } from "./legal-acceptance";
import { currentFirebaseSession } from "./session";

vi.mock("next/headers", () => ({ cookies: vi.fn() }));
vi.mock("jose", () => ({ importX509: vi.fn(), jwtVerify: vi.fn() }));
vi.mock("./legal-acceptance", () => ({ hasLegalAcceptance: vi.fn() }));

beforeEach(() => {
  process.env.FIREBASE_PROJECT_ID = "test-project";
  vi.mocked(cookies).mockResolvedValue({ get: (name: string) => name === "hbridge_id_token" ? { value: "valid-token" } : undefined } as Awaited<ReturnType<typeof cookies>>);
  vi.mocked(jwtVerify).mockResolvedValue({ protectedHeader: { alg: "RS256" }, payload: {
    sub: "learner-1", email: "learner@example.com", email_verified: true,
    iat: Math.floor(Date.now() / 1000), auth_time: Math.floor(Date.now() / 1000),
  } } as Awaited<ReturnType<typeof jwtVerify>>);
});

afterEach(() => { vi.clearAllMocks(); delete process.env.FIREBASE_PROJECT_ID; });

it("does not treat a valid sign-in token as policy acceptance", async () => {
  vi.mocked(hasLegalAcceptance).mockResolvedValue(false);
  expect(await currentFirebaseSession()).toBeNull();
  expect(await currentFirebaseSession(false, false)).toMatchObject({ identity: { sub: "learner-1" } });
});

it("opens the learner session after server-recorded acceptance", async () => {
  vi.mocked(hasLegalAcceptance).mockResolvedValue(true);
  expect(await currentFirebaseSession()).toMatchObject({ identity: { sub: "learner-1" } });
});
