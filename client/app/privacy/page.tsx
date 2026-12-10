import Link from "next/link";

import {
  LEGAL_CONTACT_EMAIL,
  LEGAL_OPERATOR,
  LegalPage,
  type LegalSection,
} from "@/components/legal/LegalPage";

export const metadata = {
  alternates: { canonical: "/privacy" },
  title: "Privacy Policy",
  description:
    "What personal data Pedagogy collects, why, who can see it, and how to have it corrected or deleted.",
};

/*
 * Every statement here describes what the code actually does. If a
 * feature changes what is stored or who can see it, update this page
 * in the same change.
 */
const sections: LegalSection[] = [
  {
    id: "who",
    title: "Who we are",
    body: (
      <p>
        Pedagogy is an event-management website for colleges, built and run
        by {LEGAL_OPERATOR}, an independent student developer. It is
        currently offered as a free pilot. &ldquo;We&rdquo; and
        &ldquo;us&rdquo; on this page mean {LEGAL_OPERATOR}. You can reach
        us at{" "}
        <a href={`mailto:${LEGAL_CONTACT_EMAIL}`}>{LEGAL_CONTACT_EMAIL}</a>.
      </p>
    ),
  },
  {
    id: "collect",
    title: "What we collect",
    body: (
      <>
        <p>
          <strong>Account details you give us:</strong> your name, email
          address, password, and — if you choose to add them — your
          department, academic year and a link to a profile photo.
        </p>
        <p>
          <strong>Activity created by using Pedagogy:</strong> the events
          you register for, your registration code (shown as your QR pass),
          attendance check-ins, team membership, results, certificates
          issued to you, and notifications sent to you. If you judge an
          event, the scores and remarks you submit. If you organise an
          event, the event details you enter.
        </p>
        <p>
          <strong>Technical data:</strong> your IP address is used briefly
          to limit repeated login attempts, and our hosting providers keep
          standard server logs.
        </p>
        <p>
          We do not collect payment details, government ID numbers,
          location, or contacts, and we do not use advertising or analytics
          trackers.
        </p>
      </>
    ),
  },
  {
    id: "use",
    title: "How we use it",
    body: (
      <ul>
        <li>To create and secure your account and keep you signed in.</li>
        <li>
          To run events: registration, QR check-in, teams, judging, results
          and certificates.
        </li>
        <li>
          To send you in-app notifications about events you are part of.
        </li>
        <li>
          To let anyone verify a certificate using the code printed on it.
        </li>
        <li>To prevent abuse, such as password-guessing.</li>
      </ul>
    ),
  },
  {
    id: "visible",
    title: "Who can see your data",
    body: (
      <>
        <p>Access depends on role and on your relationship to an event:</p>
        <ul>
          <li>
            <strong>You</strong> can see and edit your own profile, and see
            your registrations, passes, certificates and notifications.
          </li>
          <li>
            <strong>Faculty organising an event</strong> can see the name,
            email, department, year and attendance of people registered for
            that event, and its teams and results.
          </li>
          <li>
            <strong>Volunteers and judges</strong> see only the events they
            are assigned to — volunteers the participant list for check-in,
            judges the entries they score.
          </li>
          <li>
            <strong>Administrators</strong> of your institution can see all
            accounts and events in order to manage the platform.
          </li>
          <li>
            <strong>Anyone with a certificate code</strong> can see the name
            and department on that certificate, the event, the position
            (if any) and the date it was issued. This is how certificates
            are verified.
          </li>
          <li>
            <strong>Published events</strong> — title, description, date,
            venue and the organiser&rsquo;s name and department — are public.
          </li>
        </ul>
        <p>We do not sell or rent personal data to anyone.</p>
      </>
    ),
  },
  {
    id: "providers",
    title: "Where it is stored",
    body: (
      <>
        <p>
          Pedagogy runs on third-party infrastructure, which processes data
          on our behalf:
        </p>
        <ul>
          <li>
            <strong>Supabase</strong> — the database where accounts and
            event data are stored.
          </li>
          <li>
            <strong>Render</strong> — hosts the application server.
          </li>
          <li>
            <strong>Vercel</strong> — hosts the website.
          </li>
        </ul>
        <p>
          These providers may store or process data on servers outside
          India. All traffic between your browser and Pedagogy is encrypted
          with HTTPS.
        </p>
      </>
    ),
  },
  {
    id: "security",
    title: "How we protect it",
    body: (
      <ul>
        <li>
          Passwords are stored only as salted bcrypt hashes — nobody,
          including us, can read your password.
        </li>
        <li>
          Your session is kept in a secure, HTTP-only cookie that scripts
          on the page cannot read.
        </li>
        <li>
          Every request is checked against your role and your relationship
          to the event involved.
        </li>
        <li>Login attempts are rate-limited.</li>
      </ul>
    ),
  },
  {
    id: "cookies",
    title: "Cookies and local storage",
    body: (
      <>
        <p>
          We use one cookie, <strong>token</strong>, which keeps you signed
          in. It is strictly necessary, lasts up to 7 days, and is removed
          when you log out.
        </p>
        <p>
          Your browser also remembers your light/dark theme choice, that
          you have seen this cookie notice, and a short-lived flag used
          during sign-in. Neither contains personal
          data. We use no advertising or tracking cookies.
        </p>
      </>
    ),
  },
  {
    id: "retention",
    title: "How long we keep it",
    body: (
      <p>
        We keep your account and event records for as long as your account
        exists, so your certificates stay verifiable. When the pilot ends,
        or if you ask us to delete your account, we delete your personal
        data within 30 days. Certificates already issued to you will then
        no longer verify.
      </p>
    ),
  },
  {
    id: "rights",
    title: "Your rights",
    body: (
      <>
        <p>
          Under India&rsquo;s Digital Personal Data Protection Act, 2023,
          you can ask us to:
        </p>
        <ul>
          <li>tell you what personal data we hold about you;</li>
          <li>correct or complete it;</li>
          <li>delete it;</li>
          <li>nominate someone to exercise these rights on your behalf.</li>
        </ul>
        <p>
          You can update your name, department, year and photo yourself on
          your profile page. For anything else, email{" "}
          <a href={`mailto:${LEGAL_CONTACT_EMAIL}`}>{LEGAL_CONTACT_EMAIL}</a>{" "}
          from the address on your account. We will reply within 30 days.
          If you are not satisfied with our response, you may complain to
          the Data Protection Board of India.
        </p>
      </>
    ),
  },
  {
    id: "children",
    title: "Users under 18",
    body: (
      <p>
        Pedagogy is meant for college students and staff. If you are under
        18, please use it only with the consent of a parent or guardian, as
        arranged through your institution.
      </p>
    ),
  },
  {
    id: "changes",
    title: "Changes to this policy",
    body: (
      <p>
        If we change how we handle personal data, we will update this page
        and the date at the top. Significant changes will also be announced
        on the website.
      </p>
    ),
  },
];

export default function PrivacyPolicyPage() {
  return (
    <LegalPage
      title="Privacy Policy"
      intro={
        <p>
          This policy explains what personal data Pedagogy collects when you
          use it, why, who can see it, and how you can have it corrected or
          deleted. By using Pedagogy you also agree to our{" "}
          <Link href="/terms">Terms of Use</Link>.
        </p>
      }
      sections={sections}
      otherPage={{ href: "/terms", label: "Terms of Use" }}
    />
  );
}
