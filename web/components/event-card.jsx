import Image from "next/image";
import Link from "next/link";
import { formatDate } from "@/lib/api";

export default function EventCard({ event }) {
  return (
    <Link
      href={`/events/${event.id}`}
      className="group overflow-hidden rounded-xl border border-border bg-card transition-shadow hover:shadow-sm"
    >
      <div className="relative aspect-[16/9] bg-muted">
        {event.imageBanner ? (
          <Image
            src={event.imageBanner}
            alt=""
            fill
            className="object-cover"
            sizes="(min-width: 1024px) 33vw, (min-width: 768px) 50vw, 100vw"
          />
        ) : (
          <div className="h-full w-full bg-muted" />
        )}
      </div>
      <div className="p-5">
        <p className="text-xs text-muted-foreground">
          {formatDate(event.scheduledAt)}
        </p>
        <h3 className="mt-2 text-lg font-medium tracking-[-0.02em] group-hover:underline">
          {event.eventName}
        </h3>
        {event.description && (
          <p className="mt-2 line-clamp-2 text-sm leading-6 text-muted-foreground">
            {event.description}
          </p>
        )}
      </div>
    </Link>
  );
}
