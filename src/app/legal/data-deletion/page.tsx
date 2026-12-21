import type { Metadata } from "next";
import { LegalLayout, LegalSection } from "@/components/LegalLayout";
import { site } from "@/lib/site";

export const metadata: Metadata = {
  title: "Data Deletion",
  description: `How to delete your data from ${site.legalName} services, including Lume and WhatsApp.`,
};

const link = "text-accent underline underline-offset-4 hover:text-accent-hover";

export default function DataDeletionPage() {
  return (
    <LegalLayout
      title="Data Deletion"
      intro={`How to ask ${site.legalName} to delete your data, including data from Lume and its WhatsApp connection.`}
      effectiveDate="21 December 2026"
    >
      <LegalSection title="Salon clients (WhatsApp reminders)">
        <ul className="list-disc space-y-1 pl-6">
          <li>
            To stop reminders, reply <strong>BAJA</strong> or{" "}
            <strong>STOP</strong> to any reminder message.
          </li>
          <li>
            To delete your data, ask your salon, or email us (below) with your
            phone number and the salon&apos;s name. We will delete your name,
            phone number and message history from Lume.
          </li>
        </ul>
      </LegalSection>

      <LegalSection title="Salons using Lume">
        <ul className="list-disc space-y-1 pl-6">
          <li>
            To disconnect WhatsApp, remove the Lume app in Meta Business Suite
            (Settings → Business apps) or in Lume&apos;s settings. We then
            delete the stored WhatsApp access token and account IDs.
          </li>
          <li>
            To delete your whole Lume account and all its data, email us from
            the account&apos;s email address.
          </li>
        </ul>
      </LegalSection>

      <LegalSection title="How to request deletion">
        <p>
          Email{" "}
          <a href={`mailto:${site.email.admin}?subject=Data%20deletion%20request`} className={link}>
            {site.email.admin}
          </a>{" "}
          with the subject &ldquo;Data deletion request&rdquo;. We confirm
          within 7 days and complete deletion within 30 days. Backups are
          overwritten within a further 30 days. We may keep records that the
          law requires (for example, invoices).
        </p>
      </LegalSection>

      <LegalSection title="More information">
        <p>
          See our{" "}
          <a href="/legal/privacy" className={link}>
            Privacy Policy
          </a>
          .
        </p>
      </LegalSection>
    </LegalLayout>
  );
}
