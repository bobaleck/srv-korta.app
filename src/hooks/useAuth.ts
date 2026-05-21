import { useEffect } from "react";
import { useAuthStore } from "@/src/store/authStore";

export function useAuth() {
  const store = useAuthStore();
  useEffect(() => {
    if (store.isBootstrapping) void store.refreshMe();
  }, [store]);
  return { ...store, isAuthenticated: Boolean(store.user) };
}
