import { createFileRoute } from "@tanstack/react-router";
import { LegalPage } from "@/components/site/LegalPage";
import { business } from "@/lib/site-data";
import { pageHead } from "@/lib/seo";

const title = "Privacy Policy | J's Electrical Ltd";
const description =
  "How J's Electrical Ltd collects, uses and protects the personal information you provide when requesting a quote or contacting us about electrical work in Swindon.";

export const Route = createFileRoute("/privacy-policy")({
  head: () => pageHead({ title, description, path: "/privacy-policy" }),
  component: () => (
    <LegalPage title="Privacy Policy" updated="August 2026">
      <p>
        This policy explains how {business.name} ("we", "us") handles personal information
        collected through this website. We are the data controller for that information.
      </p>

      <h2>Information we collect</h2>
      <p>
        We only collect the details you choose to give us. When you submit the enquiry
        form, that is your name, phone number, email address, the service you selected and
        anything you write in the message field, together with the date and time of
        submission. If you call us, we hold the details you give us on the call.
      </p>

      <h2>How we use it</h2>
      <ul>
        <li>To respond to your enquiry and prepare a written quote.</li>
        <li>To carry out and certify any work you instruct us to do.</li>
        <li>To keep the records required of an NICEIC Approved Contractor.</li>
      </ul>
      <p>
        We do not sell your information, and we do not use it for marketing unless you ask
        us to.
      </p>

      <h2>Legal basis</h2>
      <p>
        We process enquiry details on the basis of your consent and our legitimate interest
        in replying to you. Where you go on to instruct us, we process your details to
        perform our contract with you and to meet our legal obligations.
      </p>

      <h2>Sharing</h2>
      <p>
        Enquiries submitted through this website are delivered by our form provider so the
        message reaches our inbox. We may share details with certification bodies where a
        notification or certificate is required. We do not share your information with
        anyone else.
      </p>

      <h2>Retention</h2>
      <p>
        Enquiries that do not lead to work are kept only as long as needed to deal with
        them. Records relating to completed installations are kept for as long as required
        for certification, warranty and tax purposes.
      </p>

      <h2>Your rights</h2>
      <p>
        You can ask us for a copy of the information we hold about you, ask us to correct
        it, or ask us to delete it. Contact us on{" "}
        <a href={business.phoneHref}>{business.phone}</a> and we will deal with the request.
        You also have the right to complain to the Information Commissioner's Office.
      </p>
    </LegalPage>
  ),
});
