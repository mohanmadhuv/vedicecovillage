import { type RouteConfig, index, route } from "@react-router/dev/routes";

export default [
  index("routes/home.tsx"),
  route("volunteering", "routes/volunteering.tsx"),
  route("visit", "routes/visit.tsx"),
  route("join-donate", "routes/join-donate.tsx"),
] satisfies RouteConfig;
