import Link from "next/link";

export default function Hero() {
  return (
    <section className="relative overflow-hidden bg-primary">
      <div className="absolute inset-0 opacity-10">
        <div className="absolute -right-20 -top-20 h-96 w-96 rounded-full bg-white" />
        <div className="absolute -bottom-32 -left-32 h-80 w-80 rounded-full bg-accent" />
      </div>

      <div className="relative mx-auto max-w-6xl px-6 py-24 md:py-32">
        <div className="max-w-2xl">
          <p className="mb-4 text-sm font-semibold uppercase tracking-widest text-accent-light">
            Civic Engagement for Students
          </p>
          <h1 className="font-serif text-4xl font-bold leading-tight text-white md:text-5xl lg:text-6xl">
            Your Voice. Your Community. Your Future.
          </h1>
          <p className="mt-6 text-lg leading-relaxed text-white/85">
            Students for Change empowers young people to take action on the issues
            that matter most — from voter registration drives to community
            organizing and policy advocacy.
          </p>
          <div className="mt-10 flex flex-wrap gap-4">
            <Link
              href="/get-involved"
              className="rounded-full bg-accent px-8 py-3 text-sm font-semibold text-white transition-colors hover:bg-accent-light"
            >
              Join Us
            </Link>
            <Link
              href="/about"
              className="rounded-full border-2 border-white/40 px-8 py-3 text-sm font-semibold text-white transition-colors hover:border-white hover:bg-white/10"
            >
              Learn More
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
