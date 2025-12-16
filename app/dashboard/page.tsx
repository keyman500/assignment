import { UserButton } from "@clerk/nextjs";
import { currentUser, auth } from "@clerk/nextjs/server";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { AddTodoDialog } from "@/components/todos/add-todo-dialog";
import { TodoList } from "@/components/todos/todo-list";
import { db } from "@/database";
import { todos } from "@/database/schema";
import { eq, desc, asc, count, and, ilike } from "drizzle-orm";

interface DashboardPageProps {
  searchParams: Promise<{ page?: string; search?: string; sort?: string }>;
}

export default async function DashboardPage({
  searchParams,
}: DashboardPageProps) {
  const user = await currentUser();
  const { userId } = await auth();
  const params = await searchParams;

  const page = Number(params.page) || 1;
  const search = params.search || "";
  const sort = params.sort || "created_desc";
  const limit = 10;
  const offset = (page - 1) * limit;

  // Build where conditions
  const whereConditions = search
    ? and(eq(todos.userId, userId!), ilike(todos.title, `%${search}%`))
    : eq(todos.userId, userId!);

  // Determine sort order
  const getOrderBy = () => {
    switch (sort) {
      case "created_asc":
        return asc(todos.createdAt);
      case "date_asc":
        return asc(todos.dueDate);
      case "date_desc":
        return desc(todos.dueDate);
      case "created_desc":
      default:
        return desc(todos.createdAt);
    }
  };

  const [todoList, [{ total }]] = await Promise.all([
    db
      .select()
      .from(todos)
      .where(whereConditions)
      .orderBy(getOrderBy())
      .limit(limit)
      .offset(offset),
    db.select({ total: count() }).from(todos).where(whereConditions),
  ]);

  const totalPages = Math.ceil(total / limit);

  return (
    <div className="min-h-screen bg-background">
      <header className="border-b">
        <div className="max-w-4xl mx-auto px-4 py-4 flex items-center justify-between">
          <div className="flex items-center gap-4">
            <h1 className="text-xl font-bold">Todo App</h1>
            <AddTodoDialog />
          </div>
          <div className="flex items-center gap-4">
            <span className="text-sm text-muted-foreground">
              Welcome, {user?.firstName || "User"}!
            </span>
            <UserButton afterSignOutUrl="/" />
          </div>
        </div>
      </header>

      <main className="max-w-4xl mx-auto px-4 py-8">
        <Card>
          <CardHeader>
            <CardTitle>Your Tasks</CardTitle>
            <CardDescription>
              Manage your tasks and stay organized.
            </CardDescription>
          </CardHeader>
          <CardContent>
            <TodoList todos={todoList} totalPages={totalPages} />
          </CardContent>
        </Card>
      </main>
    </div>
  );
}
