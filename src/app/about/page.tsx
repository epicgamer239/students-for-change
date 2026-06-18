import type { Metadata } from "next";
import CallToAction from "@/components/CallToAction";

export const metadata: Metadata = {
  title: "About",
  description:
    "Learn about Students for Change — our mission, values, and founder Shail Shah.",
};

const values = [
  {
    title: "Youth Leadership",
    description:
      "We believe students are not just the leaders of tomorrow — they are leaders today.",
  },
  {
    title: "Inclusive Democracy",
    description:
      "Every voice matters. We work to ensure all students can participate fully in civic life.",
  },
  {
    title: "Grassroots Action",
    description:
      "Real change starts at the community level. We equip students to organize from the ground up.",
  },
  {
    title: "Nonpartisan Engagement",
    description:
      "We focus on civic participation and informed citizenship, not party politics.",
  },
];

export default function AboutPage() {
  return (
    <>
      <section className="bg-primary py-16 md:py-24">
        <div className="mx-auto max-w-6xl px-6">
          <p className="mb-3 text-sm font-semibold uppercase tracking-widest text-accent-light">
            About Us
          </p>
          <h1 className="font-serif text-4xl font-bold text-white md:text-5xl">
            Who We Are
          </h1>
          <p className="mt-6 max-w-2xl text-lg leading-relaxed text-white/85">
            Students for Change was founded by Shail Shah with a simple goal:
            make it easier for students to get involved in civic life. What
            started as one person&apos;s passion for voter access and community
            organizing has grown into a movement empowering young people to take
            action on the issues that matter most.
          </p>
        </div>
      </section>

      <section className="py-20">
        <div className="mx-auto max-w-6xl px-6">
          <h2 className="mb-12 text-center font-serif text-3xl font-bold text-foreground">
            Our Values
          </h2>
          <div className="grid gap-6 sm:grid-cols-2">
            {values.map((value) => (
              <div
                key={value.title}
                className="rounded-2xl border border-border bg-surface p-8"
              >
                <h3 className="font-serif text-xl font-bold text-primary">
                  {value.title}
                </h3>
                <p className="mt-3 text-muted leading-relaxed">
                  {value.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-surface py-20">
        <div className="mx-auto max-w-6xl px-6">
          <h2 className="mb-12 text-center font-serif text-3xl font-bold text-foreground">
            Founder &amp; Leader
          </h2>
          <div className="mx-auto max-w-lg text-center">
            <div className="mx-auto mb-4 flex h-24 w-24 items-center justify-center rounded-full bg-primary text-2xl font-bold text-white">
              SS
            </div>
            <h3 className="font-serif text-lg font-bold text-foreground">
              Shail Shah
            </h3>
            <p className="text-sm font-medium text-accent">
              Founder &amp; Leader
            </p>
            <p className="mt-2 text-sm text-muted leading-relaxed">
              Shail founded Students for Change to give students the tools,
              training, and community they need to become active civic leaders.
              He leads the organization&apos;s programs in voter registration,
              civic education, community organizing, and leadership development.
            </p>
            <a
              href="mailto:shail40926@gmail.com"
              className="mt-4 inline-block text-sm font-semibold text-primary hover:text-primary-light"
            >
              shail40926@gmail.com
            </a>
          </div>
        </div>
      </section>

      <CallToAction />
    </>
  );
}
