import { Link } from "@tanstack/react-router";
import {
  Briefcase,
  CreditCard,
  Home,
  Search,
  Shield,
  User,
} from "lucide-react";

const devLinks = [
  { to: "/", label: "Home", Icon: Home },
  { to: "/search", label: "Search", Icon: Search },
  { to: "/pricing", label: "Pricing", Icon: CreditCard },
  { to: "/profile", label: "Profile", Icon: User },
  { to: "/safety", label: "Safety", Icon: Shield },
] as const;

export function DevNavigation() {
  if (!import.meta.env.DEV) {
    return null;
  }

  return (
    <aside className="fixed bottom-4 left-4 z-50 hidden w-56 rounded-2xl border border-border/70 bg-background/95 p-3 shadow-xl backdrop-blur lg:block">
      <p className="mb-2 px-2 text-[0.65rem] font-bold uppercase tracking-[0.22em] text-muted-foreground">
        Dev Navigation
      </p>
      <nav className="space-y-1">
        {devLinks.map(({ to, label, Icon }) => (
          <Link
            key={to}
            to={to}
            className="flex items-center gap-2 rounded-xl px-3 py-2 text-sm font-medium text-muted-foreground transition hover:bg-secondary hover:text-foreground"
          >
            <Icon className="size-4" />
            {label}
          </Link>
        ))}
        <Link
          to="/career"
          className="flex items-center gap-2 rounded-xl px-3 py-2 text-sm font-medium text-muted-foreground transition hover:bg-secondary hover:text-foreground"
        >
          <Briefcase className="size-4" />
          Career
        </Link>
      </nav>
    </aside>
  );
}
