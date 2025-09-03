import React from "react";

type Props = {
	opt: string;
	onSelect: (value: string) => void;
	name: string;
	checked: boolean;
};

export const QuizOption: React.FC<Props> = ({
	opt,
	onSelect,
	name,
	checked,
}) => {
	return (
		<label className="flex items-center space-x-2 border rounded-lg p-2 cursor-pointer hover:bg-primary/30">
			<input
				type="radio"
				name={name}
				value={opt}
				checked={checked}
				onChange={() => onSelect(opt)}
			/>
			<span>{opt}</span>
		</label>
	);
};
