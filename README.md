# EasyDocs

A lightweight collaborative document editor inspired by Google Docs.

## Features
- Create, rename, edit and save documents
- Bold, italic, underline, headings, bulleted and numbered lists
- Upload `.txt` or `.md` files (max 500 KB) as new documents
- Share documents with another user
- Recent, My documents and Shared with me views

## Tech stack
Next.js, TypeScript, Tailwind CSS, TipTap, Supabase (Postgres), Vitest, Vercel

## Test accounts
No password needed. Use the **Alice** / **Bob** buttons in the header.

To test sharing:
1. As Alice, create a document and save it.
2. Choose Bob and click **Share**.
3. Return to the home page, switch to Bob and open **Shared with me**.

## Local setup
Requires Node.js 22.12 or higher and a free Supabase project.

1. Install dependencies: `npm install`
2. Run `supabase/schema.sql` in the Supabase SQL Editor.
3. Create `.env.local`:
   ```
   SUPABASE_URL=your-project-url
   SUPABASE_SECRET_KEY=your-secret-key
   ```
4. Start the app: `npm run dev`
5. Open http://localhost:3000

## Tests
`npm test` covers access rules and file import.

## Limitations
- Login is mocked, so anyone with the URL can act as Alice or Bob. Do not store private data.
- Shared users can edit; there is no view-only role or unshare.
- No real-time collaboration. The last save wins.
- Saving is manual.
- `.docx` is not supported.

## Next steps (with 2-4 more hours)
1. Real authentication
2. Autosave and save-conflict detection
3. View/edit roles and unshare