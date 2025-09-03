import React from "react";
import { useQuizStore } from "~/stores/quiz";

type Props = {
	number_of_questions: number;
	time_taken_in_seconds: number;
	currentIndex: number;
};

export const QuizHeader: React.FC<Props> = ({
	number_of_questions,
	time_taken_in_seconds,
	currentIndex,
}) => {
	return (
		<div className="flex justify-between items-center">
			<span className="font-semibold">
				Question {currentIndex + 1} of {number_of_questions}
			</span>
			<span className="text-sm text-gray-600">
				⏱{" "}
				{String(Math.floor(time_taken_in_seconds / 60)).padStart(
					2,
					"0"
				)}
				:{String(time_taken_in_seconds % 60).padStart(2, "0")}
			</span>
		</div>
	);
};
