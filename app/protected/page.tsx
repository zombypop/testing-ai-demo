import { redirect } from "next/navigation";
import { Suspense } from "react";
import { InfoIcon } from "lucide-react";

import { createClient } from "@/lib/supabase/server";
import { TodoList } from "./todos/todo-list";

async function AuthedTodos() {
  const supabase = await createClient();
  const { data, error } = await supabase.auth.getClaims();

  if (error || !data?.claims) {
    redirect("/auth/login");
  }

  return <TodoList />;
}

export default function ProtectedPage() {
  return (
    <div className="flex-1 w-full flex flex-col gap-12">
      <div className="bg-accent text-sm p-3 px-5 rounded-md text-foreground flex gap-3 items-center">
        <InfoIcon size="16" strokeWidth={2} />
        Signed in. Your todos are private to your account (row-level security).
      </div>
      <div className="flex flex-col gap-2 items-start">
        <h2 className="font-bold text-2xl mb-4">Your todos</h2>
        <Suspense fallback={<p className="text-sm text-muted-foreground">Loading…</p>}>
          <AuthedTodos />
        </Suspense>
      </div>
    </div>
  );
}
