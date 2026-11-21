// .env ফাইল থেকে এনভায়রনমেন্ট ভেরিয়েবল লোড করার জন্য dotenv লাইব্রেরি ইমপোর্ট
import dotenv from 'dotenv';
// ফাইল ও ফোল্ডারের সঠিক পাথ তৈরি করতে Node.js-এর বিল্ট-ইন path মডিউল ইমপোর্ট
import path from 'path';

// প্রজেক্টের রুট ডিরেক্টরি থেকে .env ফাইলের সঠিক পাথ নির্ধারণ করে কনফিগারেশন লোড করা হচ্ছে
dotenv.config({
    path: path.join(process.cwd(), '.env')
});


// পুরো অ্যাপ্লিকেশনে ব্যবহারের জন্য টাইপড ও সেন্ট্রালাইজড এনভায়রনমেন্ট অবজেক্ট
export const env = {
    // সার্ভার পোর্ট (.env এ না থাকলে ডিফল্ট 5000 ব্যবহার করবে)
    port: process.env.PORT || 5000,
    // অ্যাপ্লিকেশন কোন এনভায়রনমেন্টে চলছে (যেমন: development, production)
    node_environment: process.env.NODE_ENVIRONMENT as string,
    // PostgreSQL ডাটাবেসের কানেকশন স্ট্রিং URL
    database_url: process.env.DATABASE_URL as string,
};

