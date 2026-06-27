import { createFileRoute, Link } from "@tanstack/react-router";
import { BottomNav } from "@/components/bottom-nav";
import {
  ArrowLeft,
  ShieldCheck,
  Phone,
  Siren,
  BadgeCheck,
  UserPlus,
  AlertTriangle,
  X,
  LoaderCircle,
} from "lucide-react";
import { useState } from "react";
import { useProfile } from "@/hooks/use-profile";
import { toast } from "sonner";

export const Route = createFileRoute("/safety")({
  head: () => ({
    meta: [
      { title: "Safety & verification — linQ" },
      {
        name: "description",
        content: "Safety tips, ID verification, SOS and emergency contacts.",
      },
    ],
  }),
  component: SafetyPage,
});

function SafetyPage() {
  const [sosOpen, setSosOpen] = useState(false);
  const [contactOpen, setContactOpen] = useState(false);
  const { profile, updateProfile, isUpdating } = useProfile();
  const [contactName, setContactName] = useState("");
  const [contactPhone, setContactPhone] = useState("");

  const tips = [
    "Always verify the rider's profile and ratings before meeting.",
    "Share your live trip with a trusted contact.",
    "Meet in well-lit, public pickup spots.",
    "Never share OTPs, banking details, or ID copies in chat.",
    "Trust your instincts — cancel if something feels off.",
  ];

  const contact =
    profile?.emergency_name && profile?.emergency_phone
      ? { name: profile.emergency_name, phone: profile.emergency_phone }
      : null;

  const openContactForm = () => {
    setContactName(profile?.emergency_name ?? "");
    setContactPhone(profile?.emergency_phone ?? "");
    setContactOpen(true);
  };

  const saveContact = async () => {
    const name = contactName.trim();
    const phone = contactPhone.replace(/[^\d+]/g, "");

    if (!name || phone.replace(/\D/g, "").length < 10) {
      toast.error("Enter a contact name and a valid phone number.");
      return;
    }

    try {
      await updateProfile({ emergency_name: name, emergency_phone: phone });
      toast.success("Emergency contact saved.");
      setContactOpen(false);
    } catch {
      toast.error("Could not save the emergency contact. Please try again.");
    }
  };

  return (
    <main className="min-h-screen bg-background text-foreground">
      <div className="mx-auto max-w-5xl px-5 pt-6 pb-32 lg:px-8 lg:pt-10">
        <Link
          to="/profile"
          className="mb-4 inline-flex items-center gap-1.5 text-sm text-muted-foreground hover:text-foreground"
        >
          <ArrowLeft className="size-4" /> Back to profile
        </Link>

        <header className="mb-6 flex items-center justify-between gap-3">
          <div className="flex items-center gap-3">
            <span className="flex size-12 items-center justify-center rounded-2xl bg-primary/10 text-primary">
              <ShieldCheck className="size-6" />
            </span>
            <div>
              <h1 className="text-3xl font-bold tracking-tight lg:text-4xl">
                Safety & verification
              </h1>
              <p className="mt-1 text-sm text-muted-foreground">
                Stay safe on every ride.
              </p>
            </div>
          </div>
          <button
            onClick={() => setSosOpen(true)}
            className="inline-flex items-center gap-2 rounded-full bg-destructive px-5 py-2.5 text-sm font-bold text-destructive-foreground shadow-lg hover:opacity-95"
          >
            <Siren className="size-4" /> SOS
          </button>
        </header>

        <div className="grid gap-5 lg:grid-cols-3">
          <section className="rounded-3xl border border-border bg-card p-6 lg:col-span-2">
            <h2 className="flex items-center gap-2 text-lg font-semibold">
              <AlertTriangle className="size-5 text-primary" /> Safety
              instructions
            </h2>
            <ul className="mt-4 space-y-3">
              {tips.map((t, i) => (
                <li
                  key={i}
                  className="flex gap-3 rounded-xl bg-secondary p-3 text-sm"
                >
                  <span className="flex size-6 shrink-0 items-center justify-center rounded-full bg-primary/15 text-xs font-bold text-primary">
                    {i + 1}
                  </span>
                  <span>{t}</span>
                </li>
              ))}
            </ul>
          </section>

          <section className="space-y-4">
            <div className="rounded-3xl border border-border bg-card p-6">
              <h3 className="flex items-center gap-2 text-sm font-semibold text-muted-foreground">
                <BadgeCheck className="size-4 text-primary" /> SHARE LIVE TRIP
              </h3>
              <p className="mt-2 text-sm">
                Share your live location with a trusted contact for every ride.
              </p>
              <button className="mt-3 w-full rounded-full bg-primary px-4 py-2.5 text-sm font-semibold text-primary-foreground hover:opacity-95">
                Share live trip
              </button>
            </div>

            <div className="rounded-3xl border border-border bg-card p-6">
              <h3 className="flex items-center gap-2 text-sm font-semibold text-muted-foreground">
                <Phone className="size-4 text-primary" /> EMERGENCY CONTACTS
              </h3>
              <div className="mt-3 space-y-2">
                {contact ? (
                  <div className="flex items-center justify-between rounded-xl bg-secondary p-3 text-sm">
                    <span className="font-medium">{contact.name}</span>
                    <a
                      href={`tel:${contact.phone}`}
                      className="text-muted-foreground hover:text-foreground"
                    >
                      {contact.phone}
                    </a>
                  </div>
                ) : (
                  <p className="rounded-xl bg-secondary p-3 text-sm text-muted-foreground">
                    No trusted contact added yet.
                  </p>
                )}
              </div>
              <button
                onClick={openContactForm}
                className="mt-3 inline-flex w-full items-center justify-center gap-2 rounded-xl border border-dashed border-border py-2.5 text-sm font-medium text-muted-foreground hover:bg-secondary"
              >
                <UserPlus className="size-4" />{" "}
                {contact ? "Update contact" : "Add contact"}
              </button>
            </div>
          </section>
        </div>
      </div>

      {sosOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 p-4 backdrop-blur-sm">
          <div className="w-full max-w-sm rounded-3xl border border-destructive/40 bg-card p-6 text-center">
            <span className="mx-auto flex size-14 items-center justify-center rounded-full bg-destructive/15 text-destructive">
              <Siren className="size-7" />
            </span>
            <h3 className="mt-3 text-xl font-bold">Send SOS alert?</h3>
            <p className="mt-1 text-sm text-muted-foreground">
              We'll notify your emergency contacts with your live location.
            </p>
            <div className="mt-5 grid grid-cols-2 gap-2">
              <button
                onClick={() => setSosOpen(false)}
                className="rounded-full bg-secondary py-2.5 text-sm font-semibold"
              >
                Cancel
              </button>
              <a
                href="tel:112"
                className="rounded-full bg-destructive py-2.5 text-sm font-bold text-destructive-foreground"
              >
                Call 112
              </a>
            </div>
          </div>
        </div>
      )}
      {contactOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 p-4 backdrop-blur-sm">
          <div className="w-full max-w-sm rounded-3xl border border-border bg-card p-6">
            <div className="flex items-center justify-between">
              <div>
                <h3 className="text-xl font-bold">Trusted contact</h3>
                <p className="mt-1 text-sm text-muted-foreground">
                  This person can be contacted during an emergency.
                </p>
              </div>
              <button
                onClick={() => setContactOpen(false)}
                aria-label="Close contact form"
                className="flex size-9 shrink-0 items-center justify-center rounded-full bg-secondary"
              >
                <X className="size-4" />
              </button>
            </div>
            <label className="mt-5 block text-xs font-semibold text-muted-foreground">
              NAME
              <input
                value={contactName}
                onChange={(event) => setContactName(event.target.value)}
                placeholder="e.g. Mom"
                className="mt-2 w-full rounded-xl border border-border bg-background px-4 py-3 text-sm text-foreground outline-none focus:border-primary"
              />
            </label>
            <label className="mt-4 block text-xs font-semibold text-muted-foreground">
              PHONE NUMBER
              <input
                type="tel"
                value={contactPhone}
                onChange={(event) => setContactPhone(event.target.value)}
                placeholder="+91 98765 43210"
                className="mt-2 w-full rounded-xl border border-border bg-background px-4 py-3 text-sm text-foreground outline-none focus:border-primary"
              />
            </label>
            <button
              onClick={saveContact}
              disabled={isUpdating}
              className="mt-6 inline-flex w-full items-center justify-center gap-2 rounded-full bg-primary py-3 text-sm font-semibold text-primary-foreground disabled:opacity-60"
            >
              {isUpdating && <LoaderCircle className="size-4 animate-spin" />}
              Save contact
            </button>
          </div>
        </div>
      )}
      <BottomNav />
    </main>
  );
}
