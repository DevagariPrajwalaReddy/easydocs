"use client";

export default function ErrorPage({ reset }: { reset: () => void }) {
  return (
    <main className="mx-auto max-w-3xl p-8">
      <p>Something went wrong.</p>
      <button onClick={reset} className="mt-3 rounded border px-3 py-1">Try again</button>
    </main>
  );
}