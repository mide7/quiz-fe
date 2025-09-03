import axios, { type AxiosRequestConfig } from "axios";
import { useAuthStore } from "~/stores/auth";
import { getErrorMessage } from "~/utils/helpers";

const api = axios.create({
	baseURL: import.meta.env.VITE_BASE_URL,
	headers: {
		"X-Requested-With": "XMLHttpRequest",
	},
});

api.interceptors.request.use((config) => {
	const token = useAuthStore.getState().token;

	if (token) {
		config.headers.Authorization = `Bearer ${token}`;
	}

	return config;
});

api.interceptors.response.use(
	(response) => {
		return response.data;
	},
	async (error) => {
		const { response } = error;

		if (response?.status === 401 && window !== undefined) {
			localStorage.clear();
			window.location.href = "/auth";
			return;
		}

		const errorMessage = getErrorMessage(error);
		return Promise.reject(new Error(errorMessage));
	}
);

export async function ApiClient<T>(config: AxiosRequestConfig): Promise<T> {
	const res: T = await api.request(config);
	return res;
}

export const methods = {
	GET: "GET",
	POST: "POST",
	PUT: "PUT",
	PATCH: "PATCH",
	DELETE: "DELETE",
};
