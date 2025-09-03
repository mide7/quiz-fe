import { ApiClient, methods } from ".";
import type { LoginRequest, RegisterRequest } from "~/types/requests";
import type { AuthResponse } from "~/types/responses";
import { endpoints } from "./endpoints";

async function register(data: RegisterRequest) {
	return await ApiClient<AuthResponse>({
		url: endpoints.auth.register,
		method: methods.POST,
		data,
	});
}

async function login(data: LoginRequest) {
	return await ApiClient<AuthResponse>({
		url: endpoints.auth.login,
		method: methods.POST,
		data,
	});
}

export const AuthService = {
	register,
	login,
};
