import { setCookie, getCookie, deleteCookie } from "@/lib/cookies";
import type { AuthTokens } from "@/types/user";

export const AUTH_COOKIE_NAMES = {
  accessToken: "hb_access_token",
  refreshToken: "hb_refresh_token",
} as const;

export function setAuthTokens(tokens: AuthTokens): void {
  setCookie(AUTH_COOKIE_NAMES.accessToken, tokens.accessToken, { days: 1 });
  setCookie(AUTH_COOKIE_NAMES.refreshToken, tokens.refreshToken, { days: 30 });
}

export function getAccessToken(): string | null {
  return getCookie(AUTH_COOKIE_NAMES.accessToken);
}

export function getRefreshToken(): string | null {
  return getCookie(AUTH_COOKIE_NAMES.refreshToken);
}

export function clearAuthTokens(): void {
  deleteCookie(AUTH_COOKIE_NAMES.accessToken);
  deleteCookie(AUTH_COOKIE_NAMES.refreshToken);
}

export function isAuthenticated(): boolean {
  return Boolean(getAccessToken());
}
