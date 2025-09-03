// src/layouts/Dashboard.tsx
import { Outlet, Navigate } from "react-router";
import { Navbar } from "../shared/navbar";
import { useAuthStore } from "~/stores/auth";

export default function Dashboard() {
	const isLoggedIn = useAuthStore((s) => s.isLoggedIn());

	// If not logged in, redirect to login page
	if (!isLoggedIn) {
		return <Navigate to="/auth" replace />;
	}

	return (
		<>
			<Navbar />
			<Outlet />
		</>
	);
}
