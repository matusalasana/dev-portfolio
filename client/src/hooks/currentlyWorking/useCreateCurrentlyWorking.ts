import { useMutation, useQueryClient } from "@tanstack/react-query";
import { toast } from "react-hot-toast";
import api from "../../api";
import type { CurrentlyWorkingFormData } from "../../schema/currentlyWorking";
import { getErrorMessage } from "../../utils/getErrorMessage";

export const useCreateCurrentlyWorking = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async (data: CurrentlyWorkingFormData) =>
      (await api.post("/currently-working", data)).data,
    onSuccess: () => {
      toast.success("Currently working item created");
      queryClient.invalidateQueries({ queryKey: ["currently-working"] });
    },
    onError: (error) => toast.error(getErrorMessage(error)),
  });
};
