import * as SecureStore from "expo-secure-store";
import { Platform } from "react-native";

const SESSION_KEY = "korta_session_cookie";
const DEFAULT_TIMEOUT = 15000;

export class ApiError extends Error {
  status: number;
  body: unknown;

  constructor(message: string, status: number, body?: unknown) {
    super(message);
    this.name = "ApiError";
    this.status = status;
    this.body = body;
  }
}

export function apiBaseUrl() {
  return (process.env.EXPO_PUBLIC_API_BASE_URL || "https://your-korta-domain.ru").replace(/\/$/, "");
}

async function getStoredCookie() {
  return SecureStore.getItemAsync(SESSION_KEY);
}

export async function setStoredCookie(cookie: string | null) {
  if (!cookie) {
    await SecureStore.deleteItemAsync(SESSION_KEY);
    return;
  }
  await SecureStore.setItemAsync(SESSION_KEY, cookie);
}

function extractSessionCookie(response: Response) {
  const direct = response.headers.get("set-cookie");
  if (!direct) return null;
  const match = direct.match(/korta_session=[^;]+/);
  return match?.[0] || null;
}

export type ApiRequestOptions = Omit<RequestInit, "body"> & {
  body?: unknown;
  timeoutMs?: number;
  skipAuth?: boolean;
};

export async function apiRequest<T>(path: string, options: ApiRequestOptions = {}): Promise<T> {
  const controller = new AbortController();
  const timeout = setTimeout(() => controller.abort(), options.timeoutMs ?? DEFAULT_TIMEOUT);
  const url = path.startsWith("http") ? path : `${apiBaseUrl()}${path.startsWith("/") ? path : `/${path}`}`;
  const cookie = options.skipAuth ? null : await getStoredCookie();

  const headers: Record<string, string> = {
    Accept: "application/json",
    ...(options.body instanceof FormData ? {} : { "Content-Type": "application/json" }),
    ...(options.headers as Record<string, string> | undefined)
  };

  if (cookie) headers.Cookie = cookie;

  try {
    const response = await fetch(url, {
      ...options,
      headers,
      credentials: Platform.OS === "web" ? "include" : undefined,
      signal: controller.signal,
      body: options.body instanceof FormData ? options.body : options.body ? JSON.stringify(options.body) : undefined
    });

    const sessionCookie = extractSessionCookie(response);
    if (sessionCookie) await setStoredCookie(sessionCookie);

    const text = await response.text();
    const data = text ? JSON.parse(text) : null;

    if (!response.ok) {
      const message = data?.message || data?.error || `HTTP ${response.status}`;
      if (__DEV__ && response.status >= 500) console.warn("KORTA API error", response.status, path, data);
      throw new ApiError(message, response.status, data);
    }

    return data as T;
  } catch (error) {
    if (error instanceof ApiError) throw error;
    const message = error instanceof Error && error.name === "AbortError" ? "Превышено время ожидания API" : "Не удалось подключиться к API KORTA";
    if (__DEV__) console.warn("KORTA API request failed", path, error);
    throw new ApiError(message, 0, error);
  } finally {
    clearTimeout(timeout);
  }
}
