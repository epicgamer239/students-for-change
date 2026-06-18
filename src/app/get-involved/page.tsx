import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Join Us",
  description:
    "Join Students for Change — start a chapter, volunteer, or become a member.",
};

const ways = [
  {
    title: "Start a Chapter",
    description:
      "Bring Students for Change to your campus. We provide training, resources, and a network of fellow organizers.",
    steps: [
      "Fill out the chapter interest form",
      "Attend a virtual orientation session",
      "Recruit 5 founding members",
      "Launch your first event",
    ],
    cta: "Start a Chapter",
    featured: true,
  },
  {
    title: "Volunteer",
    description:
      "Support events, registration drives, and outreach efforts in your community — no long-term commitment required.",
    steps: [
      "Sign up for our volunteer list",
      "Choose events that fit your schedule",
      "Attend a brief orientation",
      "Show up and make an impact",
    ],
    cta: "Sign Up to Volunteer",
    featured: false,
  },
  {
    title: "Become a Member",
    description:
      "Join as an individual member to access workshops, leadership programs, and our national network of student organizers.",
    steps: [
      "Complete the membership application",
      "Pay the $10 annual dues (waivers available)",
      "Access member resources and events",
      "Connect with your local chapter",
    ],
    cta: "Apply for Membership",
    featured: false,
  },
];

const faqs = [
  {
    q: "Do I need prior organizing experience?",
    a: "Not at all. We welcome students at every level and provide training for all our programs.",
  },
  {
    q: "Is Students for Change affiliated with a political party?",
    a: "No. We are a nonpartisan organization focused on civic participation and informed citizenship.",
  },
  {
    q: "Can high school students participate?",
    a: "Yes! We have chapters and programs for both high school and college students.",
  },
];

export default function GetInvolvedPage() {
  return (
    <>
      <section className="bg-primary py-16 md:py-24">
        <div className="mx-auto max-w-6xl px-6">
          <p className="mb-3 text-sm font-semibold uppercase tracking-widest text-accent-light">
            Join Us
          </p>
          <h1 className="font-serif text-4xl font-bold text-white md:text-5xl">
            Join the Movement
          </h1>
          <p className="mt-6 max-w-2xl text-lg leading-relaxed text-white/85">
            There are many ways to get involved with Students for Change. Find
            the path that works for you and start making a difference today.
          </p>
        </div>
      </section>

      <section className="py-20">
        <div className="mx-auto max-w-6xl px-6">
          <div className="grid gap-8 lg:grid-cols-3">
            {ways.map((way) => (
              <div
                key={way.title}
                className={`flex flex-col rounded-2xl border p-8 ${
                  way.featured
                    ? "border-primary bg-primary text-white"
                    : "border-border bg-surface"
                }`}
              >
                <h2
                  className={`font-serif text-2xl font-bold ${way.featured ? "text-white" : "text-foreground"}`}
                >
                  {way.title}
                </h2>
                <p
                  className={`mt-3 leading-relaxed ${way.featured ? "text-white/85" : "text-muted"}`}
                >
                  {way.description}
                </p>
                <ol className="mt-6 flex-1 space-y-3">
                  {way.steps.map((step, i) => (
                    <li
                      key={step}
                      className={`flex gap-3 text-sm ${way.featured ? "text-white/85" : "text-muted"}`}
                    >
                      <span
                        className={`flex h-6 w-6 shrink-0 items-center justify-center rounded-full text-xs font-bold ${
                          way.featured
                            ? "bg-white/20 text-white"
                            : "bg-primary/10 text-primary"
                        }`}
                      >
                        {i + 1}
                      </span>
                      {step}
                    </li>
                  ))}
                </ol>
                <button
                  type="button"
                  className={`mt-8 rounded-full px-6 py-3 text-sm font-semibold transition-colors ${
                    way.featured
                      ? "bg-accent text-white hover:bg-accent-light"
                      : "bg-primary text-white hover:bg-primary-light"
                  }`}
                >
                  {way.cta}
                </button>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-surface py-20">
        <div className="mx-auto max-w-3xl px-6">
          <h2 className="mb-10 text-center font-serif text-3xl font-bold text-foreground">
            Frequently Asked Questions
          </h2>
          <div className="space-y-6">
            {faqs.map((faq) => (
              <div
                key={faq.q}
                className="rounded-2xl border border-border bg-background p-6"
              >
                <h3 className="font-semibold text-foreground">{faq.q}</h3>
                <p className="mt-2 text-muted leading-relaxed">{faq.a}</p>
              </div>
            ))}
          </div>
          <p className="mt-10 text-center text-muted">
            Have more questions?{" "}
            <Link
              href="/contact"
              className="font-semibold text-primary hover:text-primary-light"
            >
              Get in touch
            </Link>
          </p>
        </div>
      </section>
    </>
  );
}
