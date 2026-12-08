"use client";

import { useActionState } from "react";
import { shareDocument } from "@/app/actions";

type Props = { id: string; users: { id: string; name: string }[] };

export default function Share({ id, users }: Props) {
  const [message, action, pending] = useActionState(shareDocument.bind(null, id), "");

  return (
    <form action={action} className="flex items-center gap-2">
      <span role="status" className="text-sm text-gray-500">{message}</span>
      <select name="userId" aria-label="Share with" className="rounded border px-2 py-1 text-sm">
        {users.map((u) => <option key={u.id} value={u.id}>{u.name}</option>)}
      </select>
      <button disabled={pending} className="rounded-full bg-blue-100 px-4 py-1 text-sm font-medium">
        Share
      </button>
    </form>
  );
}