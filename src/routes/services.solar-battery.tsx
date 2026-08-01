import { createFileRoute, redirect } from "@tanstack/react-router";

/** Short URL alias — redirects to the canonical service page. */
export const Route = createFileRoute("/services/solar-battery")({
  beforeLoad: () => {
    throw redirect({ to: "/services/solar-battery-storage", statusCode: 301 });
  },
});
