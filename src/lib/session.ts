import { cookies } from "next/headers";
import { db } from "./supabase";

export type User = { id: string; name: string; email: string };

// Mocked auth: the cookie stores which seeded user is selected
export async function getSession() {
  const { data, error } = await db.from("users").select("*").order("name");
  if (error) throw new Error(error.message);
  const users = data as User[];
  if (users.length === 0) throw new Error("No seeded users found");

  const id = (await cookies()).get("userId")?.value;
  const currentUser = users.find((u) => u.id === id) ?? users[0];
  return { users, currentUser };
}