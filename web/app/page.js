import Link from "next/link";
import SiteFooter from "@/components/site-footer";
import SiteHeader from "@/components/site-header";
import { backendFetch } from "@/lib/api-server";
import { requireUser } from "@/lib/auth";
import EventCard from "@/components/event-card";

export default async function HomePage() {
  const [user, data] = await Promise.all([
    requireUser(),
    backendFetch("/buyer/events"),
  ]);
  const events = data?.events || [];
  return (
    <div className="flex min-h-screen flex-col">
      <SiteHeader user={user} />
      <main className="flex-1">
        <section className="mx-auto max-w-6xl px-5 pb-24 pt-24 sm:px-8 sm:pt-32">
          <p className="mb-5 text-sm font-medium text-muted-foreground">
            Live commerce, considered.
          </p>
          <h1 className="max-w-3xl text-5xl font-semibold tracking-[-0.055em] text-balance sm:text-7xl">
            The moments worth showing up for.
          </h1>
          <p className="mt-7 max-w-xl text-lg leading-8 text-muted-foreground">
            Discover limited live-sale events and the products available right
            now.
          </p>
          <Link
            href="#upcoming-events"
            className="mt-10 inline-flex h-10 items-center rounded-lg bg-primary px-4 text-sm font-medium text-primary-foreground"
          >
            Browse Events
          </Link>
        </section>
        <section id="upcoming-events" className="border-t border-border">
          <div className="mx-auto max-w-6xl px-5 py-16 sm:px-8">
            <div className="mb-9">
              <h2 className="text-2xl font-semibold tracking-[-0.035em]">
                Upcoming Events
              </h2>
              <p className="mt-2 text-sm text-muted-foreground">
                Events currently available through Orbit.
              </p>
            </div>
            {events.length ? (
              <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
                {events.map((event) => (
                  <EventCard key={event.id} event={event} />
                ))}
              </div>
            ) : (
              <div className="rounded-xl border border-dashed border-border px-6 py-14 text-center text-sm text-muted-foreground">
                There are no live events at the moment.
              </div>
            )}
          </div>
        </section>
      </main>
      <SiteFooter />
    </div>
  );
}
