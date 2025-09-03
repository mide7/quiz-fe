import React from "react";
import type { Route } from "./+types/home";
import { AddQuestionModal } from "~/components/shared/add-question-modal";
import { DeleteQuestionModal } from "~/components/shared/delete-question-modal";
import { QuestionCard } from "~/components/shared/question";
import { useGetQuestionsQuery } from "~/hooks/query";
import type { Question } from "~/types";
import { Link } from "react-router";
import { ErrorAlert } from "~/components/shared/error-alert";
import { InfoAlert } from "~/components/shared/info-alert";
import { getErrorMessage } from "~/utils/helpers";

export function meta({}: Route.MetaArgs) {
	return [
		{ title: "ReadWriteDS Quiz | Home" },
		{ name: "description", content: "Welcome to ReadWriteDS Quiz" },
	];
}

export default function Home() {
	const { data, isPending, isError, error } = useGetQuestionsQuery({
		fetch_all: true,
	});

	const deleteQuestionModalRef = React.useRef<HTMLDialogElement>(null);
	const [currentQ, setCurrentQ] = React.useState<Omit<
		Question,
		"answer"
	> | null>(null);

	const onDelete = (q: Omit<Question, "answer">) => {
		setCurrentQ(q);
		deleteQuestionModalRef.current?.showModal();
	};

	return (
		<div className="xl:container mx-auto p-4 sm:p-6">
			<div className="flex justify-between items-center">
				<h1 className="text-2xl">Questions</h1>
				<div className="flex gap-4">
					<AddQuestionModal />
					<Link to="/quiz" className="btn btn-info">
						Start Quiz
					</Link>
				</div>
			</div>
			<>
				{isPending ? (
					<div>Loading...</div>
				) : isError ? (
					<div className="mt-4">
						<ErrorAlert
							error={getErrorMessage(error)}
							isError={true}
						/>
					</div>
				) : data?.data.length <= 0 ? (
					<div className="mt-4">
						<InfoAlert
							show={true}
							message="No questions found. Add a new question to get started."
						/>
					</div>
				) : (
					<div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mt-6">
						{data?.data.map((q, i) => (
							<QuestionCard
								key={i}
								question={q}
								onDelete={onDelete}
							/>
						))}
					</div>
				)}
			</>
			<br />
			<DeleteQuestionModal
				question={currentQ}
				ref={deleteQuestionModalRef}
			/>{" "}
		</div>
	);
}
