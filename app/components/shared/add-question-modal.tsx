import { zodResolver } from "@hookform/resolvers/zod";
import React from "react";
import { useForm } from "react-hook-form";
import { useCreateQuestionMutation } from "~/hooks/query";
import {
	type CreateQuestionSchemaType,
	CreateQuestionSchema,
} from "~/schemas/questions.schema";
import { ErrorAlert } from "./error-alert";
import { getErrorMessage } from "~/utils/helpers";
import { useQueryClient } from "@tanstack/react-query";

export const AddQuestionModal: React.FC = () => {
	const dialogRef = React.useRef<HTMLDialogElement>(null);
	const qc = useQueryClient();

	const onSuccess = () => {
		dialogRef.current?.close();
		reset();
	};

	const { mutate, isPending, isError, error } = useCreateQuestionMutation({
		qc,
		cb: onSuccess,
	});

	const {
		register,
		handleSubmit,
		formState: { errors },
		reset,
	} = useForm<CreateQuestionSchemaType>({
		resolver: zodResolver(CreateQuestionSchema),
	});

	const onSubmit = handleSubmit((data) => {
		mutate(data);
	});

	return (
		<>
			<button
				className="btn btn-primary"
				onClick={() => dialogRef.current?.showModal()}
			>
				Add
			</button>

			<dialog ref={dialogRef} id="my_modal_2" className="modal">
				<div className="modal-box w-11/12 max-w-3xl">
					<h3 className="font-bold text-lg">Create a new question</h3>
					<ErrorAlert
						isError={isError}
						error={getErrorMessage(error)}
					/>

					<div className="mt-4">
						<div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
							<fieldset className="fieldset">
								<legend className="fieldset-legend">
									Questions
								</legend>
								<input
									type="text"
									className="input input-bordered"
									placeholder="What is your name?"
									{...register("text")}
								/>
								<p className="label">{errors.text?.message}</p>
							</fieldset>
							<fieldset className="fieldset">
								<legend className="fieldset-legend">
									Answer{" "}
								</legend>
								<input
									type="text"
									className="input input-bordered"
									placeholder="Answer to the question"
									{...register("answer")}
								/>
								<p className="label">
									{errors.answer?.message}
								</p>
							</fieldset>
						</div>

						<div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
							{Array.from({ length: 4 }).map((_, i) => (
								<fieldset key={i} className="fieldset">
									<legend className="fieldset-legend">
										Options {i + 1}.
									</legend>
									<input
										type="text"
										className="input input-bordered"
										placeholder="option"
										{...register(`options.${i}`)}
									/>
									<p className="label">
										{errors.options?.[i]?.message ||
											errors.options?.message}
									</p>
								</fieldset>
							))}
						</div>

						<div className="modal-action">
							<button
								type="button"
								onClick={onSubmit}
								className="btn btn-primary"
								disabled={isPending}
							>
								Create
							</button>
							<form method="dialog">
								{/* if there is a button in form, it will close the modal */}
								<button className="btn" disabled={isPending}>
									Close
								</button>
							</form>
						</div>
					</div>
				</div>
			</dialog>
		</>
	);
};
