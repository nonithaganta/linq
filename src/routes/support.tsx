import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowLeft, LifeBuoy, Mail, ShieldAlert } from "lucide-react";

export const Route = createFileRoute("/support")({
  head: () => ({
    meta: [
      { title: "Support — linQ" },
      {
        name: "description",
        content: "Get account, payment, ride, and safety support from linQ.",
      },
    ],
  }),
  component: SupportPage,
});

function SupportPage() {
  return (
    <main className="min-h-screen bg-background px-5 py-10 text-foreground">
      <section className="mx-auto max-w-3xl rounded-3xl border border-border bg-card p-7 lg:p-10">
        <Link
          to="/"
          className="inline-flex items-center gap-2 text-sm text-muted-foreground hover:text-foreground"
        >
          <ArrowLeft className="size-4" /> Back home
        </Link>
        <div className="mt-7 flex items-center gap-3">
          <LifeBuoy className="size-7 text-primary" />
          <div>
            <h1 className="text-3xl font-bold">How can we help?</h1>
            <p className="mt-1 text-sm text-muted-foreground">
              Get help with your account, rides, or payments.
            </p>
          </div>
        </div>
        <div className="mt-8 grid gap-4 sm:grid-cols-2">
          <a
            href="mailto:hello@linq.app?subject=Linq%20support%20request"
            className="rounded-2xl border border-border bg-background p-5 transition hover:border-primary"
          >
            <Mail className="size-5 text-primary" />
            <h2 className="mt-3 font-semibold">Email support</h2>
            <p className="mt-1 text-sm text-muted-foreground">hello@linq.app</p>
          </a>
          <Link
            to="/safety"
            className="rounded-2xl border border-border bg-background p-5 transition hover:border-primary"
          >
            <ShieldAlert className="size-5 text-primary" />
            <h2 className="mt-3 font-semibold">Safety center</h2>
            <p className="mt-1 text-sm text-muted-foreground">
              Manage your trusted contact or access emergency calling.
            </p>
          </Link>
        </div>
        <p className="mt-7 rounded-2xl bg-destructive/10 p-4 text-sm text-destructive">
          If you are in immediate danger in India, call 112. Email support is
          not an emergency service.
        </p>
      </section>
    </main>
  );
}
