import { createFileRoute, Link } from "@tanstack/react-router";
import { useEffect } from "react";

export const Route = createFileRoute("/career")({
  component: CareerComingSoon,
});

function CareerComingSoon() {
  useEffect(() => {
    const timeoutId = window.setTimeout(() => {
      window.location.replace("/");
    }, 5000);

    return () => window.clearTimeout(timeoutId);
  }, []);

  return (
    <div className="flex min-h-screen items-center justify-center bg-background px-4">
      <div className="max-w-md text-center">
        <div className="mx-auto mb-6 flex size-20 items-center justify-center rounded-full bg-primary/10 text-4xl">
          🚧
        </div>
        <h1 className="text-3xl font-bold tracking-tight text-foreground">
          Careers coming soon
        </h1>
        <p className="mt-2 text-sm text-muted-foreground">
          We&apos;re still preparing the Linq careers page. You&apos;ll be
          redirected back to the Linq home page in a few seconds.
        </p>
        <Link
          to="/"
          className="mt-6 inline-flex items-center justify-center rounded-md bg-primary px-4 py-2 text-sm font-medium text-primary-foreground transition-colors hover:bg-primary/90"
        >
          Go to Linq home
        </Link>
      </div>
    </div>
  );
}
