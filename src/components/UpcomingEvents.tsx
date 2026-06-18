import Link from "next/link";

const events = [
  {
    date: "Mar 15",
    title: "Spring Voter Registration Drive",
    location: "Main Campus Quad",
    description: "Help register new voters ahead of the primary election.",
  },
  {
    date: "Apr 2",
    title: "Town Hall: Local Policy & You",
    location: "Student Union, Room 204",
    description:
      "Meet local officials and learn how students can influence policy.",
  },
  {
    date: "Apr 20",
    title: "Organizing 101 Workshop",
    location: "Virtual (Zoom)",
    description:
      "Learn the fundamentals of grassroots organizing and coalition building.",
  },
];

export default function UpcomingEvents() {
  return (
    <section className="py-20">
      <div className="mx-auto max-w-6xl px-6">
        <div className="mb-12 flex flex-col items-start justify-between gap-4 sm:flex-row sm:items-end">
          <div>
            <p className="mb-3 text-sm font-semibold uppercase tracking-widest text-accent">
              Upcoming
            </p>
            <h2 className="font-serif text-3xl font-bold text-foreground md:text-4xl">
              Events &amp; Actions
            </h2>
          </div>
          <Link
            href="/events"
            className="text-sm font-semibold text-primary transition-colors hover:text-primary-light"
          >
            View all events →
          </Link>
        </div>

        <div className="space-y-4">
          {events.map((event) => (
            <div
              key={event.title}
              className="flex flex-col gap-4 rounded-2xl border border-border bg-surface p-6 transition-shadow hover:shadow-md sm:flex-row sm:items-center"
            >
              <div className="flex h-16 w-16 shrink-0 flex-col items-center justify-center rounded-xl bg-primary text-white">
                <span className="text-xs font-medium uppercase">
                  {event.date.split(" ")[0]}
                </span>
                <span className="text-xl font-bold">
                  {event.date.split(" ")[1]}
                </span>
              </div>
              <div className="flex-1">
                <h3 className="font-serif text-lg font-bold text-foreground">
                  {event.title}
                </h3>
                <p className="mt-1 text-sm text-muted">{event.location}</p>
                <p className="mt-2 text-sm text-muted">{event.description}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
