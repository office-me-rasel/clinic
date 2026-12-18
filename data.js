/* =====================================================================
   ইসলামিয়া হোমিও ক্লিনিক — সব এডিটযোগ্য তথ্য এই ফাইলে
   শুধু এই ফাইল (data.js) এডিট করলেই পুরো ওয়েবসাইট আপডেট হবে।
   টেক্সট বদলাতে "..." এর ভেতরের লেখা বদলান। কমা (,) ও কোটেশন (") মুছবেন না।
   ===================================================================== */
const clinicData = {

  // ---------- ক্লিনিকের মূল তথ্য ----------
  clinicName: "ইসলামিয়া হোমিও ক্লিনিক",
  slogan: "প্রাকৃতিক উপায়ে স্থায়ী ও নিরাপদ চিকিৎসা",
  area: "দাউদকান্দি, কুমিল্লা",                 // SEO ও ফুটারে ব্যবহার হয়
  siteUrl: "https://your-site.vercel.app",  // শেয়ার বাটনের জন্য (Vercel লিংক বসান)

  // ---------- ফোন ----------
  phone: "01864607444",          // কল বাটনের জন্য
  whatsapp: "8801857259648",     // WhatsApp: 880 দিয়ে শুরু, প্রথম 0 ছাড়া (যেমন 8801712345678)

  // ---------- নোটিশ (ফাঁকা "" রাখলে নোটিশ বার লুকিয়ে যাবে) ----------
  notice: "আগামী শুক্রবার চেম্বার বন্ধ থাকবে",

  // ---------- ছবি ----------
  clinicPhoto: "images/clinic.jpg",   // কভার ব্যানার
  visitingCard: "images/visiting-card.jpg",   // ভিজিটিং কার্ড (যোগাযোগ অংশে দেখায়; না চাইলে "" রাখুন)
  logo: "images/logo.jpg",            // লোগো (হেডারে দেখায়)

  // ---------- ডাক্তার ----------
  doctor: {
    name: "ডাঃ মোঃ হানিফ মিয়া",
    degree: "ডি.এইচ.এম.এস, বি.এইচ.বি (ঢাকা)",
    experience: "১০ বছরের অভিজ্ঞতা",
    expertise: "কিডনির পাথর, নাকের সাইনাস, অর্শ, জন্ডিস, টনসিল, মেছতা, আঁচিল ও টিউমার; চর্মরোগ, অ্যালার্জি ও শিশুরোগ",
    registration: "সরকারি রেজি নং: ৪০৮৪২",
    photo: "images/doctor.jpg",
    certificate: "images/certificate.jpg"
  },

  // ---------- ভিজিট ও অনলাইন পরামর্শ ----------
  fees: {
    chamberFee: "৫০০ টাকা",
    followUpFee: "৩০০ টাকা (১৫ দিনের মধ্যে)",
    onlineFee: "৫০০ টাকা",
    onlineSteps: [
      "WhatsApp-এ সিরিয়াল ফর্ম পূরণ করুন বা কল করুন",
      "বিকাশ/নগদে ফি পাঠান (নম্বর: 01864607444)",
      "নির্ধারিত সময়ে ভিডিও/ভয়েস কলে ডাক্তারের সাথে কথা বলুন",
      "ওষুধ কুরিয়ারে পাঠানো হবে অথবা আপনি নিকটস্থ স্থান থেকে সংগ্রহ করবেন"
    ]
  },

  // ---------- কেন হোমিওপ্যাথি ----------
  why: [
    { icon: "🌿", title: "পার্শ্বপ্রতিক্রিয়া কম", text: "হোমিওপ্যাথি ওষুধ অত্যন্ত সূক্ষ্ম মাত্রায় তৈরি, তাই সাধারণত শরীরে ক্ষতিকর প্রভাব ফেলে না।" },
    { icon: "🎯", title: "মূল কারণ ধরে চিকিৎসা", text: "শুধু উপসর্গ নয়, রোগীর শারীরিক ও মানসিক অবস্থা বিচার করে মূল কারণের চিকিৎসা করা হয়।" },
    { icon: "👨‍👩‍👧", title: "সব বয়সীদের জন্য উপযোগী", text: "শিশু, গর্ভবতী মা, প্রাপ্তবয়স্ক ও বয়স্ক — সবার জন্য নিরাপদ ও উপযোগী।" }
  ],

  // ---------- বিশেষ চিকিৎসা (সেবা অংশের ওপরে বক্সে দেখায়; items থেকে লাইন যোগ/মুছুন) ----------
  special: {
    title: "বিশেষ চিকিৎসা",
    items: ["কিডনির পাথর", "নাকের সাইনাস", "অর্শ (পাইলস)", "জন্ডিস", "মেছতা", "আঁচিল", "টিউমার", "টনসিল"],
    note: "যে সমস্ত মহিলাদের সন্তান হয় না, তাদের B.&.T ঔষধ দ্বারা চিকিৎসা করা হয়।"
  },

  // ---------- রোগ/চিকিৎসা সেবা (নতুন রোগ যোগ করতে একটি {...} কপি করুন) ----------
  diseases: [
    { icon: "🗣️", title: "টনসিল ও গলার সমস্যা", short: "বারবার টনসিল ফোলা, গলাব্যথা, গিলতে কষ্ট।",
      details: "বারবার টনসিলাইটিস, গলা ব্যথা, জ্বর, গিলতে কষ্ট ও ঘন ঘন সর্দি-কাশির সমস্যায় হোমিওপ্যাথি চিকিৎসা রোগীর ধাত বিচার করে দেওয়া হয়। অনেক ক্ষেত্রে অপারেশন ছাড়াই উপকার পাওয়া যায়। রোগীর ইতিহাস শুনে উপযুক্ত ওষুধ নির্বাচন করা হয়।" },
    { icon: "🫁", title: "অ্যালার্জি ও হাঁপানি", short: "ধুলাবালিতে হাঁচি, শ্বাসকষ্ট, কাশি।",
      details: "অ্যালার্জিক রাইনাইটিস, হাঁচি, নাক বন্ধ, শ্বাসকষ্ট ও হাঁপানির জন্য দীর্ঘমেয়াদি ও ধারাবাহিক চিকিৎসা দেওয়া হয়। নিয়মিত ফলো-আপে রোগের প্রকোপ ধীরে ধীরে কমে আসে।" },
    { icon: "🧴", title: "চর্মরোগ", short: "একজিমা, খোস-পাঁচড়া, ছুলি, সোরিয়াসিস।",
      details: "একজিমা, চুলকানি, খোস-পাঁচড়া, ছুলি, সোরিয়াসিস, ব্রণ ও অন্যান্য চর্মরোগে শরীরের ভেতর থেকে চিকিৎসা করা হয়, যাতে রোগ বারবার ফিরে না আসে।" },
    { icon: "🍽️", title: "গ্যাস্ট্রিক ও পেটের সমস্যা", short: "গ্যাস, অম্বল, বদহজম, আইবিএস।",
      details: "দীর্ঘদিনের গ্যাস্ট্রিক, অম্বল, বুক জ্বালা, বদহজম, কোষ্ঠকাঠিন্য ও আইবিএস-এর চিকিৎসা। খাদ্যাভ্যাস ও জীবনযাপন নিয়েও পরামর্শ দেওয়া হয়।" },
    { icon: "🦴", title: "বাত-ব্যথা", short: "হাঁটু, কোমর, ঘাড়ের ব্যথা, আর্থ্রাইটিস।",
      details: "হাঁটুব্যথা, কোমরব্যথা, ঘাড়ব্যথা, গাঁটে ব্যথা, রিউমাটয়েড আর্থ্রাইটিস ও সায়াটিকার ব্যথায় রোগীর লক্ষণ অনুযায়ী ওষুধ দেওয়া হয়।" },
    { icon: "🩹", title: "পাইলস", short: "রক্তপড়া, জ্বালা, মলদ্বারে ব্যথা।",
      details: "পাইলস বা অর্শ, মলদ্বারে ব্যথা, জ্বালা ও রক্তপড়ার সমস্যায় প্রাথমিক ও মাঝারি পর্যায়ে হোমিওপ্যাথি চিকিৎসায় ভালো ফল পাওয়া যায়। লজ্জা না করে সঠিক সময়ে পরামর্শ নিন।" },
    { icon: "🧒", title: "শিশুদের সমস্যা", short: "সর্দি-কাশি, পেটব্যথা, বিছানা ভেজানো।",
      details: "শিশুদের বারবার সর্দি-কাশি, জ্বর, পেটব্যথা, কৃমি, দাঁত উঠার সমস্যা, বিছানা ভেজানো ও রোগ প্রতিরোধ ক্ষমতা বাড়ানোর জন্য নিরাপদ ও মিষ্টি ওষুধ দেওয়া হয়।" },
    { icon: "💇", title: "চুল পড়া", short: "অতিরিক্ত চুল পড়া, টাক, খুশকি।",
      details: "অতিরিক্ত চুল পড়া, চাকা চাকা টাক (অ্যালোপেসিয়া), খুশকি ও চুল পাতলা হওয়ার সমস্যায় কারণ খুঁজে চিকিৎসা করা হয়। ধৈর্য ধরে নিয়মিত চিকিৎসা নেওয়া জরুরি।" }
  ],

  // ---------- রোগীদের মতামত ----------
  testimonials: [
    { name: "রহিমা বেগম", info: "টনসিল রোগী", text: "আমার ছেলের বারবার টনসিল হতো। ডাক্তার সাহেবের চিকিৎসায় এখন অনেক ভালো আছে।" },
    { name: "মো. কামাল হোসেন", info: "বাত-ব্যথা রোগী", text: "বছরের পর বছর হাঁটুর ব্যথায় কষ্ট পেয়েছি। কয়েক মাসের চিকিৎসায় এখন স্বাভাবিক হাঁটতে পারি।" },
    { name: "সালমা আক্তার", info: "চর্মরোগ রোগী", text: "দীর্ঘদিনের একজিমা থেকে অনেক উপকার পেয়েছি। ডাক্তার খুব যত্ন করে সব শোনেন।" },
    { name: "আবদুল করিম", info: "গ্যাস্ট্রিক রোগী", text: "গ্যাস্ট্রিকের সমস্যা এখন প্রায় নেই। অনলাইনেও খুব ভালো পরামর্শ পেয়েছি।" }
  ],

  // ---------- গ্যালারি (ছবি images/ ফোল্ডারে রাখুন) ----------
  gallery: [
    { src: "images/gallery1.jpg", caption: "ডাক্তারের চেম্বারে রোগী দেখা হচ্ছে" },
    { src: "images/gallery2.jpg", caption: "অপেক্ষমাণ রোগীদের সাথে চেম্বার" },
    { src: "images/gallery3.jpg", caption: "চেম্বারের ভেতরের দৃশ্য" },
    { src: "images/gallery4.jpg", caption: "ওষুধ ও রোগী দেখার কক্ষ" }
  ],

  // ---------- আর্টিকেল (নতুন আর্টিকেল: articles/ ফোল্ডারে ফাইল বানিয়ে এখানে যোগ করুন) ----------
  articles: [
    { title: "টনসিল কেন বারবার হয়?", summary: "টনসিল বারবার ফুলে যাওয়ার কারণ, লক্ষণ ও করণীয় জেনে নিন।", link: "articles/tonsil.html" }
  ],

  // ---------- সাধারণ জিজ্ঞাসা ----------
  faq: [
    { q: "হোমিওপ্যাথি ওষুধ কি নিরাপদ?", a: "হ্যাঁ, সঠিক মাত্রায় ও রেজিস্টার্ড ডাক্তারের পরামর্শে নিলে হোমিওপ্যাথি ওষুধ সাধারণত নিরাপদ।" },
    { q: "কতদিনে ফল পাওয়া যায়?", a: "নতুন রোগে দ্রুত এবং পুরাতন রোগে কিছুটা সময় লাগে। রোগীর অবস্থা বুঝে ডাক্তার সময় জানিয়ে দেন।" },
    { q: "সিরিয়াল কীভাবে নেব?", a: "ওয়েবসাইটের সিরিয়াল ফর্ম পূরণ করে WhatsApp-এ পাঠান অথবা সরাসরি কল করুন।" },
    { q: "অনলাইনে পরামর্শ নেওয়া যাবে?", a: "হ্যাঁ, ভিডিও বা ভয়েস কলে পরামর্শ নেওয়া যায়। প্রক্রিয়া 'ভিজিট ও অনলাইন পরামর্শ' অংশে দেখুন।" },
    { q: "অন্য ওষুধ চলার সময় হোমিও ওষুধ খেতে পারব?", a: "চলমান ওষুধ নিজে থেকে বন্ধ করবেন না। প্রথম ভিজিটে সব ওষুধের তথ্য ডাক্তারকে জানান।" }
  ],

  // ---------- ৩টি চেম্বার ----------
  // mapEmbed: Google Maps → Share → Embed a map → src="..." এর ভেতরের লিংক
  // mapLink: Google Maps → Share → Send a link → লিংক
  chambers: [
    { name: "চেম্বার ১ (দাউদকান্দি)", address: "নৈয়াইর দক্ষিণ বাজার, ব্রীজের দক্ষিণ পার্শ্বে, দাউদকান্দি, কুমিল্লা।", days: "প্রতিদিন", time: "সকাল ১০টা – সন্ধ্যা ৭টা", phone: "01864607444",
      mapEmbed: "https://maps.google.com/maps?q=%E0%A6%A8%E0%A7%88%E0%A6%AF%E0%A6%BC%E0%A6%BE%E0%A6%87%E0%A6%B0%20%E0%A6%A6%E0%A6%95%E0%A7%8D%E0%A6%B7%E0%A6%BF%E0%A6%A3%20%E0%A6%AC%E0%A6%BE%E0%A6%9C%E0%A6%BE%E0%A6%B0%2C%20%E0%A6%A6%E0%A6%BE%E0%A6%89%E0%A6%A6%E0%A6%95%E0%A6%BE%E0%A6%A8%E0%A7%8D%E0%A6%A6%E0%A6%BF%2C%20%E0%A6%95%E0%A7%81%E0%A6%AE%E0%A6%BF%E0%A6%B2%E0%A7%8D%E0%A6%B2%E0%A6%BE&output=embed", mapLink: "https://maps.google.com/?q=%E0%A6%A8%E0%A7%88%E0%A6%AF%E0%A6%BC%E0%A6%BE%E0%A6%87%E0%A6%B0%20%E0%A6%A6%E0%A6%95%E0%A7%8D%E0%A6%B7%E0%A6%BF%E0%A6%A3%20%E0%A6%AC%E0%A6%BE%E0%A6%9C%E0%A6%BE%E0%A6%B0%2C%20%E0%A6%A6%E0%A6%BE%E0%A6%89%E0%A6%A6%E0%A6%95%E0%A6%BE%E0%A6%A8%E0%A7%8D%E0%A6%A6%E0%A6%BF%2C%20%E0%A6%95%E0%A7%81%E0%A6%AE%E0%A6%BF%E0%A6%B2%E0%A7%8D%E0%A6%B2%E0%A6%BE" },
    { name: "চেম্বার ২ (দাউদকান্দি)", address: "মলয় উত্তর বাজার, সি.এন.জি স্ট্যান্ড, সাচার রোড ব্রীজের পূর্ব পার্শ্বে, দাউদকান্দি, কুমিল্লা।", days: "প্রতি শনিবার", time: "সকাল ১০টা – বিকাল ৫টা", phone: "01864607444",
      mapEmbed: "https://maps.google.com/maps?q=%E0%A6%AE%E0%A6%B2%E0%A6%AF%E0%A6%BC%20%E0%A6%89%E0%A6%A4%E0%A7%8D%E0%A6%A4%E0%A6%B0%20%E0%A6%AC%E0%A6%BE%E0%A6%9C%E0%A6%BE%E0%A6%B0%2C%20%E0%A6%A6%E0%A6%BE%E0%A6%89%E0%A6%A6%E0%A6%95%E0%A6%BE%E0%A6%A8%E0%A7%8D%E0%A6%A6%E0%A6%BF%2C%20%E0%A6%95%E0%A7%81%E0%A6%AE%E0%A6%BF%E0%A6%B2%E0%A7%8D%E0%A6%B2%E0%A6%BE&output=embed", mapLink: "https://maps.google.com/?q=%E0%A6%AE%E0%A6%B2%E0%A6%AF%E0%A6%BC%20%E0%A6%89%E0%A6%A4%E0%A7%8D%E0%A6%A4%E0%A6%B0%20%E0%A6%AC%E0%A6%BE%E0%A6%9C%E0%A6%BE%E0%A6%B0%2C%20%E0%A6%A6%E0%A6%BE%E0%A6%89%E0%A6%A6%E0%A6%95%E0%A6%BE%E0%A6%A8%E0%A7%8D%E0%A6%A6%E0%A6%BF%2C%20%E0%A6%95%E0%A7%81%E0%A6%AE%E0%A6%BF%E0%A6%B2%E0%A7%8D%E0%A6%B2%E0%A6%BE" },
    { name: "চেম্বার ৩ (যাত্রাবাড়ী, ঢাকা)", address: "(আরাফাত নিবাস) কাজলা ছনটেক প্রধান সড়ক, যাত্রাবাড়ী, ঢাকা-১২৩৬।", days: "প্রতি বুধবার", time: "সকাল ১১টা – সন্ধ্যা ৬টা", phone: "01864607444",
      mapEmbed: "https://maps.google.com/maps?q=%E0%A6%95%E0%A6%BE%E0%A6%9C%E0%A6%B2%E0%A6%BE%20%E0%A6%9B%E0%A6%A8%E0%A6%9F%E0%A7%87%E0%A6%95%20%E0%A6%AA%E0%A7%8D%E0%A6%B0%E0%A6%A7%E0%A6%BE%E0%A6%A8%20%E0%A6%B8%E0%A6%A1%E0%A6%BC%E0%A6%95%2C%20%E0%A6%AF%E0%A6%BE%E0%A6%A4%E0%A7%8D%E0%A6%B0%E0%A6%BE%E0%A6%AC%E0%A6%BE%E0%A6%A1%E0%A6%BC%E0%A7%80%2C%20%E0%A6%A2%E0%A6%BE%E0%A6%95%E0%A6%BE-%E0%A7%A7%E0%A7%A8%E0%A7%A9%E0%A7%AC&output=embed", mapLink: "https://maps.google.com/?q=%E0%A6%95%E0%A6%BE%E0%A6%9C%E0%A6%B2%E0%A6%BE%20%E0%A6%9B%E0%A6%A8%E0%A6%9F%E0%A7%87%E0%A6%95%20%E0%A6%AA%E0%A7%8D%E0%A6%B0%E0%A6%A7%E0%A6%BE%E0%A6%A8%20%E0%A6%B8%E0%A6%A1%E0%A6%BC%E0%A6%95%2C%20%E0%A6%AF%E0%A6%BE%E0%A6%A4%E0%A7%8D%E0%A6%B0%E0%A6%BE%E0%A6%AC%E0%A6%BE%E0%A6%A1%E0%A6%BC%E0%A7%80%2C%20%E0%A6%A2%E0%A6%BE%E0%A6%95%E0%A6%BE-%E0%A7%A7%E0%A7%A8%E0%A7%A9%E0%A7%AC" }
  ]
};


/* =====================================================================
   English version (EN বাটন চাপলে এই তথ্য দেখাবে)
   বাংলা তথ্য বদলালে এখানেও একই জায়গায় ইংরেজি তথ্য বদলান।
   যেসব তথ্য এখানে নেই (ফোন, ছবি, ম্যাপ লিংক ইত্যাদি) সেগুলো উপরের বাংলা অংশ থেকেই আসবে।
   ===================================================================== */
const clinicDataEN = {
  clinicName: "Islamia Homeo Clinic",
  slogan: "Safe and lasting treatment through natural means",
  area: "Daudkandi, Cumilla",
  notice: "The chamber will be closed next Friday",
  doctor: {
    name: "Dr. Md. Hanif Mia",
    degree: "D.H.M.S, B.H.B (Dhaka)",
    experience: "10 years of experience",
    expertise: "Kidney stones, nasal sinus, piles, jaundice, tonsil, melasma, warts and tumors; skin diseases, allergy and pediatrics",
    registration: "Govt. Reg. No: 40842"
  },
  fees: {
    chamberFee: "500 BDT",
    followUpFee: "300 BDT (within 15 days)",
    onlineFee: "500 BDT",
    onlineSteps: [
      "Fill in the appointment form on WhatsApp or call us",
      "Send the fee via bKash/Nagad (number: 01864607444)",
      "Talk to the doctor on a video/voice call at the scheduled time",
      "Medicine will be sent by courier, or you can collect it from a nearby place"
    ]
  },
  why: [
    { title: "Fewer side effects", text: "Homeopathic medicines are prepared in very small doses, so they usually do not harm the body." },
    { title: "Treats the root cause", text: "Not just the symptoms — treatment is based on the patient's physical and mental condition." },
    { title: "Suitable for all ages", text: "Safe and suitable for children, expectant mothers, adults and the elderly." }
  ],
  special: {
    title: "Special Treatments",
    items: ["Kidney stones", "Nasal sinus", "Piles", "Jaundice", "Melasma", "Warts", "Tumors", "Tonsil"],
    note: "Women who are unable to conceive are treated with B.&.T. medicine."
  },
  diseases: [
    { title: "Tonsil & Throat Problems", short: "Recurrent tonsil swelling, sore throat, pain while swallowing.",
      details: "For recurrent tonsillitis, sore throat, fever, difficulty swallowing and frequent colds, homeopathic medicine is chosen according to the patient's constitution. Many patients improve without surgery." },
    { title: "Allergy & Asthma", short: "Sneezing from dust, breathing trouble, cough.",
      details: "Long-term, continuous treatment for allergic rhinitis, sneezing, blocked nose, breathing difficulty and asthma. With regular follow-ups the attacks gradually become less severe." },
    { title: "Skin Diseases", short: "Eczema, scabies, tinea, psoriasis.",
      details: "Eczema, itching, scabies, tinea, psoriasis, acne and other skin diseases are treated from within so that the problem does not keep returning." },
    { title: "Gastric & Stomach Problems", short: "Gas, acidity, indigestion, IBS.",
      details: "Treatment for long-standing gastric trouble, acidity, heartburn, indigestion, constipation and IBS, along with advice on diet and lifestyle." },
    { title: "Joint & Body Pain", short: "Knee, back and neck pain, arthritis.",
      details: "Medicine based on symptoms for knee pain, back pain, neck pain, joint pain, rheumatoid arthritis and sciatica." },
    { title: "Piles", short: "Bleeding, burning, pain around the anus.",
      details: "Homeopathic treatment gives good results in early and moderate piles with pain, burning and bleeding. Do not hesitate — consult in time." },
    { title: "Children's Problems", short: "Cold, cough, stomach ache, bed-wetting.",
      details: "Safe and sweet medicines for children's repeated colds and coughs, fever, stomach ache, worms, teething problems, bed-wetting and for boosting immunity." },
    { title: "Hair Fall", short: "Excessive hair fall, bald patches, dandruff.",
      details: "We look for the cause and treat excessive hair fall, patchy baldness (alopecia), dandruff and thinning hair. Patience and regular treatment are important." }
  ],
  testimonials: [
    { name: "Rahima Begum", info: "Tonsil patient", text: "My son used to get tonsillitis again and again. With the doctor's treatment he is much better now." },
    { name: "Md. Kamal Hossain", info: "Joint pain patient", text: "I suffered from knee pain for years. After a few months of treatment I can walk normally." },
    { name: "Salma Akter", info: "Skin disease patient", text: "I got great relief from my long-standing eczema. The doctor listens to everything with care." },
    { name: "Abdul Karim", info: "Gastric patient", text: "My gastric problem is almost gone. I got very good advice online as well." }
  ],
  gallery: [
    { caption: "Patients being seen in the doctor's chamber" },
    { caption: "The chamber with waiting patients" },
    { caption: "Inside the chamber" },
    { caption: "Medicine and consultation room" }
  ],
  articles: [
    { title: "Why do tonsils keep coming back?", summary: "Learn the causes, symptoms and what to do about recurring tonsil swelling." }
  ],
  faq: [
    { q: "Is homeopathic medicine safe?", a: "Yes, when taken in the right dose on the advice of a registered doctor, homeopathic medicine is generally safe." },
    { q: "How soon will I see results?", a: "New problems respond quickly, while chronic ones take some time. The doctor will tell you after seeing your condition." },
    { q: "How do I book an appointment?", a: "Fill in the appointment form on this website and send it on WhatsApp, or simply call us." },
    { q: "Can I get a consultation online?", a: "Yes, you can consult by video or voice call. See the 'Fees & Online Consultation' section for the process." },
    { q: "Can I take homeopathic medicine along with other medicines?", a: "Do not stop your current medicines on your own. Tell the doctor about all your medicines at the first visit." }
  ],
  chambers: [
    { name: "Chamber 1 (Daudkandi)", address: "Naiyer Dakkhin Bazar, south side of the bridge, Daudkandi, Cumilla.", days: "Daily", time: "10:00 AM – 7:00 PM" },
    { name: "Chamber 2 (Daudkandi)", address: "Malay Uttar Bazar, CNG stand, east side of Sachar Road bridge, Daudkandi, Cumilla.", days: "Every Saturday", time: "10:00 AM – 5:00 PM" },
    { name: "Chamber 3 (Jatrabari, Dhaka)", address: "(Arafat Nibash) Kajla Chhontek Main Road, Jatrabari, Dhaka-1236.", days: "Every Wednesday", time: "11:00 AM – 6:00 PM" }
  ]
};
