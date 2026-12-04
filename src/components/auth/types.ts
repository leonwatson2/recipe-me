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

  const candidate = user as Partial<GoogleUser>;
  return (
    typeof candidate.sub === "string" &&
    candidate.sub.length > 0 &&
    typeof candidate.email === "string" &&
    candidate.email.length > 0 &&
    (candidate.given_name === undefined ||
      typeof candidate.given_name === "string") &&
    (candidate.family_name === undefined ||
      typeof candidate.family_name === "string") &&
    (candidate.name === undefined || typeof candidate.name === "string") &&
    (candidate.picture === undefined || typeof candidate.picture === "string")
  );
}

export function createFakeUser(user: Partial<User> = {}): User {
  return {
    email: "",
    isAdmin: false,
    favorites: [],
    ...user,
  } as User;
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
