import { LoginForm } from "~/components/pages/auth/login-form";
import { RegisterForm } from "~/components/pages/auth/register-form";
import type { Route } from "./+types/home";
import React from "react";
import { useNavigate } from "react-router";
import { useAuthStore } from "~/stores/auth";

export function meta({}: Route.MetaArgs) {
	return [
		{ title: "ReadWriteDS Quiz | Register / Login" },
		{ name: "description", content: "Login to your account" },
	];
}

export default function Auth() {
	const navigate = useNavigate();

	const isLoggedIn = useAuthStore((state) => state.isLoggedIn());

	React.useEffect(() => {
		if (isLoggedIn) {
			navigate("/", { replace: true });
		}
	}, [isLoggedIn, navigate]);

	return (
		<div className="tabs tabs-lift tabs-xl">
			<input
				type="radio"
				name="my_tabs_3"
				className="tab ml-auto"
				aria-label="Login"
				defaultChecked
			/>
			<div className="tab-content bg-base-100 border-base-300 p-6">
				<LoginForm />
			</div>

			<input
				type="radio"
				name="my_tabs_3"
				className="tab mr-auto"
				aria-label="Register"
			/>
			<div className="tab-content bg-base-100 border-base-300 p-6">
				<RegisterForm />
			</div>
		</div>
	);
}
