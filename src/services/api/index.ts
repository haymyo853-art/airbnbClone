import axios from "axios";
import Cookie from "js-cookie";

const rawBaseUrl =
  import.meta.env.VITE_BASE_URL ?? "http://192.168.100.224:3000/";

export const TOKEN_COOKIE_KEY = "token";
export const TOKEN_STORAGE_KEY = "auth_token";

export const getStoredToken = (): string | null => {
  const fromCookie = Cookie.get(TOKEN_COOKIE_KEY);
  if (fromCookie) return fromCookie;

  try {
    return localStorage.getItem(TOKEN_STORAGE_KEY);
  } catch {
    return null;
  }
};

export const setStoredToken = (token: string) => {
  Cookie.set(TOKEN_COOKIE_KEY, token, { sameSite: "lax" });
  try {
    localStorage.setItem(TOKEN_STORAGE_KEY, token);
  } catch {
    // ignore storage errors
  }
};

export const clearStoredToken = () => {
  Cookie.remove(TOKEN_COOKIE_KEY);
  try {
    localStorage.removeItem(TOKEN_STORAGE_KEY);
    localStorage.removeItem("token");
  } catch {
    // ignore storage errors
  }
};

export const api = axios.create({
  baseURL: rawBaseUrl.replace(/\/+$/, ""),
  headers: {
    "Content-Type": "application/json",
  },
});

api.interceptors.request.use((config) => {
  const token = getStoredToken();
  if (token) {
    config.headers = config.headers ?? {};
    if (!config.headers.Authorization) {
      config.headers.Authorization = `Bearer ${token}`;
    }
  }
  return config;
});

export const authApi = api;

export default api;