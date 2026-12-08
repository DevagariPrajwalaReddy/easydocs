import Link from "next/link";
import { getSession } from "@/lib/session";
import { db } from "@/lib/supabase";
import { switchUser, createDocument } from "./actions";
import Upload from "./Upload";
import Sidebar from "./Sidebar";
import DeleteButton from "./DeleteButton";

const formatDate = (value: string) =>
  new Date(value).toLocaleString("en-IN", {
    dateStyle: "medium", timeStyle: "short", timeZone: "Asia/Kolkata",
  });

export default async function Home({ searchParams }: { searchParams: Promise<{ view?: string }> }) {
  const param = (await searchParams).view;
  const view = param === "owned" || param === "shared" ? param : "recent";
  const { users, currentUser } = await getSession();

  const { data: owned, error } = await db.from("documents")
    .select("id, title, owner_id, created_at, updated_at")
    .eq("owner_id", currentUser.id);
  if (error) throw new Error(error.message);
  const { data: shared, error: sharedError } = await db.from("documents")
    .select("id, title, owner_id, created_at, updated_at, document_shares!inner(user_id)")
    .eq("document_shares.user_id", currentUser.id);
  if (sharedError) throw new Error(sharedError.message);

  const list = view === "owned" ? owned : view === "shared" ? shared : [...owned, ...shared];
  const docs = [...list].sort((a, b) => Date.parse(b.updated_at) - Date.parse(a.updated_at));
  const heading = { recent: "Recent documents", owned: "My documents", shared: "Shared with me" }[view];
  const ownerName = (id: string) =>
    id === currentUser.id ? "You" : users.find((u) => u.id === id)?.name;

  return (
    <main className="min-h-screen bg-white">
      <header className="flex items-center justify-between border-b px-6 py-3">
        <h1 className="text-xl font-semibold text-blue-600">📄 EasyDocs</h1>
        <form action={switchUser} className="flex items-center gap-2">
          <span className="text-sm text-gray-500">Signed in as</span>
          {users.map((u) => (
            <button key={u.id} name="userId" value={u.id}
              className={`rounded-full px-4 py-1 text-sm ${u.id === currentUser.id
                ? "bg-blue-600 text-white" : "bg-gray-100"}`}>
              {u.name}
            </button>
          ))}
        </form>
      </header>

      <div className="flex">
        <Sidebar view={view} />
        <div className="min-w-0 flex-1">
          <section className="bg-gray-100 px-6 py-6">
            <h2 className="mb-3">Start a new document</h2>
            <div className="flex flex-wrap gap-4">
              <form action={createDocument}>
                <button aria-label="Blank document"
                  className="h-40 w-32 rounded border bg-white text-5xl font-light text-blue-600 hover:border-blue-600">
                  +
                </button>
                <p className="mt-2 text-sm">Blank document</p>
              </form>
              <Upload />
            </div>
          </section>

          <section className="overflow-x-auto px-6 py-6">
            <h2 className="mb-3 font-medium">{heading}</h2>
            {docs.length === 0 ? (
              <p className="text-sm text-gray-500">No documents yet.</p>
            ) : (
              <table className="w-full text-left text-sm">
                <thead className="border-b text-gray-500">
                  <tr>
                    <th className="py-2">Name</th>
                    <th className="px-3">Owner</th>
                    <th className="px-3">Access</th>
                    <th className="px-3">Created</th>
                    <th className="px-3">Last modified</th>
                    <th><span className="sr-only">Actions</span></th>
                  </tr>
                </thead>
                <tbody>
                  {docs.map((d) => (
                    <tr key={d.id} className="border-b hover:bg-blue-50">
                      <td className="py-3">
                        <Link href={`/documents/${d.id}`} className="font-medium hover:underline">
                          📄 {d.title}
                        </Link>
                      </td>
                      <td className="px-3">{ownerName(d.owner_id)}</td>
                      <td className="px-3">{d.owner_id === currentUser.id ? "Owned" : "Shared"}</td>
                      <td className="whitespace-nowrap px-3">{formatDate(d.created_at)}</td>
                      <td className="whitespace-nowrap px-3">{formatDate(d.updated_at)}</td>
                      <td>{d.owner_id === currentUser.id && <DeleteButton id={d.id} title={d.title} />}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            )}
          </section>
        </div>
      </div>
    </main>
  );
}