"use client";

import { deleteDocument } from "./actions";

export default function DeleteButton({ id, title }: { id: string; title: string }) {
  return (
    <form action={deleteDocument.bind(null, id)}
      onSubmit={(e) => { if (!confirm(`Delete "${title}" permanently?`)) e.preventDefault(); }}>
      <button aria-label={`Delete ${title}`} className="rounded px-2 py-1 hover:bg-red-100">🗑️</button>
    </form>
  );
}