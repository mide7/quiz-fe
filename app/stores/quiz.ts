// quiz.store.ts
import { create } from "zustand";
import { persist } from "zustand/middleware";
import type { SubmitQuizAnswerRequest } from "~/types/requests";

type Answer = SubmitQuizAnswerRequest["quiz_answers"][number];

type QuizState = {
	currentIndex: number;
	answers: Answer[];
	startTime: number | null;
	setStartTime: () => void;
	next: (total: number) => void;
	prev: () => void;
	selectAnswer: (answer: Answer) => void;
	reset: () => void;
	initializeAnswers: (questions: { id: number }[]) => void;
};

export const useQuizStore = create<QuizState>()(
	persist(
		(set, get) => ({
			currentIndex: 0,
			answers: [],
			startTime: null,
			setStartTime: () => set({ startTime: Date.now() }),
			next: (total) =>
				set((state) => ({
					currentIndex:
						state.currentIndex < total - 1
							? state.currentIndex + 1
							: state.currentIndex,
				})),
			prev: () =>
				set((state) => ({
					currentIndex:
						state.currentIndex > 0 ? state.currentIndex - 1 : 0,
				})),
			selectAnswer: (answer) =>
				set((state) => {
					const exists = state.answers.find(
						(a) => a.question_id === answer.question_id
					);
					let updated: Answer[];
					if (exists) {
						updated = state.answers.map((a) =>
							a.question_id === answer.question_id ? answer : a
						);
					} else {
						updated = [...state.answers, answer];
					}
					return { answers: updated };
				}),
			reset: () => set({ currentIndex: 0, answers: [], startTime: null }),
			initializeAnswers: (questions) =>
				set({
					answers: questions.map((q) => ({
						question_id: q.id,
						chosen_answer: "",
					})),
				}),
		}),
		{ name: "quiz-storage" }
	)
);
