import { createFileRoute, redirect } from "@tanstack/react-router";

/** Short URL alias — redirects to the canonical service page. */
export const Route = createFileRoute("/services/electrical")({
  beforeLoad: () => {
    throw redirect({ to: "/services/electrical-services", statusCode: 301 });
  },
});
