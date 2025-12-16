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
import { eq, desc, count } from "drizzle-orm";

interface DashboardPageProps {
  searchParams: Promise<{ page?: string }>;
}

export default async function DashboardPage({
  searchParams,
}: DashboardPageProps) {
  const user = await currentUser();
  const { userId } = await auth();
  const params = await searchParams;

  const page = Number(params.page) || 1;
  const limit = 10;
  const offset = (page - 1) * limit;

  const [todoList, [{ total }]] = await Promise.all([
    db
      .select()
      .from(todos)
      .where(eq(todos.userId, userId!))
      .orderBy(desc(todos.createdAt))
      .limit(limit)
      .offset(offset),
    db
      .select({ total: count() })
      .from(todos)
      .where(eq(todos.userId, userId!)),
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
