import {
  Card,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";

export default function AuthLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className="min-h-screen flex flex-col items-center justify-center bg-background p-4">
      <div className="w-full max-w-md space-y-6">
        <Card className="border-0 shadow-none bg-transparent">
          <CardHeader className="text-center pb-0">
            <CardTitle className="text-2xl">Todo App</CardTitle>
            <CardDescription>Manage your tasks efficiently</CardDescription>
          </CardHeader>
        </Card>
        {children}
      </div>
    </div>
  );
}
