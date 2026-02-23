
import React from 'react';
import { X, MapPin, Navigation, Info, Compass, ShieldCheck, Cpu, Clock, Map as MapIcon, BadgeCheck } from 'lucide-react';

interface OfficeMapModalProps {
  onClose: () => void;
}

const OfficeMapModal: React.FC<OfficeMapModalProps> = ({ onClose }) => {
  // Precise embed URL for Muskan IT based on coordinates 23.760186, 90.3629751
  const MAP_URL = "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3651.581!2d90.360786!3d23.760186!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x814f97429f199fd9%3A0xbd18f67aad6bcf6a!2sMuskan%20IT!5e0!3m2!1sen!2sbd!4v1715615000000!5m2!1sen!2sbd";
  const SHARE_LINK = "https://www.google.com/maps/dir//Muskan+IT,+D,+5%2F23+Salimullah+Rd,+Dhaka+1207/@23.7808405,90.419689,12z/data=!4m8!4m7!1m0!1m5!1m1!1s0x814f97429f199fd9:0xbd18f67aad6bcf6a!2m2!1d90.3629751!2d23.760186";

  return (
    <div className="fixed inset-0 z-[200] flex items-center justify-center p-2 sm:p-4 bg-slate-950/80 backdrop-blur-xl animate-in fade-in duration-300">
      <style>
        {`
          @keyframes openMapsPulse {
            0%, 100% { box-shadow: 0 0 0 0 rgba(220, 38, 38, 0.4); transform: scale(1); }
            50% { box-shadow: 0 0 20px 5px rgba(220, 38, 38, 0.6); transform: scale(1.02); }
          }
          @keyframes shimmerSweep {
            0% { transform: translateX(-150%) skewX(-20deg); }
            50%, 100% { transform: translateX(150%) skewX(-20deg); }
          }
          .animate-maps-pulse {
            animation: openMapsPulse 2s infinite ease-in-out;
          }
          .shimmer-layer {
            position: absolute;
            top: 0; left: 0; width: 100%; height: 100%;
            background: linear-gradient(90deg, transparent, rgba(255,255,255,0.2), transparent);
            animation: shimmerSweep 3s infinite linear;
          }
        `}
      </style>
      
      <div className="bg-white w-full max-w-6xl h-[92vh] sm:h-[85vh] rounded-[2rem] sm:rounded-[3rem] shadow-[0_35px_100px_-15px_rgba(0,0,0,0.6)] flex flex-col overflow-hidden animate-in zoom-in-95 duration-500 border border-white/20">
        
        {/* Modal Header */}
        <div className="px-5 sm:px-10 py-4 sm:py-5 border-b border-gray-100 flex justify-between items-center bg-white shrink-0 relative z-10">
          <div className="flex items-center gap-3 sm:gap-4">
            <div className="w-10 h-10 sm:w-12 sm:h-12 bg-red-600 rounded-xl sm:rounded-2xl flex items-center justify-center shadow-lg shadow-red-200 group overflow-hidden relative">
              <div className="absolute inset-0 bg-white/20 translate-x-[-100%] group-hover:translate-x-[100%] transition-transform duration-700"></div>
              <MapPin size={20} className="text-white relative z-10 sm:hidden" />
              <MapPin size={24} className="text-white relative z-10 hidden sm:block" />
            </div>
            <div>
              <h2 className="text-slate-900 font-black text-lg sm:text-2xl tracking-tight leading-none">Location <span className="text-red-600 italic">Map</span></h2>
              <div className="flex items-center gap-2 mt-1 sm:mt-1.5">
                 <div className="w-1.5 h-1.5 sm:w-2 sm:h-2 bg-red-500 rounded-full animate-pulse shadow-[0_0_8px_#ef4444]"></div>
                 <div className="flex items-center gap-1">
                    <BadgeCheck size={12} className="text-blue-500 fill-blue-500/10" />
                    <p className="text-[8px] sm:text-[10px] text-slate-400 font-bold uppercase tracking-[0.15em] sm:tracking-[0.2em]">Muskan IT Consultancy Center</p>
                 </div>
              </div>
            </div>
          </div>
          
          <div className="flex items-center gap-2 sm:gap-3">
             <a 
              href={SHARE_LINK} 
              target="_blank" 
              rel="noopener noreferrer" 
              className="hidden md:flex items-center gap-2 px-6 py-3 bg-slate-900 text-white rounded-xl text-[11px] font-black uppercase tracking-widest hover:bg-red-600 transition-all shadow-lg active:scale-95 group relative overflow-hidden animate-maps-pulse"
             >
                <div className="shimmer-layer"></div>
                <Compass size={14} className="group-hover:rotate-45 transition-transform relative z-10" /> 
                <span className="relative z-10">Open Maps</span>
             </a>
             <button onClick={onClose} className="p-2 sm:p-3 bg-red-50 text-red-700 hover:bg-red-100 rounded-xl sm:rounded-2xl transition-all border border-red-100/30">
               <X size={20} strokeWidth={3} className="sm:hidden" />
               <X size={24} strokeWidth={3} className="hidden sm:block" />
             </button>
          </div>
        </div>

        {/* Content Area */}
        <div className="flex-grow flex flex-col lg:flex-row relative overflow-hidden">
          
          {/* Information Sidebar - DARK MODE */}
          <div className="w-full lg:w-[380px] bg-slate-950 p-6 sm:p-8 flex flex-col shrink-0 overflow-y-auto custom-scroll-thin border-r border-white/5 relative max-h-[35vh] lg:max-h-full">
             {/* Abstract Glow Decor */}
             <div className="absolute top-0 left-0 w-32 h-32 bg-red-600/10 blur-[80px] rounded-full pointer-events-none"></div>
             
             <div className="relative z-10 mb-6 lg:mb-10">
                <span className="text-[9px] font-black text-red-500 uppercase tracking-[0.3em] mb-2 lg:mb-4 block">Terminal Info</span>
                <p className="text-white font-black text-xl sm:text-2xl leading-tight mb-2 tracking-tight">Muskan IT</p>
                <div className="flex items-center gap-2 text-slate-400 font-bold text-[10px] sm:text-xs mb-4 lg:mb-5">
                   <MapIcon size={12} className="text-red-500 shrink-0" />
                   5/23 Salimullah Rd, Dhaka 1207
                </div>
                <div className="w-12 lg:w-16 h-1 bg-red-600 rounded-full shadow-[0_0_15px_rgba(239,68,68,0.5)]"></div>
             </div>

             <div className="relative z-10 space-y-4 lg:space-y-5">
                {/* Detailed Info Card 1 */}
                <div className="p-4 lg:p-5 bg-white/5 backdrop-blur-md rounded-2xl lg:rounded-3xl border border-white/10 group hover:border-red-500/50 transition-all">
                   <div className="flex items-center gap-3 mb-2">
                      <div className="p-1.5 bg-red-500/10 rounded-lg text-red-500">
                        <Info size={14} />
                      </div>
                      <p className="text-[9px] font-black text-white uppercase tracking-widest">Mohammadpur Node</p>
                   </div>
                   <p className="text-[11px] font-medium text-slate-300 leading-relaxed">
                     Strategically located on Salimullah Road, providing seamless access for Mohammadpur & surrounding regions.
                   </p>
                </div>

                {/* Detailed Info Card 2 */}
                <div className="p-4 lg:p-5 bg-white/5 backdrop-blur-md rounded-2xl lg:rounded-3xl border border-white/10 group hover:border-emerald-500/50 transition-all">
                   <div className="flex items-center gap-3 mb-2">
                      <div className="p-1.5 bg-emerald-500/10 rounded-lg text-emerald-500">
                        <Navigation size={14} />
                      </div>
                      <p className="text-[9px] font-black text-white uppercase tracking-widest">Transit Logic</p>
                   </div>
                   <p className="text-[11px] font-medium text-slate-300 leading-relaxed">
                     Quick entry points via Town Hall hub or Asad Gate bypass. Optimized for all local transport modes.
                   </p>
                </div>

                {/* Detailed Info Card 3 */}
                <div className="p-4 lg:p-5 bg-white/5 backdrop-blur-md rounded-2xl lg:rounded-3xl border border-white/10 group hover:border-indigo-500/50 transition-all">
                   <div className="flex items-center gap-3 mb-2">
                      <div className="p-1.5 bg-indigo-500/10 rounded-lg text-indigo-400">
                        <Clock size={14} />
                      </div>
                      <p className="text-[9px] font-black text-white uppercase tracking-widest">Active Hours</p>
                   </div>
                   <p className="text-[11px] font-medium text-slate-300 leading-relaxed">
                     Operating Hours: <span className="text-white font-black">10:00 AM - 06:00 PM</span> (Mon-Sat). Please sync before arrival.
                   </p>
                </div>

                {/* Full advisory Deep Green Notice */}
                <div className="p-5 lg:p-6 bg-[#004d00] rounded-2xl lg:rounded-[2.5rem] text-white shadow-2xl shadow-green-950/40 relative overflow-hidden group border border-white/20">
                   <div className="absolute top-0 right-0 w-24 h-24 bg-white/10 rounded-bl-full translate-x-4 -translate-y-4 group-hover:scale-125 transition-transform duration-700"></div>
                   <p className="text-[11px] font-bold leading-relaxed italic text-green-50">
                     "Visits for consultancy are strictly by confirmed WhatsApp appointment for security & quality."
                   </p>
                </div>

                <a 
                  href={SHARE_LINK} 
                  target="_blank" 
                  rel="noopener noreferrer" 
                  className="lg:hidden w-full flex items-center justify-center gap-3 py-4 bg-red-600 text-white rounded-xl font-black text-[10px] uppercase tracking-widest shadow-xl active:scale-95 animate-maps-pulse relative overflow-hidden"
                >
                  <div className="shimmer-layer"></div>
                  <Navigation size={14} className="relative z-10" /> 
                  <span className="relative z-10">Open Maps</span>
                </a>
             </div>
          </div>

          {/* Interactive Map Embed */}
          <div className="flex-grow bg-slate-200 relative group overflow-hidden h-full">
             <iframe 
               src={MAP_URL}
               className="w-full h-full border-none grayscale-[0.05] contrast-[1.05] brightness-[1.02]"
               loading="lazy" 
               allowFullScreen 
               referrerPolicy="no-referrer-when-downgrade"
               title="Muskan IT Location Map"
             />
             
             {/* Floating UI Elements over Map */}
             <div className="absolute top-4 sm:top-6 left-4 sm:left-6 p-3 sm:p-4 bg-white/95 backdrop-blur-md shadow-2xl rounded-xl sm:rounded-2xl border border-white/50 pointer-events-none animate-in slide-in-from-left-4 duration-700">
                <div className="flex items-center gap-2 sm:gap-3">
                   <div className="w-2 h-2 sm:w-2.5 sm:h-2.5 bg-red-600 rounded-full animate-ping"></div>
                   <span className="text-[8px] sm:text-[10px] font-black text-slate-900 uppercase tracking-widest">Live Map View</span>
                </div>
             </div>
          </div>

        </div>

        {/* Modal Footer */}
        <div className="px-6 sm:px-8 py-3 sm:py-4 bg-slate-50 border-t border-slate-100 text-center flex flex-col sm:flex-row items-center justify-between gap-2 sm:gap-4 shrink-0">
           <p className="text-slate-400 font-bold text-[8px] sm:text-[9px] uppercase tracking-[0.2em] sm:tracking-[0.3em]">
             Mohammadpur Node — Muskan IT Bangladesh
           </p>
           <div className="hidden sm:flex items-center gap-6">
              <div className="flex items-center gap-2">
                 <ShieldCheck size={14} className="text-emerald-500" />
                 <span className="text-[8px] font-black text-slate-400 uppercase tracking-widest">Secure session</span>
              </div>
              <div className="flex items-center gap-2">
                 <Cpu size={14} className="text-red-500" />
                 <span className="text-[8px] font-black text-slate-400 uppercase tracking-widest">Engine v5.4</span>
              </div>
           </div>
        </div>
      </div>
    </div>
  );
};

export default OfficeMapModal;
