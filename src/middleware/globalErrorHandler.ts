// Express এর এরর হ্যান্ডলার টাইপসমূহ ইমপোর্ট
import { NextFunction, Request, Response } from "express";
// বর্তমান এনভায়রনমেন্ট জানার জন্য env কনফিগ ইমপোর্ট
import { env } from "../config/env.config.js";
// এরর রেসপন্সের স্ট্যান্ডার্ড ইন্টারফেস ইমপোর্ট
import { ErrorResponse } from "../types/index.js";

// পুরো অ্যাপ্লিকেশনের সব এরর সেন্ট্রালি হ্যান্ডেল করার গ্লোবাল এরর মিডলওয়্যার
export const globalError = (err: any, req: Request, res: Response, next: NextFunction) => {
    // যদি কাস্টম স্ট্যাটাস কোড থাকে তবে সেটি নিবে, নতুবা ডিফল্ট 500 (Internal Server Error)
    let statusCode = err.statusCode || 500;
    // যদি কাস্টম এরর মেসেজ থাকে তবে সেটি দেখাবে, নতুবা ডিফল্ট মেসেজ
    let message = err.message || "Something went wrong";

    // প্রাথমিক এরর রেসপন্স স্ট্রাকচার
    const response: ErrorResponse = {
        succes: false,
        message,
    };

    // যদি অ্যাপটি 'development' মোডে চলে তবে ডিবাগিংয়ের সুবিধার জন্য স্ট্যাক ট্রেস এবং এরর অবজেক্ট পাঠানো হয়
    if (env.node_environment === "development") {
        response.stack = err.stack;
        response.error = err;
    }

    // ক্লায়েন্টকে স্ট্যাটাস কোড সহ এরর JSON রেসপন্স পাঠানো হচ্ছে
    res.status(statusCode).json(response);
};
