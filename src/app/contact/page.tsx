import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Contact",
  description:
    "Get in touch with Students for Change — we'd love to hear from you.",
};

export default function ContactPage() {
  return (
    <>
      <section className="bg-primary py-16 md:py-24">
        <div className="mx-auto max-w-6xl px-6">
          <p className="mb-3 text-sm font-semibold uppercase tracking-widest text-accent-light">
            Contact
          </p>
          <h1 className="font-serif text-4xl font-bold text-white md:text-5xl">
            Get in Touch
          </h1>
          <p className="mt-6 max-w-2xl text-lg leading-relaxed text-white/85">
            Whether you want to start a chapter, partner with us, or just say
            hello — we&apos;d love to hear from you.
          </p>
        </div>
      </section>

      <section className="py-20">
        <div className="mx-auto grid max-w-6xl gap-12 px-6 md:grid-cols-2">
          <div>
            <h2 className="font-serif text-2xl font-bold text-foreground">
              Send us a message
            </h2>
            <form className="mt-8 space-y-5">
              <div>
                <label
                  htmlFor="name"
                  className="mb-1.5 block text-sm font-medium text-foreground"
                >
                  Name
                </label>
                <input
                  type="text"
                  id="name"
                  name="name"
                  className="w-full rounded-lg border border-border bg-surface px-4 py-2.5 text-foreground outline-none transition-colors focus:border-primary focus:ring-2 focus:ring-primary/20"
                  placeholder="Your name"
                />
              </div>
              <div>
                <label
                  htmlFor="email"
                  className="mb-1.5 block text-sm font-medium text-foreground"
                >
                  Email
                </label>
                <input
                  type="email"
                  id="email"
                  name="email"
                  className="w-full rounded-lg border border-border bg-surface px-4 py-2.5 text-foreground outline-none transition-colors focus:border-primary focus:ring-2 focus:ring-primary/20"
                  placeholder="you@school.edu"
                />
              </div>
              <div>
                <label
                  htmlFor="subject"
                  className="mb-1.5 block text-sm font-medium text-foreground"
                >
                  Subject
                </label>
                <select
                  id="subject"
                  name="subject"
                  className="w-full rounded-lg border border-border bg-surface px-4 py-2.5 text-foreground outline-none transition-colors focus:border-primary focus:ring-2 focus:ring-primary/20"
                >
                  <option value="">Select a topic</option>
                  <option value="chapter">Starting a Chapter</option>
                  <option value="volunteer">Volunteering</option>
                  <option value="partnership">Partnership Inquiry</option>
                  <option value="media">Media / Press</option>
                  <option value="other">Other</option>
                </select>
              </div>
              <div>
                <label
                  htmlFor="message"
                  className="mb-1.5 block text-sm font-medium text-foreground"
                >
                  Message
                </label>
                <textarea
                  id="message"
                  name="message"
                  rows={5}
                  className="w-full resize-none rounded-lg border border-border bg-surface px-4 py-2.5 text-foreground outline-none transition-colors focus:border-primary focus:ring-2 focus:ring-primary/20"
                  placeholder="How can we help?"
                />
              </div>
              <button
                type="submit"
                className="rounded-full bg-accent px-8 py-3 text-sm font-semibold text-white transition-colors hover:bg-accent-light"
              >
                Send Message
              </button>
            </form>
          </div>

          <div>
            <h2 className="font-serif text-2xl font-bold text-foreground">
              Other ways to reach us
            </h2>
            <div className="mt-8 space-y-6">
              <div className="rounded-2xl border border-border bg-surface p-6">
                <h3 className="font-semibold text-foreground">Email</h3>
                <a
                  href="mailto:shail40926@gmail.com"
                  className="mt-1 block text-muted transition-colors hover:text-primary"
                >
                  shail40926@gmail.com
                </a>
              </div>
              <div className="rounded-2xl border border-border bg-surface p-6">
                <h3 className="font-semibold text-foreground">Founder</h3>
                <p className="mt-1 text-muted">
                  Shail Shah — Founder &amp; Leader of Students for Change
                </p>
              </div>
              <div className="rounded-2xl border border-border bg-surface p-6">
                <h3 className="font-semibold text-foreground">
                  Chapter Inquiries
                </h3>
                <p className="mt-1 text-muted">
                  Interested in bringing SFC to your campus? Reach out at{" "}
                  <a
                    href="mailto:shail40926@gmail.com"
                    className="font-medium text-primary hover:text-primary-light"
                  >
                    shail40926@gmail.com
                  </a>
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
