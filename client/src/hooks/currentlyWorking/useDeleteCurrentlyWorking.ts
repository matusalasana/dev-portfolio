import { useMutation, useQueryClient } from "@tanstack/react-query";
import { toast } from "react-hot-toast";
import api from "../../api";
import { getErrorMessage } from "../../utils/getErrorMessage";

export const useDeleteCurrentlyWorking = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async (id: string) =>
      (await api.delete(`/currently-working/${id}`)).data,
    onSuccess: () => {
      toast.success("Currently working item deleted");
      queryClient.invalidateQueries({ queryKey: ["currently-working"] });
    },
    onError: (error) => toast.error(getErrorMessage(error)),
  });
};
