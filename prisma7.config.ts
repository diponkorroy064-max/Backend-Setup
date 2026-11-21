// .env ফাইল থেকে এনভায়রনমেন্ট ভেরিয়েবল লোড করার জন্য ইমপোর্ট
import "dotenv/config";
// Prisma 7 এর কনফিগারেশন হেল্পার ফাংশন ইমপোর্ট
import { defineConfig } from "prisma/config";

// Prisma 7 এর জন্য মাল্টি-স্কিমা এবং মাইগ্রেশন কনফিগারেশন এক্সপোর্ট
export default defineConfig({
  // স্কিমা ফাইলের ফোল্ডার পাথ (যেখানে schema.prisma, user.prisma, enum.prisma রয়েছে)
  schema: "prisma",
  // ডাটাবেস মাইগ্রেশন ফাইলের লোকেশন পাথ
  migrations: {
    path: "prisma/migrations",
  },
  // ডাটাবেস কানেকশন ইউআরএল কনফিগারেশন
  datasource: {
    url: process.env["DATABASE_URL"],
  },
});
