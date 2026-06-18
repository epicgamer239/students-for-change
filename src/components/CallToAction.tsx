import Link from "next/link";

export default function CallToAction() {
  return (
    <section className="bg-primary py-20">
      <div className="mx-auto max-w-6xl px-6 text-center">
        <h2 className="font-serif text-3xl font-bold text-white md:text-4xl">
          Ready to make a difference?
        </h2>
        <p className="mx-auto mt-4 max-w-xl text-lg text-white/85">
          Whether you want to volunteer, start a chapter at your school, or
          attend your first event — there&apos;s a place for you here.
        </p>
        <div className="mt-8 flex flex-wrap justify-center gap-4">
          <Link
            href="/get-involved"
            className="rounded-full bg-accent px-8 py-3 text-sm font-semibold text-white transition-colors hover:bg-accent-light"
          >
            Join Students for Change
          </Link>
          <Link
            href="/contact"
            className="rounded-full border-2 border-white/40 px-8 py-3 text-sm font-semibold text-white transition-colors hover:border-white hover:bg-white/10"
          >
            Contact Us
          </Link>
        </div>
      </div>
    </section>
  );
}
