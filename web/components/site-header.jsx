import Link from "next/link";
import { ThemeSwitcher } from "@/components/theme-switcher";

export default function SiteHeader({ user }) {
  const workspace =
    user?.role === "seller"
      ? "/seller"
      : user?.role === "admin"
        ? "/admin"
        : "/orders";
  return (
    <header className="border-b border-border bg-background">
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-5 sm:px-8">
        <Link href="/" className="text-lg font-semibold tracking-[-0.04em]">
          Orbit
        </Link>
        <nav
          className="flex items-center gap-1"
          aria-label="Primary navigation"
        >
          <Link
            href="/#upcoming-events"
            className="rounded-md px-3 py-2 text-sm text-muted-foreground hover:bg-muted hover:text-foreground"
          >
            Events
          </Link>
          {user && (
            <Link
              href={workspace}
              className="rounded-md px-3 py-2 text-sm text-muted-foreground hover:bg-muted hover:text-foreground"
            >
              {user.role === "buyer"
              ? "Orders"
              : user.role === "seller"
                ? "Seller Dashboard"
                : "Workspace"}
            </Link>
          )}
          <ThemeSwitcher />
          {!user && (
            <Link
              href="/signin"
              className="rounded-md bg-primary px-3 py-2 text-sm font-medium text-primary-foreground"
            >
              Sign in
            </Link>
          )}
        </nav>
      </div>
    </header>
  );
}
