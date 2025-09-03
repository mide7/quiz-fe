export const endpoints = {
	auth: {
		login: "/auth/login" as const,
		register: "/auth/register" as const,
	},
	questions: {
		index: "/questions" as const,
		single: (id: number) => `/questions/${id}` as const,
		all: (query: string) => `/questions?${query}` as const,
	},
	quiz: {
		start: "/quiz/start" as const,
		submit: "/quiz/submit" as const,
	},
};
