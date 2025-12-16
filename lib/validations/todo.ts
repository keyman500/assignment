import { z } from "zod";

export const createTodoSchema = z.object({
  title: z.string().min(1, "Title is required").max(255),
  dueDate: z.coerce.date().optional().nullable(),
});

export const updateTodoSchema = z.object({
  id: z.string().uuid(),
  title: z.string().min(1, "Title is required").max(255).optional(),
  dueDate: z.coerce.date().optional().nullable(),
  completed: z.boolean().optional(),
});

export const deleteTodoSchema = z.object({
  id: z.string().uuid(),
});
