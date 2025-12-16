import { TodoCard } from "./todo-card";
import { Pagination } from "./pagination";
import type { Todo } from "@/database/schema";

interface TodoListProps {
  todos: Todo[];
  totalPages: number;
}

export function TodoList({ todos, totalPages }: TodoListProps) {
  if (todos.length === 0) {
    return (
      <div className="p-8 border-2 border-dashed border-muted rounded-lg text-center text-muted-foreground">
        No tasks yet. Start adding some tasks!
      </div>
    );
  }

  return (
    <div>
      <div className="space-y-3">
        {todos.map((todo) => (
          <TodoCard key={todo.id} todo={todo} />
        ))}
      </div>
      <Pagination totalPages={totalPages} />
    </div>
  );
}
