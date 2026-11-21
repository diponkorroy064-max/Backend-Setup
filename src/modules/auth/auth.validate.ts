// ডাটা ভ্যালিডেশনের জন্য Zod লাইব্রেরি ইমপোর্ট
import { z } from 'zod';

// ব্যবহারকারী রেজিস্ট্রেশনের সময় আসা রিকোয়েস্ট বডি যাচাইয়ের স্কিমা
const createUserValidationSchema = z.object({
  // রিকোয়েস্টের ভেতরে body অবজেক্ট থাকতে হবে
  body: z.object({
    // name অবশ্যই স্ট্রিং হতে হবে এবং ন্যূনতম ২ অক্ষরের হতে হবে
    name: z
      .string({ error: 'Name is required' })
      .min(2, 'Name must be at least 2 characters'),

    // email অবশ্যই ভ্যালিড ইমেইল ফরম্যাটে হতে হবে
    email: z
      .email({ error: 'Invalid email format' }),

    // password অবশ্যই স্ট্রিং হতে হবে এবং ন্যূনতম ৬ অক্ষরের হতে হবে
    password: z
      .string({ error: 'Password is required' })
      .min(6, 'Password must be at least 6 characters'),
  }),
});

// অন্যান্য ফাইলে ব্যবহারের জন্য স্কিমা অবজেক্টটি এক্সপোর্ট করা হচ্ছে
export const UserValidation = {
  createUserValidationSchema,
};
