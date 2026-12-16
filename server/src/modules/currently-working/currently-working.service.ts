import { CurrentlyWorkingRepository } from "./currently-working.repository.js";
import type {
  CreateCurrentlyWorkingInput,
  UpdateCurrentlyWorkingInput,
} from "./currently-working.validation.js";

const getItems = () => CurrentlyWorkingRepository.findAll();

const createItem = (data: CreateCurrentlyWorkingInput) =>
  CurrentlyWorkingRepository.create(data);

const updateItem = async (
  id: string,
  data: UpdateCurrentlyWorkingInput,
) => {
  const existing = await CurrentlyWorkingRepository.findById(id);
  if (!existing) throw new Error("Currently working item not found");

  return CurrentlyWorkingRepository.update(id, data);
};

const deleteItem = async (id: string) => {
  const existing = await CurrentlyWorkingRepository.findById(id);
  if (!existing) throw new Error("Currently working item not found");

  return CurrentlyWorkingRepository.remove(id);
};

export const CurrentlyWorkingService = {
  getItems,
  createItem,
  updateItem,
  deleteItem,
};
