import { ApiClient, methods } from ".";
import type {
	CreateQuestionRequest,
	DeleteQuestionRequest,
	EditQuestionRequest,
	GetQuestionsRequest,
} from "~/types/requests";
import type {
	CreateQuestionResponse,
	DeleteQuestionResponse,
	EditQuestionResponse,
	GetQuestionsResponse,
} from "~/types/responses";
import { endpoints } from "./endpoints";

async function create(data: CreateQuestionRequest) {
	return await ApiClient<CreateQuestionResponse>({
		url: endpoints.questions.index,
		method: methods.POST,
		data,
	});
}

async function edit({ id, ...data }: EditQuestionRequest) {
	return await ApiClient<EditQuestionResponse>({
		url: endpoints.questions.single(id),
		method: methods.PUT,
		data,
	});
}

async function remove({ id }: DeleteQuestionRequest) {
	return await ApiClient<DeleteQuestionResponse>({
		url: endpoints.questions.single(id),
		method: methods.DELETE,
	});
}

async function getAll(data: GetQuestionsRequest) {
	const query = new URLSearchParams();

	for (const [key, value] of Object.entries(data)) {
		if (value && key) query.append(key, value.toString());
	}

	return await ApiClient<GetQuestionsResponse>({
		url: endpoints.questions.all(query.toString()),
		method: methods.GET,
	});
}

export const QuestionsService = {
	create,
	edit,
	remove,
	getAll,
};
