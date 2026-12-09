"use server";

import { revalidatePath } from "next/cache";
import { supabase } from "@/lib/supabase";

export type SignState = {
  status: "idle" | "success" | "error";
  message?: string;
  errors?: { name?: string; message?: string };
};

export async function signGuestbook(_prev: SignState, formData: FormData): Promise<SignState> {
  const name = String(formData.get("name") ?? "").trim();
  const message = String(formData.get("message") ?? "").trim();

  const errors: SignState["errors"] = {};
  if (name.length < 1 || name.length > 40) errors.name = "Name must be 1–40 characters.";
  if (message.length < 1 || message.length > 280) errors.message = "Message must be 1–280 characters.";
  if (errors.name || errors.message) {
    return { status: "error", message: "Please fix the errors above.", errors };
  }

  if (!supabase) return { status: "error", message: "Guestbook is offline." };

  const { error } = await supabase.from("guestbook").insert([{ name, message }]);
  if (error) {
    console.error("Guestbook insert failed:", error);
    return { status: "error", message: "Something went wrong." };
  }

  revalidatePath("/guestbook");
  return { status: "success", message: "Thanks!" };
}
