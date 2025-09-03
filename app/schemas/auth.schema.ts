import { z } from "zod";
import {
	EmailStringSchema,
	PasswordStringSchema,
	UsernameStringSchema,
} from ".";

export const RegisterSchema = z.object({
	username: UsernameStringSchema,
	email: EmailStringSchema,
	password: PasswordStringSchema,
});

export type RegisterSchemaType = z.infer<typeof RegisterSchema>;

export const LoginSchema = z.object({
	email: EmailStringSchema,
	password: PasswordStringSchema,
});

export type LoginSchemaType = z.infer<typeof LoginSchema>;
