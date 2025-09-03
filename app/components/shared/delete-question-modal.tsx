import React from "react";
import { useDeleteQuestionMutation } from "~/hooks/query";
import type { Question } from "~/types";
import { getErrorMessage } from "~/utils/helpers";
import { ErrorAlert } from "./error-alert";
import { useQueryClient } from "@tanstack/react-query";

type Props = {
	question: Omit<Question, "answer"> | null;
	ref: React.RefObject<HTMLDialogElement | null>;
};

export const DeleteQuestionModal: React.FC<Props> = ({ question, ref }) => {
	const qc = useQueryClient();

	const onSuccess = () => {
		ref.current?.close();
	};

	const { mutate, isPending, isError, error } = useDeleteQuestionMutation({
		qc,
		cb: onSuccess,
	});

	const onSubmit = () => {
		if (!question) return;
		mutate({ id: question.id });
	};

	return (
		<dialog ref={ref} id="my_modal_2" className="modal">
			<div className="modal-box">
				<h3 className="font-bold text-lg">Delete question</h3>
				<p>
					Are you sure you want to delete{" "}
					{question?.text || "the question"}
				</p>
				<ErrorAlert isError={isError} error={getErrorMessage(error)} />
				<div className="modal-action">
					<button
						type="button"
						className="btn btn-error"
						onClick={onSubmit}
						disabled={isPending}
					>
						Delete
					</button>
					<form method="dialog">
						{/* if there is a button in form, it will close the modal */}
						<button className="btn" disabled={isPending}>
							Close
						</button>
					</form>
				</div>
			</div>
		</dialog>
	);
};
