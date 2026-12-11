import { FirebaseError } from "firebase/app";
import { expect, test } from "vitest";
import { authErrorCodes, getAuthErrorMessage } from "./errors";
import { authMessages } from "./messages";

test.each([authErrorCodes.popupClosed, authErrorCodes.popupCancelled])(
  "treats %s as a silent sign-in cancellation",
  (code) => {
    expect(getAuthErrorMessage(new FirebaseError(code, ""), false)).toBeUndefined();
  },
);

test("explains how to recover from a blocked popup", () => {
  expect(getAuthErrorMessage(new FirebaseError(authErrorCodes.popupBlocked, ""), false))
    .toBe(authMessages.errors.popupBlocked);
});

test.each([null, undefined, "failed", new Error("failed"), { code: authErrorCodes.popupClosed }])(
  "handles unknown thrown values safely: %s",
  (error) => {
    expect(getAuthErrorMessage(error, false)).toBe(authMessages.errors.signInFailed);
  },
);

test("reports logout failures even if the error contains a popup cancellation code", () => {
  expect(getAuthErrorMessage(new FirebaseError(authErrorCodes.popupClosed, ""), true))
    .toBe(authMessages.errors.signOutFailed);
});
