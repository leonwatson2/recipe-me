import { act, renderHook, waitFor } from "@testing-library/react";
import { beforeEach, expect, test, vi } from "vitest";
import type { User as FirebaseUser } from "firebase/auth";
import { useUser } from "./useUser";
import { FirebaseError } from "firebase/app";
import { authErrorCodes } from "../errors";

type FirebaseProfile = Pick<FirebaseUser, "uid" | "email" | "displayName" | "photoURL">;

const mocks = vi.hoisted(() => {
  const state: { observer?: (user: FirebaseProfile | null) => Promise<void> } = {};
  return {
  state,
  popup: vi.fn(),
  signOut: vi.fn(),
  loginUser: vi.fn(),
};
});

vi.mock("../../../firebase/config", () => ({ app: {} }));
vi.mock("../../../firebase/actions", () => ({ loginUser: mocks.loginUser }));
vi.mock("firebase/auth", () => ({
  getAuth: () => ({}),
  GoogleAuthProvider: class {},
  onAuthStateChanged: (_auth: unknown, observer: typeof mocks.state.observer) => {
    mocks.state.observer = observer;
    return vi.fn();
  },
  signInWithPopup: mocks.popup,
  signOut: mocks.signOut,
}));

const firebaseUser: FirebaseProfile = {
  uid: "firebase-user",
  email: "cook@example.com",
  displayName: "Recipe Cook",
  photoURL: "https://example.com/avatar.png",
};
const profile = { email: firebaseUser.email, isAdmin: true, favorites: [] };

beforeEach(() => {
  vi.clearAllMocks();
  mocks.loginUser.mockResolvedValue(profile);
  mocks.signOut.mockResolvedValue(undefined);
});

test("restores Firebase sessions and existing admin profiles", async () => {
  const { result } = renderHook(() => useUser());
  await act(async () => { await mocks.state.observer?.(firebaseUser); });
  expect(mocks.loginUser).toHaveBeenCalledWith("cook@example.com");
  expect(result.current.user).toEqual(profile);
  expect(result.current.googleUser?.picture).toBe(firebaseUser.photoURL);
  expect(result.current.loggedIn).toBe(true);
  expect(result.current.loadingUser).toBe(false);
});

test("signs in through the popup and signs out through Firebase", async () => {
  const { result } = renderHook(() => useUser());
  await act(async () => { await mocks.state.observer?.(null); });
  mocks.popup.mockResolvedValue({ user: firebaseUser });
  await act(async () => { await result.current.login(); });
  expect(result.current.loggedIn).toBe(true);
  await act(async () => { await result.current.logout(); });
  expect(mocks.signOut).toHaveBeenCalled();
  expect(result.current.loggedIn).toBe(false);
  expect(result.current.googleUser).toBeUndefined();
});

test("propagates popup cancellation without creating an app session", async () => {
  const { result } = renderHook(() => useUser());
  await act(async () => { await mocks.state.observer?.(null); });
  const error = new FirebaseError(authErrorCodes.popupClosed, "");
  mocks.popup.mockRejectedValue(error);
  await expect(result.current.login()).rejects.toEqual(error);
  expect(result.current.loggedIn).toBe(false);
  expect(mocks.loginUser).not.toHaveBeenCalled();
});

test("ignores stale profile loads after logout", async () => {
  let resolveProfile!: (value: typeof profile) => void;
  mocks.loginUser.mockReturnValue(new Promise((resolve) => { resolveProfile = resolve; }));
  const { result } = renderHook(() => useUser());
  let restoration: Promise<void> | undefined;
  act(() => { restoration = mocks.state.observer?.(firebaseUser); });
  await act(async () => { await result.current.logout(); });
  await act(async () => {
    resolveProfile(profile);
    await restoration;
  });
  await waitFor(() => expect(result.current.loggedIn).toBe(false));
});
