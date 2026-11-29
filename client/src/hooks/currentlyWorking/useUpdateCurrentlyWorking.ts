import { useMutation, useQueryClient } from "@tanstack/react-query";
import { toast } from "react-hot-toast";
import api from "../../api";
import type { CurrentlyWorkingFormData } from "../../schema/currentlyWorking";
import { getErrorMessage } from "../../utils/getErrorMessage";

type UpdateCurrentlyWorkingInput = {
  id: string;
  data: CurrentlyWorkingFormData;
};

export const useUpdateCurrentlyWorking = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async ({ id, data }: UpdateCurrentlyWorkingInput) =>
      (await api.patch(`/currently-working/${id}`, data)).data,
    onSuccess: () => {
      toast.success("Currently working item updated");
      queryClient.invalidateQueries({ queryKey: ["currently-working"] });
    },
    onError: (error) => toast.error(getErrorMessage(error)),
  });
};
