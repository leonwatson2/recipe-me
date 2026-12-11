import { createRef } from "react";
import { fireEvent, render, screen, waitFor } from "@testing-library/react";
import { expect, test, vi } from "vitest";
import { GoogleLoginDialog } from "./GoogleLoginDialog";
import { UserContext } from "./context";
import { DialogContext } from "../../utils/contexts/dialog-context";
import { authMessages } from "./messages";

function renderDialog(login: () => Promise<void> = async () => {}) {
  const ref = createRef<HTMLDialogElement>();
  const setDialogOpen = vi.fn();
  const view = render(
    <UserContext.Provider value={{ login, logout: vi.fn(), loggedIn: false, loadingUser: false }}>
      <DialogContext.Provider value={{ isDialogOpen: true, setDialogOpen }}>
        <GoogleLoginDialog ref={ref} />
      </DialogContext.Provider>
    </UserContext.Provider>,
  );
  const dialog = ref.current;
  if (!dialog) throw new Error("Dialog ref was not forwarded");
  dialog.setAttribute("open", "");
  const close = vi.fn();
  dialog.close = close;
  vi.spyOn(dialog, "getBoundingClientRect").mockReturnValue(new DOMRect(100, 100, 400, 300));
  return { dialog, close, setDialogOpen, ref, ...view };
}

test("closes on backdrop clicks but not content or dialog padding clicks", () => {
  const { dialog, close, setDialogOpen } = renderDialog();
  fireEvent.click(screen.getByRole("heading", { name: authMessages.signIn.title }));
  fireEvent.click(dialog, { clientX: 150, clientY: 150 });
  expect(close).not.toHaveBeenCalled();
  fireEvent.click(dialog, { clientX: 50, clientY: 50 });
  expect(close).toHaveBeenCalledOnce();
  expect(setDialogOpen).toHaveBeenCalledWith(false);
});

test("blocks backdrop dismissal and Escape while sign-in is pending", async () => {
  let finishLogin: (() => void) | undefined;
  const login = () => new Promise<void>((resolve) => { finishLogin = resolve; });
  const { dialog, close } = renderDialog(login);
  fireEvent.click(screen.getByRole("button", { name: authMessages.signIn.button }));
  fireEvent.click(dialog, { clientX: 50, clientY: 50 });
  expect(close).not.toHaveBeenCalled();
  const cancel = new Event("cancel", { cancelable: true });
  fireEvent(dialog, cancel);
  expect(cancel.defaultPrevented).toBe(true);
  finishLogin?.();
  await waitFor(() => expect(close).toHaveBeenCalledOnce());
});

test("clears the forwarded element ref on unmount", () => {
  const { ref, unmount } = renderDialog();
  unmount();
  expect(ref.current).toBeNull();
});
