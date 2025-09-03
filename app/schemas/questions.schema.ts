import { z } from "zod";

export const CreateQuestionSchema = z
	.object({
		text: z.string().min(1),
		options: z.array(z.string().min(1)).length(4),
		answer: z.string(),
	})
	.superRefine((data, ctx) => {
		if (!data.options.includes(data.answer)) {
			ctx.addIssue({
				code: "custom",
				message: "Answer must be one of the options",
				path: ["answer"],
			});
		}
	});
export type CreateQuestionSchemaType = z.infer<typeof CreateQuestionSchema>;

export const EditQuestionSchema = CreateQuestionSchema;
export type EditQuestionSchemaType = z.infer<typeof EditQuestionSchema>;
