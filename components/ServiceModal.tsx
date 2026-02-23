
import React from 'react';
import { X, CheckCircle2, MessageSquare, Clock, Zap, Target, TrendingUp, Search, ShoppingBag, Layout, Megaphone, PenTool } from 'lucide-react';
import { Service } from '../types';
import { WHATSAPP_LINK } from '../constants';

interface ServiceModalProps {
  service: Service;
  onClose: () => void;
}

const IconMap: any = {
  Megaphone,
  Search,
  ShoppingBag,
  Layout,
  TrendingUp,
  PenTool,
};

const ServiceModal: React.FC<ServiceModalProps> = ({ service, onClose }) => {
  const Icon = IconMap[service.icon];

  // Simulated detailed benefits based on service title
  const getBenefits = () => {
    switch (service.id) {
      case 1: return ["Custom Audience Research", "A/B Testing Strategies", "Pixel & API Setup", "Retargeting Campaigns"];
      case 2: return ["Keyword Research", "Bidding Optimization", "Competitor Analysis", "High-Converting Ad Copy"];
      case 5: return ["On-Page Optimization", "Backlink Strategy", "Technical SEO Audit", "Content Mapping"];
      default: return ["ROI Focused Growth", "Expert Consultancy", "Daily/Weekly Support", "Scalable Solutions"];
    }
  };

  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 bg-slate-950/80 backdrop-blur-xl">
      <div className="bg-white w-full max-w-4xl max-h-[90vh] rounded-[3rem] shadow-2xl flex flex-col md:flex-row overflow-hidden animate-in zoom-in-95 duration-300 border border-white/20">
        
        {/* Sidebar / Image Area */}
        <div className="w-full md:w-1/3 bg-slate-900 p-10 flex flex-col justify-between text-white relative overflow-hidden">
          <div className="absolute top-0 left-0 w-full h-full bg-blue-600/10 pointer-events-none"></div>
          
          <div className="relative z-10">
            <div className="w-20 h-20 bg-blue-600 rounded-[1.75rem] flex items-center justify-center shadow-2xl shadow-blue-500/20 mb-8">
              <Icon size={40} className="text-white" />
            </div>
            <h2 className="text-3xl font-black leading-tight mb-4">{service.title}</h2>
            <div className="w-12 h-1 bg-blue-500 rounded-full mb-6"></div>
            <p className="text-slate-400 text-sm leading-relaxed">
              Professional {service.title} solutions engineered for maximum performance and brand scaling.
            </p>
          </div>

          <div className="relative z-10 space-y-4 mt-12">
            <div className="flex items-center gap-3 text-slate-300">
              <Clock size={18} className="text-blue-400" />
              <span className="text-xs font-bold uppercase tracking-widest">24h Response Time</span>
            </div>
            <div className="flex items-center gap-3 text-slate-300">
              <Zap size={18} className="text-blue-400" />
              <span className="text-xs font-bold uppercase tracking-widest">Premium Execution</span>
            </div>
          </div>
        </div>

        {/* Content Area */}
        <div className="w-full md:w-2/3 p-8 sm:p-12 overflow-y-auto bg-white flex flex-col">
          <div className="flex justify-end mb-4">
            <button onClick={onClose} className="p-2.5 bg-slate-50 text-red-700 hover:bg-red-50 rounded-2xl transition-all border border-slate-100">
              <X size={24} className="text-red-700" />
            </button>
          </div>

          <div className="flex-grow">
            <div className="mb-10">
              <span className="text-[10px] font-black text-blue-600 uppercase tracking-[0.2em] mb-3 block">Service Overview</span>
              <p className="text-xl text-slate-600 font-medium leading-relaxed">
                {service.description}
              </p>
            </div>

            <div className="mb-12">
              <span className="text-[10px] font-black text-slate-400 uppercase tracking-[0.2em] mb-6 block">What's Included</span>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {getBenefits().map((benefit, idx) => (
                  <div key={idx} className="flex items-center gap-4 p-4 bg-slate-50 rounded-2xl border border-slate-100 group hover:border-blue-200 hover:bg-white transition-all">
                    <CheckCircle2 size={20} className="text-green-500 shrink-0" />
                    <span className="font-bold text-slate-700 text-sm">{benefit}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>

          <div className="pt-8 border-t border-slate-100 flex flex-col sm:flex-row gap-4">
            <a
              href={`${WHATSAPP_LINK}?text=I%20am%20interested%20in%20booking%20a%20professional%20consultation%20for%20${encodeURIComponent(service.title)}`}
              target="_blank"
              rel="noopener noreferrer"
              className="flex-grow flex items-center justify-center gap-3 py-4 bg-blue-600 text-white rounded-2xl font-black hover:bg-blue-700 transition-all shadow-xl shadow-blue-100 active:scale-[0.98]"
            >
              <MessageSquare size={20} />
              Book Professional Consultation
            </a>
            <button 
              onClick={onClose}
              className="px-8 py-4 bg-red-600 text-white rounded-2xl font-bold hover:bg-red-700 transition-all shadow-lg shadow-red-100"
            >
              Maybe Later
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ServiceModal;
