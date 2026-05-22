import * as SecureStore from "expo-secure-store";
import { Platform } from "react-native";

import { AuthSession } from "../types/Usuario";

const AUTH_SESSION_KEY = "parking-auth-session";

function getWebStorage() {
  if (typeof localStorage === "undefined") {
    return undefined;
  }

  return localStorage;
}

export async function saveAuthSession(session: AuthSession) {
  const value = JSON.stringify(session);

  if (Platform.OS === "web") {
    getWebStorage()?.setItem(AUTH_SESSION_KEY, value);
    return;
  }

  await SecureStore.setItemAsync(AUTH_SESSION_KEY, value);
}

export async function loadAuthSession(): Promise<AuthSession | null> {
  const value = Platform.OS === "web" ? getWebStorage()?.getItem(AUTH_SESSION_KEY) ?? null : await SecureStore.getItemAsync(AUTH_SESSION_KEY);

  if (!value) {
    return null;
  }

  try {
    const session = JSON.parse(value) as AuthSession;

    if (!session?.token) {
      return null;
    }

    return session;
  } catch {
    return null;
  }
}

export async function clearAuthSession() {
  if (Platform.OS === "web") {
    getWebStorage()?.removeItem(AUTH_SESSION_KEY);
    return;
  }

  await SecureStore.deleteItemAsync(AUTH_SESSION_KEY);
}