import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowLeft, ShieldCheck } from "lucide-react";

export const Route = createFileRoute("/privacy")({
  head: () => ({
    meta: [
      { title: "Privacy policy — linQ" },
      {
        name: "description",
        content: "How linQ collects, uses, and protects account and ride data.",
      },
    ],
  }),
  component: PrivacyPage,
});

function PrivacyPage() {
  return (
    <PolicyPage
      title="Privacy policy"
      icon={<ShieldCheck className="size-6" />}
    >
      <p>
        Linq uses the information you provide to create your account, match ride
        routes, support safety features, process payments, and operate the
        service.
      </p>
      <h2>Information we use</h2>
      <p>
        This may include profile details, contact information, ride locations
        and schedules, emergency-contact details, payment status, and service
        activity.
      </p>
      <h2>Sharing and safety</h2>
      <p>
        We only expose information needed for ride matching and accepted
        connections. Payment-card details are handled by the payment provider
        and are not stored by Linq.
      </p>
      <h2>Your choices</h2>
      <p>
        You can update your profile and emergency contact from the app. For
        access, correction, or deletion requests, contact support.
      </p>
    </PolicyPage>
  );
}

function PolicyPage({
  title,
  icon,
  children,
}: {
  title: string;
  icon: React.ReactNode;
  children: React.ReactNode;
}) {
  return (
    <main className="min-h-screen bg-background px-5 py-10 text-foreground">
      <article className="mx-auto max-w-3xl rounded-3xl border border-border bg-card p-7 lg:p-10">
        <Link
          to="/"
          className="inline-flex items-center gap-2 text-sm text-muted-foreground hover:text-foreground"
        >
          <ArrowLeft className="size-4" /> Back home
        </Link>
        <div className="mt-7 flex items-center gap-3 text-primary">
          {icon}
          <h1 className="text-3xl font-bold text-foreground">{title}</h1>
        </div>
        <p className="mt-2 text-sm text-muted-foreground">
          Last updated June 25, 2026
        </p>
        <div className="mt-8 space-y-4 text-sm leading-7 text-muted-foreground [&_h2]:pt-4 [&_h2]:text-lg [&_h2]:font-semibold [&_h2]:text-foreground">
          {children}
        </div>
      </article>
    </main>
  );
}
