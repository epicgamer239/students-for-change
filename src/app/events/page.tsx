import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Events",
  description:
    "Upcoming events, workshops, and civic action opportunities with Students for Change.",
};

const allEvents = [
  {
    date: "2026-03-15",
    displayDate: "Mar 15, 2026",
    title: "Spring Voter Registration Drive",
    location: "Main Campus Quad",
    time: "10:00 AM – 4:00 PM",
    description:
      "Help register new voters ahead of the primary election. No experience needed — we'll provide training on site.",
    type: "Action",
  },
  {
    date: "2026-04-02",
    displayDate: "Apr 2, 2026",
    title: "Town Hall: Local Policy & You",
    location: "Student Union, Room 204",
    time: "6:00 PM – 8:00 PM",
    description:
      "Meet local elected officials and learn how students can influence policy at the city and county level.",
    type: "Forum",
  },
  {
    date: "2026-04-20",
    displayDate: "Apr 20, 2026",
    title: "Organizing 101 Workshop",
    location: "Virtual (Zoom)",
    time: "7:00 PM – 8:30 PM",
    description:
      "Learn the fundamentals of grassroots organizing, coalition building, and running effective campaigns.",
    type: "Workshop",
  },
  {
    date: "2026-05-10",
    displayDate: "May 10, 2026",
    title: "National Day of Civic Action",
    location: "Multiple Campuses",
    time: "All Day",
    description:
      "Join chapters across the country for a coordinated day of voter education, registration, and community service.",
    type: "National",
  },
  {
    date: "2026-06-05",
    displayDate: "Jun 5, 2026",
    title: "Summer Leadership Summit",
    location: "Washington, D.C.",
    time: "9:00 AM – 5:00 PM",
    description:
      "A full-day summit for chapter leaders featuring workshops, networking, and advocacy training.",
    type: "Summit",
  },
];

const typeColors: Record<string, string> = {
  Action: "bg-accent/10 text-accent",
  Forum: "bg-primary/10 text-primary",
  Workshop: "bg-emerald-100 text-emerald-700",
  National: "bg-purple-100 text-purple-700",
  Summit: "bg-amber-100 text-amber-700",
};

export default function EventsPage() {
  return (
    <>
      <section className="bg-primary py-16 md:py-24">
        <div className="mx-auto max-w-6xl px-6">
          <p className="mb-3 text-sm font-semibold uppercase tracking-widest text-accent-light">
            Events
          </p>
          <h1 className="font-serif text-4xl font-bold text-white md:text-5xl">
            Events &amp; Actions
          </h1>
          <p className="mt-6 max-w-2xl text-lg leading-relaxed text-white/85">
            Join us at workshops, registration drives, town halls, and national
            days of action. Every event is an opportunity to learn, connect, and
            make an impact.
          </p>
        </div>
      </section>

      <section className="py-20">
        <div className="mx-auto max-w-6xl px-6">
          <div className="space-y-6">
            {allEvents.map((event) => (
              <article
                key={event.title}
                className="rounded-2xl border border-border bg-surface p-6 md:p-8"
              >
                <div className="flex flex-col gap-4 md:flex-row md:items-start md:justify-between">
                  <div className="flex-1">
                    <div className="mb-3 flex flex-wrap items-center gap-3">
                      <span
                        className={`rounded-full px-3 py-1 text-xs font-semibold ${typeColors[event.type]}`}
                      >
                        {event.type}
                      </span>
                      <span className="text-sm text-muted">
                        {event.displayDate} · {event.time}
                      </span>
                    </div>
                    <h2 className="font-serif text-2xl font-bold text-foreground">
                      {event.title}
                    </h2>
                    <p className="mt-1 text-sm font-medium text-primary">
                      {event.location}
                    </p>
                    <p className="mt-3 text-muted leading-relaxed">
                      {event.description}
                    </p>
                  </div>
                  <Link
                    href="/get-involved"
                    className="shrink-0 rounded-full bg-primary px-6 py-2.5 text-center text-sm font-semibold text-white transition-colors hover:bg-primary-light"
                  >
                    RSVP
                  </Link>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
