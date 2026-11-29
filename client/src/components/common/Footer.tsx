import {
  ArrowRight,
  ArrowUp,
  Github,
  Linkedin,
  Mail,
} from "lucide-react";
import { Link } from "react-router-dom";

const navigation = [
  { label: "Home", to: "/" },
  { label: "About", to: "/about" },
  { label: "Projects", to: "/projects" },
  { label: "Writing", to: "/blog" },
];

const socials = [
  {
    label: "GitHub",
    href: "https://github.com/matusalasana",
    icon: Github,
  },
  {
    label: "LinkedIn",
    href: "https://www.linkedin.com/in/sana-matusala-b111a7366",
    icon: Linkedin,
  },
  {
    label: "Email",
    href: "mailto:matusalasana@gmail.com",
    icon: Mail,
  },
];

export default function Footer() {
  return (
    <footer className="relative overflow-hidden border-t-[3px] border-ink bg-background">
      <div className="absolute left-0 top-0 h-1 w-full bg-primary" />

      <div className="container-custom grid gap-12 py-14 md:grid-cols-2 lg:grid-cols-[1.4fr_0.7fr_1fr] lg:gap-16 lg:py-16">
        <div className="md:col-span-2 lg:col-span-1">
          <Link
            to="/"
            className="heading inline-flex items-center gap-2 text-2xl"
            aria-label="Sana Matusala home"
          >
            <span className="flex size-10 items-center justify-center border-[3px] border-ink bg-accent text-base text-on-accent shadow-neo-sm">
              S
            </span>
            Sana <span className="text-primary">Matusala</span>
          </Link>
          <p className="mt-5 max-w-md leading-7 text-secondary">
            Full-stack developer building thoughtful digital experiences with
            React, TypeScript, Node.js, and PostgreSQL.
          </p>

          <div className="mt-6 flex flex-wrap gap-3">
            {socials.map(({ label, href, icon: Icon }) => (
              <a
                key={label}
                href={href}
                target={href.startsWith("mailto:") ? undefined : "_blank"}
                rel={href.startsWith("mailto:") ? undefined : "noopener noreferrer"}
                aria-label={label}
                className="flex size-11 items-center justify-center border-2 border-ink bg-card text-secondary shadow-neo-sm transition-all hover:-translate-y-1 hover:bg-accent hover:text-on-accent"
              >
                <Icon className="size-5" />
              </a>
            ))}
          </div>
        </div>

        <nav aria-label="Footer navigation">
          <h2 className="mb-5 text-xs font-bold uppercase tracking-[0.2em] text-secondary">
            Explore
          </h2>
          <ul className="space-y-3">
            {navigation.map((item) => (
              <li key={item.to}>
                <Link
                  to={item.to}
                  className="group inline-flex items-center gap-2 font-semibold text-content transition-colors hover:text-primary"
                >
                  <ArrowRight className="size-3 -translate-x-1 text-primary opacity-0 transition-all group-hover:translate-x-0 group-hover:opacity-100" />
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        <div className="border-[3px] border-ink bg-accent p-6 text-on-accent shadow-neo">
          <p className="text-xs font-bold uppercase tracking-[0.2em]">
            Have a project in mind?
          </p>
          <h2 className="heading mt-3 text-2xl text-on-accent">
            Let’s make something useful.
          </h2>
          <Link
            to="/contact"
            className="btn mt-5 border-ink bg-card text-content shadow-neo-sm hover:bg-accent-2"
          >
            Start a conversation
            <ArrowRight className="size-4" />
          </Link>
        </div>
      </div>

      <div className="border-t-[3px] border-ink bg-muted">
        <div className="container-custom flex flex-col items-center justify-between gap-4 py-5 text-sm text-secondary sm:flex-row">
          <p>© {new Date().getFullYear()} Sana Matusala. Built with care.</p>
          <button
            type="button"
            onClick={() => {
              window.scrollTo({ top: 0, behavior: "smooth" });
            }}
            className="inline-flex items-center gap-2 font-bold text-content transition-colors hover:text-primary"
          >
            Back to top
            <ArrowUp className="size-4" />
          </button>
        </div>
      </div>
    </footer>
  );
}
