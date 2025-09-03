import { Link } from "react-router";
import { useAuthStore } from "~/stores/auth";
import { useQuizStore } from "~/stores/quiz";

export const Navbar: React.FC = () => {
	const { isLoggedIn, logout } = useAuthStore((state) => state);
	const { reset } = useQuizStore((state) => state);

	return (
		<div className="navbar bg-primary/50 shadow-sm">
			<div className="flex-1 flex w-full items-center justify-between 2xl:container 2xl:mx-auto">
				<div className="flex-1">
					<Link to={"/"} className="btn btn-ghost text-xl">
						ReadWriteDS
					</Link>
				</div>

				{isLoggedIn() && (
					<div className="flex gap-2">
						<div className="dropdown dropdown-end">
							<div
								tabIndex={0}
								role="button"
								className="btn btn-ghost btn-circle avatar"
							>
								<div className="w-10 rounded-full">
									<img
										alt="Tailwind CSS Navbar component"
										src="https://img.daisyui.com/images/stock/photo-1534528741775-53994a69daeb.webp"
									/>
								</div>
							</div>
							<ul
								tabIndex={0}
								className="menu menu-sm dropdown-content bg-base-100 rounded-box z-1 mt-3 w-52 p-2 shadow"
							>
								<li>
									<a
										onClick={() => {
											reset();
											logout();
										}}
									>
										Logout
									</a>
								</li>
							</ul>
						</div>
					</div>
				)}
			</div>
		</div>
	);
};
