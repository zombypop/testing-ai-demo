"use server";

import { revalidatePath } from "next/cache";
import { createClient } from "@/lib/supabase/server";

export async function addTodo(formData: FormData) {
  const task = String(formData.get("task") ?? "").trim();
  if (!task) return;

  const supabase = await createClient();
  const { error } = await supabase.from("todos").insert({ task });
  if (error) throw new Error(error.message);

  revalidatePath("/protected");
}

export async function toggleTodo(id: number, isComplete: boolean) {
  const supabase = await createClient();
  const { error } = await supabase
    .from("todos")
    .update({ is_complete: isComplete })
    .eq("id", id);
  if (error) throw new Error(error.message);

  revalidatePath("/protected");
}

export async function deleteTodo(id: number) {
  const supabase = await createClient();
  const { error } = await supabase.from("todos").delete().eq("id", id);
  if (error) throw new Error(error.message);

  revalidatePath("/protected");
}
