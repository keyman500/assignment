import { TodoCard } from "./todo-card";
import { Pagination } from "./pagination";
import { SearchFilter } from "./search-filter";
import type { Todo } from "@/database/schema";

interface TodoListProps {
  todos: Todo[];
  totalPages: number;
}

export function TodoList({ todos, totalPages }: TodoListProps) {
  return (
    <div>
      <SearchFilter />
      {todos.length === 0 ? (
        <div className="p-8 border-2 border-dashed border-muted rounded-lg text-center text-muted-foreground">
          No tasks found. Try adjusting your search or add some tasks!
        </div>
      ) : (
        <>
          <div className="space-y-3">
            {todos.map((todo) => (
              <TodoCard key={todo.id} todo={todo} />
            ))}
          </div>
          <Pagination totalPages={totalPages} />
        </>
      )}
    </div>
  );
}
