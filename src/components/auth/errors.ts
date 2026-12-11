import { FirebaseError } from "firebase/app";
import { authMessages } from "./messages";

export const authErrorCodes = {
  popupClosed: "auth/popup-closed-by-user",
  popupCancelled: "auth/cancelled-popup-request",
  popupBlocked: "auth/popup-blocked",
};

export function getAuthErrorMessage(error: unknown, signingOut: boolean): string | undefined {
  if (signingOut) return authMessages.errors.signOutFailed;

  if (error instanceof FirebaseError) {
    switch (error.code) {
      case authErrorCodes.popupClosed:
      case authErrorCodes.popupCancelled:
        return undefined;
      case authErrorCodes.popupBlocked:
        return authMessages.errors.popupBlocked;
    }
  }

  return authMessages.errors.signInFailed;
}
