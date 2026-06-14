import { supabase, type EventLocation } from "@/lib/supabase";

export const revalidate = 0;

export default async function Home() {
  const { data: events, error } = await supabase
    .from("events")
    .select("*")
    .order("event_datetime", { ascending: true })
    .returns<EventLocation[]>();

  return (
    <div className="max-w-5xl mx-auto px-6 py-10">
      <h1 className="text-3xl font-bold text-bb-yellow mb-1">
        Cook Locations
      </h1>
      <p className="text-foreground/60 mb-8">
        Tread lightly. All known meetups and events.
      </p>

      {error && (
        <p className="text-red-400">
          Failed to load locations: {error.message}
        </p>
      )}

      {events && events.length === 0 && (
        <p className="text-foreground/60">
          No locations yet. Better add one before Hank notices.
        </p>
      )}

      <div className="grid gap-4 sm:grid-cols-2">
        {events?.map((event) => (
          <div
            key={event.id}
            className="rounded-lg border border-bb-green/30 bg-bb-card p-5"
          >
            <div className="flex items-center justify-between mb-2">
              <span className="text-bb-green font-semibold">
                {new Date(event.event_datetime).toLocaleString()}
              </span>
            </div>
            <h2 className="text-lg font-bold text-bb-yellow mb-1">
              {event.description}
            </h2>
            <p className="text-foreground/80 mb-3">
              {event.city}, {event.state}, {event.country}
            </p>
            <a
              href={event.maps_url}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-block text-sm font-medium text-bb-yellow underline hover:text-bb-green"
            >
              View on Google Maps
            </a>
          </div>
        ))}
      </div>
    </div>
  );
}
