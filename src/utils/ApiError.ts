// জাভাস্ক্রিপ্টের বিল্ট-ইন Error ক্লাস এক্সটেন্ড করে কাস্টম ApiError ক্লাস তৈরি করা হয়েছে
export class ApiError extends Error {
    // HTTP স্ট্যাটাস কোড সংরক্ষণের প্রপার্টি (যেমন: 400, 401, 404, 500)
    statusCode: number;

    // কনস্ট্রাক্টরে স্ট্যাটাস কোড এবং মেসেজ গ্রহণ করা হয়
    constructor(statusCode: number, message: string) {
        // প্যারেন্ট Error ক্লাসের কাছে মেসেজ পাঠানো হচ্ছে
        super(message);
        // এই এরর অবজেক্টে নির্দিষ্ট স্ট্যাটাস কোডটি যুক্ত করা হচ্ছে
        this.statusCode = statusCode;
    }
}
