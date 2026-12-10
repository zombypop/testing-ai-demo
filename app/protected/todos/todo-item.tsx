"use client";

import { useTransition } from "react";
import { Trash2 } from "lucide-react";
import { Checkbox } from "@/components/ui/checkbox";
import { Button } from "@/components/ui/button";
import { deleteTodo, toggleTodo } from "./actions";

export type Todo = {
  id: number;
  task: string;
  is_complete: boolean;
};

export function TodoItem({ todo }: { todo: Todo }) {
  const [pending, startTransition] = useTransition();

  return (
    <li className="flex items-center gap-3 rounded-md border px-3 py-2">
      <Checkbox
        id={`todo-${todo.id}`}
        checked={todo.is_complete}
        disabled={pending}
        onCheckedChange={(checked) =>
          startTransition(() => toggleTodo(todo.id, checked === true))
        }
      />
      <label
        htmlFor={`todo-${todo.id}`}
        className={`flex-1 text-sm ${todo.is_complete ? "line-through text-muted-foreground" : ""}`}
      >
        {todo.task}
      </label>
      <Button
        variant="ghost"
        size="icon"
        aria-label={`Delete "${todo.task}"`}
        disabled={pending}
        onClick={() => startTransition(() => deleteTodo(todo.id))}
      >
        <Trash2 className="h-4 w-4" />
      </Button>
    </li>
  );
}
