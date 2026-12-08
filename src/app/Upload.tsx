"use client";

import { useActionState, useState } from "react";
import { uploadDocument } from "./actions";

export default function Upload() {
  const [message, action, pending] = useActionState(uploadDocument, "");
  const [sizeError, setSizeError] = useState("");

  return (
    <form action={action}>
      <label className="flex h-40 w-32 cursor-pointer items-center justify-center rounded border bg-white text-4xl hover:border-blue-600">
        {pending ? "⏳" : "⬆️"}
        <input type="file" name="file" accept=".txt,.md" className="sr-only" disabled={pending}
          onChange={(e) => {
            const file = e.target.files?.[0];
            if (!file) return;
            const big = file.size > 500_000;
            setSizeError(big ? "File must be under 500 KB" : "");
            if (!big) e.target.form?.requestSubmit();
          }} />
      </label>
      <p className="mt-2 text-sm">Upload .txt / .md</p>
      <p className="text-xs text-gray-500">Max 500 KB</p>
      <p role="status" className="max-w-32 text-xs text-red-600">{sizeError || message}</p>
    </form>
  );
}