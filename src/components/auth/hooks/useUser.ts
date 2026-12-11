import { useState, useEffect, useCallback, useRef } from "react";
import {
  getAuth,
  GoogleAuthProvider,
  onAuthStateChanged,
  signInWithPopup,
  signOut,
  User as FirebaseUser,
} from "firebase/auth";
import { clearUserLocalStorage, UserContextType } from "../context";
import { loginUser } from "../../../firebase/actions";
import { app } from "../../../firebase/config";
import { GoogleUser, User } from "../types";
import { authMessages } from "../messages";

type FirebaseProfile = Pick<FirebaseUser, "uid" | "email" | "displayName" | "photoURL">;

async function loadProfile(firebaseUser: FirebaseProfile) {
  if (!firebaseUser.email) throw new Error(authMessages.errors.missingEmail);
  const user = await loginUser(firebaseUser.email);
  const googleUser: GoogleUser = {
    sub: firebaseUser.uid,
    email: firebaseUser.email,
    name: firebaseUser.displayName || undefined,
    given_name: firebaseUser.displayName?.split(" ")[0],
    picture: firebaseUser.photoURL || undefined,
  };
  return { user, googleUser };
}

export const useUser: () => UserContextType = () => {
  const [user, setUser] = useState<User>();
  const [googleUser, setGoogleUser] = useState<GoogleUser>();
  const [loadingUser, setLoading] = useState(true);
  const interactiveLogin = useRef(false);
  const revision = useRef(0);

  useEffect(() => {
    // Old Google JWTs are not Firebase sessions. Existing users sign in once again.
    clearUserLocalStorage();
    const unsubscribe = onAuthStateChanged(getAuth(app), async (firebaseUser) => {
      if (interactiveLogin.current) return;
      const currentRevision = ++revision.current;
      setLoading(true);
      try {
        const profile = firebaseUser ? await loadProfile(firebaseUser) : undefined;
        if (currentRevision !== revision.current) return;
        setUser(profile?.user);
        setGoogleUser(profile?.googleUser);
      } catch (error) {
        if (currentRevision !== revision.current) return;
        setUser(undefined);
        setGoogleUser(undefined);
        console.error(authMessages.errors.restoreProfileFailed, error);
      } finally {
        if (currentRevision === revision.current) setLoading(false);
      }
    });
    return () => {
      revision.current++;
      unsubscribe();
    };
  }, []);

  const login = useCallback(async () => {
    interactiveLogin.current = true;
    revision.current++;
    try {
      const result = await signInWithPopup(getAuth(app), new GoogleAuthProvider());
      const profile = await loadProfile(result.user);
      setUser(profile.user);
      setGoogleUser(profile.googleUser);
    } finally {
      interactiveLogin.current = false;
      setLoading(false);
    }
  }, []);

  const logout = useCallback(async () => {
    await signOut(getAuth(app));
    revision.current++;
    setUser(undefined);
    setGoogleUser(undefined);
    setLoading(false);
    clearUserLocalStorage();
  }, []);

  return { user, googleUser, loggedIn: !!user, login, logout, loadingUser };
};
