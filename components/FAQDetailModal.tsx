
import React, { useState } from 'react';
import { X, Search, HelpCircle, ChevronDown, BookOpen, MessageCircle } from 'lucide-react';
import { FAQS, WHATSAPP_LINK } from '../constants';

interface FAQDetailModalProps {
  onClose: () => void;
}

const FAQDetailModal: React.FC<FAQDetailModalProps> = ({ onClose }) => {
  const [searchTerm, setSearchTerm] = useState('');
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  const filteredFaqs = FAQS.filter(faq => 
    faq.question.toLowerCase().includes(searchTerm.toLowerCase()) || 
    faq.answer.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center bg-slate-50 animate-in slide-in-from-bottom-full duration-500 overflow-y-auto">
      <div className="min-h-screen w-full flex flex-col">
        {/* Compact Navigation Bar */}
        <div className="sticky top-0 z-20 bg-white/70 backdrop-blur-md px-4 sm:px-8 py-3 flex justify-between items-center border-b border-gray-100/50">
          <div className="flex items-center">
            <div className="w-7 h-7 bg-blue-600 rounded-lg flex items-center justify-center mr-2 shadow-sm">
              <HelpCircle size={14} className="text-white" />
            </div>
            <span className="font-black text-slate-900 tracking-tight text-sm">Help Center</span>
          </div>
          <button onClick={onClose} className="p-2 hover:bg-red-50 text-red-700 rounded-lg transition-colors">
            <X size={20} className="text-red-700" />
          </button>
        </div>

        {/* Search Hero */}
        <div className="bg-blue-600 py-12 px-6 text-center text-white relative overflow-hidden">
          <div className="max-w-4xl mx-auto relative z-10">
            <h1 className="text-2xl sm:text-4xl font-black mb-3">How can we <span className="underline decoration-white/20">help?</span></h1>
            <p className="text-blue-100 mb-6 font-medium text-sm">Search our database for instant answers.</p>
            
            <div className="relative max-w-lg mx-auto">
              <Search className="absolute left-5 top-1/2 -translate-y-1/2 text-slate-400" size={18} />
              <input 
                type="text" 
                placeholder="Search keywords..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="w-full pl-12 pr-6 py-3.5 bg-white text-slate-900 rounded-2xl shadow-xl outline-none focus:ring-4 focus:ring-blue-500/10 transition-all font-medium text-sm"
              />
            </div>
          </div>
        </div>

        {/* Categories & List */}
        <div className="max-w-7xl mx-auto w-full px-4 sm:px-6 py-10">
          <div className="max-w-3xl mx-auto space-y-3">
            {filteredFaqs.length > 0 ? filteredFaqs.map((faq, idx) => (
              <div
                key={idx}
                className={`bg-white rounded-[1.5rem] border transition-all duration-300 overflow-hidden ${
                  openIndex === idx ? 'border-blue-500 shadow-lg' : 'border-slate-100 hover:border-slate-200'
                }`}
              >
                <button
                  onClick={() => setOpenIndex(openIndex === idx ? null : idx)}
                  className="w-full flex justify-between items-center p-5 text-left"
                >
                  <span className="text-base font-black text-slate-900 pr-4">{faq.question}</span>
                  <ChevronDown size={20} className={`text-slate-400 transition-transform duration-300 ${openIndex === idx ? 'rotate-180 text-blue-600' : ''}`} />
                </button>
                <div
                  className={`transition-all duration-500 ease-in-out overflow-hidden ${
                    openIndex === idx ? 'max-h-[500px] opacity-100' : 'max-h-0 opacity-0'
                  }`}
                >
                  <div className="p-5 pt-0 text-slate-600 leading-relaxed border-t border-slate-50 mx-5 text-[14px]">
                    {faq.answer}
                  </div>
                </div>
              </div>
            )) : (
              <div className="text-center py-16 bg-slate-50 rounded-[2rem] border-2 border-dashed border-slate-200">
                <p className="text-slate-400 font-bold text-sm">No results found.</p>
              </div>
            )}
          </div>

          <div className="mt-16 text-center bg-blue-50/50 rounded-[2rem] p-8 border border-blue-100">
             <h3 className="text-lg font-black mb-3 text-slate-900">Still Stuck?</h3>
             <p className="text-slate-500 text-[13px] mb-6 max-w-xs mx-auto">Our support team is available on WhatsApp for direct assistance.</p>
             <a 
                href={WHATSAPP_LINK}
                target="_blank"
                rel="noopener noreferrer"
                className="px-6 py-3 bg-slate-900 text-white rounded-xl font-black shadow-lg flex items-center gap-2 mx-auto active:scale-95 transition-all inline-flex text-xs uppercase tracking-widest"
             >
                <MessageCircle size={16} />
                WhatsApp Chat
             </a>
          </div>
        </div>
      </div>
    </div>
  );
};

export default FAQDetailModal;
