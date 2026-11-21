// Express থেকে Router ক্লাস ইমপোর্ট করা হচ্ছে
import { Router } from "express";
// Auth মডিউলের রাউটার ইমপোর্ট করা হচ্ছে
import { authRouther } from "../modules/auth/auth.route.js";

// সমস্ত মডিউলের রাউটগুলোকে একত্রিত করার জন্য সেন্ট্রাল রাউটার তৈরি
const routes: Router = Router();

// প্রতিটি মডিউলের পাথ এবং তার সংশ্লিষ্ট রাউটারের তালিকা (অ্যারে)
const modulesRoute = [
  {
    // /auth পাথের সব রিকোয়েস্ট authRouther হ্যান্ডেল করবে
    path: "/auth",
    route: authRouther,
  },
  // ভবিষ্যতে নতুন মডিউল আসলে এখানে যোগ করা যাবে:
  // {
  //     path: '/user',
  //     route: userRoute
  // }
];

// লুপ চালিয়ে প্রতিটি মডিউলের রাউটকে সেন্ট্রাল রাউটারে যুক্ত (মাউন্ট) করা হচ্ছে
modulesRoute.forEach((route) => routes.use(route.path, route.route));

// মূল রাউটারটি এক্সপোর্ট করা হচ্ছে যা app.ts-এ ব্যবহার হবে
export default routes;

