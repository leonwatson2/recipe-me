import { CredentialResponse } from "@react-oauth/google";
import { GoogleUser, isGoogleUser } from "./types";
import { jwtDecode } from "jwt-decode";
import { authMessages } from "./messages";

export const getGoogleUserData = (
  credential: CredentialResponse["credential"],
): GoogleUser => {
  try {
    if (credential) {
      const googleUserDecoded = jwtDecode<GoogleUser>(credential);
      if (isGoogleUser(googleUserDecoded)) return googleUserDecoded;
    }
  } catch {
    // Treat malformed credentials the same as invalid Google user claims.
  }

  throw Error(authMessages.errors.invalidCredential);
};
