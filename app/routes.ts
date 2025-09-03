import {
	type RouteConfig,
	index,
	layout,
	route,
} from "@react-router/dev/routes";

export default [
	layout("components/layouts/auth.tsx", [route("auth", "routes/auth.tsx")]),
	layout("components/layouts/dashboard.tsx", [
		index("routes/home.tsx"),
		route("quiz", "routes/quiz.tsx"),
		route("result", "routes/result.tsx"),
	]),
] satisfies RouteConfig;
