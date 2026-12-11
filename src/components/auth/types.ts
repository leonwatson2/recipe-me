export type GoogleLoginRes = {
  access_token: string;
};

export type GoogleUser = {
  sub: string;
  email: string;
  given_name?: string;
  family_name?: string;
  name?: string;
  picture?: string;
};

export type User = {
  favorites: Array<string>;
  isAdmin: boolean;
  email: string;
}

export function isUser(user: User): user is User {
  if (user.favorites !== undefined && user.isAdmin !== undefined) return true;
  return false;
}

export function isGoogleUser(user: unknown): user is GoogleUser {
  if (typeof user !== "object" || user === null) return false;

  return (
    "sub" in user && typeof user.sub === "string" && user.sub.length > 0 &&
    "email" in user && typeof user.email === "string" && user.email.length > 0 &&
    (!("given_name" in user) || user.given_name === undefined || typeof user.given_name === "string") &&
    (!("family_name" in user) || user.family_name === undefined || typeof user.family_name === "string") &&
    (!("name" in user) || user.name === undefined || typeof user.name === "string") &&
    (!("picture" in user) || user.picture === undefined || typeof user.picture === "string")
  );
}

export function createFakeUser(user: Partial<User> = {}): User {
  return {
    email: "",
    isAdmin: false,
    favorites: [],
    ...user,
  };
}

export function createFakeGoogleUser(user: Partial<GoogleUser>): GoogleUser {
  return {
    sub: "",
    email: "",
    family_name: "",
    given_name: "",
    name: "",
    picture: "",
    ...user,
  };
}
