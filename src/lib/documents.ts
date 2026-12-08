import { db } from "./supabase";
import { canAccess } from "./access";

export async function getDocument(id: string, userId: string) {
  const { data } = await db.from("documents")
    .select("*, document_shares(user_id)").eq("id", id).maybeSingle();
  if (!data) return null;
  const shared = data.document_shares.map((s: { user_id: string }) => s.user_id);
  return canAccess(data.owner_id, shared, userId) ? data : null;
}