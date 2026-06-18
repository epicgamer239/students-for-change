import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Results",
  description:
    "Outcomes and impact from Students for Change initiatives, including the Broad Run High School Corrective Action Plan.",
};

export default function ResultsPage() {
  return (
    <>
      <section className="bg-primary py-16 md:py-24">
        <div className="mx-auto max-w-6xl px-6">
          <p className="mb-3 text-sm font-semibold uppercase tracking-widest text-accent-light">
            Results
          </p>
          <h1 className="font-serif text-4xl font-bold text-white md:text-5xl">
            Our Impact
          </h1>
          <p className="mt-6 max-w-2xl text-lg leading-relaxed text-white/85">
            Documenting the outcomes of our civic engagement work — from school
            policy changes to community initiatives.
          </p>
        </div>
      </section>

      <section className="py-20">
        <div className="mx-auto max-w-6xl px-6">
          <div className="rounded-2xl border border-border bg-surface p-8 md:p-12">
            <h2 className="font-serif text-2xl font-bold text-foreground md:text-3xl">
              Broad Run High School Corrective Action Plan
            </h2>
            <p className="mt-4 max-w-2xl text-muted leading-relaxed">
              A detailed report on policy recommendations and corrective actions
              developed through Students for Change&apos;s work at Broad Run High
              School.
            </p>
            <div className="mt-8 inline-flex items-center gap-2 rounded-full bg-primary/10 px-5 py-2.5">
              <span className="h-2 w-2 rounded-full bg-accent" />
              <span className="text-sm font-semibold text-primary">
                Coming Soon
              </span>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
