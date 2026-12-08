import { createClient } from "@supabase/supabase-js";

const url = process.env.SUPABASE_URL;
const key = process.env.SUPABASE_SECRET_KEY;

if (!url || !key) throw new Error("Missing Supabase values in .env.local");

// Server-side only: never import this in a "use client" file
export const db = createClient(url, key, { auth: { persistSession: false } });