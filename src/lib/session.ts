import { getServerSession } from "next-auth";
import { authOptions } from "@/lib/auth";
export async function currentUser() {
  const session = await getServerSession(authOptions);
  const id = (session?.user as { id?: string } | undefined)?.id;
  if (!id) return null;
  const { db } = await import("@/lib/db");
  return db.user.findUnique({ where: { id } });
}
export function isAdmin(email?: string | null) {
  const list = (process.env.ADMIN_EMAILS || "").split(",").map(x => x.trim().toLowerCase()).filter(Boolean);
  return !!email && list.includes(email.toLowerCase());
}
