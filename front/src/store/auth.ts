import { create } from "zustand";
import type { User } from "../types/User";

interface AuthState {
  user: User | null;
  token: string | null;
  login: (user: User, token: string) => void;
  logout: () => void;
}

export const useAuthStore = create<AuthState>((set) => ({
  user: JSON.parse(localStorage.getItem("me") || "null"),
  token: localStorage.getItem("token"),

  login: (user, token) => {
    set({ user, token });
    localStorage.setItem("me", JSON.stringify(user));
    localStorage.setItem("token", token);
  },

  logout: () => {
    set({ user: null, token: null });
    localStorage.removeItem("me");
    localStorage.removeItem("token");
  },
}));

