
import React from 'react';
import { ShoppingBag, Layout, Truck, ShieldCheck, Headphones, Sparkles } from 'lucide-react';
import { WHATSAPP_LINK } from '../constants';

interface HeroProps {
  onOpenShop?: () => void;
  onOpenGenerator?: (prompt?: string) => void;
}

const Hero: React.FC<HeroProps> = ({ onOpenShop, onOpenGenerator }) => {
  return (
    <div className="relative overflow-hidden bg-white pt-10 pb-6 lg:pt-24 lg:pb-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="lg:grid lg:grid-cols-12 lg:gap-8 items-center">
          <div className="sm:text-center md:max-w-2xl md:mx-auto lg:col-span-6 lg:text-left">
            <span className="inline-flex items-center rounded-full bg-indigo-50 px-3 py-1 text-sm font-semibold text-indigo-700 ring-1 ring-inset ring-indigo-700/10 mb-6">
              Creative Asset Generator v2.0
            </span>
            <h1 className="text-4xl font-extrabold tracking-tight text-gray-900 sm:text-5xl md:text-6xl lg:leading-[1.15]">
              Generate Premium <span className="text-indigo-600 bg-clip-text">Creative Assets</span> with Gemini AI
            </h1>
            <p className="mt-6 text-lg text-gray-600 sm:text-xl leading-relaxed">
              Transform your ideas into high-quality visual assets instantly. From logos to marketing materials, our AI-powered engine delivers professional results in seconds.
            </p>
            <div className="mt-10 sm:flex sm:justify-center lg:justify-start gap-4 space-y-4 sm:space-y-0">
              <button
                onClick={() => onOpenGenerator?.('Adobe Creative Cloud')}
                className="flex items-center justify-center px-8 py-4 border border-transparent text-base font-bold rounded-2xl text-white bg-indigo-600 hover:bg-indigo-700 shadow-xl shadow-indigo-200 md:text-lg transition-all transform hover:-translate-y-1"
              >
                <Sparkles className="mr-2" size={20} />
                Generate Adobe Asset
              </button>
              <button
                onClick={onOpenShop}
                className="flex items-center justify-center px-8 py-4 border-gray-200 text-base font-bold rounded-2xl text-gray-700 bg-white hover:bg-gray-50 md:text-lg transition-all shadow-sm border-2"
              >
                <ShoppingBag className="mr-2" size={20} />
                Explore Shop
              </button>
            </div>

            {/* Centered & Colorful Trust Badges - Text Casing Fixed */}
            <div className="mt-14 grid grid-cols-3 gap-4 border-t border-gray-100 pt-10">
              <div className="flex flex-col items-center text-center group">
                <div className="p-3.5 bg-amber-500 text-white rounded-[1.25rem] mb-3 shadow-lg shadow-amber-200 group-hover:scale-110 transition-transform duration-300">
                  <Truck size={24} />
                </div>
                <p className="text-[11px] font-black tracking-tight text-slate-700">Fast Delivery</p>
              </div>
              <div className="flex flex-col items-center text-center group">
                <div className="p-3.5 bg-emerald-500 text-white rounded-[1.25rem] mb-3 shadow-lg shadow-emerald-200 group-hover:scale-110 transition-transform duration-300">
                  <ShieldCheck size={24} />
                </div>
                <p className="text-[11px] font-black tracking-tight text-slate-700">Secure Assets</p>
              </div>
              <div className="flex flex-col items-center text-center group">
                <div className="p-3.5 bg-indigo-600 text-white rounded-[1.25rem] mb-3 shadow-lg shadow-indigo-200 group-hover:scale-110 transition-transform duration-300">
                  <Headphones size={24} />
                </div>
                <p className="text-[11px] font-black tracking-tight text-slate-700">Expert Support</p>
              </div>
            </div>
          </div>

          <div className="mt-16 sm:mt-24 lg:mt-0 lg:col-span-6 relative">
            <div className="relative mx-auto w-full rounded-[2.5rem] shadow-2xl overflow-hidden aspect-[4/3] border-8 border-white">
              <img
                className="w-full h-full object-cover transform scale-105"
                src="https://images.unsplash.com/photo-1460925895917-afdab827c52f?auto=format&fit=crop&q=80&w=1200&h=900"
                alt="Digital Marketing Excellence"
              />
              <div className="absolute inset-0 bg-gradient-to-tr from-blue-600/30 to-transparent pointer-events-none"></div>
              
              {/* Floating Stat Card */}
              <div className="absolute bottom-6 left-6 right-6 bg-white/90 backdrop-blur-md p-4 rounded-2xl shadow-xl flex items-center justify-between border border-white/50">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 bg-green-500 rounded-full flex items-center justify-center text-white">
                    <Layout size={20} />
                  </div>
                  <div>
                    <p className="text-[10px] font-bold text-gray-500 uppercase">Projects Delivered</p>
                    <p className="text-lg font-black text-gray-900">1,200+</p>
                  </div>
                </div>
                <div className="h-10 w-px bg-gray-200"></div>
                <div>
                  <p className="text-[10px] font-bold text-gray-500 uppercase">Growth Rate</p>
                  <p className="text-lg font-black text-blue-600">+145%</p>
                </div>
              </div>
            </div>
            
            {/* Decorative elements */}
            <div className="absolute -top-10 -right-10 w-40 h-40 bg-blue-100 rounded-full blur-3xl opacity-60 -z-10"></div>
            <div className="absolute -bottom-10 -left-10 w-56 h-56 bg-blue-50 rounded-full blur-3xl opacity-50 -z-10"></div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Hero;
