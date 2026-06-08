import Link from "next/link";
import Image from "next/image";
import { PageHeader } from "@/components/ui/PageHeader";
import { fetchEvents } from "@/lib/api";
import { routes } from "@/lib/navigation";

export default async function EventsPage() {
  const events = await fetchEvents();

  return (
    <div className="mx-auto w-full max-w-xl">
      <PageHeader title="Events" description="Discover and join local events" />
      <div className="space-y-3">
        {events.map((event) => (
          <div
            key={event.name}
            className="overflow-hidden rounded-2xl border border-white/10 bg-white/[0.03]"
          >
            <div className="relative h-32">
              <Image
                src={event.cover}
                alt={event.name}
                fill
                className="object-cover"
                sizes="600px"
              />
            </div>
            <div className="p-4">
              <p className="font-semibold text-white">{event.name}</p>
              <p className="mt-1 text-sm text-slate-400">
                📅 {event.date} · 📍 {event.location}
              </p>
              <div className="mt-3 flex items-center justify-between">
                <span className="text-xs text-slate-500">{event.going} going</span>
                <Link
                  href={routes.events}
                  className="rounded-lg bg-bond-500/20 px-4 py-1.5 text-xs font-semibold text-bond-300 transition hover:bg-bond-500/30"
                >
                  Interested
                </Link>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

