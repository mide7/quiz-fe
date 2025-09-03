import React, { useState } from "react";
import { useNavigate } from "react-router";
import { QuizHeader } from "~/components/pages/quiz/header";
import { QuizOption } from "~/components/pages/quiz/option";
import { ErrorAlert } from "~/components/shared/error-alert";
import { InfoAlert } from "~/components/shared/info-alert";
import { useStartQuizQuery, useSubmitQuizMutation } from "~/hooks/query";
import { useQuizStore } from "~/stores/quiz";
import type { SubmitQuizAnswerRequest } from "~/types/requests";
import { getErrorMessage } from "~/utils/helpers";

export default function Quiz() {
	const navigate = useNavigate();
	const { data, isPending, isError, error } = useStartQuizQuery();
	const {
		mutate: submitQuiz,
		isPending: isSubmitting,
		isError: isSubmitError,
		error: submitError,
	} = useSubmitQuizMutation();
	const questions = data?.data ?? [];

	const {
		currentIndex,
		answers,
		next,
		prev,
		selectAnswer,
		reset,
		setStartTime,
		startTime,
		initializeAnswers,
	} = useQuizStore();

	const [elapsed, setElapsed] = useState(0);

	React.useEffect(() => {
		if (!startTime) setStartTime();
		const interval = setInterval(() => {
			if (startTime) {
				setElapsed(Math.floor((Date.now() - startTime) / 1000));
			}
		}, 1000);
		return () => {
			clearInterval(interval);
		};
	}, [startTime, setStartTime, setElapsed]);

	React.useEffect(() => {
		if (questions.length > 0 && answers.length === 0) {
			initializeAnswers(questions);
		}
	}, [questions, answers.length, initializeAnswers]);

	React.useEffect(() => {
		return () => reset();
	}, []);

	if (isPending) return <div>Loading...</div>;

	if (isError) {
		return (
			<div className="container mx-auto p-4 ">
				<ErrorAlert error={error.message} isError={true} />
			</div>
		);
	}

	if (questions.length <= 0) {
		return (
			<div className="container mx-auto p-4">
				<InfoAlert
					show={true}
					message="No questions found. Add a new question to get started."
				/>
			</div>
		);
	}

	const question = questions[currentIndex];
	const selected = answers.find((a) => a.question_id === question.id);

	const onSelect = (value: string) => {
		selectAnswer({ question_id: question.id, chosen_answer: value });
	};

	const onSubmit = () => {
		const payload: SubmitQuizAnswerRequest = {
			quiz_answers: answers,
			time_taken_in_seconds: elapsed,
		};

		submitQuiz(payload, {
			onSuccess: (res) => {
				reset();
				navigate("/result", { state: res.data });
			},
		});
	};

	return (
		<div className="max-w-2xl mx-auto p-6 space-y-6">
			{/* Number of questions and timer */}
			<QuizHeader
				number_of_questions={questions.length}
				time_taken_in_seconds={elapsed}
				currentIndex={currentIndex}
			/>

			{isSubmitError && (
				<ErrorAlert
					error={getErrorMessage(submitError)}
					isError={true}
				/>
			)}

			{/* Question */}
			<div>
				<h2 className="text-lg font-medium">{question.text}</h2>
				<div className="mt-4 space-y-2">
					{question.options!.map((opt: string) => (
						<QuizOption
							key={opt}
							opt={opt}
							name={`q-${question.id}`}
							checked={selected?.chosen_answer === opt}
							onSelect={onSelect}
						/>
					))}
				</div>
			</div>

			{/* Controls */}
			<div className="flex justify-between mt-6">
				<button
					onClick={prev}
					disabled={currentIndex === 0}
					className="btn btn-soft btn-primary"
				>
					Previous
				</button>
				{currentIndex === questions.length - 1 ? (
					<button
						onClick={onSubmit}
						className="btn btn-primary"
						disabled={isSubmitting || answers.length <= 0}
					>
						Submit
					</button>
				) : (
					<button
						disabled={!selected?.chosen_answer}
						onClick={() => next(questions.length)}
						className="btn btn-primary"
					>
						Next
					</button>
				)}
			</div>
		</div>
	);
}
