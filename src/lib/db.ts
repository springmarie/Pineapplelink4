import { PrismaClient } from "@/generated/prisma/client";
import { PrismaD1 } from "@prisma/adapter-d1";
import { getCloudflareContext } from "@opennextjs/cloudflare";

const marks = globalThis as unknown as Record<string, unknown>;

function createClient(): PrismaClient {
  try {
    const { env } = getCloudflareContext();
    const d1 = (env as { DB?: unknown }).DB;
    if (!d1) {
      marks.__dbMark = "no DB binding in context";
    } else {
      try {
        return new PrismaClient({ adapter: new PrismaD1(d1 as ConstructorParameters<typeof PrismaD1>[0]) });
      } catch (e) {
        marks.__dbMark = "adapter construction failed: " + String(e);
      }
    }
  } catch (e) {
    marks.__dbMark = "context unavailable: " + String(e);
  }
  return new PrismaClient();
}

const globalForPrisma = globalThis as unknown as { prisma?: PrismaClient };
let client = globalForPrisma.prisma;

function getClient(): PrismaClient {
  if (!client) {
    client = createClient();
    if (process.env.NODE_ENV !== "production") globalForPrisma.prisma = client;
  }
  return client;
}

export const db = new Proxy({} as PrismaClient, {
  get(_target, property) {
    const instance = getClient() as unknown as Record<string | symbol, unknown>;
    const value = instance[property];
    return typeof value === "function" ? (value as (...args: unknown[]) => unknown).bind(instance) : value;
  },
});
