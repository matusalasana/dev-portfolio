import { asc, eq } from "drizzle-orm";
import { db } from "../../db/index.js";
import { currentlyWorking } from "../../db/schema/currently-working.js";
import type {
  CreateCurrentlyWorkingInput,
  UpdateCurrentlyWorkingInput,
} from "./currently-working.validation.js";

const findAll = async () =>
  db
    .select()
    .from(currentlyWorking)
    .orderBy(asc(currentlyWorking.orderIndex), asc(currentlyWorking.createdAt));

const findById = async (id: string) => {
  const result = await db
    .select()
    .from(currentlyWorking)
    .where(eq(currentlyWorking.id, id));

  return result[0] ?? null;
};

const create = async (data: CreateCurrentlyWorkingInput) => {
  const result = await db
    .insert(currentlyWorking)
    .values(data)
    .returning();

  return result[0];
};

const update = async (id: string, data: UpdateCurrentlyWorkingInput) => {
  const result = await db
    .update(currentlyWorking)
    .set({ ...data, updatedAt: new Date() })
    .where(eq(currentlyWorking.id, id))
    .returning();

  return result[0];
};

const remove = async (id: string) => {
  const result = await db
    .delete(currentlyWorking)
    .where(eq(currentlyWorking.id, id))
    .returning();

  return result.length > 0;
};

export const CurrentlyWorkingRepository = {
  findAll,
  findById,
  create,
  update,
  remove,
};
