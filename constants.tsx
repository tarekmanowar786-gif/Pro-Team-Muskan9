import React from 'react';
import { ShoppingBag, Megaphone, TrendingUp, Layout, Search, PenTool } from 'lucide-react';
import { Product, CaseStudy, Service, FAQItem } from './types';

export const WHATSAPP_NUMBER = "+8801400933707";
export const WHATSAPP_LINK = "https://wa.me/8801400933707";
export const MESSENGER_LINK = "https://m.me/muskanitofficial";

export interface EnhancedProduct extends Product {
  tag?: 'HOT' | 'NEW' | 'BEST' | 'LIMITED' | 'OFFICIAL' | 'SALE';
}

export const PRODUCTS: EnhancedProduct[] = [
  { 
    id: 1, 
    name: "Tiktok Agency Center", 
    benefit: "🚀 100% Verified Global Agency Accounts", 
    price: "৳ 1,500", 
    tag: "OFFICIAL",
    image: "https://www.vectorlogo.zone/logos/tiktok/tiktok-icon.svg",
    description: "TikTok Agency accounts with full verification. Spend limits and worldwide targeting enabled. Perfect for dropshippers and agencies looking to scale globally without restrictions."
  },
  { 
    id: 2, 
    name: "FB Business Manager", 
    benefit: "Verified BM for high-spending Ads", 
    price: "৳ 1,500", 
    tag: "HOT",
    image: "https://www.vectorlogo.zone/logos/facebook/facebook-icon.svg",
    description: "High-limit Facebook Business Manager accounts. Already warmed up and ready for heavy advertising. Ban-resistant with high daily spend limits."
  },
  { 
    id: 3, 
    name: "Canva Pro", 
    benefit: "Full access to Canva Pro features", 
    price: "৳ 50", 
    tag: "BEST",
    image: "https://www.vectorlogo.zone/logos/canva/canva-icon.svg",
    description: "Upgrade your personal email to Canva Pro. Access all premium templates, high-res elements, and the brand kit. Lifetime access through our agency link."
  },
  { 
    id: 4, 
    name: "Netflix 1-Profile (1 Month)", 
    benefit: "4K UHD Premium Streaming", 
    price: "৳ 250", 
    tag: "LIMITED",
    image: "https://www.vectorlogo.zone/logos/netflix/netflix-icon.svg",
    description: "Get a private profile on a shared premium account. Supports 4K HDR quality. No screen limit issues or logout problems."
  },
  { 
    id: 5, 
    name: "Windows 11 Pro Key", 
    benefit: "Retail Lifetime Activation", 
    price: "৳ 399", 
    tag: "NEW",
    image: "https://upload.wikimedia.org/wikipedia/commons/thumb/e/e6/Windows_11_logo.svg/512px-Windows_11_logo.svg.png",
    description: "Genuine Microsoft Windows 11 Professional activation key. Lifetime validity with official updates. Instant email delivery."
  },
  { 
    id: 6, 
    name: "Adobe Creative Cloud", 
    benefit: "Full suite access (Photoshop/AI)", 
    price: "৳ 699", 
    tag: "HOT",
    image: "https://images.unsplash.com/photo-1626785774573-4b799315345d?auto=format&fit=crop&q=80&w=800",
    description: "Full access to Adobe Creative Cloud apps including Photoshop, Illustrator, Premiere Pro, and After Effects. Works on your own Adobe ID."
  },
  { 
    id: 7, 
    name: "Prime Video (Private)", 
    benefit: "1 Month Private Account", 
    price: "৳ 250", 
    tag: "BEST",
    image: "https://images.unsplash.com/photo-1593359677879-a4bb92f829d1?auto=format&fit=crop&q=80&w=400",
    description: "Full private Amazon Prime Video account. No sharing, full privacy. Access to thousands of movies and TV shows."
  },
  { 
    id: 8, 
    name: "Youtube Premium", 
    benefit: "Ad-free experience & Music", 
    price: "৳ 200", 
    tag: "HOT",
    image: "https://www.vectorlogo.zone/logos/youtube/youtube-icon.svg",
    description: "Upgrade your personal Gmail to YouTube Premium. Background play, ad-free viewing, and YouTube Music included."
  },
  { 
    id: 9, 
    name: "Ms Office 2021 Pro", 
    benefit: "Full Lifetime Activation", 
    price: "৳ 399", 
    tag: "NEW",
    image: "https://images.unsplash.com/photo-1497366754035-f200968a6e72?auto=format&fit=crop&q=80&w=800",
    description: "Official Microsoft Office 2021 Professional Plus license key. Word, Excel, PowerPoint, and Outlook for life."
  },
  { 
    id: 10, 
    name: "CapCut Pro Account", 
    benefit: "Unlock all premium filters", 
    price: "৳ 299", 
    tag: "HOT",
    image: "https://images.unsplash.com/photo-1574717024653-61fd2cf4d44d?auto=format&fit=crop&q=80&w=400",
    description: "Premium access to CapCut Pro. Use all pro features, effects, and exports on both Mobile and PC versions. Perfect for content creators."
  },
  { 
    id: 11, 
    name: "ChatGPT Account", 
    benefit: "Access GPT-4o & DALL-E", 
    price: "৳ 299", 
    tag: "BEST",
    image: "https://images.unsplash.com/photo-1677442136019-21780ecad995?auto=format&fit=crop&q=80&w=400",
    description: "Advanced AI power with ChatGPT. Access GPT-4o, DALL-E, and Advanced Data Analysis for your projects. Available in Subscription or Personal profiles."
  },
  { 
    id: 12, 
    name: "Spotify Premium (1Month)", 
    benefit: "Annual Ad-free Music", 
    price: "৳ 299", 
    tag: "LIMITED",
    image: "https://www.vectorlogo.zone/logos/spotify/spotify-icon.svg",
    description: "Spotify Premium invite for your existing account. High-quality audio, downloads, and no ads."
  },
  { 
    id: 13, 
    name: "Copyright Content Course", 
    benefit: "Scaling 0 to 1M Guide", 
    price: "৳ 199", 
    tag: "BEST",
    image: "https://images.unsplash.com/photo-1499750310107-5fef28a66643?auto=format&fit=crop&q=80&w=400",
    description: "Learn how to create and manage copyright content for scaling. This course covers advanced techniques for content safety and growth in the digital marketplace."
  },
  { 
    id: 14, 
    name: "Professional Logo Design", 
    benefit: "Custom Branding Assets", 
    price: "৳ 799", 
    tag: "NEW",
    image: "https://images.unsplash.com/photo-1626785774573-4b799315345d?auto=format&fit=crop&q=80&w=400",
    description: "3 Initial logo concepts, unlimited revisions until satisfied. Source files and vector files included for all your branding needs."
  },
  { 
    id: 15, 
    name: "Google Ads Account Verify Service", 
    benefit: "Threshold Ready accounts", 
    price: "৳ 1,499", 
    tag: "OFFICIAL",
    image: "https://www.vectorlogo.zone/logos/google_ads/google_ads-icon.svg",
    description: "Verification service for your Google Ads account. We help you establish trust and billing history for search, display, and video marketing."
  },
  { 
    id: 16, 
    name: "Verified FB ID", 
    benefit: "Business & Networking", 
    price: "৳ 1,799", 
    tag: "HOT",
    image: "https://images.unsplash.com/photo-1633332755192-727a05c4013d?auto=format&fit=crop&q=80&w=400",
    description: "Get a verified Facebook ID for professional and secure business management. High trust score for advertising and networking."
  },
  { 
    id: 17, 
    name: "VPN Service (1 month)", 
    benefit: "Secure & Fast Browsing", 
    price: "৳ 199", 
    tag: "SALE",
    image: "https://images.unsplash.com/photo-1563986768609-322da13575f3?auto=format&fit=crop&q=80&w=400",
    description: "1 Month premium VPN subscription. Stay anonymous online and access geo-restricted content easily."
  },
  { 
    id: 18, 
    name: "Grammarly Premium", 
    benefit: "Write with confidence", 
    price: "৳ 99", 
    tag: "BEST",
    image: "https://images.unsplash.com/photo-1455390582262-044cdead277a?auto=format&fit=crop&q=80&w=400",
    description: "Grammarly Premium private profile. Perfect for students and professionals to enhance their writing quality. Access full features including plagiarism checks and advanced tone detection."
  },
  { 
    id: 19, 
    name: "Facebook BD follower", 
    benefit: "Boost Your Social Presence", 
    price: "৳ 1,500", 
    tag: "HOT",
    image: "https://images.unsplash.com/photo-1611162616305-c69b3fa7fbe0?auto=format&fit=crop&q=80&w=400",
    description: "Increase your page authority with real Bangladeshi followers. Perfect for brands looking to establish local social proof quickly."
  },
  { 
    id: 20, 
    name: "Rights Manager", 
    benefit: "Full Content Control", 
    price: "৳ 1,10,000", 
    tag: "OFFICIAL",
    image: "https://images.unsplash.com/photo-1560179707-f14e90ef3623?auto=format&fit=crop&q=80&w=400",
    description: "Access the official Meta Rights Manager to protect your intellectual property across Facebook and Instagram. Full verification included."
  },
  { 
    id: 21, 
    name: "Picsart Pro Subscription", 
    benefit: "Creative Power Unlocked", 
    price: "৳ 199", 
    tag: "BEST",
    image: "https://images.unsplash.com/photo-1620641788421-7a1c342ea42e?auto=format&fit=crop&q=80&w=400",
    description: "Get full access to Picsart Gold features. Unlock premium filters, stickers, templates, and AI-powered editing tools for professional design."
  },
  { 
    id: 22, 
    name: "Zoom Pro Subscription", 
    benefit: "Unlimited Meeting Access", 
    price: "৳ 249", 
    tag: "HOT",
    image: "https://www.vectorlogo.zone/logos/zoomus/zoomus-icon.svg",
    description: "Enjoy Zoom Pro features including unlimited meeting time, up to 100 participants, and cloud recording features."
  },
  { 
    id: 23, 
    name: "Google Map Business Profile", 
    benefit: "Local SEO Dominance", 
    price: "৳ 999", 
    tag: "OFFICIAL",
    image: "https://www.vectorlogo.zone/logos/google/google-icon.svg",
    description: "Professional setup and optimization of your Google Business Profile (GMB). Rank higher in local search results and attract more customers."
  },
  { 
    id: 24, 
    name: "CamScanner Pro", 
    benefit: "Premium Document Scanner", 
    price: "৳ 199", 
    tag: "BEST",
    image: "https://images.unsplash.com/photo-1586769852836-bc069f19e1b6?auto=format&fit=crop&q=80&w=400",
    description: "Unlock all premium features of CamScanner. Remove watermarks, access high-quality OCR, and unlimited cloud storage for your documents."
  },
  { 
    id: 25, 
    name: "Scribd Subscription Method", 
    benefit: "Unlimited Reading Access", 
    price: "৳ 999", 
    tag: "LIMITED",
    image: "https://images.unsplash.com/photo-1512820790803-83ca734da794?auto=format&fit=crop&q=80&w=400",
    description: "Learn the specific method to get Scribd premium access. Access millions of ebooks, audiobooks, and documents without restrictions."
  },
  { 
    id: 26, 
    name: "RedotPay VirtualCard", 
    benefit: "Global Payment Solution", 
    price: "৳ 1,999", 
    tag: "NEW",
    image: "https://images.unsplash.com/photo-1563986768494-4dee2763ff3f?auto=format&fit=crop&q=80&w=400",
    description: "Verified RedotPay account with a functional virtual card. Use it for international payments, ad accounts, and online subscriptions worldwide."
  },
  { 
    id: 27, 
    name: "TrueCaller Apps", 
    benefit: "Premium Caller ID & Spam Blocking", 
    price: "৳ 149", 
    tag: "HOT",
    image: "https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?auto=format&fit=crop&q=80&w=400",
    description: "Upgrade your calling experience with TrueCaller Premium. Identify unknown callers, block spam, and enjoy an ad-free interface for your mobile device."
  },
  { 
    id: 28, 
    name: "Payoneer Master Card", 
    benefit: "Business Fund Gateway", 
    price: "৳ 4,000", 
    tag: "OFFICIAL",
    image: "https://www.vectorlogo.zone/logos/payoneer/payoneer-icon.svg",
    description: "Verified Payoneer account service with card access. Securely receive funds from international clients and platforms like Fiverr/Upwork."
  },
  { 
    id: 29, 
    name: "StreamYard Subscription", 
    benefit: "Pro Livestreaming (1 month)", 
    price: "৳ 399", 
    tag: "BEST",
    image: "https://images.unsplash.com/photo-1593642702821-c8da6771f0c6?auto=format&fit=crop&q=80&w=400",
    description: "Pro access to StreamYard for 30 days. Remove branding, add custom overlays, and stream to multiple platforms simultaneously."
  },
  { 
    id: 30, 
    name: "USA Whatsapp Number", 
    benefit: "Permanent Virtual Identity", 
    price: "৳ 450", 
    tag: "NEW",
    image: "https://www.vectorlogo.zone/logos/whatsapp/whatsapp-icon.svg",
    description: "Get a verified +1 USA number for WhatsApp. Perfect for international business presence and account verification needs."
  },
  { 
    id: 31, 
    name: "Facebook BIN Number", 
    benefit: "Ad Account Whitelist", 
    price: "৳ 299", 
    tag: "HOT",
    image: "https://images.unsplash.com/photo-1563013544-824ae1b704d3?auto=format&fit=crop&q=80&w=400",
    description: "Premium BIN for Facebook Ads. Minimize account disables and improve ad approval rates with our tested bank identification numbers."
  },
  { 
    id: 32, 
    name: "Eyecon App", 
    benefit: "Advanced Caller Identity", 
    price: "৳ 149", 
    tag: "SALE",
    image: "https://images.unsplash.com/photo-1520923642038-b4259acecbd7?auto=format&fit=crop&q=80&w=400",
    description: "Unlock full features of the Eyecon app. See photos of unknown callers and experience an ad-free premium communication interface."
  },
  { 
    id: 33, 
    name: "Caller Tune Service", 
    benefit: "Personalized Music for Your Callers", 
    price: "৳ 1,199", 
    tag: "NEW",
    image: "https://images.unsplash.com/photo-1511671782779-c97d3d27a1d4?auto=format&fit=crop&q=80&w=400",
    description: "Set your favorite song or branded audio as your caller tune. Professional setup for all major BD networks."
  },
  { 
    id: 34, 
    name: "Google Veo3 Ultra", 
    benefit: "Enterprise AI Video Generation", 
    price: "৳ 599", 
    tag: "HOT",
    image: "https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?auto=format&fit=crop&q=80&w=400",
    description: "Access the most powerful AI video generation tool by Google. Create high-definition cinematic videos from simple text prompts."
  },
  { 
    id: 35, 
    name: "2 TB Google Drive ( 1 year )", 
    benefit: "Massive Cloud Storage for 1 Year", 
    price: "৳ 999", 
    tag: "BEST",
    image: "https://www.vectorlogo.zone/logos/google_drive/google_drive-icon.svg",
    description: "Upgrade your personal Google account with 2 TB of cloud storage. Perfect for backing up high-res photos, videos, and large project files."
  },
  { 
    id: 36, 
    name: "Invideo Premium", 
    benefit: "Professional Video Creation Suite", 
    price: "৳ 250", 
    tag: "SALE",
    image: "https://images.unsplash.com/photo-1492724441997-5dc865305da7?auto=format&fit=crop&q=80&w=400",
    description: "Get full access to Invideo AI and templates. Remove watermarks, use premium stock media, and export in 4K resolution."
  }
];

export const BANGLADESH_BANKS = [
  "Dutch-Bangla Bank (DBBL)",
  "Islami Bank Bangladesh",
  "BRAC Bank",
  "The City Bank",
  "Eastern Bank (EBL)",
  "Sonali Bank",
  "Standard Chartered Bangladesh",
  "United Commercial Bank (UCB)",
  "Prime Bank",
  "Mutual Trust Bank",
  "Pubali Bank",
  "Bank Asia"
];

export const PORTFOLIO: CaseStudy[] = [
  { id: 1, client: "Fashion Aura BD", service: "Facebook Ads", results: "ROAS 4.5x, 1200+ Leads" },
  { id: 2, client: "Tech Solutions", service: "Google Ads", results: "Sales +65%, CPA reduced by 30%" },
  { id: 3, client: "Eco Organic", service: "SEO & Content", results: "Organic Traffic +200% in 4 months" },
  { id: 4, client: "Home Decor Ltd", service: "Meta Ads Funnel", results: "15x Return on Ad Spend" },
];

export const SERVICES: Service[] = [
  { id: 1, title: "Facebook & Instagram Ads", description: "Targeted campaigns to drive sales and awareness.", icon: "Megaphone", color: "from-[#1877F2] to-[#006AFF]" },
  { id: 2, title: "Google Ads", description: "Search, Display, and Video ads for high-intent traffic.", icon: "Search", color: "from-[#4285F4] via-[#EA4335] to-[#FBBC05]" },
  { id: 3, title: "E-commerce Growth Strategy", description: "End-to-end scaling for online stores.", icon: "ShoppingBag", color: "from-[#FF8A00] to-[#FF2E00]" },
  { id: 4, title: "Landing Page Optimization", description: "UX/UI focus to maximize conversion rates.", icon: "Layout", color: "from-[#8B5CF6] to-[#D946EF]" },
  { id: 5, title: "SEO (Local + Global)", description: "Sustainable organic growth via search engines.", icon: "TrendingUp", color: "from-[#10B981] to-[#059669]" },
  { id: 6, title: "Content Marketing", description: "Strategic content that builds brand authority.", icon: "PenTool", color: "from-[#F43F5E] to-[#E11D48]" },
];

export const FAQS: FAQItem[] = [
  { 
    question: "How long is the delivery time?", 
    answer: "Delivery time varies by service. For most digital services, tasks are typically completed within 24 hours." 
  },
  { 
    question: "What are the available payment methods?", 
    answer: "We accept payments via bKash, Nagad, Rocket, and direct Bank transfers." 
  },
  { 
    question: "What is your return policy?", 
    answer: "If we are unable to complete the service within 24 hours, a full payment refund will be issued." 
  },
  { 
    question: "What is your exchange policy?", 
    answer: "If you encounter any issues with the service provided, you are eligible for an exchange within 1 hour." 
  },
  { 
    question: "What is the cost of marketing services?", 
    answer: "Pricing depends on the specific service and scope of work. Please message us on WhatsApp for a detailed quote." 
  },
  { 
    question: "Is free consultation available?", 
    answer: "Yes, we offer a free 15-minute consultation to discuss your business needs and strategies." 
  },
];