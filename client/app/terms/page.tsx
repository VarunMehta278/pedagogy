import Link from "next/link";

import {
  LEGAL_CONTACT_EMAIL,
  LEGAL_OPERATOR,
  LegalPage,
  type LegalSection,
} from "@/components/legal/LegalPage";

export const metadata = {
  alternates: { canonical: "/terms" },
  title: "Terms of Use",
  description: "The rules for using Pedagogy during its pilot.",
};

const sections: LegalSection[] = [
  {
    id: "about",
    title: "About Pedagogy",
    body: (
      <p>
        Pedagogy is an event-management website for colleges, built and run
        by {LEGAL_OPERATOR}. It is currently offered free of charge as a
        <strong> pilot</strong>: it is still being developed, and features
        may change, be added or be removed.
      </p>
    ),
  },
  {
    id: "accounts",
    title: "Your account",
    body: (
      <ul>
        <li>
          Students create their own accounts. Faculty, administrator and
          judge accounts are created by an administrator of your
          institution.
        </li>
        <li>
          Give accurate details — your name appears on registrations and
          certificates.
        </li>
        <li>
          Keep your password private. You are responsible for activity on
          your account. If you received a temporary password, change it
          after your first login.
        </li>
        <li>
          Tell us straight away at{" "}
          <a href={`mailto:${LEGAL_CONTACT_EMAIL}`}>{LEGAL_CONTACT_EMAIL}</a>{" "}
          if you think someone else has used your account.
        </li>
      </ul>
    ),
  },
  {
    id: "acceptable-use",
    title: "Acceptable use",
    body: (
      <>
        <p>When using Pedagogy, you agree not to:</p>
        <ul>
          <li>
            register, check in or obtain a certificate for someone else, or
            share your QR pass so another person can use it;
          </li>
          <li>
            create false certificates, or claim a certificate that was not
            issued to you;
          </li>
          <li>
            access, or try to access, accounts, events or data you have not
            been given access to;
          </li>
          <li>
            attack, overload, scan or reverse-engineer the service, or try to
            get around its security or rate limits;
          </li>
          <li>
            post content in events, announcements or remarks that is
            unlawful, abusive, discriminatory or infringes others&rsquo;
            rights.
          </li>
        </ul>
      </>
    ),
  },
  {
    id: "organisers",
    title: "Event organisers",
    body: (
      <p>
        Faculty and administrators are responsible for the accuracy of the
        events, results and certificates they publish, and for using
        participants&rsquo; data only to run their events. Event rules,
        eligibility and prizes are set by the organiser and your
        institution, not by Pedagogy.
      </p>
    ),
  },
  {
    id: "certificates",
    title: "Certificates",
    body: (
      <p>
        Certificates are issued by event organisers through Pedagogy. Each
        carries a code that anyone can verify on this website. A
        certificate confirms that the organiser issued it through Pedagogy;
        it is not an academic credential from Pedagogy itself.
      </p>
    ),
  },
  {
    id: "privacy",
    title: "Privacy",
    body: (
      <p>
        How we handle personal data is described in our{" "}
        <Link href="/privacy">Privacy Policy</Link>, which forms part of
        these terms.
      </p>
    ),
  },
  {
    id: "availability",
    title: "Availability and warranty",
    body: (
      <p>
        Because Pedagogy is a free pilot, it is provided &ldquo;as is&rdquo;.
        We work to keep it running and secure, but we do not guarantee that
        it will always be available, error-free, or that data will never be
        lost. Please keep your own record of anything important — for
        example, download your certificates.
      </p>
    ),
  },
  {
    id: "liability",
    title: "Limitation of liability",
    body: (
      <p>
        To the extent permitted by law, {LEGAL_OPERATOR} is not liable for
        indirect or consequential loss arising from use of, or inability to
        use, Pedagogy — including missed events, lost data, or decisions
        made using information on the platform.
      </p>
    ),
  },
  {
    id: "termination",
    title: "Suspension and closing accounts",
    body: (
      <p>
        You can ask us to close your account at any time. We, or your
        institution&rsquo;s administrators, may suspend or remove an account
        that breaks these terms. We may end the pilot at any time; if we do,
        we will give notice on the website and handle your data as described
        in the Privacy Policy.
      </p>
    ),
  },
  {
    id: "changes",
    title: "Changes to these terms",
    body: (
      <p>
        We may update these terms as Pedagogy develops. We will change the
        date at the top of this page, and announce significant changes on
        the website. Continuing to use Pedagogy after a change means you
        accept the updated terms.
      </p>
    ),
  },
  {
    id: "law",
    title: "Governing law",
    body: (
      <p>
        These terms are governed by the laws of India. Any dispute will be
        subject to the courts at Ahmedabad, Gujarat.
      </p>
    ),
  },
];

export default function TermsPage() {
  return (
    <LegalPage
      title="Terms of Use"
      intro={
        <p>
          These terms apply to everyone who uses Pedagogy — students,
          faculty, volunteers, judges and administrators. By creating an
          account or using the website, you agree to them.
        </p>
      }
      sections={sections}
      otherPage={{ href: "/privacy", label: "Privacy Policy" }}
    />
  );
}
