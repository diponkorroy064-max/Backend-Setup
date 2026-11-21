// Express এর Request এবং Response টাইপ ইমপোর্ট
import { Request, Response } from "express";
// অথেন্টিকেশন বিজনেজ লজিক সার্ভিস ইমপোর্ট
import { authSevice } from "./auth.service.js";
// স্ট্যান্ডার্ড রেসপন্স ফরম্যাট পাঠানোর ইউটিলিটি ক্লাস ইমপোর্ট
import { ApiResponse } from "../../utils/apiResonse.js";
// অ্যাসিঙ্ক্রোনাস এরর সহজে ক্যাচ করার র্যাপার ফাংশন ইমপোর্ট
import { catchAsync } from "../../utils/catchAsync.js";


// লগইন রিকোয়েস্ট হ্যান্ডেল করার কন্ট্রোলার ফাংশন
const login = catchAsync((req: Request, res: Response) => {
    // ক্লায়েন্টের পাঠানো রিকোয়েস্ট বডি থেকে email এবং password নেওয়া হচ্ছে
    const { email, password } = req.body;

    // বিজনেজ লজিক এক্সিকিউট করতে সার্ভিস ফাংশন কল করা হচ্ছে
    const result = authSevice.login({ email, password });

    // সফল রেসপন্স ক্লায়েন্টকে পাঠানো হচ্ছে
    ApiResponse.success(res, result, "Login successful");
});


// নতুন ব্যবহারকারী রেজিস্ট্রেশন করার কন্ট্রোলার ফাংশন
const registerUser = catchAsync(async (req: Request, res: Response) => {
    // সার্ভিস ফাংশনে req.body পাঠানো হচ্ছে এবং ডাটাবেস অপারেশন সম্পন্ন হওয়ার জন্য await করা হচ্ছে
    const result = await authSevice.registerUser(req.body);

    // রেজিস্ট্রেশন সফল হলে স্ট্যান্ডার্ড রেসপন্স পাঠানো হচ্ছে
    ApiResponse.success(res, result, "Register successful");
});


// কন্ট্রোলার ফাংশনগুলোকে একটি অবজেক্টে সাজিয়ে এক্সপোর্ট করা হচ্ছে
export const authController = {
    login,
    registerUser
};
