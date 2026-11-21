// Express থেকে Router ক্লাস ইমপোর্ট
import { Router } from "express";
// রিকোয়েস্ট হ্যান্ডেল করার কন্ট্রোলার অবজেক্ট ইমপোর্ট
import { authController } from "./auth.controller.js";
// Zod ভ্যালিডেশন স্কিমা ইমপোর্ট
import { UserValidation } from "./auth.validate.js";
// রিকোয়েস্ট বডি ভ্যালিডেট করার মিডলওয়্যার ইমপোর্ট
import validateRequest from "../../middleware/validateRequest.js";

// Auth মডিউলের জন্য ডেডিকেটেড রাউটার ইন্সট্যান্স তৈরি
const route: Router = Router();

// ব্যবহারকারী লগইনের জন্য POST এন্ডপয়েন্ট: /api/v1/auth/login
route.post('/login', authController.login);

// নতুন ব্যবহারকারী রেজিস্ট্রেশনের জন্য POST এন্ডপয়েন্ট: /api/v1/auth/register
// কন্ট্রোলারে যাওয়ার আগে validateRequest মিডলওয়্যার দিয়ে রিকোয়েস্ট বডি যাচাই করা হচ্ছে
route.post(
    '/register',
    validateRequest(UserValidation.createUserValidationSchema),
    authController.registerUser
);

// রাউটারটি অন্য ফাইলে ব্যবহারের জন্য এক্সপোর্ট করা হচ্ছে
export const authRouther = route;
