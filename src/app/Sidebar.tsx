"use client";

import Link from "next/link";
import { useState } from "react";

const items = [
  { view: "recent", href: "/", icon: "🕒", label: "Recent" },
  { view: "owned", href: "/?view=owned", icon: "📁", label: "My documents" },
  { view: "shared", href: "/?view=shared", icon: "👥", label: "Shared with me" },
];

export default function Sidebar({ view }: { view: string }) {
  const [open, setOpen] = useState(true);

  return (
    <nav key={String(open)}
      className={`flex min-h-screen shrink-0 flex-col gap-1 overflow-hidden border-r p-2 ${open
        ? "w-56 min-w-40 max-w-96 resize-x" : "w-16"}`}>
      <button onClick={() => setOpen(!open)} aria-expanded={open} aria-label="Toggle sidebar"
        className="self-start rounded-full px-4 py-2 hover:bg-gray-100">
        ☰
      </button>
      {items.map((i) => (
        <Link key={i.view} href={i.href} title={i.label} aria-label={i.label}
          aria-current={view === i.view ? "page" : undefined}
          className={`whitespace-nowrap rounded-full px-3 py-2 text-sm ${view === i.view
            ? "bg-blue-100 font-medium" : "hover:bg-gray-100"}`}>
          {i.icon} {open && i.label}
        </Link>
      ))}
    </nav>
  );
}