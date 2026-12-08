"use client";

import { useEffect, useState } from "react";
import { useEditor, EditorContent } from "@tiptap/react";
import StarterKit from "@tiptap/starter-kit";
import { saveDocument } from "@/app/actions";

type Props = { id: string; initialTitle: string; initialContent: string; share: React.ReactNode };

export default function Editor({ id, initialTitle, initialContent, share }: Props) {
  const [title, setTitle] = useState(initialTitle);
  const [status, setStatus] = useState("Saved");
  const editor = useEditor({
    extensions: [StarterKit],
    content: initialContent,
    immediatelyRender: false,
    shouldRerenderOnTransaction: true,
    onUpdate: () => setStatus("Unsaved changes"),
  });

  useEffect(() => {
    if (status === "Saved") return;
    const warn = (e: BeforeUnloadEvent) => e.preventDefault();
    window.addEventListener("beforeunload", warn);
    return () => window.removeEventListener("beforeunload", warn);
  }, [status]);

  if (!editor) return <p className="p-8">Loading...</p>;

  async function save() {
    setStatus("Saving...");
    const sent = editor!.getHTML();
    try {
      const { error } = await saveDocument(id, title, sent);
      const changed = editor!.getHTML() !== sent;
      setStatus(error ?? (changed ? "Unsaved changes" : "Saved"));
    } catch {
      setStatus("Could not save. Check your connection.");
    }
  }

  const chain = () => editor.chain().focus();

  const tools = [
    ["B", "bold", undefined, () => chain().toggleBold().run()],
    ["I", "italic", undefined, () => chain().toggleItalic().run()],
    ["U", "underline", undefined, () => chain().toggleUnderline().run()],
    ["H1", "heading", { level: 1 }, () => chain().toggleHeading({ level: 1 }).run()],
    ["H2", "heading", { level: 2 }, () => chain().toggleHeading({ level: 2 }).run()],
    ["• List", "bulletList", undefined, () => chain().toggleBulletList().run()],
    ["1. List", "orderedList", undefined, () => chain().toggleOrderedList().run()],
  ] as const;

    return (
    <main className="min-h-screen bg-gray-100">
      <div className="sticky top-0 z-10 border-b bg-white px-4 py-2">
        <div className="flex flex-wrap items-center gap-3">
          {/* eslint-disable-next-line @next/next/no-html-link-for-pages */}
          <a href="/" aria-label="All documents" className="text-2xl">📄</a>
          <input aria-label="Title" value={title} maxLength={200}
            onChange={(e) => { setTitle(e.target.value); setStatus("Unsaved changes"); }}
            className="min-w-0 flex-1 rounded px-2 text-lg hover:ring-1" />
          <span role="status" className="text-sm text-gray-500">{status}</span>
          <button onClick={save} className="rounded-full bg-blue-600 px-4 py-1 text-sm text-white">
            Save
          </button>
          {share}
        </div>
        <div className="mt-2 flex flex-wrap gap-1 rounded-full bg-blue-50 px-3 py-1">
          {tools.map(([label, name, attrs, run]) => (
            <button key={label} onClick={run} aria-pressed={editor.isActive(name, attrs)}
              className={`rounded px-3 py-1 text-sm font-medium ${editor.isActive(name, attrs)
                ? "bg-blue-200" : "hover:bg-blue-100"}`}>
              {label}
            </button>
          ))}
        </div>
      </div>
      <EditorContent editor={editor}
        className="editor mx-auto my-6 max-w-3xl border bg-white p-6 shadow sm:p-16" />
    </main>
  );
}