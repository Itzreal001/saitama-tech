export { COOKIE_NAME, ONE_YEAR_MS } from "@shared/const";

/**
 * Google OAuth Configuration
 */
const GOOGLE_CLIENT_ID = import.meta.env.VITE_GOOGLE_CLIENT_ID;

if (!GOOGLE_CLIENT_ID) {
  throw new Error("Missing VITE_GOOGLE_CLIENT_ID in environment variables.");
}

/**
 * Generate Google OAuth Login URL
 */
export const getLoginUrl = (): string => {
  const redirectUri = `${window.location.origin}/auth/callback`;

  const url = new URL("https://accounts.google.com/o/oauth2/v2/auth");
  url.searchParams.set("client_id", GOOGLE_CLIENT_ID);
  url.searchParams.set("redirect_uri", redirectUri);
  url.searchParams.set("response_type", "token");
  url.searchParams.set("scope", "openid email profile");
  url.searchParams.set("include_granted_scopes", "true");
  url.searchParams.set("prompt", "select_account");

  return url.toString();
};
