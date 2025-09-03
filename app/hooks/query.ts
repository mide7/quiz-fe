import {
	QueryClient,
	useInfiniteQuery,
	useMutation,
	useQuery,
} from "@tanstack/react-query";
import { AuthService } from "~/services/auth.service";
import { QuestionsService } from "~/services/questions.service";
import { QuizService } from "~/services/quiz.service";
import { useAuthStore } from "~/stores/auth";
import type {
	CreateQuestionRequest,
	DeleteQuestionRequest,
	EditQuestionRequest,
	GetQuestionsRequest,
	LoginRequest,
	RegisterRequest,
	SubmitQuizAnswerRequest,
} from "~/types/requests";

export const useRegisterMutation = () => {
	const loginUser = useAuthStore((state) => state).login;

	return useMutation({
		mutationKey: ["register"],
		mutationFn: (data: RegisterRequest) => AuthService.register(data),
		onSuccess(data) {
			loginUser(data.data.token, data.data.user);
		},
	});
};

export const useLoginMutation = () => {
	const loginUser = useAuthStore((state) => state).login;

	return useMutation({
		mutationKey: ["login"],
		mutationFn: (data: LoginRequest) => AuthService.login(data),
		onSuccess(data) {
			loginUser(data.data.token, data.data.user);
		},
	});
};

export const useGetQuestionsQuery = (data: GetQuestionsRequest) =>
	useQuery({
		queryKey: ["questions", data],
		queryFn: async () => QuestionsService.getAll(data),
	});

export const useCreateQuestionMutation = ({
	qc,
	cb,
}: {
	qc?: QueryClient;
	cb?: Function;
}) =>
	useMutation({
		mutationKey: ["create-question"],
		mutationFn: (data: CreateQuestionRequest) =>
			QuestionsService.create(data),
		async onSuccess() {
			await qc?.refetchQueries({
				exact: false,
				queryKey: ["questions"],
			});
			await qc?.refetchQueries({
				exact: false,
				queryKey: ["start-quiz"],
			});

			cb?.();
		},
	});

export const useEditQuestionMutation = (qc?: QueryClient) =>
	useMutation({
		mutationKey: ["edit-question"],
		mutationFn: (data: EditQuestionRequest) => QuestionsService.edit(data),
		async onSuccess() {
			await qc?.refetchQueries({
				exact: false,
				queryKey: ["questions"],
			});
			await qc?.refetchQueries({
				exact: false,
				queryKey: ["start-quiz"],
			});
		},
	});

export const useDeleteQuestionMutation = ({
	qc,
	cb,
}: {
	qc?: QueryClient;
	cb?: Function;
}) =>
	useMutation({
		mutationKey: ["delete-question"],
		mutationFn: (data: DeleteQuestionRequest) =>
			QuestionsService.remove(data),
		async onSuccess() {
			await qc?.refetchQueries({
				exact: false,
				queryKey: ["questions"],
			});
			await qc?.refetchQueries({
				exact: false,
				queryKey: ["start-quiz"],
			});
			cb?.();
		},
	});

export const useStartQuizQuery = () =>
	useQuery({
		queryKey: ["start-quiz"],
		queryFn: () => QuizService.start(),
	});

export const useSubmitQuizMutation = () =>
	useMutation({
		mutationKey: ["submit-quiz"],
		mutationFn: (data: SubmitQuizAnswerRequest) => QuizService.submit(data),
	});
