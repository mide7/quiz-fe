export type User = {
	id: number;
	email: string;
	username: string | null;
	created_at: Date | null;
	updated_at: Date | null;
};

export type Question = {
	id: number;
	text: string;
	options: string[] | null;
	answer: string;
	created_at: Date | null;
	updated_at: Date | null;
};
