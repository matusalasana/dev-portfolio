import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import {
  createCurrentlyWorkingSchema,
  type CurrentlyWorkingFormData,
  type CurrentlyWorkingFormInput,
} from "../../schema/currentlyWorking";
import type { CurrentlyWorkingItem } from "../../types/currentlyWorking";
import {
  useCreateCurrentlyWorking,
  useUpdateCurrentlyWorking,
} from "../../hooks/currentlyWorking";

type Props = {
  item?: CurrentlyWorkingItem;
  onClose: () => void;
};

export default function CurrentlyWorkingForm({ item, onClose }: Props) {
  const { mutate: create, isPending: creating } = useCreateCurrentlyWorking();
  const { mutate: update, isPending: updating } = useUpdateCurrentlyWorking();
  const isPending = creating || updating;
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<CurrentlyWorkingFormInput, unknown, CurrentlyWorkingFormData>({
    resolver: zodResolver(createCurrentlyWorkingSchema),
    defaultValues: item
      ? {
          title: item.title,
          description: item.description,
          orderIndex: item.orderIndex,
        }
      : { title: "", description: "", orderIndex: 0 },
  });

  const onSubmit = (data: CurrentlyWorkingFormData) => {
    if (item) {
      update({ id: item.id, data }, { onSuccess: onClose });
    } else {
      create(data, { onSuccess: onClose });
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-content/40 p-4">
      <form
        onSubmit={handleSubmit(onSubmit)}
        className="card max-h-[90vh] w-full max-w-lg space-y-4 overflow-y-auto"
      >
        <div>
          <h2 className="heading text-xl">
            {item ? "Edit current work" : "Add current work"}
          </h2>
          <p className="subheading mt-1 text-sm">
            This content appears in the home page’s “Currently Working On” section.
          </p>
        </div>

        <div>
          <label className="label" htmlFor="current-work-title">Title</label>
          <input
            id="current-work-title"
            {...register("title")}
            className="input"
            maxLength={160}
            disabled={isPending}
          />
          {errors.title && <p className="error-text mt-1">{errors.title.message}</p>}
        </div>

        <div>
          <label className="label" htmlFor="current-work-description">Description</label>
          <textarea
            id="current-work-description"
            {...register("description")}
            className="textarea"
            maxLength={500}
            disabled={isPending}
          />
          {errors.description && (
            <p className="error-text mt-1">{errors.description.message}</p>
          )}
        </div>

        <div>
          <label className="label" htmlFor="current-work-order">Display order</label>
          <input
            id="current-work-order"
            {...register("orderIndex")}
            type="number"
            min="0"
            step="1"
            className="input"
            disabled={isPending}
          />
          {errors.orderIndex && (
            <p className="error-text mt-1">{errors.orderIndex.message}</p>
          )}
        </div>

        <div className="flex justify-end gap-3 border-t border-border pt-4">
          <button
            type="button"
            onClick={onClose}
            disabled={isPending}
            className="btn-outline"
          >
            Cancel
          </button>
          <button type="submit" disabled={isPending} className="btn-primary">
            {isPending ? "Saving..." : item ? "Update" : "Create"}
          </button>
        </div>
      </form>
    </div>
  );
}
