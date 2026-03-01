import { config } from "./config";

export async function openclawFetch(
  path: string,
  options?: RequestInit
): Promise<Response> {
  const baseUrl = config.openclawUrl();
  const token = config.openclawToken();

  return fetch(`${baseUrl}${path}`, {
    ...options,
    headers: {
      Authorization: `Bearer ${token}`,
      "Content-Type": "application/json",
      ...options?.headers,
    },
  });
}

export async function openclawGet<T>(path: string): Promise<T> {
  const res = await openclawFetch(path);
  if (!res.ok) {
    throw new Error(`OpenClaw ${path}: ${res.status} ${res.statusText}`);
  }
  return res.json();
}
