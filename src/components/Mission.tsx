export default function Mission() {
  return (
    <section className="py-20">
      <div className="mx-auto max-w-6xl px-6">
        <div className="grid items-center gap-12 md:grid-cols-2">
          <div>
            <p className="mb-3 text-sm font-semibold uppercase tracking-widest text-accent">
              Our Mission
            </p>
            <h2 className="font-serif text-3xl font-bold text-foreground md:text-4xl">
              Building a generation of informed, active citizens
            </h2>
          </div>
          <div className="space-y-4 text-muted leading-relaxed">
            <p>
              We believe that students have the power to shape the future of
              their communities. Students for Change provides the tools,
              training, and community needed to turn passion into meaningful
              action.
            </p>
            <p>
              Whether you&apos;re registering voters, organizing town halls, or
              advocating for policy change, we&apos;re here to support your
              journey as a civic leader.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
