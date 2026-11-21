// Express এর Request এবং Response টাইপ ইমপোর্ট
import { Request, Response } from "express";

// অ্যাপ্লিকেশনে ডিফাইন করা নেই এমন কোনো রাউটে রিকোয়েস্ট আসলে 404 পাঠানোর মিডলওয়্যার
export const notFound = (req: Request, res: Response) => {
    // 404 Not Found স্ট্যাটাস কোড দিয়ে সুনির্দিষ্ট মেসেজ রেসপন্স হিসেবে পাঠানো হচ্ছে
    res.status(404).json({
        success: false,
        message: 'Route Not Found',
        error: {
            // ক্লায়েন্ট যে URL পাথে রিকোয়েস্ট করেছিল তা দেখানো হচ্ছে
            path: req.originalUrl,
            message: 'Your requested path was not found.'
        }
    });
};
