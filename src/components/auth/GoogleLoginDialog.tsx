import { forwardRef, useCallback, useEffect, useRef, useState } from "react";
import type { MouseEvent } from "react";
import { createPortal } from "react-dom";
import { useUserContext } from "./context";
import { useDialogContext } from "../../utils/contexts/dialog-context";
import { authMessages } from "./messages";
import { getAuthErrorMessage } from "./errors";

export const GoogleLoginDialog = forwardRef<
  HTMLDialogElement,
  { onSuccess?: () => void }
>(({ onSuccess }, ref) => {
  const { login, loggedIn, logout } = useUserContext();
  const { setDialogOpen, isDialogOpen } = useDialogContext();
  const innerRef = useRef<HTMLDialogElement | null>(null);
  const [pending, setPending] = useState(false);
  const [error, setError] = useState<string>();
  const dialogCopy = loggedIn ? authMessages.signOut : authMessages.signIn;
  const setDialogRef = useCallback((dialog: HTMLDialogElement | null) => {
    innerRef.current = dialog;
    if (typeof ref === "function") ref(dialog);
    else if (ref) ref.current = dialog;
  }, [ref]);

  const close = () => {
    innerRef.current?.close();
    setDialogOpen(false);
  };

  useEffect(() => {
    if (!isDialogOpen) setError(undefined);
  }, [isDialogOpen]);

  const handleBackdropClick = (event: MouseEvent<HTMLDialogElement>) => {
    if (pending || event.target !== event.currentTarget) return;

    const bounds = event.currentTarget.getBoundingClientRect();
    const clickedOutside =
      event.clientX < bounds.left || event.clientX > bounds.right ||
      event.clientY < bounds.top || event.clientY > bounds.bottom;

    if (clickedOutside) close();
  };

  const authenticate = async () => {
    setPending(true);
    setError(undefined);
    try {
      if (loggedIn) await logout();
      else await login();
      close();
      if (!loggedIn) onSuccess?.();
    } catch (cause) {
      setError(getAuthErrorMessage(cause, loggedIn));
    } finally {
      setPending(false);
    }
  };

  return createPortal(
    <dialog
      ref={setDialogRef}
      className="auth-dialog"
      aria-labelledby="auth-dialog-title"
      onCancel={(event) => {
        if (pending) event.preventDefault();
      }}
      onClose={() => setDialogOpen(false)}
      onClick={handleBackdropClick}
    >
      <button className="auth-close" type="button" aria-label={authMessages.closeDialog} disabled={pending} onClick={close}>{authMessages.closeSymbol}</button>
      <p className="auth-eyebrow">{authMessages.appName}</p>
      <h2 id="auth-dialog-title">{dialogCopy.title}</h2>
      <p className="auth-description">{dialogCopy.description}</p>
      <button className={loggedIn ? "auth-signout" : "auth-google"} type="button" disabled={pending} aria-busy={pending} onClick={authenticate}>
        {!loggedIn && <GoogleMark />}
        <span>{pending ? dialogCopy.pending : dialogCopy.button}</span>
      </button>
      {error && <p className="auth-error" role="alert">{error}</p>}
    </dialog>,
    document.body,
  );
});

function GoogleMark() {
  return (
    <svg width="20" height="20" viewBox="0 0 48 48" aria-hidden="true">
      <path fill="#EA4335" d="M24 9.5c3.54 0 6.71 1.22 9.21 3.6l6.85-6.85C35.9 2.38 30.47 0 24 0 14.62 0 6.51 5.38 2.56 13.22l7.98 6.19C12.43 13.72 17.74 9.5 24 9.5Z" />
      <path fill="#4285F4" d="M46.98 24.55c0-1.57-.15-3.09-.38-4.55H24v9.02h12.94c-.58 2.96-2.26 5.48-4.78 7.18l7.73 6c4.51-4.18 7.09-10.36 7.09-17.65Z" />
      <path fill="#FBBC05" d="M10.53 28.59A14.4 14.4 0 0 1 9.75 24c0-1.59.27-3.13.78-4.59l-7.98-6.19A23.9 23.9 0 0 0 0 24c0 3.87.93 7.53 2.56 10.78l7.97-6.19Z" />
      <path fill="#34A853" d="M24 48c6.48 0 11.93-2.13 15.91-5.8l-7.73-6c-2.15 1.45-4.92 2.3-8.18 2.3-6.26 0-11.57-4.22-13.47-9.91l-7.98 6.19C6.51 42.62 14.62 48 24 48Z" />
    </svg>
  );
}
