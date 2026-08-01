import { createFileRoute } from "@tanstack/react-router";
import { LegalPage } from "@/components/site/LegalPage";
import { business } from "@/lib/site-data";
import { pageHead } from "@/lib/seo";

const title = "Terms & Conditions | J's Electrical Ltd";
const description =
  "The terms on which J's Electrical Ltd provides quotes, electrical installation, inspection and testing work across Swindon and Wiltshire.";

export const Route = createFileRoute("/terms-and-conditions")({
  head: () => pageHead({ title, description, path: "/terms-and-conditions" }),
  component: () => (
    <LegalPage title="Terms & Conditions" updated="August 2026">
      <p>
        These terms apply to use of this website and to work carried out by {business.name}{" "}
        across Swindon and Wiltshire.
      </p>

      <h2>Using this website</h2>
      <p>
        The content here is provided for information. Service descriptions, project images
        and review extracts describe past work and are not an offer or a guarantee of a
        particular price or outcome for your property.
      </p>

      <h2>Quotes</h2>
      <p>
        We quote in writing after looking at the installation — quoted, not estimated. The
        written quote sets out the work covered and the price for it. Work outside that
        scope is quoted separately before it is carried out.
      </p>

      <h2>Our work</h2>
      <p>
        All work is carried out to BS 7671 by an NICEIC Approved Contractor and the relevant
        certification is issued on completion. Where an installation requires notification
        or third-party certification, that is arranged as part of the job.
      </p>

      <h2>Access and site conditions</h2>
      <p>
        You agree to give us reasonable access to the property at the arranged time. If
        access is not available, or pre-existing conditions are found that prevent safe
        work, we will explain the position and re-quote if necessary before continuing.
      </p>

      <h2>Enquiries</h2>
      <p>
        Enquiries sent through this website are handled as described in our Privacy Policy.
        Submitting an enquiry does not create a contract; a contract is formed when you
        accept a written quote.
      </p>

      <h2>Contact</h2>
      <p>
        Questions about these terms? Call{" "}
        <a href={business.phoneHref}>{business.phone}</a>.
      </p>
    </LegalPage>
  ),
});
