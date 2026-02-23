
import React, { useState, useEffect, useMemo } from 'react';
import { X, CreditCard, Calendar, Shield, Hash, RefreshCw, Copy, Check, Terminal, Sparkles, Loader2, Info, List, Smartphone, Globe, Lock, CheckCircle2, ChevronDown, Zap } from 'lucide-react';

interface CardGeneratorModalProps {
  onClose: () => void;
}

const CardGeneratorModal: React.FC<CardGeneratorModalProps> = ({ onClose }) => {
  const [bin, setBin] = useState('');
  const [month, setMonth] = useState('Random');
  const [year, setYear] = useState('Random');
  const [cvv, setCvv] = useState('Random');
  const [quantity, setQuantity] = useState(10);
  const [includeDate, setIncludeDate] = useState(true);
  const [includeCvv, setIncludeCvv] = useState(true);
  
  const [results, setResults] = useState<string[]>([]);
  const [isGenerating, setIsGenerating] = useState(false);
  const [isCopied, setIsCopied] = useState(false);
  const [highlightCopy, setHighlightCopy] = useState(false);

  // Luhn algorithm helper to generate valid card numbers
  const generateLuhn = (inputBin: string) => {
    let number = inputBin.replace(/\D/g, '');
    // If empty or short, pad with random digit
    if (number.length === 0) number = '4'; 
    
    while (number.length < 15) {
      number += Math.floor(Math.random() * 10).toString();
    }
    
    let sum = 0;
    let shouldDouble = true;
    for (let i = number.length - 1; i >= 0; i--) {
      let digit = parseInt(number.charAt(i));
      if (shouldDouble) {
        digit *= 2;
        if (digit > 9) digit -= 9;
      }
      sum += digit;
      shouldDouble = !shouldDouble;
    }
    
    const checkDigit = (10 - (sum % 10)) % 10;
    return number + checkDigit.toString();
  };

  const handleGenerate = () => {
    if (!bin.trim()) {
      alert("Please enter a BIN to start generation.");
      return;
    }
    setIsGenerating(true);
    setResults([]);
    setHighlightCopy(false);
    
    setTimeout(() => {
      const newResults: string[] = [];
      const currentYear = new Date().getFullYear();
      
      for (let i = 0; i < quantity; i++) {
        const cc = generateLuhn(bin);
        const m = month === 'Random' ? Math.floor(Math.random() * 12 + 1).toString().padStart(2, '0') : month;
        const y = year === 'Random' ? (currentYear + Math.floor(Math.random() * 6)).toString() : year;
        const c = cvv === 'Random' ? Math.floor(Math.random() * 899 + 100).toString() : cvv;
        
        let line = cc;
        if (includeDate) line += `|${m}|${y}`;
        if (includeCvv) line += `|${c}`;
        newResults.push(line);
      }
      
      setResults(newResults);
      setIsGenerating(false);
      
      // Trigger the highlight animation for the Copy All button
      setHighlightCopy(true);
      setTimeout(() => setHighlightCopy(false), 3000);
    }, 800);
  };

  const handleCopy = () => {
    if (results.length === 0) return;
    navigator.clipboard.writeText(results.join('\n'));
    setIsCopied(true);
    setHighlightCopy(false);
    setTimeout(() => setIsCopied(false), 2000);
  };

  return (
    <div className="fixed inset-0 z-[200] bg-slate-950/90 backdrop-blur-2xl flex items-center justify-center p-0 lg:p-6 overflow-hidden">
      <style>
        {`
          @keyframes slideUpFade {
            from { opacity: 0; transform: translateY(15px); }
            to { opacity: 1; transform: translateY(0); }
          }
          .animate-result-row {
            animation: slideUpFade 0.5s cubic-bezier(0.16, 1, 0.3, 1) forwards;
          }
          @keyframes pulse-generate {
            0% { transform: scale(1); box-shadow: 0 0 0 0 rgba(16, 185, 129, 0.4); }
            50% { transform: scale(1.04); box-shadow: 0 0 25px 10px rgba(16, 185, 129, 0.2); }
            100% { transform: scale(1); box-shadow: 0 0 0 0 rgba(16, 185, 129, 0); }
          }
          .animate-pulse-btn {
            animation: pulse-generate 1.8s infinite cubic-bezier(0.4, 0, 0.6, 1);
          }
          @keyframes highlight-copy {
            0% { transform: scale(1); box-shadow: 0 0 0 0 rgba(16, 185, 129, 0.4); }
            30% { transform: scale(1.08); box-shadow: 0 0 20px 8px rgba(16, 185, 129, 0.3); }
            100% { transform: scale(1); box-shadow: 0 0 0 0 rgba(16, 185, 129, 0); }
          }
          .animate-highlight-copy {
            animation: highlight-copy 1s ease-in-out infinite;
          }
          .custom-green-scroll::-webkit-scrollbar {
            width: 4px;
          }
          .custom-green-scroll::-webkit-scrollbar-track {
            background: rgba(255, 255, 255, 0.05);
          }
          .custom-green-scroll::-webkit-scrollbar-thumb {
            background: rgba(16, 185, 129, 0.3);
            border-radius: 10px;
          }
          .noise-overlay {
            background-image: url("data:image/svg+xml,%3Csvg viewBox='0 0 200 200' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noiseFilter'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.65' numOctaves='3' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noiseFilter)'/%3E%3C/svg%3E");
            opacity: 0.05;
          }
        `}
      </style>

      <div className="w-full h-full lg:max-w-7xl lg:h-[90vh] bg-white rounded-none lg:rounded-[3rem] shadow-[0_32px_128px_-16px_rgba(0,0,0,0.4)] flex flex-col lg:flex-row overflow-hidden border border-white animate-in zoom-in-95 duration-500 relative">
        <div className="absolute inset-0 noise-overlay pointer-events-none"></div>
        
        {/* Input Panel (Left) - Premium Deep Green Theme */}
        <div className="w-full lg:w-[400px] bg-gradient-to-br from-[#064e3b] to-[#022c22] border-b lg:border-b-0 lg:border-r border-[#065f46] p-6 lg:p-10 flex flex-col shrink-0 z-10 text-white relative shadow-2xl">
          <div className="flex items-center justify-between mb-10">
            <div className="flex items-center gap-4">
              <div className="w-12 h-12 bg-gradient-to-tr from-yellow-400 via-orange-500 to-red-500 rounded-2xl flex items-center justify-center shadow-lg shadow-emerald-950/40 border border-white/20">
                <CreditCard size={24} className="text-white" />
              </div>
              <div>
                <h2 className="text-white font-black text-xl tracking-tighter leading-none">Muskan IT <span className="text-emerald-400 italic">Panel</span></h2>
                <p className="text-[10px] text-emerald-100 font-bold mt-1.5 capitalize opacity-80">Professional Dashboard</p>
              </div>
            </div>
            <button onClick={onClose} className="lg:hidden p-3 bg-white/10 text-white hover:bg-white/20 rounded-xl border border-white/10 transition-colors">
              <X size={24} strokeWidth={3} />
            </button>
          </div>

          <div className="space-y-8 flex-grow overflow-y-auto custom-green-scroll pr-2">
            {/* BIN Input */}
            <div className="space-y-3">
              <label className="text-[11px] font-bold text-emerald-50 capitalize flex items-center gap-2 px-1">
                <Hash size={12} className="text-emerald-400" /> Identification Bin
              </label>
              <input 
                type="text" 
                value={bin}
                onChange={(e) => setBin(e.target.value)}
                placeholder="Ex: 453215 or 542211"
                className="w-full px-5 py-4 bg-black/20 border-2 border-white/10 rounded-2xl text-[14px] font-bold text-white outline-none focus:border-emerald-500 focus:bg-white/10 transition-all placeholder:text-emerald-100/30"
              />
            </div>

            {/* Date & CVV Grid */}
            <div className="grid grid-cols-3 gap-3">
               <div className="space-y-2">
                  <label className="text-[11px] font-bold text-emerald-50 capitalize text-center block">Month</label>
                  <select 
                    value={month}
                    onChange={(e) => setMonth(e.target.value)}
                    className="w-full px-3 py-4 bg-black/20 border-2 border-white/10 rounded-xl text-[12px] font-bold text-white outline-none focus:border-emerald-500 appearance-none cursor-pointer text-center"
                  >
                    <option className="bg-emerald-950 text-white">Random</option>
                    {Array.from({length: 12}, (_, i) => (i + 1).toString().padStart(2, '0')).map(m => <option key={m} className="bg-emerald-950 text-white">{m}</option>)}
                  </select>
               </div>
               <div className="space-y-2">
                  <label className="text-[11px] font-bold text-emerald-50 capitalize text-center block">Year</label>
                  <select 
                    value={year}
                    onChange={(e) => setYear(e.target.value)}
                    className="w-full px-3 py-4 bg-black/20 border-2 border-white/10 rounded-xl text-[12px] font-bold text-white outline-none focus:border-emerald-500 appearance-none cursor-pointer text-center"
                  >
                    <option className="bg-emerald-950 text-white">Random</option>
                    {Array.from({length: 10}, (_, i) => (new Date().getFullYear() + i).toString()).map(y => <option key={y} className="bg-emerald-950 text-white">{y}</option>)}
                  </select>
               </div>
               <div className="space-y-2">
                  <label className="text-[11px] font-bold text-emerald-50 capitalize text-center block">CVV</label>
                  <input 
                    type="text" 
                    value={cvv}
                    onChange={(e) => setCvv(e.target.value)}
                    placeholder="RN"
                    className="w-full px-3 py-4 bg-black/20 border-2 border-white/10 rounded-xl text-[12px] font-bold text-white text-center outline-none focus:border-emerald-500 placeholder:text-emerald-100/30"
                  />
               </div>
            </div>

            {/* Quantity Slider */}
            <div className="space-y-4 pt-2">
              <div className="flex justify-between items-center px-1">
                <label className="text-[11px] font-bold text-emerald-50 capitalize flex items-center gap-2">
                  <List size={12} className="text-emerald-400" /> Batch Quantity
                </label>
                <span className="text-[12px] font-black text-white bg-emerald-500/20 px-3 py-1 rounded-full border border-emerald-400/30">{quantity}</span>
              </div>
              <input 
                type="range" 
                min="1" 
                max="100" 
                value={quantity} 
                onChange={(e) => setQuantity(parseInt(e.target.value))}
                className="w-full h-2 bg-emerald-900/50 rounded-lg appearance-none cursor-pointer accent-emerald-400"
              />
            </div>

            {/* Format Toggles - YELLOW BACKGROUND */}
            <div className="space-y-3">
               <label className="text-[11px] font-bold text-emerald-50 capitalize block px-1">Structure Pipeline</label>
               <div className="grid grid-cols-1 gap-2">
                 {[
                   { id: 'date', label: 'Append Validity Date', state: includeDate, set: setIncludeDate },
                   { id: 'cvv', label: 'Append Security Code', state: includeCvv, set: setIncludeCvv }
                 ].map(opt => (
                   <button 
                    key={opt.id}
                    onClick={() => opt.set(!opt.state)}
                    className={`flex items-center justify-between p-4 rounded-2xl border-2 transition-all shadow-md ${opt.state ? 'bg-[#FFEA00] border-[#FFEA00] text-slate-900' : 'bg-black/20 border-white/5 text-emerald-100/40 hover:bg-black/30'}`}
                   >
                     <span className="text-sm font-black capitalize">{opt.label}</span>
                     {opt.state ? <CheckCircle2 size={18} fill="currentColor" className="text-slate-900" /> : <div className="w-5 h-5 rounded-full border-2 border-white/10"></div>}
                   </button>
                 ))}
               </div>
            </div>
          </div>

          <button 
            onClick={handleGenerate}
            disabled={isGenerating}
            className={`w-full mt-10 py-5 bg-emerald-500 text-emerald-950 rounded-[1.5rem] font-black text-sm hover:bg-blue-600 hover:text-white transition-all active:scale-[0.97] flex items-center justify-center gap-4 shadow-[0_20px_50px_-10px_rgba(16,185,129,0.3)] group overflow-hidden relative ${!isGenerating ? 'animate-pulse-btn' : ''}`}
          >
            {isGenerating ? (
              <Loader2 size={24} className="animate-spin" />
            ) : (
              <>
                <RefreshCw size={18} className="group-hover:rotate-180 transition-transform duration-700" strokeWidth={3} />
                Generate Card
              </>
            )}
            <div className="absolute inset-0 bg-white/20 translate-x-[-100%] group-hover:translate-x-[100%] transition-transform duration-1000 pointer-events-none"></div>
          </button>
        </div>

        {/* Result Panel (Right) - Deep Contrast Studio White */}
        <div className="flex-grow flex flex-col bg-white overflow-hidden relative z-10">
          <div className="px-6 lg:px-12 py-6 bg-white border-b border-slate-100 flex justify-between items-center shrink-0 shadow-[0_4px_20px_-10px_rgba(0,0,0,0.05)]">
            <div>
              <div className="flex items-center gap-2 mb-1">
                <div className="w-2.5 h-2.5 bg-emerald-500 rounded-full animate-pulse shadow-[0_0_10px_#10b981]"></div>
                <span className="text-[11px] font-bold text-emerald-600 capitalize tracking-wide">Synthesis Terminal Active</span>
              </div>
              <h3 className="text-slate-900 text-3xl font-black tracking-tighter">Data <span className="text-emerald-600 italic underline decoration-slate-200 underline-offset-8">Stream</span></h3>
            </div>
            
            <div className="flex items-center gap-2">
              <button 
                onClick={handleCopy}
                disabled={results.length === 0}
                className={`p-4 rounded-2xl border transition-all flex items-center gap-3 ${
                  isCopied 
                    ? 'bg-emerald-600 border-emerald-500 text-white shadow-xl shadow-emerald-100' 
                    : highlightCopy 
                    ? 'bg-emerald-50 border-emerald-500 text-emerald-600 animate-highlight-copy shadow-lg'
                    : 'bg-slate-50 border-slate-200 text-slate-900 font-bold hover:text-emerald-600 hover:bg-emerald-50 active:scale-95 disabled:opacity-30'
                }`}
              >
                {isCopied ? <CheckCircle2 size={20} /> : <Copy size={20} />}
                <span className="text-[11px] font-bold capitalize hidden sm:inline">{isCopied ? 'Sync Copied' : 'Copy All'}</span>
              </button>
              <button onClick={onClose} className="hidden lg:flex p-4 bg-slate-50 text-slate-400 hover:text-red-600 rounded-2xl border border-slate-200 transition-all active:scale-90">
                <X size={24} strokeWidth={3} />
              </button>
            </div>
          </div>

          <div className="flex-grow overflow-y-auto p-6 lg:p-12 custom-green-scroll bg-slate-50/20">
            {results.length > 0 ? (
              <div className="space-y-3">
                {results.map((line, i) => (
                  <div 
                    key={i} 
                    className="bg-white border border-slate-200 px-6 py-5 rounded-[2rem] text-slate-900 text-lg sm:text-2xl font-mono font-black tracking-[0.15em] flex items-center justify-between group hover:border-emerald-500 hover:shadow-[0_10px_30px_-10px_rgba(0,0,0,0.08)] transition-all animate-result-row"
                    style={{ animationDelay: `${i * 0.04}s` }}
                  >
                    <span className="select-all drop-shadow-sm truncate pr-4">{line}</span>
                    <button 
                      onClick={() => {
                        navigator.clipboard.writeText(line);
                        setIsCopied(true);
                        setTimeout(() => setIsCopied(false), 2000);
                      }}
                      className="p-3 opacity-0 group-hover:opacity-100 transition-all text-slate-400 hover:text-emerald-600 hover:bg-emerald-50 rounded-xl shrink-0"
                    >
                      <Copy size={18} />
                    </button>
                  </div>
                ))}
              </div>
            ) : (
              <div className="h-full flex flex-col items-center justify-center text-center p-6">
                 <div className="w-28 h-28 bg-emerald-50 rounded-[3rem] border-2 border-emerald-100 flex items-center justify-center mb-10 relative group transition-all hover:rotate-3 shadow-inner">
                    <Sparkles size={48} className="text-emerald-500 animate-pulse" />
                    <div className="absolute inset-0 bg-emerald-400/10 blur-[60px] rounded-full"></div>
                 </div>
                 <h4 className="text-slate-900 font-black text-3xl tracking-tighter capitalize mb-4">Core <span className="text-emerald-600">Idle</span></h4>
                 <p className="text-slate-900 text-base font-bold max-w-sm mx-auto leading-relaxed px-4 opacity-70">
                   Enter your target identification Bin in the control panel to start the cryptographic asset generation process.
                 </p>
                 <div className="mt-16 flex items-center gap-10 justify-center opacity-50 grayscale hover:grayscale-0 transition-all duration-500">
                    <div className="flex flex-col items-center gap-2">
                       <Lock size={20} className="text-slate-500" />
                       <span className="text-[10px] font-bold capitalize text-slate-600">Encrypted</span>
                    </div>
                    <div className="flex flex-col items-center gap-2">
                       <Globe size={20} className="text-slate-500" />
                       <span className="text-[10px] font-bold capitalize text-slate-600">Universal</span>
                    </div>
                    <div className="flex flex-col items-center gap-2">
                       <Shield size={20} className="text-slate-500" />
                       <span className="text-[10px] font-bold capitalize text-slate-600">Sandboxed</span>
                    </div>
                 </div>
              </div>
            )}
          </div>

          {/* Toast Message - High Contrast Emerald */}
          {isCopied && (
            <div className="absolute bottom-12 left-1/2 -translate-x-1/2 z-50 animate-in fade-in slide-in-from-bottom-6 duration-300">
              <div className="bg-emerald-950 text-emerald-400 px-10 py-5 rounded-full shadow-2xl flex items-center gap-4 border border-emerald-900 shadow-emerald-900/40 backdrop-blur-md">
                <Check size={20} strokeWidth={4} className="text-emerald-400" />
                <span className="text-[11px] font-bold capitalize tracking-wide">Asset Buffer Synchronized</span>
              </div>
            </div>
          )}

          {/* Footer Metadata */}
          <div className="p-10 border-t border-slate-100 flex flex-col md:flex-row justify-between items-center gap-10 shrink-0 bg-white relative">
             <div className="flex items-center gap-12">
                <div className="flex items-center gap-3">
                   <div className="w-2.5 h-2.5 bg-emerald-500 rounded-full animate-ping"></div>
                   <span className="text-[11px] font-bold text-slate-400 capitalize">Network Secure</span>
                </div>
                <div className="flex items-center gap-3">
                   <Zap size={20} className="text-emerald-500" />
                   <span className="text-[11px] font-bold text-slate-400 capitalize">Wasm Pipeline</span>
                </div>
             </div>
             <p className="text-[12px] font-bold text-slate-900 italic flex items-center gap-3 bg-slate-50 px-5 py-2 rounded-full border border-slate-100 opacity-60">
                <Info size={16} className="text-emerald-500" /> Data Generated For Architectural Testing Only
             </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default CardGeneratorModal;
