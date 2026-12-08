import { describe, expect, it } from "vitest";
import { canAccess } from "./access";
import { fileToDocument } from "./import";

describe("document access", () => {
  it("allows only the owner and shared users", () => {
    expect(canAccess("alice", [], "alice")).toBe(true);
    expect(canAccess("alice", ["bob"], "bob")).toBe(true);
    expect(canAccess("alice", [], "bob")).toBe(false);
  });
});

describe("file import", () => {
  it("converts markdown to formatted content", () => {
    const doc = fileToDocument("notes.md", "# Hello");
    expect(doc.title).toBe("notes");
    expect(doc.content).toContain("<h1>Hello</h1>");
  });

  it("escapes HTML in text files", () => {
    expect(fileToDocument("a.txt", "<b>").content).toBe("<p>&lt;b&gt;</p>");
  });

  it("rejects unsupported and empty files", () => {
    expect(() => fileToDocument("a.pdf", "x")).toThrow();
    expect(() => fileToDocument("a.txt", "  ")).toThrow();
  });
});