import React from "react";
import type { Question } from "~/types";

type Props = {
	question: Omit<Question, "answer">;
	onDelete?: (q: Omit<Question, "answer">) => void;
};

export const QuestionCard: React.FC<Props> = ({ question, onDelete }) => {
	return (
		<div className="card w-full  bg-base-100 card-xs shadow-sm">
			<div className="card-body">
				<h2 className="card-title">{question.text}</h2>
				<ul className="list-disc list-inside">
					{question.options?.map((option, i) => (
						<li key={i}>{option}</li>
					))}
				</ul>
				{onDelete && (
					<div className="justify-end card-actions">
						<button
							className="btn btn-error"
							onClick={() => onDelete(question)}
						>
							Delete
						</button>
					</div>
				)}
			</div>
		</div>
	);
};
