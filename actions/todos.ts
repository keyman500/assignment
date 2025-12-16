"use server";

import { authActionClient } from "@/lib/safe-action";
import { db } from "@/database";
import { todos } from "@/database/schema";
import { eq, and } from "drizzle-orm";
import {
  createTodoSchema,
  updateTodoSchema,
  deleteTodoSchema,
} from "@/lib/validations/todo";
import { revalidatePath } from "next/cache";

export const createTodo = authActionClient
  .schema(createTodoSchema)
  .action(async ({ parsedInput, ctx }) => {
    const { title, dueDate } = parsedInput;
    const { userId } = ctx;

    const [newTodo] = await db
      .insert(todos)
      .values({
        userId,
        title,
        dueDate,
      })
      .returning();

    revalidatePath("/dashboard");
    return { success: true, todo: newTodo };
  });

export const updateTodo = authActionClient
  .schema(updateTodoSchema)
  .action(async ({ parsedInput, ctx }) => {
    const { id, ...updates } = parsedInput;
    const { userId } = ctx;

    const [updatedTodo] = await db
      .update(todos)
      .set({ ...updates, updatedAt: new Date() })
      .where(and(eq(todos.id, id), eq(todos.userId, userId)))
      .returning();

    if (!updatedTodo) {
      throw new Error("Todo not found");
    }

    revalidatePath("/dashboard");
    return { success: true, todo: updatedTodo };
  });

export const deleteTodo = authActionClient
  .schema(deleteTodoSchema)
  .action(async ({ parsedInput, ctx }) => {
    const { id } = parsedInput;
    const { userId } = ctx;

    const [deleted] = await db
      .delete(todos)
      .where(and(eq(todos.id, id), eq(todos.userId, userId)))
      .returning();

    if (!deleted) {
      throw new Error("Todo not found");
    }

    revalidatePath("/dashboard");
    return { success: true };
  });
