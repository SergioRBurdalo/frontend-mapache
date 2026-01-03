import { apiFetch } from "./client";

export async function getGoogleLoginUrl() {
  const data = await apiFetch("/api/auth/google/url");
  return data.url;
}
