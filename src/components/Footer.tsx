import Link from "next/link";

const footerLinks = {
  Organization: [
    { href: "/about", label: "About Us" },
    { href: "/events", label: "Events" },
    { href: "/results", label: "Results" },
    { href: "/contact", label: "Contact" },
  ],
  Resources: [
    { href: "#", label: "Voter Registration" },
    { href: "#", label: "Civic Education" },
    { href: "#", label: "Action Toolkit" },
    { href: "#", label: "Blog" },
  ],
};

export default function Footer() {
  return (
    <footer className="mt-auto border-t border-border bg-primary text-white">
      <div className="mx-auto max-w-6xl px-6 py-12">
        <div className="grid gap-10 md:grid-cols-3">
          <div>
            <div className="mb-4 flex items-center gap-3">
              <div className="flex h-10 w-10 items-center justify-center rounded-full bg-white/20 text-sm font-bold">
                SFC
              </div>
              <span className="font-serif text-lg font-bold">
                Students for Change
              </span>
            </div>
            <p className="text-sm leading-relaxed text-white/80">
              Empowering students to lead, organize, and create lasting change in
              their communities through civic engagement and grassroots action.
            </p>
          </div>

          {Object.entries(footerLinks).map(([title, links]) => (
            <div key={title}>
              <h3 className="mb-4 text-sm font-semibold uppercase tracking-wider text-white/60">
                {title}
              </h3>
              <ul className="space-y-2">
                {links.map((link) => (
                  <li key={link.label}>
                    <Link
                      href={link.href}
                      className="text-sm text-white/80 transition-colors hover:text-white"
                    >
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className="mt-10 flex flex-col items-center justify-between gap-4 border-t border-white/20 pt-8 sm:flex-row">
          <p className="text-sm text-white/60">
            &copy; {new Date().getFullYear()} Students for Change. All rights
            reserved.
          </p>
          <div className="flex gap-6">
            <a
              href="#"
              className="text-sm text-white/60 transition-colors hover:text-white"
              aria-label="Instagram"
            >
              Instagram
            </a>
            <a
              href="#"
              className="text-sm text-white/60 transition-colors hover:text-white"
              aria-label="Twitter"
            >
              Twitter
            </a>
            <a
              href="#"
              className="text-sm text-white/60 transition-colors hover:text-white"
              aria-label="LinkedIn"
            >
              LinkedIn
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
