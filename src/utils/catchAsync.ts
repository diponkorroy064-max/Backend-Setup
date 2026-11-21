// Express এর রিকোয়েস্ট হ্যান্ডলার এবং মিডলওয়্যার টাইপ ইমপোর্ট
import { NextFunction, Request, RequestHandler, Response } from "express";

// অ্যাসিঙ্ক্রোনাস কন্ট্রোলার ফাংশনগুলোকে try-catch ব্লকের ঝামেলা ছাড়া সহজে র্যাপ করার ইউটিলিটি
export const catchAsync = (fn: RequestHandler) => 
    (req: Request, res: Response, next: NextFunction) => {
        // কন্ট্রোলার ফাংশনটিকে Promise হিসেবে এক্সিকিউট করে, যদি কোনো এরর হয় তবে তা সরাসরি next(error)-এ পাঠিয়ে দেয়
        Promise.resolve(fn(req, res, next)).catch(next);
    };


