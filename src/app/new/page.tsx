"use client";

import { useRouter } from "next/navigation";
import { useState } from "react";
import { supabase } from "@/lib/supabase";

export default function NewLocation() {
  const router = useRouter();
  const [form, setForm] = useState({
    country: "",
    state: "",
    city: "",
    mapsUrl: "",
    eventDatetime: "",
    description: "",
  });
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);

  function update(field: keyof typeof form, value: string) {
    setForm((prev) => ({ ...prev, [field]: value }));
  }

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setSubmitting(true);
    setError(null);

    const { error } = await supabase.from("events").insert({
      country: form.country,
      state: form.state,
      city: form.city,
      maps_url: form.mapsUrl,
      event_datetime: new Date(form.eventDatetime).toISOString(),
      description: form.description,
    });

    setSubmitting(false);

    if (error) {
      setError(error.message);
      return;
    }

    router.push("/");
    router.refresh();
  }

  return (
    <div className="max-w-xl mx-auto px-6 py-10">
      <h1 className="text-3xl font-bold text-bb-yellow mb-1">
        Add a Location
      </h1>
      <p className="text-foreground/60 mb-8">
        Plot a new meetup. Keep it discreet.
      </p>

      <form onSubmit={handleSubmit} className="flex flex-col gap-4">
        <Field label="Subject / Description">
          <input
            required
            type="text"
            value={form.description}
            onChange={(e) => update("description", e.target.value)}
            placeholder="e.g. Product handoff at the car wash"
            className="input"
          />
        </Field>

        <Field label="Date & Time">
          <input
            required
            type="datetime-local"
            value={form.eventDatetime}
            onChange={(e) => update("eventDatetime", e.target.value)}
            className="input"
          />
        </Field>

        <div className="grid grid-cols-3 gap-3">
          <Field label="Country">
            <input
              required
              type="text"
              value={form.country}
              onChange={(e) => update("country", e.target.value)}
              placeholder="USA"
              className="input"
            />
          </Field>
          <Field label="State">
            <input
              required
              type="text"
              value={form.state}
              onChange={(e) => update("state", e.target.value)}
              placeholder="New Mexico"
              className="input"
            />
          </Field>
          <Field label="City">
            <input
              required
              type="text"
              value={form.city}
              onChange={(e) => update("city", e.target.value)}
              placeholder="Albuquerque"
              className="input"
            />
          </Field>
        </div>

        <Field label="Google Maps URL">
          <input
            required
            type="url"
            value={form.mapsUrl}
            onChange={(e) => update("mapsUrl", e.target.value)}
            placeholder="https://maps.google.com/..."
            className="input"
          />
        </Field>

        {error && <p className="text-red-400 text-sm">{error}</p>}

        <button
          type="submit"
          disabled={submitting}
          className="mt-2 rounded bg-bb-yellow px-5 py-2.5 font-semibold text-black hover:bg-bb-green transition-colors disabled:opacity-50"
        >
          {submitting ? "Saving..." : "Save Location"}
        </button>
      </form>
    </div>
  );
}

function Field({
  label,
  children,
}: {
  label: string;
  children: React.ReactNode;
}) {
  return (
    <label className="flex flex-col gap-1 text-sm font-medium">
      {label}
      {children}
    </label>
  );
}
