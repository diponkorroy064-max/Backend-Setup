// Express এর মিডলওয়্যারের জন্য প্রয়োজনীয় টাইপসমূহ ইমপোর্ট
import type { NextFunction, Request, Response } from "express";
// HTTP স্ট্যাটাস কোড (400 BAD_REQUEST ইত্যাদি) ব্যবহারের জন্য ইমপোর্ট
import { StatusCodes } from "http-status-codes";
// Zod টাইপ ইমপোর্ট
import { z } from "zod";

// Zod স্কিমা পাস করে রিকোয়েস্ট যাচাই করার হায়ার-অর্ডার মিডলওয়্যার ফাংশন
const validateRequest = (schema: z.ZodType) => {
  return async (req: Request, res: Response, next: NextFunction) => {
    try {
      // স্কিমাটিতে body, query, params, বা cookies র্যাপ করা আছে কি না তা চেক করা হচ্ছে
      const isWrapped =
        schema instanceof z.ZodObject &&
        ("body" in schema.shape ||
          "query" in schema.shape ||
          "params" in schema.shape ||
          "cookies" in schema.shape);

      // র্যাপ করা থাকলে সব ডাটা একত্রিত অবজেক্টে নেওয়া হয়, নতুবা সরাসরি req.body যাচাই করা হবে
      const dataToValidate = isWrapped
        ? {
            body: req.body,
            cookies: req.cookies,
            query: req.query,
            params: req.params,
          }
        : req.body;

      // Zod দিয়ে অ্যাসিঙ্ক্রোনাসলি ডাটা যাচাই করা হচ্ছে
      const result = await schema.safeParseAsync(dataToValidate);

      // যদি ভ্যালিডেশন ফেইল করে
      if (!result.success) {
        // প্রতিটি ফিল্ডের জন্য এরর মেসেজ আলাদা করে সাজানোর অবজেক্ট
        const fieldErrors: Record<string, string[]> = {};

        // সব এরর ইস্যুগুলোর ওপর লুপ চালানো হচ্ছে
        for (const issue of result.error.issues) {
          // কোন ফিল্ডে ভুল হয়েছে তার নাম বের করা হচ্ছে
          const field = issue.path[issue.path.length - 1] ?? "unknown";
          const fieldKey = String(field);

          // ফিল্ডওয়াইজ এরর মেসেজ অ্যারেতে পুশ করা হচ্ছে
          if (!fieldErrors[fieldKey]) {
            fieldErrors[fieldKey] = [issue.message];
          } else {
            fieldErrors[fieldKey].push(issue.message);
          }
        }

        // ক্লায়েন্টকে 400 Bad Request স্ট্যাটাস এবং নির্দিষ্ট ফিল্ড এরর রেসপন্স পাঠানো হচ্ছে
        return res.status(StatusCodes.BAD_REQUEST).json({
          success: false,
          message: "Validation error",
          errors: fieldErrors,
        });
      }

      // যদি ভ্যালিডেশন সফল হয় তবে ভ্যালিডেট ও স্যানিটাইজড ডাটা রিকোয়েস্টে অ্যাসাইন করা হচ্ছে
      if (isWrapped) {
        const parsed = result.data as Record<string, unknown>;
        if (parsed.body !== undefined) req.body = parsed.body;
        if (parsed.query !== undefined) Object.assign(req.query, parsed.query);
        if (parsed.params !== undefined) Object.assign(req.params, parsed.params);
      } else {
        req.body = result.data;
      }

      // পরবর্তী মিডলওয়্যার বা কন্ট্রোলারে যাওয়ার অনুমতি দেওয়া হচ্ছে
      next();
    } catch (error) {
      // কোনো অপ্রত্যাশিত এরর হলে তা গ্লোবাল এরর হ্যান্ডলারে পাঠানো হচ্ছে
      next(error);
    }
  };
};

// মিডলওয়্যারটি এক্সপোর্ট করা হচ্ছে
export default validateRequest;
