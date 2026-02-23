
import React from 'react';
import { ShoppingBag, Megaphone, TrendingUp, Layout, Search, PenTool, ArrowRight, MousePointer2 } from 'lucide-react';
import { SERVICES } from '../constants';

interface ServicesProps {
  onSelectService: (id: number) => void;
}

const IconMap: any = {
  Megaphone,
  Search,
  ShoppingBag,
  Layout,
  TrendingUp,
  PenTool,
};

const Services: React.FC<ServicesProps> = ({ onSelectService }) => {
  return (
    <div className="bg-slate-950 py-24 px-4 sm:px-6 lg:px-8 text-white overflow-hidden relative">
      {/* Decorative background gradients */}
      <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-blue-600/10 blur-[120px] rounded-full -mr-48 -mt-48 pointer-events-none"></div>
      <div className="absolute bottom-0 left-0 w-[400px] h-[400px] bg-indigo-600/10 blur-[100px] rounded-full -ml-32 -mb-32 pointer-events-none"></div>

      <div className="max-w-7xl mx-auto relative z-10">
        <div className="text-center mb-20">
          <span className="inline-block px-4 py-1.5 bg-blue-600/10 text-blue-400 rounded-full text-xs font-black uppercase tracking-[0.2em] mb-4 border border-blue-600/20">
            Our Expertise
          </span>
          <h2 className="text-4xl sm:text-5xl font-black mb-6 tracking-tight">
            Our <span className="text-blue-500">Consultancy</span> <span className="text-[#FFEA00]">Services</span>
          </h2>
          <div className="w-20 h-1.5 bg-blue-600 mx-auto rounded-full mb-8"></div>
          <p className="mt-4 text-slate-400 text-lg max-w-2xl mx-auto leading-relaxed">
            Data-backed strategies and creative execution designed to give your business an unfair advantage in the digital marketplace.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8">
          {SERVICES.map((service) => {
            const Icon = IconMap[service.icon];
            return (
              <div 
                key={service.id} 
                onClick={() => onSelectService(service.id)}
                className="group relative p-8 rounded-[2.5rem] bg-slate-900 border border-slate-800 hover:border-blue-500/50 hover:bg-slate-800/80 transition-all duration-500 cursor-pointer overflow-hidden shadow-2xl"
              >
                {/* Hover glow effect linked to service theme */}
                <div className="absolute inset-0 bg-gradient-to-br from-blue-600/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity"></div>
                
                <div className="relative z-10">
                  <div className={`w-20 h-20 bg-gradient-to-br ${service.color} rounded-[1.75rem] flex items-center justify-center text-white mb-10 shadow-2xl transition-all duration-500 group-hover:scale-110 group-hover:-rotate-3 group-hover:shadow-[0_20px_50px_-10px_rgba(37,99,235,0.4)]`}>
                    <Icon 
                      size={36} 
                      strokeWidth={2.5}
                      className="drop-shadow-lg"
                    />
                  </div>
                  
                  <h3 className="text-2xl font-black mb-4 group-hover:text-blue-400 transition-colors tracking-tight">{service.title}</h3>
                  <p className="text-slate-400 mb-10 leading-relaxed text-[15px] line-clamp-3 font-medium">
                    {service.description}
                  </p>
                  
                  <div className="flex items-center justify-between border-t border-slate-800 pt-6">
                    <span className="flex items-center gap-2 text-blue-500 font-black text-[11px] uppercase tracking-widest group-hover:translate-x-1 transition-transform">
                      Explore Strategy
                      <ArrowRight size={16} strokeWidth={3} />
                    </span>
                    <div className="p-2 bg-slate-800 rounded-lg opacity-0 group-hover:opacity-100 transition-opacity">
                       <MousePointer2 size={16} className="text-blue-500/50" />
                    </div>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
};

export default Services;
