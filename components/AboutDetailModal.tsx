
import React from 'react';
import { X, Award, Target, Eye, Users, ChevronRight, Info } from 'lucide-react';

interface AboutDetailModalProps {
  onClose: () => void;
}

const AboutDetailModal: React.FC<AboutDetailModalProps> = ({ onClose }) => {
  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center bg-white animate-in slide-in-from-bottom-full duration-500 overflow-y-auto">
      <div className="min-h-screen w-full flex flex-col">
        {/* Compact Navigation Bar */}
        <div className="sticky top-0 z-20 bg-white/70 backdrop-blur-md px-4 sm:px-8 py-3 flex justify-between items-center border-b border-gray-100/50">
          <div className="flex items-center">
            <div className="w-7 h-7 bg-blue-600 rounded-lg flex items-center justify-center mr-2">
              <Info size={14} className="text-white" />
            </div>
            <span className="font-black text-slate-900 tracking-tight text-sm">About Muskan IT</span>
          </div>
          <button onClick={onClose} className="p-2 hover:bg-red-50 text-red-700 rounded-lg transition-colors">
            <X size={20} className="text-red-700" />
          </button>
        </div>

        {/* Hero Section */}
        <div className="bg-slate-900 py-16 sm:py-24 px-6 text-center text-white relative overflow-hidden">
          <div className="absolute top-0 left-0 w-full h-full bg-[radial-gradient(circle_at_center,_var(--tw-gradient-stops))] from-blue-600/10 via-transparent to-transparent"></div>
          <div className="relative z-10 max-w-4xl mx-auto">
            <h1 className="text-3xl sm:text-5xl font-black mb-4 tracking-tight">Our <span className="text-blue-500">Digital Journey</span></h1>
            <p className="text-slate-400 text-base sm:text-lg leading-relaxed max-w-2xl mx-auto">
              We architect digital growth through expert consultancy and premium assets.
            </p>
          </div>
        </div>

        {/* Content Body */}
        <div className="max-w-7xl mx-auto px-4 sm:px-6 py-12 w-full">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-16">
            <div className="p-6 bg-slate-50 rounded-[2rem] border border-slate-100">
              <div className="w-10 h-10 bg-blue-100 text-blue-600 rounded-xl flex items-center justify-center mb-4">
                <Target size={20} />
              </div>
              <h3 className="text-lg font-black mb-2 text-slate-900">Our Mission</h3>
              <p className="text-slate-600 leading-relaxed text-[13px]">Equipping entrepreneurs with top-tier marketing tools for measurable growth.</p>
            </div>
            <div className="p-6 bg-slate-50 rounded-[2rem] border border-slate-100">
              <div className="w-10 h-10 bg-indigo-100 text-indigo-600 rounded-xl flex items-center justify-center mb-4">
                <Eye size={20} />
              </div>
              <h3 className="text-lg font-black mb-2 text-slate-900">Our Vision</h3>
              <p className="text-slate-600 leading-relaxed text-[13px]">To set the standard for digital marketing excellence in Bangladesh.</p>
            </div>
            <div className="p-6 bg-slate-50 rounded-[2rem] border border-slate-100">
              <div className="w-10 h-10 bg-green-100 text-green-600 rounded-xl flex items-center justify-center mb-4">
                <Users size={20} />
              </div>
              <h3 className="text-lg font-black mb-2 text-slate-900">Community</h3>
              <p className="text-slate-600 leading-relaxed text-[13px]">Trusted by 1,200+ clients across diverse industries nationwide.</p>
            </div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
             <div>
               <h2 className="text-2xl sm:text-3xl font-black mb-6">Built on <span className="text-blue-600">Performance</span></h2>
               <p className="text-slate-600 mb-8 leading-relaxed text-[15px]">
                 Founded 5 years ago, Muskan IT has evolved into a premier destination for business assets. We specialize in ROI-focused funnels and high-converting ad strategies.
               </p>
               <div className="space-y-3">
                 {[
                   "5+ Years Industry Experience",
                   "1,200+ Projects Completed",
                   "ROI-Driven Marketing Funnels",
                   "24/7 Expert Client Support"
                 ].map((item, idx) => (
                   <div key={idx} className="flex items-center gap-3">
                     <div className="w-5 h-5 bg-green-100 text-green-600 rounded-full flex items-center justify-center">
                       <Award size={12} />
                     </div>
                     <span className="font-bold text-slate-800 text-[14px]">{item}</span>
                   </div>
                 ))}
               </div>
             </div>
             <div className="grid grid-cols-2 gap-4">
                <img src="https://images.unsplash.com/photo-1522202176988-66273c2fd55f?auto=format&fit=crop&q=80&w=400&h=500" className="rounded-2xl w-full aspect-[3/4] object-cover shadow-lg" alt="Team" />
                <img src="https://images.unsplash.com/photo-1519389950473-47ba0277781c?auto=format&fit=crop&q=80&w=400&h=500" className="rounded-2xl w-full aspect-[3/4] object-cover shadow-lg translate-y-6" alt="Team" />
             </div>
          </div>
        </div>

        <div className="mt-auto bg-slate-50 py-8 px-6 border-t border-slate-100 text-center">
          <p className="text-slate-400 font-bold text-[10px] uppercase tracking-[0.2em]">© Muskan IT Headquarters — Dhaka, BD</p>
        </div>
      </div>
    </div>
  );
};

export default AboutDetailModal;
