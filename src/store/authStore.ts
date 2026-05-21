import { create } from "zustand";
import * as authApi from "@/src/api/auth";
import type { CurrentUser } from "@/src/types/user";

type AuthState = {
  user: CurrentUser | null;
  isBootstrapping: boolean;
  isLoading: boolean;
  error: string | null;
  refreshMe: () => Promise<void>;
  login: (login: string, password: string) => Promise<void>;
  register: (payload: authApi.RegisterPayload) => Promise<void>;
  logout: () => Promise<void>;
};

export const useAuthStore = create<AuthState>((set) => ({
  user: null,
  isBootstrapping: true,
  isLoading: false,
  error: null,
  refreshMe: async () => {
    try {
      const response = await authApi.me();
      set({ user: response.user, isBootstrapping: false, error: null });
    } catch {
      set({ user: null, isBootstrapping: false });
    }
  },
  login: async (login, password) => {
    set({ isLoading: true, error: null });
    try {
      const response = await authApi.login({ login, password });
      set({ user: response.user, isLoading: false });
    } catch (error) {
      set({ error: error instanceof Error ? error.message : "Не удалось войти", isLoading: false });
      throw error;
    }
  },
  register: async (payload) => {
    set({ isLoading: true, error: null });
    try {
      const response = await authApi.register(payload);
      set({ user: response.user, isLoading: false });
    } catch (error) {
      set({ error: error instanceof Error ? error.message : "Не удалось зарегистрироваться", isLoading: false });
      throw error;
    }
  },
  logout: async () => {
    await authApi.logout();
    set({ user: null, error: null });
  }
}));
