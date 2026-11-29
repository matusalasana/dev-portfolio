import { useQuery } from "@tanstack/react-query";
import api from "../../api";
import type { CurrentlyWorkingItem } from "../../types/currentlyWorking";

const getCurrentlyWorking = async (): Promise<CurrentlyWorkingItem[]> => {
  const response = await api.get("/currently-working");
  return response.data;
};

export const useCurrentlyWorking = () =>
  useQuery({
    queryKey: ["currently-working"],
    queryFn: getCurrentlyWorking,
  });
