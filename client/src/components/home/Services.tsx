import { ArrowRight } from "lucide-react";
import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import SectionTitle from "../common/SectionTitle";

const services = [
  {
    title: "Full-stack web development",
    description:
      "Build a complete web product, from a clear, responsive interface to dependable server-side features.",
    technologies: ["React", "TypeScript", "Node.js", "PostgreSQL"],
  },
  {
    title: "Frontend development",
    description:
      "Turn designs and product ideas into accessible, responsive experiences that feel polished on every screen.",
    technologies: ["React", "TypeScript", "Tailwind CSS"],
  },
  {
    title: "Backend & API development",
    description:
      "Create the APIs, data models, and integrations that help an application work reliably end to end.",
    technologies: ["Node.js", "REST APIs", "PostgreSQL"],
  },
];

const process = [
  {
    title: "Understand",
    description: "Align on the goal, audience, constraints, and what success means.",
  },
  {
    title: "Plan",
    description: "Agree on scope, technical direction, and practical milestones.",
  },
  {
    title: "Build",
    description: "Develop the solution in focused steps and share progress along the way.",
  },
  {
    title: "Refine",
    description: "Test the experience, incorporate feedback, and prepare the final handoff.",
  },
];

export default function Services() {
  return (
    <section
      id="services"
      className="container-custom border-t border-border py-24"
    >
      <SectionTitle
        eyebrow="Services & process"
        title="From first idea to finished product."
        description="Practical full-stack support for teams and people building useful web products. We’ll agree on the scope and priorities before work begins."
      />

      <div className="grid gap-5 md:grid-cols-3">
        {services.map((service, index) => (
          <motion.article
            key={service.title}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.15 }}
            transition={{ duration: 0.4, delay: index * 0.08 }}
            className="card"
          >
            <h3 className="heading text-xl">{service.title}</h3>
            <p className="mt-3 leading-7 text-secondary">
              {service.description}
            </p>
            <ul
              className="mt-5 flex flex-wrap gap-2"
              aria-label={`${service.title} technologies`}
            >
              {service.technologies.map((technology) => (
                <li key={technology} className="badge">
                  {technology}
                </li>
              ))}
            </ul>
          </motion.article>
        ))}
      </div>

      <div className="mt-16">
        <h3 className="heading mb-6 text-2xl">A clear, collaborative process</h3>
        <ol className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {process.map((step, index) => (
            <li
              key={step.title}
              className="border-[3px] border-ink bg-card p-5 shadow-neo"
            >
              <span className="text-xs font-black uppercase tracking-widest text-primary">
                Step 0{index + 1}
              </span>
              <h4 className="heading mt-3 text-lg">{step.title}</h4>
              <p className="mt-2 text-sm leading-6 text-secondary">
                {step.description}
              </p>
            </li>
          ))}
        </ol>
      </div>

      <Link to="/contact" className="btn-primary mt-8">
        Discuss a project
        <ArrowRight className="size-4" />
      </Link>
    </section>
  );
}
