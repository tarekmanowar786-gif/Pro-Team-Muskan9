
import React from 'react';
import { Facebook, ChevronRight, MapPin, Mail, Phone } from 'lucide-react';

interface FooterProps {
  onOpenPage?: (page: 'about' | 'faq' | 'contact' | 'pdf-editor' | 'privacy' | 'terms' | 'product-list' | 'map') => void;
}

const OriginalYoutubeLogo = ({ className = "w-5 h-5" }: { className?: string }) => (
  <svg viewBox="0 0 24 24" className={className} fill="currentColor">
    <path d="M23.498 6.186a3.016 3.016 0 0 0-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 0 0 .502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 0 0 2.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 0 0 2.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814z" fill="#FF0000"/>
    <path d="M9.545 15.568V8.432L15.818 12l-6.273 3.568z" fill="white"/>
  </svg>
);

const TikTokLogo = ({ size = 20 }: { size?: number }) => (
  <svg 
    viewBox="0 0 24 24" 
    fill="currentColor" 
    width={size} 
    height={size}
  >
    <path d="M12.53.02C13.84 0 15.14.01 16.44 0c.08 1.53.63 3.09 1.75 4.17 1.12 1.11 2.7 1.62 4.24 1.79v4.03c-1.44-.05-2.89-.35-4.2-.97-.57-.26-1.1-.59-1.62-.93-.01 2.92.01 5.84-.02 8.75-.02 1.4-.54 2.79-1.35 3.94-1.31 1.92-3.58 3.17-5.91 3.21-1.43.08-2.86-.31-4.08-1.03-2.02-1.19-3.44-3.37-3.65-5.71-.02-.5-.03-1-.01-1.49.18-1.9 1.12-3.72 2.58-4.96 1.66-1.44 3.98-2.13 6.15-1.72.02 1.48-.04 2.96-.04 4.44-.99-.32-2.15-.23-3.02.37-.63.41-1.11 1.04-1.36 1.75-.21.51-.15 1.07-.14 1.61.24 1.64 1.82 2.89 3.5 2.53 1.53-.3 2.7-1.74 2.62-3.25l.02-12.22z" />
  </svg>
);

const PlayStoreBadge = () => (
  <div className="bg-black text-white px-3 py-1.5 rounded-lg border border-gray-800 flex items-center gap-2.5 hover:bg-gray-900 transition-all cursor-pointer w-fit shadow-xl group hover:border-gray-700 active:scale-95">
    <svg viewBox="0 0 24 24" className="w-5 h-5 flex-shrink-0">
      <path d="M3.253 1.727a1.12 1.12 0 0 0-.253.743v19.052a1.12 1.12 0 0 0 .253.744L3.328 22.34 13.903 11.765v-.203L3.328 1.66z" fill="#00A1E9" />
      <path d="M17.43 15.34l-3.527-3.527v-.203l3.527-3.527.085.048 4.183 2.376c1.19.676 1.19 1.787 0 2.463l-4.183 2.376-.085.048z" fill="#FFC107" />
      <path d="M17.514 15.3l-3.611-3.611L3.253 22.264c.394.417 1.04.473 1.744.072l12.517-7.036z" fill="#D32F2F" />
      <path d="M17.514 8.7L4.997 1.664c-.704-.401-1.35-.345-1.744.072L13.903 12.31 17.514 8.7z" fill="#4CAF50" />
    </svg>
    <div className="flex flex-col">
      <span className="text-[7px] font-black uppercase leading-none opacity-90 tracking-[0.05em]">GET IT ON</span>
      <span className="text-[12px] font-bold leading-tight tracking-tight">Google Play</span>
    </div>
  </div>
);

const AppStoreBadge = () => (
  <div className="bg-black text-white px-3 py-1.5 rounded-lg border border-gray-800 flex items-center gap-2.5 hover:bg-gray-900 transition-all cursor-pointer w-fit shadow-xl group hover:border-gray-700 active:scale-95">
    <svg viewBox="0 0 24 24" className="w-5 h-5 text-white fill-current flex-shrink-0">
      <path d="M18.71 19.5c-.83 1.24-1.71 2.45-3.1 2.48-1.34.03-1.77-.79-3.29-.79-1.53 0-2 .77-3.27.82-1.31.05-2.31-1.32-3.14-2.53C4.25 17 2.94 12.45 4.7 9.39c.87-1.52 2.43-2.48 4.12-2.51 1.28-.02 2.5.87 3.29.87.78 0 2.26-1.07 3.81-.91.65.03 2.47.26 3.64 1.98-.09.06-2.17 1.28-2.15 3.81.03 3.02 2.65 4.03 2.68 4.04-.03.07-.42 1.44-1.38 2.83M13 3.5c.73-.83 1.94-1.46 2.94-1.5.13 1.17-.34 2.35-1.04 3.19-.69.85-1.83 1.51-2.95 1.42-.15-1.15.41-2.35 1.05-3.11z" />
    </svg>
    <div className="flex flex-col">
      <span className="text-[7px] font-black uppercase leading-none opacity-90 tracking-[0.05em]">Download on the</span>
      <span className="text-[12px] font-bold leading-tight tracking-tight">App Store</span>
    </div>
  </div>
);

const Footer: React.FC<FooterProps> = ({ onOpenPage }) => {
  const scrollToTop = (e: React.MouseEvent) => {
    e.preventDefault();
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleLinkClick = (e: React.MouseEvent, type: 'about' | 'faq' | 'contact' | 'pdf-editor' | 'privacy' | 'terms' | 'product-list' | 'map') => {
    e.preventDefault();
    if (onOpenPage) onOpenPage(type);
  };

  return (
    <footer className="bg-white border-t border-gray-100 pt-24 pb-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-16 mb-20">
          
          {/* Brand Identity */}
          <div className="col-span-1 lg:pr-12">
            <div className="flex items-center group cursor-pointer mb-8" onClick={scrollToTop}>
              <div className="w-11 h-11 bg-slate-950 rounded-xl flex items-center justify-center mr-3 shadow-lg shadow-slate-200">
                <span className="text-[#FFEA00] font-black text-2xl italic">M</span>
              </div>
              <span className="text-2xl font-black text-slate-900 tracking-tight">
                Muskan <span className="text-blue-600">IT</span>
              </span>
            </div>
            <p className="text-gray-500 leading-relaxed mb-10 font-medium text-[15px]">
              Bangladesh's leading hub for premium digital products and data-driven marketing solutions. Empowering 1,200+ entrepreneurs to scale with precision and expert strategy.
            </p>
            <div className="space-y-6">
              <div className="flex gap-3">
                <a 
                  href="https://www.facebook.com/muskanitofficial" 
                  target="_blank" 
                  rel="noopener noreferrer" 
                  className="w-11 h-11 flex items-center justify-center bg-[#1877F2] rounded-xl text-white hover:scale-110 hover:shadow-blue-200 transition-all shadow-md group" 
                  title="Follow us on Facebook"
                >
                  <Facebook size={20} fill="currentColor" />
                </a>
                <a 
                  href="https://www.tiktok.com/@muskanit" 
                  target="_blank" 
                  rel="noopener noreferrer" 
                  className="w-11 h-11 flex items-center justify-center bg-black rounded-xl text-white hover:scale-110 hover:shadow-slate-300 transition-all shadow-md group" 
                  title="Follow us on TikTok"
                >
                  <TikTokLogo size={20} />
                </a>
                <a 
                  href="https://www.youtube.com/@MuskanITofficial" 
                  target="_blank" 
                  rel="noopener noreferrer" 
                  className="w-11 h-11 flex items-center justify-center bg-white rounded-xl text-white hover:scale-110 hover:shadow-red-200 transition-all shadow-md group border border-slate-100" 
                  title="Subscribe on YouTube"
                >
                  <OriginalYoutubeLogo className="w-6 h-6" />
                </a>
              </div>

              {/* App Download Badges */}
              <div className="flex flex-wrap gap-2.5 pt-4">
                <PlayStoreBadge />
                <AppStoreBadge />
              </div>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-slate-900 font-black mb-8 text-xs uppercase tracking-[0.25em] flex items-center gap-2">
              <div className="w-6 h-1 bg-blue-600 rounded-full"></div>
              Quick Links
            </h4>
            <ul className="space-y-4">
              <li>
                <a href="#home" onClick={scrollToTop} className="group flex items-center text-gray-500 font-bold hover:text-blue-600 transition-all text-[15px]">
                  <ChevronRight size={14} className="opacity-0 -ml-4 group-hover:opacity-100 group-hover:ml-0 transition-all mr-2" />
                  Home
                </a>
              </li>
              <li>
                <a href="/products" onClick={(e) => handleLinkClick(e, 'product-list')} className="group flex items-center text-gray-500 font-bold hover:text-blue-600 transition-all text-[15px]">
                  <ChevronRight size={14} className="opacity-0 -ml-4 group-hover:opacity-100 group-hover:ml-0 transition-all mr-2" />
                  Products Shop
                </a>
              </li>
              <li>
                <a href="/about" onClick={(e) => handleLinkClick(e, 'about')} className="group flex items-center text-gray-500 font-bold hover:text-blue-600 transition-all text-[15px]">
                  <ChevronRight size={14} className="opacity-0 -ml-4 group-hover:opacity-100 group-hover:ml-0 transition-all mr-2" />
                  About Muskan IT
                </a>
              </li>
              <li>
                <a href="/contact" onClick={(e) => handleLinkClick(e, 'contact')} className="group flex items-center text-gray-500 font-bold hover:text-blue-600 transition-all text-[15px]">
                  <ChevronRight size={14} className="opacity-0 -ml-4 group-hover:opacity-100 group-hover:ml-0 transition-all mr-2" />
                  Contact Us
                </a>
              </li>
              <li>
                <a href="/faq" onClick={(e) => handleLinkClick(e, 'faq')} className="group flex items-center text-gray-500 font-bold hover:text-blue-600 transition-all text-[15px]">
                  <ChevronRight size={14} className="opacity-0 -ml-4 group-hover:opacity-100 group-hover:ml-0 transition-all mr-2" />
                  Help & FAQ
                </a>
              </li>
              <li>
                <a href="/privacy" onClick={(e) => handleLinkClick(e, 'privacy')} className="group flex items-center text-gray-500 font-bold hover:text-blue-600 transition-all text-[15px]">
                  <ChevronRight size={14} className="opacity-0 -ml-4 group-hover:opacity-100 group-hover:ml-0 transition-all mr-2" />
                  Privacy Policy
                </a>
              </li>
              <li>
                <a href="/terms" onClick={(e) => handleLinkClick(e, 'terms')} className="group flex items-center text-gray-500 font-bold hover:text-blue-600 transition-all text-[15px]">
                  <ChevronRight size={14} className="opacity-0 -ml-4 group-hover:opacity-100 group-hover:ml-0 transition-all mr-2" />
                  Terms of Service
                </a>
              </li>
            </ul>
          </div>

          {/* Support & Location Area */}
          <div>
            <h4 className="text-slate-900 font-black mb-8 text-xs uppercase tracking-[0.25em] flex items-center gap-2">
              <div className="w-6 h-1 bg-blue-600 rounded-full"></div>
              Support & Location
            </h4>
            
            <div className="flex flex-col gap-8">
              {/* Address Details */}
              <div className="space-y-5">
                <div className="flex items-start gap-4 group">
                  <div className="w-10 h-10 bg-slate-50 rounded-xl flex items-center justify-center shrink-0 border border-slate-100 group-hover:bg-blue-50 group-hover:border-blue-100 transition-colors">
                    <MapPin size={18} className="text-blue-600" />
                  </div>
                  <div>
                    <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest mb-1">Address</p>
                    <p className="text-[13px] font-bold text-slate-700 leading-relaxed">
                      D, 5/23 Salimullah Road,<br />
                      Mohammadpur, Dhaka-1207, Bangladesh
                    </p>
                  </div>
                </div>
                
                <div className="flex items-center gap-4 group">
                  <div className="w-10 h-10 bg-slate-50 rounded-xl flex items-center justify-center shrink-0 border border-slate-100 group-hover:bg-blue-50 group-hover:border-blue-100 transition-colors">
                    <Phone size={18} className="text-blue-600" />
                  </div>
                  <div>
                    <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest mb-1">Phone</p>
                    <p className="text-[13px] font-bold text-slate-700">+09697263707</p>
                  </div>
                </div>

                <div className="flex items-center gap-4 group">
                  <div className="w-10 h-10 bg-slate-50 rounded-xl flex items-center justify-center shrink-0 border border-slate-100 group-hover:bg-blue-50 group-hover:border-blue-100 transition-colors">
                    <Mail size={18} className="text-blue-600" />
                  </div>
                  <div>
                    <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest mb-1">Email</p>
                    <p className="text-[13px] font-bold text-slate-700">muskanit@outlook.com</p>
                  </div>
                </div>
              </div>

              {/* Office Map */}
              <div className="flex flex-col gap-4">
                 <button 
                  onClick={(e) => handleLinkClick(e, 'map')}
                  className="p-5 bg-red-50 rounded-[2.25rem] border border-red-100 hover:border-red-300 hover:bg-red-100 transition-all group text-left shadow-sm flex items-center gap-4 w-full sm:w-fit pr-8"
                 >
                    <div className="w-10 h-10 bg-white rounded-xl flex items-center justify-center shrink-0 shadow-sm group-hover:scale-110 transition-transform">
                      <MapPin size={18} className="text-red-600 group-hover:animate-bounce" />
                    </div>
                    <div className="flex items-center gap-3">
                      <span className="text-[11px] font-black text-slate-900 uppercase tracking-widest">Office Map</span>
                      <div className="w-1 h-1 rounded-full bg-red-300"></div>
                      <p className="text-[11px] text-red-700 font-black uppercase tracking-widest">View Location</p>
                    </div>
                 </button>
              </div>
            </div>
          </div>

        </div>

        {/* Bottom Bar */}
        <div className="border-t border-gray-100 pt-10 flex flex-col md:flex-row items-center justify-center gap-4 sm:gap-6">
          <div className="flex -space-x-3 shrink-0">
             <div className="w-10 h-10 rounded-full border-2 border-white bg-slate-950 flex items-center justify-center text-[11px] font-black text-[#FFEA00] shadow-sm">M</div>
             <div className="w-10 h-10 rounded-full border-2 border-white bg-slate-900 flex items-center justify-center text-[11px] font-black text-white shadow-sm">IT</div>
          </div>
          <p className="text-gray-400 font-bold text-[13px] tracking-tight text-center leading-relaxed">
            Copyright © 2026 All Rights Reserved By MuskanIT. Crafted with Excellence.
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
