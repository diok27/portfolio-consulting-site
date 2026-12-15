"use server";

import { headers } from "next/headers";
import { redirect } from "next/navigation";
import { revalidatePath } from "next/cache";
import { checkCredentials, endSession, isAdmin, noteFailure, startSession, tooManyAttempts } from "@/lib/adminAuth";
import { patchLead } from "@/lib/leadStore";

export async function login(form: FormData) {
  const h = await headers();
  const ip = h.get("x-forwarded-for")?.split(",")[0].trim() || h.get("x-real-ip") || "?";
  if (tooManyAttempts(ip)) redirect("/?e=limit");
  if (!checkCredentials(String(form.get("login") ?? ""), String(form.get("password") ?? ""))) {
    noteFailure(ip);
    redirect("/?e=1");
  }
  await startSession();
  redirect("/");
}

export async function logout() {
  await endSession();
  redirect("/");
}

export async function updateLead(form: FormData) {
  if (!(await isAdmin())) redirect("/");
  const id = Number(form.get("id"));
  const op = String(form.get("op"));
  if (op === "processed" || op === "new") await patchLead(id, { status: op });
  if (op === "delete") await patchLead(id, { deleted: true });
  if (op === "restore") await patchLead(id, { deleted: false });
  revalidatePath("/admin");
}
