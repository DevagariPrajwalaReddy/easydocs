"use server";

import { fileToDocument, MAX_BYTES } from "@/lib/import";
import { cookies } from "next/headers";
import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import { db } from "@/lib/supabase";
import { getSession } from "@/lib/session";
import { getDocument } from "@/lib/documents";

export async function switchUser(formData: FormData) {
  const id = String(formData.get("userId"));
  (await cookies()).set("userId", id, { httpOnly: true, path: "/" });
  revalidatePath("/", "layout");
}

export async function createDocument() {
  const { currentUser } = await getSession();
  const { data, error } = await db.from("documents")
    .insert({ owner_id: currentUser.id }).select("id").single();
  if (error) throw new Error(error.message);
  redirect(`/documents/${data.id}`);
}

export async function saveDocument(id: string, title: string, content: string) {
  const { currentUser } = await getSession();
  const name = title.trim();
  if (!name || name.length > 200) return { error: "Title must be 1-200 characters" };
  if (content.length > 500_000) return { error: "Document is too large" };
  if (!(await getDocument(id, currentUser.id))) return { error: "Access denied" };

  const { error } = await db.from("documents")
    .update({ title: name, content, updated_at: new Date().toISOString() })
    .eq("id", id);
  return { error: error ? "Could not save" : null };
}

export async function shareDocument(id: string, _message: string, formData: FormData) {
  const { users, currentUser } = await getSession();
  const doc = await getDocument(id, currentUser.id);
  if (doc?.owner_id !== currentUser.id) return "Only the owner can share";

  const target = users.find((u) => u.id === formData.get("userId"));
  if (!target || target.id === currentUser.id) return "Choose another user";

  const { error } = await db.from("document_shares")
    .upsert({ document_id: id, user_id: target.id });
  return error ? "Could not share" : `Shared with ${target.name}`;
}

export async function uploadDocument(_message: string, formData: FormData) {
  const { currentUser } = await getSession();
  const file = formData.get("file");
  if (!(file instanceof File)) return "Choose a file";
  if (file.size > MAX_BYTES) return "File must be under 500 KB";

  let doc;
  try {
    doc = fileToDocument(file.name, await file.text());
  } catch (e) {
    return (e as Error).message;
  }

  const { data, error } = await db.from("documents")
    .insert({ ...doc, owner_id: currentUser.id }).select("id").single();
  if (error) return "Could not upload";
  redirect(`/documents/${data.id}`);
}

export async function deleteDocument(id: string) {
  const { currentUser } = await getSession();
  const { error } = await db.from("documents")
    .delete().eq("id", id).eq("owner_id", currentUser.id);
  if (error) throw new Error("Could not delete");
  revalidatePath("/");
}