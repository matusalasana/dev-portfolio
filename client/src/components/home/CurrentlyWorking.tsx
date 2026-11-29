import { useCurrentlyWorking } from "../../hooks/currentlyWorking";
import { Skeleton } from "../../utils/skeleton";
import { getErrorMessage } from "../../utils/getErrorMessage";
import SectionTitle from "../common/SectionTitle";

export default function CurrentlyWorking() {
  const { data: work = [], isLoading, isError, error } = useCurrentlyWorking();

  return (
    <section className="container-custom border-t border-border py-24">
      <SectionTitle
        eyebrow="Now"
        title="Currently Working On"
        description="What I'm building and learning right now."
      />

      {isLoading ? (
        <div className="grid gap-4 md:grid-cols-2" aria-label="Loading current work">
          {Array.from({ length: 4 }).map((_, index) => (
            <div className="card space-y-3" key={index}>
              <Skeleton className="h-5 w-2/3" />
              <Skeleton className="h-4 w-full" />
            </div>
          ))}
        </div>
      ) : isError ? (
        <p role="alert" className="card text-secondary">
          Unable to load current work: {getErrorMessage(error)}
        </p>
      ) : work.length === 0 ? (
        <p className="text-secondary">No current work listed right now.</p>
      ) : (
        <div className="grid gap-4 md:grid-cols-2">
          {work.map((item) => (
            <article
              key={item.id}
              className="card transition-all duration-300 hover:-translate-y-1 hover:border-primary"
            >
              <h3 className="heading text-lg">{item.title}</h3>
              <p className="mt-2 leading-relaxed text-secondary">
                {item.description}
              </p>
            </article>
          ))}
        </div>
      )}
    </section>
  );
}