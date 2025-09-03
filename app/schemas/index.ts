import { z } from "zod";

export const PasswordStringSchema = z
	.string()
	.min(8, "Password must be at least 8 characters")
	.max(30, "Password must be less than 30 characters");

export const EmailStringSchema = z.email({ message: "Invalid email address" });

export const UsernameStringSchema = z
	.string()
	.min(3, "Username must be at least 3 characters")
	.max(30, "Username must be less than 30 characters");
