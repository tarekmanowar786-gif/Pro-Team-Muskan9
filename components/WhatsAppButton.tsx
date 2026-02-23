
import React from 'react';
import { MessageCircle } from 'lucide-react';
import { WHATSAPP_LINK, MESSENGER_LINK } from '../constants';

const WhatsAppButton: React.FC = () => {
  return (
    <div className="fixed bottom-6 right-6 z-[60] flex flex-col gap-4 items-end">
      <style>
        {`
          @keyframes floatButton {
            0%, 100% { transform: translateY(0); }
            50% { transform: translateY(-10px); }
          }
          @keyframes attentionPulse {
            0%, 100% { transform: scale(1); }
            50% { transform: scale(1.08); }
          }
          .animate-float-slow {
            animation: floatButton 3s ease-in-out infinite;
          }
          .animate-float-delay {
            animation: floatButton 3s ease-in-out infinite 1.5s;
          }
          .animate-pulse-attention {
            animation: attentionPulse 4s ease-in-out infinite;
          }
        `}
      </style>

      {/* Authentic Facebook Messenger Button */}
      <a
        href={MESSENGER_LINK}
        target="_blank"
        rel="noopener noreferrer"
        className="flex items-center justify-center w-14 h-14 sm:w-16 sm:h-16 rounded-full shadow-2xl transition-all duration-300 transform active:scale-90 messenger-gradient text-white group relative animate-float-delay animate-pulse-attention"
        aria-label="Chat on Facebook Messenger"
      >
        <svg viewBox="0 0 24 24" fill="currentColor" className="w-8 h-8 sm:w-10 sm:h-10">
          <path d="M12 2C6.477 2 2 6.145 2 11.258c0 2.908 1.463 5.498 3.754 7.152.195.14.316.363.316.603v2.332c0 .504.536.828.98.588l2.603-1.408c.19-.103.414-.132.625-.083 1.144.266 2.344.412 3.585.412 5.523 0 10-4.145 10-9.258S17.523 2 12 2zm4.848 8.017l-3.327 5.295c-.393.626-1.25.753-1.805.267l-2.583-2.261a.643.643 0 0 0-.853.003L4.957 16.36c-.463.393-1.1-.144-.82-.693l3.327-5.295c.393-.626 1.25-.753 1.805-.267l2.583 2.261a.643.643 0 0 0 .853-.003l3.323-3.041c.463-.393 1.1.144.82.693l-.001-.001z"/>
        </svg>
        <span className="absolute right-full mr-4 px-3 py-1.5 bg-slate-900 text-white text-[10px] font-black uppercase tracking-widest rounded-lg opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap pointer-events-none shadow-xl">
          Messenger
        </span>
      </a>

      {/* WhatsApp Button */}
      <a
        href={WHATSAPP_LINK}
        target="_blank"
        rel="noopener noreferrer"
        className="flex items-center justify-center w-14 h-14 sm:w-16 sm:h-16 rounded-full shadow-2xl transition-all duration-300 transform active:scale-90 bg-green-500 text-white group relative animate-float-slow animate-pulse-attention"
        aria-label="Chat on WhatsApp"
      >
        <MessageCircle size={28} className="sm:size-8" />
        <span className="absolute right-full mr-4 px-3 py-1.5 bg-slate-900 text-white text-[10px] font-black uppercase tracking-widest rounded-lg opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap pointer-events-none shadow-xl">
          WhatsApp
        </span>
      </a>
    </div>
  );
};

export default WhatsAppButton;
