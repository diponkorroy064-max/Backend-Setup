// Express এর Response টাইপ ইমপোর্ট
import { Response } from "express";

// যেকোনো সফল API রেসপন্সকে একটি স্ট্যান্ডার্ড ইউনিফর্ম ফরম্যাটে পাঠানোর ইউটিলিটি ক্লাস
export class ApiResponse {
    // স্ট্যাটিক মেথড যা সরাসরি ক্লাসের নাম দিয়ে কল করা যায়: ApiResponse.success(...)
    static success(
        res: Response,
        data: any,
        message: string = 'succes',
        statusCode: number = 200
    ) {
        // ক্লায়েন্টকে স্ট্যান্ডার্ড রেসপন্স ফরম্যাটে JSON ডাটা পাঠানো হচ্ছে
        return res.status(statusCode).json({
            success: true, // সফলতার ফ্ল্যাগ
            message,       // সফলতার মেসেজ
            data           // আসল ডাটা পে-লোড
        });
    }
}
