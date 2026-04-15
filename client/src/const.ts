// src/const.ts

export { COOKIE_NAME, ONE_YEAR_MS } from "@shared/const";

/**
 * Environment variables (Vite)
 */
const OAUTH_PORTAL_URL = import.meta.env.VITE_OAUTH_PORTAL_URL as string;
const APP_ID = import.meta.env.VITE_APP_ID as string;

/**
 * Validate required env vars early (prevents runtime crashes)
 */
if (!OAUTH_PORTAL_URL) {
  throw new Error("Missing VITE_OAUTH_PORTAL_URL in .env file");
}

if (!APP_ID) {
  throw new Error("Missing VITE_APP_ID in .env file");
}

/**
 * Generate login URL dynamically
 * Uses current origin for redirect consistency
 */
export const getLoginUrl = (): string => {
  const redirectUri = `${window.location.origin}/api/oauth/callback`;
  const state = btoa(redirectUri);

  // SAFE URL construction (prevents Invalid URL error)
  const url = new URL("/app-auth", OAUTH_PORTAL_URL);

  url.searchParams.set("appId", APP_ID);
  url.searchParams.set("redirectUri", redirectUri);
  url.searchParams.set("state", state);
  url.searchParams.set("type", "signIn");

  return url.toString();
};