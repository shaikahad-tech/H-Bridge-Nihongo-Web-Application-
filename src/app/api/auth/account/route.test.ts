import { beforeEach, expect, it, vi } from "vitest";
import { DELETE } from "./route";

const { session, recursiveDelete, deleteUser } = vi.hoisted(() => ({
  session: vi.fn(),
  recursiveDelete: vi.fn(),
  deleteUser: vi.fn(),
}));

vi.mock("@/lib/firebase/session", () => ({
  currentFirebaseSession: session,
  clearSessionCookies: (response: Response) => response,
}));
vi.mock("@/lib/firebase/admin", () => ({ getFirebaseAdminApp: vi.fn() }));
vi.mock("firebase-admin/auth", () => ({ getAuth: () => ({ deleteUser }) }));
vi.mock("firebase-admin/firestore", () => ({
  getFirestore: () => ({
    collection: (name: string) => ({ doc: (uid: string) => `${name}/${uid}` }),
    recursiveDelete,
  }),
}));

function request(origin = "http://localhost:3000") {
  return new Request("http://localhost:3000/api/auth/account", { method: "DELETE", headers: { origin } });
}

beforeEach(() => {
  vi.resetAllMocks();
  session.mockResolvedValue({ identity: { sub: "learner", auth_time: Date.now() / 1000 } });
});

it("rejects cross-origin and stale sessions before deleting anything", async () => {
  expect((await DELETE(request("https://other.example"))).status).toBe(403);
  session.mockResolvedValue({ identity: { sub: "learner", auth_time: Date.now() / 1000 - 301 } });
  expect((await DELETE(request())).status).toBe(403);
  expect(recursiveDelete).not.toHaveBeenCalled();
  expect(deleteUser).not.toHaveBeenCalled();
});

it("keeps the Auth account available for retry when Firestore cleanup fails", async () => {
  recursiveDelete.mockRejectedValueOnce(new Error("unavailable"));
  expect((await DELETE(request())).status).toBe(503);
  expect(deleteUser).not.toHaveBeenCalled();
  expect((await DELETE(request())).status).toBe(200);
  expect(recursiveDelete).toHaveBeenLastCalledWith("users/learner");
  expect(deleteUser).toHaveBeenCalledWith("learner");
});
