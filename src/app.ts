// Express ফ্রেমওয়ার্ক এবং রিকোয়েস্ট/রেসপন্স টাইপ ইমপোর্ট করা হচ্ছে
import express, { Application, Request, Response } from "express";
// ক্রস-অরিজিন রিসোর্স শেয়ারিং (CORS) মিডলওয়্যার ইমপোর্ট করা
import cors from 'cors';
// ক্লায়েন্ট থেকে আসা কুকি পার্স করার মিডলওয়্যার ইমপোর্ট করা
import cookieParser from "cookie-parser";
// রুট না পেলে 404 এরর হ্যান্ডেল করার মিডলওয়্যার
import { notFound } from "./middleware/notFound.js";
// অ্যাপ্লিকেশনের সব এরর সেন্ট্রালি হ্যান্ডেল করার গ্লোবাল এরর হ্যান্ডলার
import { globalError } from "./middleware/globalErrorHandler.js";
// অ্যাপ্লিকেশনের সব মডিউলের মূল রাউটার ফাইল
import routes from "./routes/routes.js";


// Express অ্যাপ্লিকেশনের মূল ইন্সট্যান্স তৈরি করা হচ্ছে
export const app: Application = express();

// CORS মিডলওয়্যার ব্যবহার করা হচ্ছে যাতে ফ্রন্টএন্ড বা অন্য ডোমেন থেকে রিকোয়েস্ট পাঠানো যায়
app.use(cors({
    origin: 'http://localhost:3000', // ফ্রন্টএন্ডের নির্দিষ্ট URL সেট করতে পারেন
    methods: ['GET', 'POST', 'PUT', 'DELETE'], // অনুমোদিত HTTP মেথডসমূহ
    credentials: true, // কুকি বা অথোরাইজেশন হেডার পাঠানোর অনুমতি দিতে ট্রু করুন
}));


// রিকোয়েস্টের সাথে আসা JSON পে-লোড পার্স করে req.body-তে পাওয়ার জন্য এই মিডলওয়্যার প্রয়োজন
app.use(express.json());


// ক্লায়েন্ট থেকে রিকোয়েস্ট হেডারে আসা কুকি পার্স করে req.cookies-এ অ্যাক্সেস করার জন্য
app.use(cookieParser());


// HTML Form ডেটা বা URL-encoded ডেটা পার্স করার মিডলওয়্যার (extended: true নেস্টেড অবজেক্ট সাপোর্ট করে)
app.use(express.urlencoded({ extended: true }));


// প্রজেক্টের সব API রাউটগুলোকে /api/v1 বেস পাথের আন্ডারে রেজিস্টার করা হচ্ছে
app.use('/api/v1', routes);


// সার্ভার সচল আছে কিনা তা চেক করার জন্য রুট (Health Check) রাউট
app.get('/', (req: Request, res: Response) => {
    // সফল স্ট্যাটাস এবং মেসেজ সহ রেসপন্স প্রদান
    res.send({
        success: true,
        message: "Server is running on port 5000"
    });
});


// উপরে কোনো রাউটের সাথে না মিললে 404 Route Not Found মিডলওয়্যার কার্যকর হবে
app.use(notFound);


// অ্যাপ্লিকেশনের যেকোনো জায়গা থেকে আসা এররগুলো হ্যান্ডেল করার জন্য গ্লোবাল এরর হ্যান্ডলার
app.use(globalError);

