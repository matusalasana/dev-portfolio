import {
  ArrowRight,
  ArrowUpRight,
  Blocks,
  Code2,
  Database,
  HeartHandshake,
  Lightbulb,
  Rocket,
  Server,
  Sparkles,
  Terminal,
} from "lucide-react";
import { Link } from "react-router-dom";
import DownloadResumeBtn from "../../components/common/DownloadResumeBtn";
import SectionTitle from "../../components/common/SectionTitle";

const toolkit = [
  { label: "React", icon: Code2 },
  { label: "TypeScript", icon: Terminal },
  { label: "Node.js", icon: Server },
  { label: "PostgreSQL", icon: Database },
  { label: "REST APIs", icon: Blocks },
];

const principles = [
  {
    number: "01",
    title: "Clarity before code",
    description:
      "I start by understanding the problem and the people using the product, then choose the simplest approach that fits.",
    icon: Lightbulb,
  },
  {
    number: "02",
    title: "Build with intention",
    description:
      "Thoughtful interfaces, maintainable code, and reliable backend behavior all matter to the finished experience.",
    icon: Code2,
  },
  {
    number: "03",
    title: "Keep improving",
    description:
      "I learn by shipping, listening to feedback, and refining the details that make a product easier to use.",
    icon: Rocket,
  },
];

const process = [
  {
    title: "Understand",
    description: "Align on the goal, constraints, and what success should feel like.",
  },
  {
    title: "Shape",
    description: "Break the problem into a clear structure and practical milestones.",
  },
  {
    title: "Build",
    description: "Deliver a polished solution with attention to the whole stack.",
  },
  {
    title: "Refine",
    description: "Test, gather feedback, and improve the result before calling it done.",
  },
];

export default function About() {
  return (
    <div className="overflow-hidden bg-background text-content">
      <section className="container-custom grid items-center gap-12 py-16 md:py-24 lg:grid-cols-[1.1fr_0.9fr] lg:gap-20">
        <div>
          <div className="mb-5 flex items-center gap-3">
            <span className="h-px w-10 bg-primary" />
            <span className="text-xs font-bold uppercase tracking-[0.25em] text-primary">
              A little about me
            </span>
          </div>

          <h1 className="heading max-w-3xl text-4xl leading-[1.1] sm:text-5xl lg:text-6xl">
            I turn ideas into{" "}
            <span className="bg-accent px-2 text-on-accent">
              useful digital experiences.
            </span>
          </h1>

          <p className="mt-6 max-w-2xl text-lg leading-8 text-secondary">
            I’m Sana, a full-stack developer who enjoys connecting thoughtful
            interface design with dependable backend engineering. I build with
            React, TypeScript, Node.js, and PostgreSQL—and I’m always looking for
            a better way to solve the problem in front of me.
          </p>

          <div className="mt-8 flex flex-wrap gap-4">
            <Link to="/projects" className="btn-primary">
              Explore my work
              <ArrowRight className="size-4" />
            </Link>
            <DownloadResumeBtn />
          </div>
        </div>

        <div className="relative mx-auto w-full max-w-md">
          <div className="absolute -right-3 -top-3 h-full w-full border-[3px] border-primary bg-accent-2" />
          <figure className="relative border-[3px] border-ink bg-card p-3 shadow-neo-lg">
            <img
              src="/Picture_of_Sana.jpg"
              alt="Sana Matusala"
              className="aspect-[4/5] w-full border-[3px] border-ink object-cover"
            />
            <figcaption className="flex items-center justify-between gap-4 px-2 py-4">
              <div>
                <p className="heading text-lg">Sana Matusala</p>
                <p className="mt-1 text-sm text-secondary">
                  Full-stack developer
                </p>
              </div>
              <Sparkles className="size-6 shrink-0 text-primary" />
            </figcaption>
          </figure>
          <div className="absolute -bottom-5 -left-5 hidden rotate-[-4deg] border-[3px] border-ink bg-accent px-4 py-3 font-bold uppercase tracking-wide text-on-accent shadow-neo sm:block">
            Build with care
          </div>
        </div>
      </section>

      <section className="border-y-[3px] border-ink bg-muted py-8">
        <div className="container-custom">
          <p className="mb-4 text-xs font-bold uppercase tracking-[0.2em] text-secondary">
            Tools I work with
          </p>
          <div className="flex flex-wrap gap-3">
            {toolkit.map(({ label, icon: Icon }) => (
              <span
                key={label}
                className="inline-flex items-center gap-2 border-2 border-ink bg-card px-4 py-2 text-sm font-bold text-content shadow-neo-sm"
              >
                <Icon className="size-4 text-primary" />
                {label}
              </span>
            ))}
          </div>
        </div>
      </section>

      <section className="container-custom py-20 md:py-24">
        <SectionTitle
          eyebrow="My approach"
          title="Good work is built on good choices."
          description="I care about the thinking behind the interface as much as the code that brings it to life."
        />
        <div className="grid gap-5 md:grid-cols-3">
          {principles.map(({ number, title, description, icon: Icon }) => (
            <article
              key={number}
              className="card group transition-transform duration-200 hover:-translate-y-1"
            >
              <div className="flex items-center justify-between">
                <span className="badge">{number}</span>
                <Icon className="size-6 text-primary transition-transform group-hover:rotate-[-8deg]" />
              </div>
              <h2 className="heading mt-8 text-xl">{title}</h2>
              <p className="mt-3 leading-7 text-secondary">{description}</p>
            </article>
          ))}
        </div>
      </section>

      <section className="border-y-[3px] border-ink bg-card py-20 md:py-24">
        <div className="container-custom">
          <SectionTitle
            eyebrow="From idea to impact"
            title="A thoughtful process, from start to finish."
            description="Every project is different, but a clear process helps turn uncertainty into steady progress."
          />
          <ol className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {process.map((step, index) => (
              <li
                key={step.title}
                className="relative border-[3px] border-ink bg-background p-5 shadow-neo"
              >
                <span className="text-xs font-black uppercase tracking-widest text-primary">
                  Step 0{index + 1}
                </span>
                <h3 className="heading mt-3 text-lg">{step.title}</h3>
                <p className="mt-2 text-sm leading-6 text-secondary">
                  {step.description}
                </p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section className="container-custom py-20 md:py-24">
        <div className="relative overflow-hidden border-[3px] border-ink bg-primary p-8 text-on-primary shadow-neo-lg md:p-12">
          <div className="pointer-events-none absolute -right-10 -top-12 size-48 rounded-full border-[24px] border-on-primary/10" />
          <div className="relative max-w-3xl">
            <div className="mb-4 flex items-center gap-2 text-on-primary">
              <HeartHandshake className="size-5" />
              <span className="text-xs font-bold uppercase tracking-[0.2em]">
                Let’s work together
              </span>
            </div>
            <h2 className="heading text-3xl text-on-primary sm:text-4xl">
              Have a meaningful problem to solve?
            </h2>
            <p className="mt-4 max-w-2xl leading-7 text-on-primary/85">
              I’m open to internships, freelance opportunities, and thoughtful
              collaborations. Tell me what you’re building and let’s explore
              what we can make together.
            </p>
            <Link
              to="/contact"
              className="btn mt-7 border-ink bg-accent text-on-accent shadow-neo hover:bg-card"
            >
              Get in touch
              <ArrowUpRight className="size-4" />
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
