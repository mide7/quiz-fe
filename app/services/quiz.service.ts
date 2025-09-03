import { ApiClient, methods } from ".";
import type { SubmitQuizAnswerRequest } from "~/types/requests";
import type {
	SubmitQuizAnswerResponse,
	GetQuestionsResponse,
} from "~/types/responses";
import { endpoints } from "./endpoints";

async function start() {
	return await ApiClient<GetQuestionsResponse>({
		url: endpoints.quiz.start,
		method: methods.GET,
	});
}

async function submit(data: SubmitQuizAnswerRequest) {
	return await ApiClient<SubmitQuizAnswerResponse>({
		url: endpoints.quiz.submit,
		method: methods.POST,
		data,
	});
}

export const QuizService = {
	start,
	submit,
};
