import { createFileRoute, redirect } from "@tanstack/react-router";

/** Short URL alias — redirects to the canonical service page. */
export const Route = createFileRoute("/services/inspection-testing")({
  beforeLoad: () => {
    throw redirect({ to: "/services/inspection-testing-eicr", statusCode: 301 });
  },
});
