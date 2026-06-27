import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowLeft, FileText } from "lucide-react";

export const Route = createFileRoute("/terms")({
  head: () => ({
    meta: [
      { title: "Terms of use — linQ" },
      {
        name: "description",
        content: "Terms for using the linQ ride-sharing platform.",
      },
    ],
  }),
  component: TermsPage,
});

function TermsPage() {
  return (
    <main className="min-h-screen bg-background px-5 py-10 text-foreground">
      <article className="mx-auto max-w-3xl rounded-3xl border border-border bg-card p-7 lg:p-10">
        <Link
          to="/"
          className="inline-flex items-center gap-2 text-sm text-muted-foreground hover:text-foreground"
        >
          <ArrowLeft className="size-4" /> Back home
        </Link>
        <div className="mt-7 flex items-center gap-3">
          <FileText className="size-6 text-primary" />
          <h1 className="text-3xl font-bold">Terms of use</h1>
        </div>
        <p className="mt-2 text-sm text-muted-foreground">
          Last updated June 25, 2026
        </p>
        <div className="mt-8 space-y-4 text-sm leading-7 text-muted-foreground [&_h2]:pt-4 [&_h2]:text-lg [&_h2]:font-semibold [&_h2]:text-foreground">
          <p>
            Linq helps people discover potential ride partners. Users remain
            responsible for deciding whether to travel together and for
            following applicable laws.
          </p>
          <h2>Account responsibilities</h2>
          <p>
            Provide accurate information, keep your account secure, and use the
            platform respectfully. Do not misuse another person&apos;s identity
            or contact information.
          </p>
          <h2>Ride and safety responsibilities</h2>
          <p>
            Verify ride details before meeting, use public pickup points, and
            contact local emergency services when immediate help is required.
          </p>
          <h2>Plans and payments</h2>
          <p>
            Paid plans unlock the features shown at checkout for the stated
            period. Payment processing is provided by a third-party gateway and
            may be subject to its terms.
          </p>
          <h2>Service availability</h2>
          <p>
            Features may change as the platform develops. Linq may restrict
            accounts that create safety risks, abuse the service, or violate
            these terms.
          </p>
        </div>
      </article>
    </main>
  );
}
