"use client";

import { useAction } from "next-safe-action/hooks";
import { format } from "date-fns";
import { Card, CardContent } from "@/components/ui/card";
import { Checkbox } from "@/components/ui/checkbox";
import { Button } from "@/components/ui/button";
import { updateTodo, deleteTodo } from "@/actions/todos";
import { Trash2, Calendar } from "lucide-react";
import { cn } from "@/lib/utils";
import { EditTodoDialog } from "./edit-todo-dialog";
import type { Todo } from "@/database/schema";

interface TodoCardProps {
  todo: Todo;
}

export function TodoCard({ todo }: TodoCardProps) {
  const { execute: executeUpdate } = useAction(updateTodo);
  const { execute: executeDelete, status } = useAction(deleteTodo);

  const handleToggleComplete = () => {
    executeUpdate({ id: todo.id, completed: !todo.completed });
  };

  const handleDelete = () => {
    executeDelete({ id: todo.id });
  };

  return (
    <Card className={cn(todo.completed && "opacity-60")}>
      <CardContent className="flex items-center gap-4 p-4">
        <Checkbox
          checked={todo.completed}
          onCheckedChange={handleToggleComplete}
        />
        <div className="flex-1 min-w-0">
          <p
            className={cn(
              "font-medium truncate",
              todo.completed && "line-through text-muted-foreground"
            )}
          >
            {todo.title}
          </p>
          {todo.dueDate && (
            <p className="text-sm text-muted-foreground flex items-center gap-1">
              <Calendar className="h-3 w-3" />
              {format(new Date(todo.dueDate), "PPP")}
            </p>
          )}
        </div>
        <EditTodoDialog todo={todo} />
        <Button
          variant="ghost"
          size="icon"
          onClick={handleDelete}
          disabled={status === "executing"}
        >
          <Trash2 className="h-4 w-4 text-destructive" />
        </Button>
      </CardContent>
    </Card>
  );
}
