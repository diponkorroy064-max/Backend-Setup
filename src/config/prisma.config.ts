// PostgreSQL এর সাথে কানেকশন পুল তৈরি করার জন্য pg মডিউল থেকে Pool ইমপোর্ট
import { Pool } from "pg";
// Prisma 7 এর জন্য PostgreSQL ড্রাইভার অ্যাডাপ্টার ইমপোর্ট
import { PrismaPg } from "@prisma/adapter-pg";
// ডাটাবেস ইউআরএল পাওয়ার জন্য এনভায়রনমেন্ট কনফিগারেশন ইমপোর্ট
import { env } from "./env.config.js";
// প্রিজমা জেনারেট করা PrismaClient ক্লাস ইমপোর্ট
import { PrismaClient } from "../generated/prisma/client.js";

// PostgreSQL কানেকশন পুল তৈরি করা হচ্ছে (.env এর DATABASE_URL ব্যবহার করে)
const pool = new Pool({
  connectionString: env.database_url,
});

// পুলের সাথে প্রিজমা অ্যাডাপ্টার যুক্ত করা হচ্ছে যা কোয়েরি এক্সিকিউট করবে
const adapter = new PrismaPg(pool);

// ডেভেলপমেন্ট মোডে হট-রিলোডের সময় যাতে বারবার নতুন কানেকশন তৈরি না হয়, সেজন্য গ্লোবাল অবজেক্ট টাইপ করা হলো
const globalForPrisma = globalThis as unknown as {
  prisma: PrismaClient | undefined;
};

// যদি আগে থেকেই গ্লোবাল প্রিজমা ইন্সট্যান্স থাকে তবে সেটি ব্যবহার করবে, অন্যথায় নতুন ইন্সট্যান্স তৈরি করবে
export const prisma =
  globalForPrisma.prisma ??
  new PrismaClient({
    adapter,
  });

// প্রোডাকশন ছাড়া ডেভেলপমেন্ট মোডে প্রিজমা ইন্সট্যান্স গ্লোবাল ভেরিয়েবলে সংরক্ষণ করা হচ্ছে
if (env.node_environment !== "production") {
  globalForPrisma.prisma = prisma;
}

