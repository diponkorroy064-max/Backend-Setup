// পাসওয়ার্ড সিকিউরলি হ্যাশ করার জন্য bcrypt লাইব্রেরি ইমপোর্ট
import bcrypt from "bcrypt";
// স্ট্যান্ডার্ড HTTP স্ট্যাটাস কোড (যেমন: 409 CONFLICT) ব্যবহারের জন্য ইমপোর্ট
import { StatusCodes } from "http-status-codes";
// ডাটাবেস অপারেশনের জন্য প্রিজমা ক্লায়েন্ট ইন্সট্যান্স ইমপোর্ট
import { prisma } from "../../config/prisma.config.js";
// কাস্টম এরর ক্লাস যা স্ট্যাটাস কোড ও মেসেজ বহন করে
import { ApiError } from "../../utils/ApiError.js";
// লগইন ও রেজিস্ট্রেশনের টাইপ ডেফিনিশন ইমপোর্ট
import { Ilogin, RegisterUser } from "./auth.types.js";


// লগইন বিজনেজ লজিক ফাংশন
const login = (payload: Ilogin) => {
    const { email, password } = payload;

    // মক/ডেমো ইউজার ডাটা (পরবর্তীতে ডাটাবেস থেকে খোঁজার জন্য প্রতিস্থাপন করা যাবে)
    const user = {
        name: "refat",
        email: "refat@gmail.com",
        password: "1234"
    };

    // যদি ইমেইল না মিলে তবে 404 Not Found এরর থ্রো করবে
    if (user.email !== email) throw new ApiError(404, "User not found");

    // যদি পাসওয়ার্ড ভুল হয় তবে 401 Unauthorized এরর থ্রো করবে
    if (user.password !== password) throw new ApiError(401, "Wrong Pass");

    // ক্রেডেনশিয়াল সঠিক হলে ব্যবহারকারীর ডাটা রিটার্ন করবে
    return user;
};

// নতুন ব্যবহারকারী রেজিস্ট্রেশনের মূল সার্ভিস ফাংশন
const registerUser = async (payload: RegisterUser) => {
    // একই ইমেইলে আগেই কোনো ইউজার আছে কিনা তা ডাটাবেসে চেক করা হচ্ছে
    const isExistUser = await prisma.user.findUnique({
        where: { email: payload.email },
    });

    // ব্যবহারকারী আগে থেকেই থাকলে 409 Conflict এরর থ্রো করবে
    if (isExistUser) {
        throw new ApiError(StatusCodes.CONFLICT, "User already exist");
    }

    // প্লেইন টেক্সট পাসওয়ার্ডকে 10 সল্ট রাউন্ড দিয়ে সিকিউর হ্যাশ করা হচ্ছে
    const hashedPassword = await bcrypt.hash(payload.password, 10);

    // প্রিজমা দিয়ে নতুন ব্যবহারকারী ডাটাবেসের User টেবিলে সেভ করা হচ্ছে
    const newUser = await prisma.user.create({
        data: {
            name: payload.name,
            email: payload.email,
            password: hashedPassword,
        },
        // নিরাপত্তার স্বার্থে রেসপন্সে যাতে পাসওয়ার্ড ফিল্ড না যায় তাই omit করা হলো
        omit: {
            password: true,
        },
    });

    // পাসওয়ার্ড ছাড়া তৈরি হওয়া নতুন ইউজারের তথ্য রিটার্ন করা হচ্ছে
    return newUser;
};

// সার্ভিস ফাংশনগুলোকে এক্সপোর্ট করা হচ্ছে যাতে কন্ট্রোলার থেকে কল করা যায়
export const authSevice = {
    login,
    registerUser,
};
