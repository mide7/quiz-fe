import { z } from "zod";

export const SubmitQuizSchema = z.object({
	quiz_answers: z.array(
		z.object({
			question_id: z.coerce.number(),
			chosen_answer: z.string(),
		})
	),
	time_taken_in_seconds: z.coerce.number().min(0),
});

export type SubmitQuizSchemaType = z.infer<typeof SubmitQuizSchema>;
