import { zodResolver } from "@hookform/resolvers/zod";
import React from "react";
import { useForm } from "react-hook-form";
import { ErrorAlert } from "~/components/shared/error-alert";
import { useLoginMutation } from "~/hooks/query";
import { LoginSchema, type LoginSchemaType } from "~/schemas/auth.schema";
import { getErrorMessage } from "~/utils/helpers";

export const LoginForm: React.FC = () => {
	const { mutate, isPending, isError, error } = useLoginMutation();
	const {
		register,
		handleSubmit,
		formState: { errors },
	} = useForm<LoginSchemaType>({
		resolver: zodResolver(LoginSchema),
	});

	const onSubmit = handleSubmit((data) => {
		mutate(data);
	});
	return (
		<div className="hero bg-base-200 min-h-[calc(100svh-10rem)] flex flex-col justify-center items-center">
			<div className="hero-content flex-col lg:flex-row-reverse">
				<div className="text-center lg:text-left">
					<h1 className="text-5xl font-bold">Login now!</h1>
					<p className="py-6">
						Provident cupiditate voluptatem et in. Quaerat fugiat ut
						assumenda excepturi exercitationem quasi. In deleniti
						eaque aut repudiandae et a id nisi.
					</p>
				</div>
				<div className="card bg-base-100 w-full max-w-sm shrink-0 shadow-2xl">
					<ErrorAlert
						isError={isError}
						error={getErrorMessage(error)}
					/>
					<form className="card-body" noValidate onSubmit={onSubmit}>
						<fieldset className="fieldset">
							<legend className="fieldset-legend">Email</legend>
							<input
								type="email"
								inputMode="email"
								className="input"
								placeholder="Email"
								{...register("email")}
							/>
							<p className="label">{errors.email?.message}</p>
						</fieldset>

						<fieldset className="fieldset">
							<legend className="fieldset-legend">
								Password
							</legend>
							<input
								type="password"
								className="input"
								placeholder="Password"
								{...register("password")}
							/>
							<p className="label">{errors.password?.message}</p>
						</fieldset>

						<button
							type="submit"
							className="btn btn-neutral mt-4"
							disabled={isPending}
						>
							Login
						</button>
					</form>
				</div>
			</div>
		</div>
	);
};
