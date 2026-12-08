import { marked } from "marked";

export const MAX_BYTES = 500_000;

export function fileToDocument(name: string, text: string) {
  const match = name.match(/^(.*)\.(txt|md)$/i);
  if (!match) throw new Error("Only .txt and .md files are supported");
  if (!text.trim()) throw new Error("File is empty");

  const escape = (s: string) =>
    s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");

  const content = match[2].toLowerCase() === "md"
    ? marked.parse(text, { async: false })
    : text.split(/\r?\n/).map((line) => `<p>${escape(line)}</p>`).join("");

  return { title: match[1].trim().slice(0, 200) || "Untitled document", content };
}