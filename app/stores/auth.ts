import { create } from "zustand";
import { persist } from "zustand/middleware";
import type { User } from "~/types";

type AuthState = {
	user: Pick<User, "id" | "email" | "username"> | null;
	setUser: (user: Pick<User, "id" | "email" | "username">) => void;
	token: string | null;
	setToken: (token: string) => void;
	login: (
		token: string,
		user: Pick<User, "id" | "email" | "username">
	) => void;
	logout: () => void;
	isLoggedIn: () => boolean;
};

export const useAuthStore = create<AuthState>()(
	persist(
		(set, get) => ({
			user: null,
			setUser: (user) => set({ user }),
			token: null,
			setToken: (token) => set({ token }),
			login: (token, user) => set({ token, user }),
			logout: () => set({ token: null, user: null }),
			isLoggedIn: () => Boolean(get().token && get().user),
		}),
		{
			name: "auth-storage", // key in localStorage
		}
	)
);
