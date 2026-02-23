
import React from 'react';
import { X, FileText, CheckSquare, AlertCircle, Scale, Zap } from 'lucide-react';

interface TermsOfServiceModalProps {
  onClose: () => void;
}

const TermsOfServiceModal: React.FC<TermsOfServiceModalProps> = ({ onClose }) => {
  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center bg-white animate-in slide-in-from-bottom-full duration-500 overflow-y-auto">
      <div className="min-h-screen w-full flex flex-col">
        {/* Navigation Bar */}
        <div className="sticky top-0 z-10 bg-white/80 backdrop-blur-md px-6 py-4 flex justify-between items-center border-b border-gray-100">
          <div className="flex items-center">
            <div className="w-8 h-8 bg-blue-600 rounded-lg flex items-center justify-center mr-2">
              <FileText size={16} className="text-white" />
            </div>
            <span className="font-black text-slate-900 tracking-tight">Terms of Service</span>
          </div>
          <button onClick={onClose} className="p-2 hover:bg-red-50 rounded-full transition-colors">
            <X size={24} className="text-red-700" />
          </button>
        </div>

        {/* Hero */}
        <div className="bg-slate-900 py-20 px-6 text-center text-white">
          <div className="max-w-4xl mx-auto">
            <h1 className="text-4xl sm:text-5xl font-black mb-6">Service <span className="text-blue-500">Agreement</span></h1>
            <p className="text-slate-400 text-lg max-w-2xl mx-auto font-medium">
              Clear terms for a professional partnership. Please read our operating standards carefully.
            </p>
          </div>
        </div>

        {/* Content */}
        <div className="max-w-4xl mx-auto px-6 py-16 space-y-12">
          <section>
            <div className="flex items-center gap-3 mb-6">
              <div className="w-10 h-10 bg-blue-100 text-blue-600 rounded-xl flex items-center justify-center"><Zap size={20} /></div>
              <h2 className="text-2xl font-black text-slate-900">Service Delivery & Timelines</h2>
            </div>
            <div className="space-y-4 text-slate-600 leading-relaxed">
              <div className="p-4 bg-slate-50 rounded-2xl border-l-4 border-blue-600">
                <p className="font-bold text-slate-900">Standard Delivery:</p>
                <p>Digital products and marketing setup tasks are typically completed within <strong>24 business hours</strong> after payment confirmation.</p>
              </div>
              <p>Ad management services require an active Meta/Google Business account. Delays caused by platform-side reviews or account restrictions are outside Muskan IT's control.</p>
            </div>
          </section>

          <section>
            <div className="flex items-center gap-3 mb-6">
              <div className="w-10 h-10 bg-green-100 text-green-600 rounded-xl flex items-center justify-center"><CheckSquare size={20} /></div>
              <h2 className="text-2xl font-black text-slate-900">Payment & Refunds</h2>
            </div>
            <div className="space-y-4 text-slate-600 leading-relaxed">
              <p>1. <strong>Advance Payment:</strong> Full payment is required via bKash, Nagad, or Bank Transfer before service commencement.</p>
              <p>2. <strong>Refund Policy:</strong> If Muskan IT fails to initiate a service within 24 hours of confirmation, a full refund will be issued.</p>
              <p>3. <strong>Exchange:</strong> Digital asset issues can be reported for exchange/fix within <strong>1 hour</strong> of receipt.</p>
            </div>
          </section>

          <section>
            <div className="flex items-center gap-3 mb-6">
              <div className="w-10 h-10 bg-red-100 text-red-600 rounded-xl flex items-center justify-center"><AlertCircle size={20} /></div>
              <h2 className="text-2xl font-black text-slate-900">Usage Restrictions</h2>
            </div>
            <p className="text-slate-600 leading-relaxed">
              Purchased digital toolkits, PDFs, or strategy sheets are for <strong>internal business use only</strong>. Reselling or public redistribution of Muskan IT proprietary materials is strictly prohibited and will result in service termination without refund.
            </p>
          </section>

          <section className="p-8 bg-slate-900 rounded-[2.5rem] text-white">
             <div className="flex items-center gap-3 mb-4 text-blue-400">
                <Scale size={24} />
                <h3 className="text-xl font-black">Legal Jurisdiction</h3>
             </div>
             <p className="text-slate-400 font-medium leading-relaxed">
               Any disputes arising from services provided by Muskan IT will be governed by the laws of Bangladesh. We strive to resolve all issues amicably through our dedicated support channel.
             </p>
          </section>

          <div className="pt-12 border-t border-slate-100 text-center">
             <button onClick={onClose} className="px-10 py-4 bg-blue-600 text-white rounded-2xl font-black shadow-xl active:scale-95 transition-all">
                Accept Terms
             </button>
          </div>
        </div>

        <div className="bg-slate-50 py-10 text-center mt-auto border-t border-slate-100">
           <p className="text-xs font-black text-slate-400 uppercase tracking-widest">© Muskan IT Operating Standards — 2024</p>
        </div>
      </div>
    </div>
  );
};

export default TermsOfServiceModal;
