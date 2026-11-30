import { type RouteConfig, index, route } from "@react-router/dev/routes";

export default [
  index("routes/Home.tsx"),
  route("/101", "courses/101/IntroHome.tsx"),
  route("*?", "routes/catchall.tsx"),
] satisfies RouteConfig;
