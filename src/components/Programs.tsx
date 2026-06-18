const programs = [
  {
    title: "Voter Registration",
    description:
      "Run campus-wide registration drives and help your peers make their voices heard at the ballot box.",
  },
  {
    title: "Civic Education",
    description:
      "Workshops and resources on local government, policy-making, and how to engage with elected officials.",
  },
  {
    title: "Community Organizing",
    description:
      "Lead campaigns on issues you care about — from climate action to education equity and beyond.",
  },
  {
    title: "Leadership Development",
    description:
      "Build skills in public speaking, coalition-building, and grassroots campaign management.",
  },
];

export default function Programs() {
  return (
    <section className="bg-surface py-20">
      <div className="mx-auto max-w-6xl px-6">
        <div className="mb-12 text-center">
          <p className="mb-3 text-sm font-semibold uppercase tracking-widest text-accent">
            What We Do
          </p>
          <h2 className="font-serif text-3xl font-bold text-foreground md:text-4xl">
            Programs that make a difference
          </h2>
        </div>

        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {programs.map((program) => (
            <div
              key={program.title}
              className="rounded-2xl border border-border bg-background p-6 transition-shadow hover:shadow-md"
            >
              <h3 className="font-serif text-xl font-bold text-foreground">
                {program.title}
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-muted">
                {program.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
