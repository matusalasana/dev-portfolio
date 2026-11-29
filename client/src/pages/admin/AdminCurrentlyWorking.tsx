import { useState } from "react";
import { Plus } from "lucide-react";
import { useCurrentlyWorking, useDeleteCurrentlyWorking } from "../../hooks/currentlyWorking";
import CurrentlyWorkingCard from "../../components/admin/CurrentlyWorkingCard";
import CurrentlyWorkingForm from "../../components/admin/CurrentlyWorkingForm";
import type { CurrentlyWorkingItem } from "../../types/currentlyWorking";
import { Skeleton } from "../../utils/skeleton";
import { getErrorMessage } from "../../utils/getErrorMessage";

export default function AdminCurrentlyWorking() {
  const { data: items = [], isLoading, isError, error } = useCurrentlyWorking();
  const { mutate: deleteItem, isPending: isDeleting } =
    useDeleteCurrentlyWorking();
  const [selectedItem, setSelectedItem] = useState<CurrentlyWorkingItem>();
  const [formOpen, setFormOpen] = useState(false);

  const closeForm = () => {
    setFormOpen(false);
    setSelectedItem(undefined);
  };

  return (
    <div className="container-custom section min-h-screen space-y-6 bg-background text-content">
      <div className="flex-between mb-10 gap-4">
        <div>
          <h1 className="heading text-3xl">Currently Working On</h1>
          <p className="subheading mt-2">Manage the items shown on the home page.</p>
        </div>
        <button
          type="button"
          onClick={() => {
            setSelectedItem(undefined);
            setFormOpen(true);
          }}
          className="btn-primary shrink-0"
        >
          <Plus className="size-4" />
          Add item
        </button>
      </div>

      {isLoading ? (
        <div className="grid gap-6 md:grid-cols-2">
          {Array.from({ length: 2 }).map((_, index) => (
            <div className="card space-y-3" key={index}>
              <Skeleton className="h-5 w-48" />
              <Skeleton className="h-4 w-full" />
              <Skeleton className="h-4 w-3/4" />
            </div>
          ))}
        </div>
      ) : isError ? (
        <p role="alert" className="error-text">{getErrorMessage(error)}</p>
      ) : items.length === 0 ? (
        <p className="card text-secondary">
          No current work items yet. Add one to show it on the home page.
        </p>
      ) : (
        <div className="grid gap-6 md:grid-cols-2">
          {items.map((item) => (
            <CurrentlyWorkingCard
              key={item.id}
              item={item}
              isDeleting={isDeleting}
              onEdit={() => {
                setSelectedItem(item);
                setFormOpen(true);
              }}
              onDelete={() => deleteItem(item.id)}
            />
          ))}
        </div>
      )}

      {formOpen && (
        <CurrentlyWorkingForm item={selectedItem} onClose={closeForm} />
      )}
    </div>
  );
}
