import { Link, Navigate, useLocation } from "react-router";

export default function Results() {
	const location = useLocation();

	const locationsState = location.state as {
		total_score: number;
		correct_answers_count: number;
		time_taken_in_seconds: number;
	} | null;

	// Convert seconds to minutes:seconds
	const formatTime = (secs: number) => {
		const minutes = Math.floor(secs / 60);
		const seconds = secs % 60;
		return `${minutes}m ${seconds}s`;
	};

	if (!locationsState) return <Navigate to="/" replace />;

	const { total_score, correct_answers_count, time_taken_in_seconds } =
		locationsState;

	return (
		<div className="flex items-center justify-center min-h-screen bg-base-200">
			<div className="card bg-base-100 shadow-xl">
				<div className="card-body text-center">
					<h2 className="card-title text-2xl justify-center">
						Quiz Results
					</h2>

					<div className="stats shadow mt-4">
						<div className="stat">
							<div className="stat-title">Total Score</div>
							<div className="stat-value text-primary">
								{correct_answers_count}/{total_score}
							</div>
						</div>

						<div className="stat">
							<div className="stat-title">Score Percentage</div>
							<div className="stat-value text-success">
								{(correct_answers_count / total_score) * 100}%
							</div>
						</div>

						<div className="stat">
							<div className="stat-title">Time Taken</div>
							<div className="stat-value text-secondary">
								{formatTime(time_taken_in_seconds)}
							</div>
						</div>
					</div>

					<div className="card-actions justify-center mt-6">
						<Link to={"/quiz"} replace className="btn btn-primary">
							Try Again
						</Link>
						<Link to={"/"} replace className="btn btn-secondary">
							Go Home
						</Link>
					</div>
				</div>
			</div>
		</div>
	);
}
