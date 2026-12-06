import { useCertifications } from "../../hooks/certifications/useCertifications";
import { useExperiences } from "../../hooks/experiences/useExperiences";
import { useProjects } from "../../hooks/projects/useProjects";
import { useSkills } from "../../hooks/skills/useSkills";

export default function Stats() {
  const projectsQuery = useProjects();
  const experiencesQuery = useExperiences();
  const certificationsQuery = useCertifications();
  const skillsQuery = useSkills();
  const queries = [
    projectsQuery,
    experiencesQuery,
    certificationsQuery,
    skillsQuery,
  ];

  if (queries.every((query) => query.isLoading)) {
    return (
      <section
        aria-label="Portfolio highlights loading"
        className="container-custom border-t border-border py-24"
      >
        <div className="grid grid-cols-2 gap-6 md:grid-cols-4">
          {Array.from({ length: 4 }, (_, index) => (
            <div key={index} className="card h-28 animate-pulse bg-muted" />
          ))}
        </div>
      </section>
    );
  }

  const stats = [
    {
      label: "Projects showcased",
      value: projectsQuery.isSuccess ? projectsQuery.data.length : null,
    },
    {
      label: "Experience entries",
      value: experiencesQuery.isSuccess ? experiencesQuery.data.length : null,
    },
    {
      label: "Credentials listed",
      value: certificationsQuery.isSuccess
        ? certificationsQuery.data.length
        : null,
    },
    {
      label: "Skills listed",
      value: skillsQuery.isSuccess ? skillsQuery.data.length : null,
    },
  ].filter((stat): stat is { label: string; value: number } => stat.value !== null);
  const hasErrors = queries.some((query) => query.isError);

  return (
    <section
      aria-labelledby="portfolio-highlights-title"
      className="container-custom border-t border-border py-24"
    >
      <div className="mb-10">
        <p className="mb-3 text-xs font-bold uppercase tracking-[0.25em] text-primary">
          Social proof
        </p>
        <h2 id="portfolio-highlights-title" className="heading text-3xl">
          A track record you can explore.
        </h2>
        <p className="mt-3 max-w-2xl text-secondary">
          A snapshot of the projects, experience, credentials, and skills
          represented in my portfolio.
        </p>
      </div>

      {hasErrors && (
        <p role="alert" className="mb-6 text-sm text-danger">
          Some portfolio highlights could not be loaded.
        </p>
      )}

      <div className="grid grid-cols-2 gap-6 md:grid-cols-4">
        {stats.map((stat) => (
          <div
            key={stat.label}
            className="card text-center transition-all duration-300 hover:-translate-y-1 hover:border-primary"
          >
            <p className="text-3xl font-bold text-primary">
              {stat.value}
            </p>

            <h3 className="mt-2 text-sm text-secondary">
              {stat.label}
            </h3>
          </div>
        ))}
      </div>
    </section>
  );
}