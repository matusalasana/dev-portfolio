import type { Request, Response } from "express";
import { CurrentlyWorkingService } from "./currently-working.service.js";

const getItems = async (_: Request, res: Response) => {
  try {
    res.status(200).json(await CurrentlyWorkingService.getItems());
  } catch (error) {
    res.status(500).json({
      error:
        error instanceof Error
          ? error.message
          : "Failed to get currently working items",
    });
  }
};

const createItem = async (req: Request, res: Response) => {
  try {
    res.status(201).json(
      await CurrentlyWorkingService.createItem(req.body),
    );
  } catch (error) {
    res.status(500).json({
      error:
        error instanceof Error
          ? error.message
          : "Failed to create currently working item",
    });
  }
};

const updateItem = async (req: Request, res: Response) => {
  try {
    res.status(200).json(
      await CurrentlyWorkingService.updateItem(
        req.params.id as string,
        req.body,
      ),
    );
  } catch (error) {
    const notFound =
      error instanceof Error &&
      error.message === "Currently working item not found";
    res.status(notFound ? 404 : 500).json({
      error:
        error instanceof Error
          ? error.message
          : "Failed to update currently working item",
    });
  }
};

const deleteItem = async (req: Request, res: Response) => {
  try {
    await CurrentlyWorkingService.deleteItem(req.params.id as string);
    res.status(200).json({ message: "Currently working item deleted" });
  } catch (error) {
    const notFound =
      error instanceof Error &&
      error.message === "Currently working item not found";
    res.status(notFound ? 404 : 500).json({
      error:
        error instanceof Error
          ? error.message
          : "Failed to delete currently working item",
    });
  }
};

export const CurrentlyWorkingController = {
  getItems,
  createItem,
  updateItem,
  deleteItem,
};
