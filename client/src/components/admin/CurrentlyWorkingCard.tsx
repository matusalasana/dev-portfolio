import { Edit, Trash2 } from "lucide-react";
import type { CurrentlyWorkingItem } from "../../types/currentlyWorking";

type Props = {
  item: CurrentlyWorkingItem;
  isDeleting: boolean;
  onEdit: () => void;
  onDelete: () => void;
};

export default function CurrentlyWorkingCard({
  item,
  isDeleting,
  onEdit,
  onDelete,
}: Props) {
  return (
    <article className="card">
      <div className="flex items-start justify-between gap-4">
        <div>
          <h2 className="heading text-lg">{item.title}</h2>
          <p className="mt-2 text-sm leading-6 text-secondary">
            {item.description}
          </p>
          <p className="mt-4 text-xs font-bold uppercase tracking-wide text-secondary">
            Display order: {item.orderIndex}
          </p>
        </div>
        <div className="flex shrink-0 gap-1">
          <button
            type="button"
            onClick={onEdit}
            className="rounded-lg p-2 text-secondary transition-colors hover:bg-muted hover:text-primary"
            aria-label={`Edit ${item.title}`}
          >
            <Edit size={17} />
          </button>
          <button
            type="button"
            onClick={onDelete}
            disabled={isDeleting}
            className="rounded-lg p-2 text-secondary transition-colors hover:bg-danger/10 hover:text-danger disabled:cursor-not-allowed disabled:opacity-50"
            aria-label={`Delete ${item.title}`}
          >
            <Trash2 size={17} />
          </button>
        </div>
      </div>
    </article>
  );
}
