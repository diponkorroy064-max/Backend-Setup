// লগইন করার জন্য ক্লায়েন্ট থেকে পাঠানো ডাটার টাইপ ইন্টারফেস
export interface Ilogin {
    // ব্যবহারকারীর ইমেইল এড্রেস
    email: string;
    // ব্যবহারকারীর প্লেইন পাসওয়ার্ড
    password: string;
}

// রেজিস্ট্রেশন করার সময় প্রয়োজনীয় ফিল্ডগুলোর টাইপ ইন্টারফেস
export interface RegisterUser {
    // ব্যবহারকারীর পুরো নাম
    name: string;
    // ব্যবহারকারীর অনন্য ইমেইল
    email: string;
    // ব্যবহারকারীর পাসওয়ার্ড
    password: string;
    // প্রোফাইল ছবির লিংক (অপশনাল)
    avatar?: string;
    // ব্যবহারকারীর রোল (যেমন: ADMIN, USER)
    role: string;
}
