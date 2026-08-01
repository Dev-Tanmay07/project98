import { createFileRoute } from "@tanstack/react-router";
import { LegalPage } from "@/components/site/LegalPage";
import { business } from "@/lib/site-data";
import { pageHead } from "@/lib/seo";

const title = "Cookie Policy | J's Electrical Ltd";
const description =
  "How this website uses cookies and similar technologies, including the embedded map, and how you can control them in your browser.";

export const Route = createFileRoute("/cookie-policy")({
  head: () => pageHead({ title, description, path: "/cookie-policy" }),
  component: () => (
    <LegalPage title="Cookie Policy" updated="August 2026">
      <p>
        Cookies are small files a website may store on your device. This page explains what
        is used on the {business.name} website.
      </p>

      <h2>What we use</h2>
      <p>
        This site does not use advertising or tracking cookies. Nothing is stored on your
        device to profile you or follow you across other websites.
      </p>

      <h2>Third-party content</h2>
      <p>
        Our contact page embeds a Google map so you can see the area we cover. Google may
        set cookies when that map loads, under its own policies. Links to Checkatrade and to
        certification bodies take you to third-party sites which have their own cookie
        policies.
      </p>

      <h2>Managing cookies</h2>
      <p>
        Every major browser lets you block or delete cookies in its settings. Blocking
        third-party cookies may stop the embedded map from displaying, but the rest of the
        site will continue to work normally.
      </p>

      <h2>Questions</h2>
      <p>
        If anything here is unclear, call us on{" "}
        <a href={business.phoneHref}>{business.phone}</a> and we will explain it.
      </p>
    </LegalPage>
  ),
});
