
import React from 'react';
import { X, Shield, Lock, Eye, Server, CheckCircle2 } from 'lucide-react';

interface PrivacyPolicyModalProps {
  onClose: () => void;
}

const PrivacyPolicyModal: React.FC<PrivacyPolicyModalProps> = ({ onClose }) => {
  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center bg-white animate-in slide-in-from-bottom-full duration-500 overflow-y-auto">
      <div className="min-h-screen w-full flex flex-col">
        {/* Navigation Bar */}
        <div className="sticky top-0 z-10 bg-white/80 backdrop-blur-md px-6 py-4 flex justify-between items-center border-b border-gray-100">
          <div className="flex items-center">
            <div className="w-8 h-8 bg-blue-600 rounded-lg flex items-center justify-center mr-2">
              <Shield size={16} className="text-white" />
            </div>
            <span className="font-black text-slate-900 tracking-tight">Privacy Policy</span>
          </div>
          <button onClick={onClose} className="p-2 hover:bg-red-50 rounded-full transition-colors">
            <X size={24} className="text-red-700" />
          </button>
        </div>

        {/* Hero */}
        <div className="bg-slate-950 py-20 px-6 text-center text-white relative">
          <div className="max-w-4xl mx-auto">
            <h1 className="text-4xl sm:text-5xl font-black mb-6">Your Data, Our <span className="text-blue-500">Responsibility</span></h1>
            <p className="text-slate-400 text-lg max-w-2xl mx-auto font-medium">
              At Muskan IT, we are committed to protecting your business information and privacy in the digital marketing landscape.
            </p>
          </div>
        </div>

        {/* Content */}
        <div className="max-w-4xl mx-auto px-6 py-16 space-y-12">
          <section>
            <div className="flex items-center gap-3 mb-6">
              <div className="w-10 h-10 bg-blue-100 text-blue-600 rounded-xl flex items-center justify-center"><Eye size={20} /></div>
              <h2 className="text-2xl font-black text-slate-900">Information We Collect</h2>
            </div>
            <p className="text-slate-600 leading-relaxed mb-6">
              When you use our digital marketing services or purchase products, we collect essential data to ensure performance:
            </p>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {[
                "Business Contact Information",
                "Meta & Google Pixel Data",
                "Ad Performance Metrics",
                "Customer Audience Lists",
                "Payment Confirmation Proofs",
                "Website Traffic Logs"
              ].map((item, idx) => (
                <div key={idx} className="flex items-center gap-3 p-4 bg-slate-50 rounded-2xl border border-slate-100">
                  <CheckCircle2 size={18} className="text-green-500" />
                  <span className="font-bold text-slate-800 text-sm">{item}</span>
                </div>
              ))}
            </div>
          </section>

          <section>
            <div className="flex items-center gap-3 mb-6">
              <div className="w-10 h-10 bg-indigo-100 text-indigo-600 rounded-xl flex items-center justify-center"><Lock size={20} /></div>
              <h2 className="text-2xl font-black text-slate-900">How We Use Your Data</h2>
            </div>
            <div className="space-y-4 text-slate-600 leading-relaxed">
              <p>1. <strong>Campaign Optimization:</strong> To improve your Meta and Google ad ROI using past performance data.</p>
              <p>2. <strong>Targeting:</strong> Creating Lookalike and Retargeting audiences based on your provided customer data.</p>
              <p>3. <strong>Service Delivery:</strong> Processing your orders and sending digital assets securely.</p>
              <p>4. <strong>Support:</strong> Communicating via WhatsApp for project updates and technical help.</p>
            </div>
          </section>

          <section className="p-8 bg-blue-50 rounded-[2.5rem] border border-blue-100">
             <div className="flex items-center gap-3 mb-4 text-blue-800">
                <Server size={24} />
                <h3 className="text-xl font-black">Data Security & Sovereignty</h3>
             </div>
             <p className="text-blue-700 font-medium leading-relaxed">
               All client data is encrypted and stored on secure servers. We never sell your business strategies or customer lists to third-party competitors. Your marketing "blueprints" stay strictly confidential within Muskan IT.
             </p>
          </section>

          <div className="pt-12 border-t border-slate-100 text-center">
             <button onClick={onClose} className="px-10 py-4 bg-blue-600 text-white rounded-2xl font-black shadow-xl active:scale-95 transition-all">
                I Understand
             </button>
          </div>
        </div>

        <div className="bg-slate-50 py-10 text-center mt-auto border-t border-slate-100">
           <p className="text-xs font-black text-slate-400 uppercase tracking-widest">Last Updated: May 2024</p>
        </div>
      </div>
    </div>
  );
};

export default PrivacyPolicyModal;
