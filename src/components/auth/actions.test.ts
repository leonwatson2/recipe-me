import { expect, test } from "vitest";
import { getGoogleUserData } from "./actions";

const createCredential = (claims: Record<string, unknown>) => {
  const encode = (value: Record<string, unknown>) =>
    btoa(JSON.stringify(value));
  return `${encode({ alg: "RS256", typ: "JWT" })}.${encode(claims)}.signature`;
};

test("decodes a Google credential with optional profile claims", () => {
  const credential = createCredential({
    sub: "google-user-1",
    email: "user@example.com",
  });

  expect(getGoogleUserData(credential)).toMatchObject({
    sub: "google-user-1",
    email: "user@example.com",
  });
});

test("decodes a complete Google credential", () => {
  const credential = createCredential({
    sub: "google-user-1",
    email: "user@example.com",
    given_name: "Recipe",
    family_name: "User",
    name: "Recipe User",
    picture: "https://example.com/avatar.jpg",
  });

  expect(getGoogleUserData(credential).picture).toBe(
    "https://example.com/avatar.jpg",
  );
});

test.each([undefined, "not-a-jwt"]) (
  "rejects an invalid credential: %s",
  (credential) => {
    expect(() => getGoogleUserData(credential)).toThrow("User decoding failed");
  },
);

test("rejects a credential without stable identity claims", () => {
  const credential = createCredential({ name: "Recipe User" });

  expect(() => getGoogleUserData(credential)).toThrow("User decoding failed");
});
