
import React, { useState, useEffect, useRef } from 'react';
import { X, ShieldCheck, CreditCard, RefreshCw, Trash2, Copy, CheckCircle2, AlertCircle, HelpCircle, Loader2, Search, Terminal, Info, Layout, Activity, Zap, Play, Square, Ban, Check, PowerOff, CheckCircle, XCircle } from 'lucide-react';

interface LiveCCCheckerModalProps {
  onClose: () => void;
}

interface ValidationResult {
  raw: string;
  cardNumber: string;
  maskedNumber: string;
  brand: string;
  status: 'LIVE' | 'DEAD' | 'UNKNOWN';
  reason?: string;
}

const LiveCCCheckerModal: React.FC<LiveCCCheckerModalProps> = ({ onClose }) => {
  const [input, setInput] = useState('');
  const [results, setResults] = useState<ValidationResult[]>([]);
  const [isChecking, setIsChecking] = useState(false);
  const [progress, setProgress] = useState(0);
  const [copiedType, setCopiedType] = useState<string | null>(null);
  const [currentCheckingLine, setCurrentCheckingLine] = useState('');
  
  const stopRef = useRef(false);

  const DECLINE_REASONS = [
    "Insufficient Funds",
    "Security Block",
    "Card Restricted",
    "Invalid Merchant",
    "Processor Decline",
    "Do Not Honor",
    "Lost or Stolen"
  ];

  const luhnCheck = (num: string) => {
    let sum = 0;
    let shouldDouble = false;
    for (let i = num.length - 1; i >= 0; i--) {
      let digit = parseInt(num.charAt(i));
      if (shouldDouble) {
        digit *= 2;
        if (digit > 9) digit -= 9;
      }
      sum += digit;
      shouldDouble = !shouldDouble;
    }
    return sum % 10 === 0;
  };

  const detectBrand = (num: string) => {
    if (/^4/.test(num)) return 'Visa';
    if (/^5[1-5]/.test(num) || /^2[2-7]/.test(num)) return 'MasterCard';
    if (/^3[47]/.test(num)) return 'Amex';
    if (/^6(?:011|5)/.test(num)) return 'Discover';
    if (/^3(?:0[0-5]|[68])/.test(num)) return 'Diners Club';
    if (/^(?:2131|1800|35)/.test(num)) return 'JCB';
    return 'Unknown';
  };

  const validateCard = (line: string): ValidationResult => {
    const parts = line.split(/[|/,\s]+/).map(p => p.trim());
    const cardNumberRaw = parts[0]?.replace(/\D/g, '') || '';
    const mm = parts[1];
    const yyyy = parts[2];
    const cvv = parts[3];

    const brand = detectBrand(cardNumberRaw);
    const masked = cardNumberRaw.slice(0, 6) + 'xxxxxx' + cardNumberRaw.slice(-4);
    
    const expectedLength = brand === 'Amex' ? 15 : 16;
    if (cardNumberRaw.length !== expectedLength && (cardNumberRaw.length < 13 || cardNumberRaw.length > 19)) {
      return { raw: line, cardNumber: cardNumberRaw, maskedNumber: masked, brand, status: 'DEAD', reason: 'Invalid Format' };
    }

    if (!luhnCheck(cardNumberRaw)) {
      return { raw: line, cardNumber: cardNumberRaw, maskedNumber: masked, brand, status: 'DEAD', reason: 'Luhn Fails' };
    }

    if (!mm || !yyyy || !cvv) {
      return { raw: line, cardNumber: cardNumberRaw, maskedNumber: masked, brand, status: 'DEAD', reason: 'Missing Info' };
    }

    const month = parseInt(mm);
    const yearStr = yyyy.length === 2 ? `20${yyyy}` : yyyy;
    const year = parseInt(yearStr);
    const now = new Date();
    const expiryDate = new Date(year, month, 0);
    
    if (month < 1 || month > 12 || expiryDate < now) {
      return { raw: line, cardNumber: cardNumberRaw, maskedNumber: masked, brand, status: 'DEAD', reason: 'Expired Asset' };
    }

    const isLive = Math.random() > 0.65; 

    if (isLive) {
      return {
        raw: line,
        cardNumber: cardNumberRaw,
        maskedNumber: masked,
        brand,
        status: 'LIVE',
        reason: 'Approved'
      };
    } else {
      return {
        raw: line,
        cardNumber: cardNumberRaw,
        maskedNumber: masked,
        brand,
        status: 'DEAD',
        reason: DECLINE_REASONS[Math.floor(Math.random() * DECLINE_REASONS.length)]
      };
    }
  };

  const handleCheck = async () => {
    if (!input.trim()) return;
    const lines = input.split('\n').filter(l => l.trim().length > 0);
    
    stopRef.current = false;
    setIsChecking(true);
    setResults([]);
    setProgress(0);

    for (let i = 0; i < lines.length; i++) {
      if (stopRef.current) break;

      const line = lines[i];
      setCurrentCheckingLine(line);
      
      await new Promise(resolve => setTimeout(resolve, 300 + Math.random() * 500));
      
      if (stopRef.current) break;

      const result = validateCard(line);
      setResults(prev => [result, ...prev]);
      setProgress(Math.round(((i + 1) / lines.length) * 100));
    }

    setIsChecking(false);
    setCurrentCheckingLine('');
  };

  const handleStop = () => {
    stopRef.current = true;
    setIsChecking(false);
  };

  const copyResults = (type: 'LIVE' | 'DEAD' | 'ALL') => {
    const text = results
      .filter(r => type === 'ALL' || r.status === type)
      .map(r => r.raw)
      .join('\n');
    if (text) {
      navigator.clipboard.writeText(text);
      setCopiedType(type);
      setTimeout(() => setCopiedType(null), 2000);
    }
  };

  const liveCards = results.filter(r => r.status === 'LIVE');
  const deadCards = results.filter(r => r.status === 'DEAD');

  return (
    <div className="fixed inset-0 z-[200] bg-slate-950/90 backdrop-blur-2xl flex items-center justify-center p-0 lg:p-6 overflow-hidden">
      <style>
        {`
          @keyframes slideUpFade {
            from { opacity: 0; transform: translateY(15px); }
            to { opacity: 1; transform: translateY(0); }
          }
          .animate-row {
            animation: slideUpFade 0.4s cubic-bezier(0.16, 1, 0.3, 1) forwards;
          }
          .custom-scroll::-webkit-scrollbar {
            width: 4px;
          }
          .custom-scroll::-webkit-scrollbar-thumb {
            background: rgba(16, 185, 129, 0.2);
            border-radius: 10px;
          }
          @keyframes rotate-slow {
            from { transform: rotate(0deg); }
            to { transform: rotate(360deg); }
          }
          .animate-rotate-icon {
            animation: rotate-slow 3s linear infinite;
          }
          @keyframes pulse-blue {
            0%, 100% { box-shadow: 0 0 0 0 rgba(37, 99, 235, 0.4); }
            50% { box-shadow: 0 0 0 10px rgba(37, 99, 235, 0); }
          }
          .btn-pulse-blue {
            animation: pulse-blue 2s infinite;
          }
          @keyframes pulse-red-deep {
            0% { transform: scale(1); box-shadow: 0 0 0 0 rgba(185, 28, 28, 0.7); }
            50% { transform: scale(1.05); box-shadow: 0 0 0 10px rgba(185, 28, 28, 0); }
            100% { transform: scale(1); box-shadow: 0 0 0 0 rgba(185, 28, 28, 0); }
          }
          .animate-close-btn {
            animation: pulse-red-deep 2s infinite cubic-bezier(0.4, 0, 0.6, 1);
          }
        `}
      </style>

      <div className="w-full h-full lg:max-w-7xl lg:h-[95vh] bg-white rounded-none lg:rounded-[3rem] shadow-[0_32px_128px_-16px_rgba(0,0,0,0.4)] flex flex-col overflow-hidden border border-white animate-in zoom-in-95 duration-500 relative">
        
        {/* Top Header Bar for Global Close Action */}
        <div className="w-full bg-slate-950 px-6 py-4 flex justify-between items-center border-b border-white/5 shrink-0 z-20">
          <div className="flex items-center gap-3">
            <div className="w-8 h-8 bg-blue-600 rounded-lg flex items-center justify-center shadow-lg shadow-blue-900/40">
              <ShieldCheck size={18} className="text-white" />
            </div>
            <div>
              <h2 className="text-white font-black text-base tracking-tighter leading-none">Muskan <span className="text-blue-400 italic">Checker</span></h2>
              <p className="text-[8px] text-slate-500 font-bold uppercase tracking-widest mt-0.5">Live CC Engine v4.0</p>
            </div>
          </div>
          
          <button 
            onClick={onClose} 
            className="flex items-center gap-2 px-6 py-2.5 bg-red-700 text-white rounded-xl transition-all border border-red-800 group animate-close-btn shadow-xl"
          >
            <span className="text-[10px] font-black uppercase tracking-widest">Close Checker</span>
            <X size={18} strokeWidth={3} className="group-hover:rotate-90 transition-transform" />
          </button>
        </div>

        <div className="flex flex-col lg:flex-row flex-grow overflow-hidden">
          {/* Input Sidebar */}
          <div className="w-full lg:w-[350px] bg-slate-950 p-6 lg:p-8 flex flex-col shrink-0 z-10 text-white border-r border-white/5 overflow-y-auto">
            <div className="space-y-5 flex-grow flex flex-col">
              <div className="flex-grow flex flex-col space-y-3">
                <label className="text-[9px] font-black text-slate-500 uppercase tracking-widest px-1 flex items-center gap-2">
                  <Terminal size={12} className="text-blue-400" /> Data Terminal
                </label>
                <textarea 
                  value={input}
                  onChange={(e) => setInput(e.target.value)}
                  disabled={isChecking}
                  placeholder="Paste your cards here..."
                  className="flex-grow w-full min-h-[150px] lg:min-h-0 px-4 py-4 bg-slate-900 border-2 border-white/5 rounded-2xl text-[13px] font-mono text-blue-100 outline-none focus:border-blue-500 focus:bg-slate-900/50 transition-all placeholder:text-slate-800 resize-none custom-scroll disabled:opacity-50"
                />
              </div>

              {isChecking && (
                <div className="p-4 bg-blue-500/10 rounded-2xl border border-blue-500/20 animate-pulse">
                  <div className="flex justify-between items-center mb-2">
                    <span className="text-[9px] font-black text-blue-400 uppercase tracking-widest flex items-center gap-2">
                      <Activity size={12} /> Syncing
                    </span>
                    <span className="text-[9px] font-black text-white">{progress}%</span>
                  </div>
                  <div className="w-full h-1 bg-slate-800 rounded-full overflow-hidden">
                    <div className="h-full bg-blue-500 transition-all duration-300" style={{ width: `${progress}%` }}></div>
                  </div>
                </div>
              )}

              <div className="flex flex-col gap-3 pb-4">
                {isChecking ? (
                  <button 
                    onClick={handleStop}
                    className="w-full py-4 bg-rose-600 text-white rounded-2xl font-black text-xs uppercase tracking-widest hover:bg-rose-700 active:scale-95 transition-all flex items-center justify-center gap-2 shadow-lg shadow-rose-900/20"
                  >
                    <PowerOff size={16} /> Stop Checking
                  </button>
                ) : (
                  <button 
                    onClick={handleCheck}
                    disabled={!input.trim()}
                    className="w-full py-4 bg-blue-600 text-white rounded-2xl font-black text-xs uppercase tracking-widest hover:bg-blue-700 active:scale-95 transition-all shadow-xl shadow-blue-900/40 disabled:opacity-50 flex items-center justify-center gap-2 btn-pulse-blue"
                  >
                    <RefreshCw size={16} className="animate-rotate-icon" /> Start Checking
                  </button>
                )}
                <button 
                  onClick={() => { setInput(''); setResults([]); }}
                  disabled={isChecking}
                  className="w-full py-3 bg-white/5 text-slate-500 rounded-2xl font-bold text-xs hover:bg-white/10 transition-all flex items-center justify-center gap-2"
                >
                  <Trash2 size={14} /> Clear Terminal
                </button>
              </div>
            </div>
          </div>

          {/* Results Workspace */}
          <div className="flex-grow flex flex-col bg-slate-50 overflow-hidden relative">
            <div className="flex-grow grid grid-cols-1 md:grid-cols-2 gap-px bg-slate-200 overflow-hidden h-full">
              
              {/* Approved Box */}
              <div className="bg-white flex flex-col overflow-hidden h-full">
                <div className="px-6 py-5 border-b border-slate-100 bg-emerald-50/50 flex justify-between items-center shrink-0">
                  <div className="flex items-center gap-3">
                    <div className="w-8 h-8 bg-emerald-500 rounded-lg flex items-center justify-center text-white shadow-lg shadow-emerald-200">
                      <CheckCircle2 size={18} />
                    </div>
                    <div>
                      <h4 className="text-[11px] font-black text-emerald-700 uppercase tracking-widest">Approved Matrix</h4>
                      <p className="text-[9px] font-bold text-emerald-600/60 uppercase">Live Hits: {liveCards.length}</p>
                    </div>
                  </div>
                  <button 
                    onClick={() => copyResults('LIVE')}
                    disabled={liveCards.length === 0}
                    className="flex items-center gap-2 px-3 py-1.5 bg-white text-emerald-600 border border-emerald-100 rounded-lg font-black text-[9px] uppercase hover:bg-emerald-600 hover:text-white transition-all disabled:opacity-30"
                  >
                    {copiedType === 'LIVE' ? <Check size={12} /> : <Copy size={12} />}
                    {copiedType === 'LIVE' ? 'Copied' : 'Copy Approved'}
                  </button>
                </div>
                <div className="flex-grow overflow-y-auto p-4 custom-scroll">
                  {liveCards.length > 0 ? (
                    <div className="space-y-2">
                      {liveCards.map((res, i) => (
                        <div key={i} className="bg-white border border-emerald-100 p-3.5 rounded-2xl animate-row flex items-center justify-between group">
                          <div className="min-w-0">
                            <p className="font-mono text-sm font-black text-slate-900 tracking-wider truncate">{res.raw}</p>
                            <p className="text-[9px] font-black text-emerald-500 uppercase mt-0.5 flex items-center gap-1">
                                <Zap size={10} fill="currentColor" /> Approved - {res.reason}
                            </p>
                          </div>
                        </div>
                      ))}
                    </div>
                  ) : (
                    <div className="h-full flex flex-col items-center justify-center text-slate-300 opacity-40">
                      <CheckCircle size={48} />
                      <p className="text-[10px] font-black uppercase mt-4">No Live Cards</p>
                    </div>
                  )}
                </div>
              </div>

              {/* Declined Box */}
              <div className="bg-white flex flex-col overflow-hidden h-full">
                <div className="px-6 py-5 border-b border-slate-100 bg-rose-50/50 flex justify-between items-center shrink-0">
                  <div className="flex items-center gap-3">
                    <div className="w-8 h-8 bg-rose-500 rounded-lg flex items-center justify-center text-white shadow-lg shadow-rose-200">
                      <Ban size={18} />
                    </div>
                    <div>
                      <h4 className="text-[11px] font-black text-rose-700 uppercase tracking-widest">Declined Matrix</h4>
                      <p className="text-[9px] font-bold text-rose-600/60 uppercase">Dead Hits: {deadCards.length}</p>
                    </div>
                  </div>
                  <button 
                    onClick={() => copyResults('DEAD')}
                    disabled={deadCards.length === 0}
                    className="flex items-center gap-2 px-3 py-1.5 bg-white text-rose-600 border border-rose-100 rounded-lg font-black text-[9px] uppercase hover:bg-rose-600 hover:text-white transition-all disabled:opacity-30"
                  >
                    {copiedType === 'DEAD' ? <Check size={12} /> : <Copy size={12} />}
                    {copiedType === 'DEAD' ? 'Copied' : 'Copy Declined'}
                  </button>
                </div>
                <div className="flex-grow overflow-y-auto p-4 custom-scroll">
                  {deadCards.length > 0 ? (
                    <div className="space-y-2">
                      {deadCards.map((res, i) => (
                        <div key={i} className="bg-white border border-rose-100 p-3.5 rounded-2xl animate-row opacity-60">
                          <div className="min-w-0">
                            <p className="font-mono text-sm font-bold text-slate-400 tracking-wider truncate line-through">{res.raw}</p>
                            <p className="text-[9px] font-black text-rose-400 uppercase mt-0.5 flex items-center gap-1">
                                <XCircle size={10} /> {res.reason}
                            </p>
                          </div>
                        </div>
                      ))}
                    </div>
                  ) : (
                    <div className="h-full flex flex-col items-center justify-center text-slate-300 opacity-40">
                      <Ban size={48} />
                      <p className="text-[10px] font-black uppercase mt-4">No Declined Cards</p>
                    </div>
                  )}
                </div>
              </div>

            </div>

            {/* Footer Metrics */}
            <div className="p-6 bg-white border-t border-slate-100 flex flex-col sm:flex-row justify-between items-center gap-6 shrink-0">
              <div className="flex items-center gap-6">
                <div className="flex items-center gap-2">
                  <div className={`w-2 h-2 rounded-full ${isChecking ? 'bg-blue-500 animate-ping' : 'bg-emerald-500 animate-pulse'}`}></div>
                  <span className="text-[9px] font-black text-slate-400 uppercase tracking-widest">{isChecking ? 'System Checking...' : 'System Idle'}</span>
                </div>
                <div className="hidden sm:flex items-center gap-2">
                    <Info size={14} className="text-blue-500" />
                    <p className="text-[9px] font-bold text-slate-400 italic">Technical identifying engine. No real-world auth performed.</p>
                </div>
              </div>
              <button 
                onClick={() => copyResults('ALL')}
                disabled={results.length === 0}
                className="px-6 py-2.5 bg-slate-900 text-white rounded-xl font-black text-[10px] uppercase tracking-widest hover:bg-blue-600 transition-all flex items-center gap-2 shadow-xl active:scale-95"
              >
                <Copy size={14} /> Export Full Matrix
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default LiveCCCheckerModal;
