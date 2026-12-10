import { createClient } from "@/lib/supabase/server";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { addTodo } from "./actions";
import { TodoItem, type Todo } from "./todo-item";

export async function TodoList() {
  const supabase = await createClient();
  const { data: todos, error } = await supabase
    .from("todos")
    .select("id, task, is_complete")
    .order("inserted_at", { ascending: true })
    .returns<Todo[]>();

  return (
    <div className="flex flex-col gap-4 w-full max-w-xl">
      <form action={addTodo} className="flex gap-2">
        <Input
          name="task"
          placeholder="What needs doing?"
          maxLength={500}
          required
          aria-label="New todo"
        />
        <Button type="submit">Add</Button>
      </form>

      {error ? (
        <p className="text-sm text-destructive">
          Couldn&apos;t load todos: {error.message}. Has the migration in
          supabase/migrations been run?
        </p>
      ) : todos && todos.length > 0 ? (
        <ul className="flex flex-col gap-2">
          {todos.map((todo) => (
            <TodoItem key={todo.id} todo={todo} />
          ))}
        </ul>
      ) : (
        <p className="text-sm text-muted-foreground">No todos yet. Add one above.</p>
      )}
    </div>
  );
}
