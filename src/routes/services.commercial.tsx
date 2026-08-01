import { createFileRoute, redirect } from "@tanstack/react-router";

/** Short URL alias — redirects to the canonical service page. */
export const Route = createFileRoute("/services/commercial")({
  beforeLoad: () => {
    throw redirect({ to: "/services/commercial-electrical", statusCode: 301 });
  },
});
