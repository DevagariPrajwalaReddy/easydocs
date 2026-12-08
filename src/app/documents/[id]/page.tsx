import { notFound } from "next/navigation";
import { getSession } from "@/lib/session";
import { getDocument } from "@/lib/documents";
import Editor from "./Editor";
import Share from "./Share";

export default async function DocumentPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const { users, currentUser } = await getSession();
  const doc = await getDocument(id, currentUser.id);
  if (!doc) notFound();

  return (
    <Editor key={doc.id} id={doc.id} initialTitle={doc.title} initialContent={doc.content}
      share={doc.owner_id === currentUser.id
        ? <Share id={doc.id} users={users.filter((u) => u.id !== currentUser.id)} />
        : <span className="rounded-full bg-green-100 px-3 py-1 text-sm">Shared with you</span>} />
  );
}