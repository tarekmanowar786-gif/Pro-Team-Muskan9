
import React, { useState, useRef, useEffect } from 'react';
import { 
  Menu, X, MessageSquare, ShoppingCart, ChevronDown, Megaphone, Search, 
  ShoppingBag, Layout, TrendingUp, PenTool, FileText, Package, UserPlus, 
  CreditCard, ShieldCheck, Pen, Contact, Mail, Maximize, Video, Stethoscope, 
  Stamp, Landmark, UserCheck, Monitor, ImagePlus, GraduationCap, ExternalLink,
  Sparkles, ChevronRight, Image as ImageIcon, Zap, MousePointer2, Workflow, Library,
  DownloadCloud
} from 'lucide-react';
import { WHATSAPP_LINK, SERVICES } from '../constants';

interface HeaderProps {
  cartCount: number;
  onOpenCheckout: () => void;
  onSelectService?: (serviceId: number) => void;
  onOpenPage?: (page: 'about' | 'faq' | 'contact' | 'pdf-editor' | 'fake-address' | 'card-generator' | 'product-list' | 'live-cc-checker' | 'youtube-downloader' | 'image-generator') => void;
}

const OriginalYoutubeLogo = ({ className = "w-5 h-5" }: { className?: string }) => (
  <svg viewBox="0 0 24 24" className={className} fill="currentColor">
    <path d="M23.498 6.186a3.016 3.016 0 0 0-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 0 0 .502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 0 0 2.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 0 0 2.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814z" fill="#FF0000"/>
    <path d="M9.545 15.568V8.432L15.818 12l-6.273 3.568z" fill="white"/>
  </svg>
);

const IconMap: any = {
  Megaphone,
  Search,
  ShoppingBag,
  Layout,
  TrendingUp,
  PenTool,
};

type DropdownType = 'services' | 'tools' | null;

const Header: React.FC<HeaderProps> = ({ cartCount, onOpenCheckout, onSelectService, onOpenPage }) => {
  const [isOpen, setIsOpen] = useState(false);
  const [activeDropdown, setActiveDropdown] = useState<DropdownType>(null);
  const [activeSubMenu, setActiveSubMenu] = useState<string | null>(null);
  const headerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (headerRef.current && !headerRef.current.contains(event.target as Node)) {
        setActiveDropdown(null);
        setActiveSubMenu(null);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  const handleInternalToolClick = (page: 'pdf-editor' | 'fake-address' | 'card-generator' | 'live-cc-checker' | 'image-generator') => {
    setActiveDropdown(null);
    setActiveSubMenu(null);
    setIsOpen(false);
    if (onOpenPage) onOpenPage(page as any);
  };

  const closeDropdowns = () => {
    setActiveDropdown(null);
    setActiveSubMenu(null);
  };

  return (
    <header ref={headerRef} className="sticky top-0 z-50 bg-white/95 backdrop-blur-xl border-b border-gray-100 shadow-[0_2px_15px_-3px_rgba(0,0,0,0.07)]">
      <style>
        {`
          @keyframes logoFold {
            0% { transform: perspective(400px) rotateY(0deg); }
            50% { transform: perspective(400px) rotateY(180deg); }
            100% { transform: perspective(400px) rotateY(360deg); }
          }
          .animate-fold {
            animation: logoFold 4s cubic-bezier(0.45, 0.05, 0.55, 0.95) infinite;
            transform-style: preserve-3d;
          }
          .custom-scroll-thin::-webkit-scrollbar {
            width: 4px;
          }
          .custom-scroll-thin::-webkit-scrollbar-thumb {
            background: #e2e8f0;
            border-radius: 10px;
          }
          @keyframes pointRight {
            0%, 100% { transform: translateX(0) scale(1); }
            50% { transform: translateX(8px) scale(1.1); }
          }
          .animate-pointer {
            animation: pointRight 1s ease-in-out infinite;
          }
        `}
      </style>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-10">
        <div className="flex justify-between items-center h-16 sm:h-20 gap-8">
          {/* Logo */}
          <div className="flex-shrink-0 flex items-center group cursor-pointer mr-4 lg:mr-8" onClick={() => { window.scrollTo({top:0, behavior:'smooth'}); closeDropdowns(); }}>
            <div className="w-10 h-10 bg-slate-950 rounded-xl flex items-center justify-center mr-3 shadow-lg shadow-slate-200 animate-fold">
              <span className="text-[#FFEA00] font-black text-xl italic">M</span>
            </div>
            <span className="text-xl sm:text-2xl font-black text-slate-900 tracking-tight whitespace-nowrap">
              Muskan <span className="text-blue-600">IT</span>
            </span>
          </div>

          {/* Desktop Nav */}
          <nav className="hidden lg:flex items-center gap-6 xl:gap-8 h-full flex-grow justify-center" onMouseLeave={closeDropdowns}>
            <a 
              href="#home" 
              onMouseEnter={closeDropdowns}
              className="text-[14px] font-bold text-slate-600 hover:text-blue-600 transition-colors h-full flex items-center"
            >
              Home
            </a>

            <button 
              onClick={() => onOpenPage?.('product-list')}
              onMouseEnter={closeDropdowns}
              className="text-[14px] font-bold text-slate-600 hover:text-blue-600 transition-colors h-full flex items-center gap-1.5"
            >
              <Package size={16} />
              Product List
            </button>
            
            <div className="relative h-full flex items-center">
              <button 
                onMouseEnter={() => setActiveDropdown('services')}
                className={`flex items-center gap-1 text-[14px] font-bold transition-colors h-full ${activeDropdown === 'services' ? 'text-blue-600' : 'text-slate-600 hover:text-blue-600'}`}
              >
                Services
                <ChevronDown size={14} className={`transition-transform duration-200 ${activeDropdown === 'services' ? 'rotate-180' : ''}`} />
              </button>
              {activeDropdown === 'services' && (
                <div 
                  className="absolute top-full left-1/2 -translate-x-1/2 w-[520px] bg-white rounded-3xl shadow-2xl border border-gray-100 p-4 grid grid-cols-2 gap-2 animate-in fade-in slide-in-from-top-2"
                >
                  {SERVICES.map((s) => (
                    <button key={s.id} onClick={() => { setActiveDropdown(null); onSelectService?.(s.id); }} className="flex items-start gap-3 p-3 rounded-2xl hover:bg-blue-50 transition-colors group text-left">
                      <div className={`mt-1 p-2.5 bg-gradient-to-br ${s.color} rounded-xl text-white shadow-md transition-all group-hover:scale-110`}>
                        {React.createElement(IconMap[s.icon], { size: 18 })}
                      </div>
                      <div>
                        <p className="text-sm font-black text-slate-900 group-hover:text-blue-600 leading-tight">{s.title}</p>
                        <p className="text-[10px] text-slate-400 font-bold mt-1 line-clamp-1 uppercase tracking-tighter">Strategic Solutions</p>
                      </div>
                    </button>
                  ))}
                </div>
              )}
            </div>

            <div className="relative h-full flex items-center">
              <button 
                onMouseEnter={() => setActiveDropdown('tools')}
                className={`flex items-center gap-1 text-[14px] font-bold transition-colors h-full ${activeDropdown === 'tools' ? 'text-blue-600' : 'text-slate-600 hover:text-blue-600'}`}
              >
                Free Tools
                <ChevronDown size={14} className={`transition-transform duration-200 ${activeDropdown === 'tools' ? 'rotate-180' : ''}`} />
              </button>
              {activeDropdown === 'tools' && (
                <div 
                  className="absolute top-full left-1/2 -translate-x-1/2 w-[720px] bg-white rounded-[2.5rem] shadow-[0_30px_100px_-20px_rgba(0,0,0,0.15)] border border-gray-100 p-6 grid grid-cols-2 gap-x-6 gap-y-2 animate-in fade-in slide-in-from-top-2 max-h-[80vh] overflow-y-auto custom-scroll-thin"
                >
                  <div className="col-span-2 flex items-center gap-2 mb-2 px-2">
                    <span className="text-[10px] font-black text-slate-400 uppercase tracking-widest">Premium Toolkit Ecosystem</span>
                  </div>

                  <button onClick={() => handleInternalToolClick('image-generator')} className="flex items-center gap-4 p-3 rounded-2xl bg-indigo-50 hover:bg-indigo-100 transition-colors group text-left border border-indigo-100">
                    <div className="p-2.5 bg-gradient-to-br from-indigo-500 to-purple-600 text-white rounded-xl shadow-md"><Sparkles size={18} /></div>
                    <div>
                      <p className="text-xs font-black text-slate-900">AI Asset Generator</p>
                      <p className="text-[9px] text-indigo-500 font-bold uppercase tracking-widest">Gemini 2.5 Flash Powered</p>
                    </div>
                  </button>

                  {/* External Tool: Youtube Downloader Redirect */}
                  <a href="https://en1.savefrom.net/1-youtube-video-downloader-13sg/" target="_blank" rel="noopener noreferrer" className="flex items-center gap-4 p-3 rounded-2xl hover:bg-rose-50 transition-colors group text-left">
                    <div className="p-2.5 bg-white rounded-xl shadow-md border border-slate-100 flex items-center justify-center">
                      <OriginalYoutubeLogo className="w-5 h-5" />
                    </div>
                    <div>
                      <p className="text-xs font-black text-slate-900">Youtube Video Downloader</p>
                      <p className="text-[9px] text-slate-400 font-bold uppercase tracking-widest">Reliable External extraction</p>
                    </div>
                  </a>

                  <button onClick={() => handleInternalToolClick('pdf-editor')} className="flex items-center gap-4 p-3 rounded-2xl hover:bg-red-50 transition-colors group text-left">
                    <div className="p-2.5 bg-gradient-to-br from-red-500 to-red-600 text-white rounded-xl shadow-md"><FileText size={18} /></div>
                    <div>
                      <p className="text-xs font-black text-slate-900">PDF Suite Pro</p>
                      <p className="text-[9px] text-slate-400 font-bold uppercase tracking-widest">Internal Asset Manager</p>
                    </div>
                  </button>

                  <a href="https://www.sejda.com/pdf-editor" target="_blank" rel="noopener noreferrer" className="flex items-center gap-4 p-3 rounded-2xl hover:bg-orange-50 transition-colors group text-left">
                    <div className="p-2.5 bg-gradient-to-br from-orange-400 to-orange-500 text-white rounded-xl shadow-md"><ExternalLink size={18} /></div>
                    <div>
                      <p className="text-xs font-black text-slate-900">Online Pdf Editor</p>
                      <p className="text-[9px] text-slate-400 font-bold uppercase tracking-widest">External: Sejda Cloud</p>
                    </div>
                  </a>

                  <button onClick={() => handleInternalToolClick('fake-address')} className="flex items-center gap-4 p-3 rounded-2xl hover:bg-blue-50 transition-colors group text-left">
                    <div className="p-2.5 bg-gradient-to-br from-blue-500 to-indigo-600 text-white rounded-xl shadow-md"><UserPlus size={18} /></div>
                    <div>
                      <p className="text-xs font-black text-slate-900">Address Generator</p>
                      <p className="text-[9px] text-slate-400 font-bold uppercase tracking-widest">Identity synthesis</p>
                    </div>
                  </button>

                  <button onClick={() => handleInternalToolClick('card-generator')} className="flex items-center gap-4 p-3 rounded-2xl hover:bg-indigo-50 transition-colors group text-left">
                    <div className="p-2.5 bg-gradient-to-br from-indigo-500 to-purple-600 text-white rounded-xl shadow-md"><CreditCard size={18} /></div>
                    <div>
                      <p className="text-xs font-black text-slate-900">Card Generator</p>
                      <p className="text-[9px] text-slate-400 font-bold uppercase tracking-widest">Architectural Testing</p>
                    </div>
                  </button>

                  <button onClick={() => handleInternalToolClick('live-cc-checker')} className="flex items-center gap-4 p-3 rounded-2xl hover:bg-emerald-50 transition-colors group text-left">
                    <div className="p-2.5 bg-gradient-to-br from-emerald-400 to-teal-500 text-white rounded-xl shadow-md"><ShieldCheck size={18} /></div>
                    <div>
                      <p className="text-xs font-black text-slate-900">Live CC Checker</p>
                      <p className="text-[9px] text-slate-400 font-bold uppercase tracking-widest">Security validation</p>
                    </div>
                  </button>

                  <a href="https://texttohandwriting.com" target="_blank" rel="noopener noreferrer" className="flex items-center gap-4 p-3 rounded-2xl hover:bg-slate-100 transition-colors group text-left">
                    <div className="p-2.5 bg-slate-900 text-[#FFEA00] rounded-xl shadow-md"><Pen size={18} /></div>
                    <div>
                      <p className="text-xs font-black text-slate-900">Text To Hand Writing</p>
                      <p className="text-[9px] text-slate-400 font-bold uppercase tracking-widest">Realistic conversion</p>
                    </div>
                  </a>

                  <div 
                    className="relative"
                    onMouseEnter={() => setActiveSubMenu('student-card')}
                    onMouseLeave={() => setActiveSubMenu(null)}
                  >
                    <button className="w-full flex items-center justify-between gap-4 p-3 rounded-2xl hover:bg-indigo-50 transition-all group text-left cursor-default">
                      <div className="flex items-center gap-4">
                        <div className="p-2.5 bg-gradient-to-br from-indigo-600 to-blue-700 text-white rounded-xl shadow-md"><Contact size={18} /></div>
                        <div>
                          <p className="text-xs font-black text-slate-900">Student Card Generator</p>
                          <p className="text-[9px] text-slate-400 font-bold uppercase tracking-widest">ID template engine</p>
                        </div>
                      </div>
                      
                      <div className="flex items-center gap-2">
                        {activeSubMenu === 'student-card' && (
                          <div className="animate-pointer text-[#006400]">
                             <MousePointer2 size={16} fill="currentColor" className="rotate-90" />
                          </div>
                        )}
                        <ChevronRight size={14} className={`text-slate-300 transition-transform ${activeSubMenu === 'student-card' ? 'rotate-90 translate-x-1' : ''}`} />
                      </div>
                    </button>
                    
                    {activeSubMenu === 'student-card' && (
                      <div className="absolute top-0 left-full ml-2 w-52 bg-white rounded-2xl shadow-[0_20px_50px_-10px_rgba(0,0,0,0.1)] border border-slate-100 p-2 z-[60] animate-in fade-in slide-in-from-left-2">
                        {[
                          { name: 'Generator-1', url: 'https://gamitisa.com/tools/student-idcard', color: 'bg-emerald-50 text-emerald-600' },
                          { name: 'Generator-2', url: 'https://mixtoolai.com/student-card-generated/', color: 'bg-blue-50 text-blue-600' },
                          { name: 'Generator-3', url: 'https://elitetool.pages.dev/student-id/', color: 'bg-purple-50 text-purple-600' }
                        ].map((gen) => (
                          <a 
                            key={gen.name}
                            href={gen.url} 
                            target="_blank" 
                            rel="noopener noreferrer"
                            className="flex items-center justify-between p-3 rounded-xl hover:bg-slate-50 transition-all group/sub"
                          >
                            <span className={`px-2 py-0.5 rounded-md text-[10px] font-black uppercase tracking-wider ${gen.color}`}>{gen.name}</span>
                            <ExternalLink size={12} className="text-slate-300 group-hover/sub:text-blue-600 transition-colors" />
                          </a>
                        ))}
                      </div>
                    )}
                  </div>

                  <a href="https://mixtoolai.com/gmail-variation-generator" target="_blank" rel="noopener noreferrer" className="flex items-center gap-4 p-3 rounded-2xl hover:bg-sky-50 transition-colors group text-left">
                    <div className="p-2.5 bg-gradient-to-br from-sky-400 to-blue-500 text-white rounded-xl shadow-md"><Mail size={18} /></div>
                    <div>
                      <p className="text-xs font-black text-slate-900">Gmail Variation Generator</p>
                      <p className="text-[9px] text-slate-400 font-bold uppercase tracking-widest">Sub-address generator</p>
                    </div>
                  </a>

                  <a href="https://www.anyrec.io/image-upscaler" target="_blank" rel="noopener noreferrer" className="flex items-center gap-4 p-3 rounded-2xl hover:bg-blue-50 transition-colors group text-left">
                    <div className="p-2.5 bg-gradient-to-br from-blue-400 to-indigo-500 text-white rounded-xl shadow-md"><Maximize size={18} /></div>
                    <div>
                      <p className="text-xs font-black text-slate-900">Image Upscaler</p>
                      <p className="text-[9px] text-slate-400 font-bold uppercase tracking-widest">AI resolution boost</p>
                    </div>
                  </a>

                  <a href="https://free.upscaler.video" target="_blank" rel="noopener noreferrer" className="flex items-center gap-4 p-3 rounded-2xl hover:bg-purple-50 transition-colors group text-left">
                    <div className="p-2.5 bg-gradient-to-br from-purple-500 to-indigo-600 text-white rounded-xl shadow-md"><Video size={18} /></div>
                    <div>
                      <p className="text-xs font-black text-slate-900">Video Upscaler</p>
                      <p className="text-[9px] text-slate-400 font-bold uppercase tracking-widest">Enhance motion clarity</p>
                    </div>
                  </a>

                  <a href="https://medicalcertificategenerator.com/fake-doctors-note.php" target="_blank" rel="noopener noreferrer" className="flex items-center gap-4 p-4 bg-rose-50 rounded-[1.25rem] text-left lg:p-3 lg:rounded-2xl lg:bg-transparent lg:hover:bg-rose-50 lg:flex lg:items-center lg:gap-4 transition-colors group">
                    <div className="p-2.5 bg-gradient-to-br from-rose-400 to-red-500 text-white rounded-xl shadow-md"><Stethoscope size={18} /></div>
                    <div>
                      <p className="text-xs font-black text-slate-900">Fake Doctors Note</p>
                      <p className="text-[9px] text-slate-400 font-bold uppercase tracking-widest">Template designer</p>
                    </div>
                  </a>

                  <a href="https://namecardonline.com/eng/create-a-rubber-stamp.aspx" target="_blank" rel="noopener noreferrer" className="flex items-center gap-4 p-3 rounded-2xl hover:bg-amber-50 transition-colors group text-left">
                    <div className="p-2.5 bg-gradient-to-br from-amber-400 to-orange-500 text-white rounded-xl shadow-md"><Stamp size={18} /></div>
                    <div>
                      <p className="text-xs font-black text-slate-900">Create Ruber Stamp</p>
                      <p className="text-[9px] text-slate-400 font-bold uppercase tracking-widest">Digital seal maker</p>
                    </div>
                  </a>

                  <a href="https://fakeiban.org" target="_blank" rel="noopener noreferrer" className="flex items-center gap-4 p-3 rounded-2xl hover:bg-cyan-50 transition-colors group text-left">
                    <div className="p-2.5 bg-gradient-to-br from-cyan-400 to-teal-500 text-white rounded-xl shadow-md"><Landmark size={18} /></div>
                    <div>
                      <p className="text-xs font-black text-slate-900">Fake IBAN Generator</p>
                      <p className="text-[9px] text-slate-400 font-bold uppercase tracking-widest">Euro banking tester</p>
                    </div>
                  </a>

                  <a href="https://www.apponfly.com/" target="_blank" rel="noopener noreferrer" className="flex items-center gap-4 p-3 rounded-2xl hover:bg-slate-100 transition-colors group text-left">
                    <div className="p-2.5 bg-gradient-to-br from-slate-600 to-slate-800 text-white rounded-xl shadow-md"><Monitor size={18} /></div>
                    <div>
                      <p className="text-xs font-black text-slate-900">Free RDP</p>
                      <p className="text-[9px] text-slate-400 font-bold uppercase tracking-widest">Remote node access</p>
                    </div>
                  </a>

                  <a href="https://ap.pfpmaker.com" target="_blank" rel="noopener noreferrer" className="flex items-center gap-4 p-3 rounded-2xl hover:bg-blue-50 transition-colors group text-left">
                    <div className="p-2.5 bg-[#1877F2] text-white rounded-xl shadow-md"><ImagePlus size={18} /></div>
                    <div>
                      <p className="text-xs font-black text-slate-900">Facebook profile Pic Maker</p>
                      <p className="text-[9px] text-slate-400 font-bold uppercase tracking-widest">Social avatar designer</p>
                    </div>
                  </a>

                  <a href="https://etempmail.com/email?id=1" target="_blank" rel="noopener noreferrer" className="flex items-center gap-4 p-3 rounded-2xl hover:bg-indigo-50 transition-colors group text-left">
                    <div className="p-2.5 bg-gradient-to-br from-indigo-500 to-purple-700 text-white rounded-xl shadow-md"><GraduationCap size={18} /></div>
                    <div>
                      <p className="text-xs font-black text-slate-900">Edu EMail</p>
                      <p className="text-[9px] text-slate-400 font-bold uppercase tracking-widest">Educational provisioning</p>
                    </div>
                  </a>

                  <a href="https://chromewebstore.google.com/detail/auto-flow-automation-for/lhcmnhdbddgagibbbgppakocflbnknoa" target="_blank" rel="noopener noreferrer" className="flex items-center gap-4 p-3 rounded-2xl hover:bg-indigo-50 transition-colors group text-left">
                    <div className="p-2.5 bg-gradient-to-br from-indigo-500 to-purple-600 text-white rounded-xl shadow-md"><Workflow size={18} /></div>
                    <div>
                      <p className="text-xs font-black text-slate-900">Flow AI Extension</p>
                      <p className="text-[9px] text-slate-400 font-bold uppercase tracking-widest">Automation Workflow</p>
                    </div>
                  </a>

                  <a href="https://docs.google.com/document/d/10l4WiOkw4JA7TAKv82koA-PV-WnTAV3aLAt6DRGZi9I/edit?usp=sharing" target="_blank" rel="noopener noreferrer" className="flex items-center gap-4 p-3 rounded-2xl hover:bg-amber-50 transition-colors group text-left">
                    <div className="p-2.5 bg-gradient-to-br from-amber-400 to-orange-500 text-white rounded-xl shadow-md"><Library size={18} /></div>
                    <div>
                      <p className="text-xs font-black text-slate-900">Free Account Gallery</p>
                      <p className="text-[9px] text-slate-400 font-bold uppercase tracking-widest">Public Premium Hub</p>
                    </div>
                  </a>

                  <div 
                    className="relative"
                    onMouseEnter={() => setActiveSubMenu('whisk-extension')}
                    onMouseLeave={() => setActiveSubMenu(null)}
                  >
                    <button className="w-full flex items-center justify-between gap-4 p-3 rounded-2xl hover:bg-pink-50 transition-all group text-left cursor-default">
                      <div className="flex items-center gap-4">
                        <div className="p-2.5 bg-gradient-to-br from-pink-500 to-rose-600 text-white rounded-xl shadow-md"><ImageIcon size={18} /></div>
                        <div>
                          <p className="text-xs font-black text-slate-900">Whisk AI Extension</p>
                          <p className="text-[9px] text-slate-400 font-bold uppercase tracking-widest">Bulk AI Generation</p>
                        </div>
                      </div>
                      
                      <div className="flex items-center gap-2">
                        {activeSubMenu === 'whisk-extension' && (
                          <div className="animate-pointer text-[#006400]">
                             <MousePointer2 size={16} fill="currentColor" className="rotate-90" />
                          </div>
                        )}
                        <ChevronRight size={14} className={`text-slate-300 transition-transform ${activeSubMenu === 'whisk-extension' ? 'rotate-90 translate-x-1' : ''}`} />
                      </div>
                    </button>
                    
                    {activeSubMenu === 'whisk-extension' && (
                      <div className="absolute top-0 left-full ml-2 w-56 bg-white rounded-2xl shadow-[0_20px_50px_-10px_rgba(0,0,0,0.1)] border border-slate-100 p-2 z-[60] animate-in fade-in slide-in-from-left-2">
                        {[
                          { 
                            name: 'Extension-1', 
                            url: 'https://chromewebstore.google.com/detail/whiskengine-bulk-ai-image/ldmjmchdalaaejgoicmibmcofjkgkfab', 
                            color: 'bg-gradient-to-br from-pink-500 to-rose-600',
                            icon: ImageIcon
                          },
                          { 
                            name: 'Extension-2', 
                            url: 'https://chromewebstore.google.com/detail/auto-whisk-automator-for/gedfnhdibkfgacmkbjgpfjihacalnlpn', 
                            color: 'bg-gradient-to-br from-blue-500 to-indigo-600',
                            icon: Zap
                          }
                        ].map((ext) => (
                          <a 
                            key={ext.name}
                            href={ext.url} 
                            target="_blank" 
                            rel="noopener noreferrer"
                            className="flex items-center justify-between p-2.5 rounded-xl hover:bg-slate-50 transition-all group/sub mb-1 last:mb-0"
                          >
                            <div className="flex items-center gap-3">
                              <div className={`p-1.5 rounded-lg text-white shadow-sm ${ext.color}`}>
                                <ext.icon size={14} />
                              </div>
                              <span className="text-[11px] font-black text-slate-700 uppercase tracking-tight">{ext.name}</span>
                            </div>
                            <ExternalLink size={12} className="text-slate-300 group-hover/sub:text-blue-600 transition-colors" />
                          </a>
                        ))}
                      </div>
                    )}
                  </div>
                </div>
              )}
            </div>

            <a 
              href="/about" 
              onMouseEnter={closeDropdowns}
              onClick={(e) => { e.preventDefault(); onOpenPage?.('about'); }} 
              className="text-[14px] font-bold text-slate-600 hover:text-blue-600 transition-colors h-full flex items-center"
            >
              About
            </a>
            <a 
              href="/faq" 
              onMouseEnter={closeDropdowns}
              onClick={(e) => { e.preventDefault(); onOpenPage?.('faq'); }} 
              className="text-[14px] font-bold text-slate-600 hover:text-blue-600 transition-colors h-full flex items-center"
            >
              FAQ
            </a>
          </nav>

          <div className="hidden lg:flex items-center space-x-3 xl:space-x-4 flex-shrink-0">
            <button onClick={() => { closeDropdowns(); onOpenCheckout(); }} className="relative p-2.5 bg-slate-50 text-slate-700 hover:text-blue-600 hover:bg-blue-50 rounded-xl transition-all border border-slate-100">
              <ShoppingCart size={20} />
              {cartCount > 0 && <span className="absolute -top-2 -right-2 bg-blue-600 text-white text-[10px] font-black w-5 h-5 flex items-center justify-center rounded-full border-2 border-white shadow-sm">{cartCount}</span>}
            </button>
            <a href={WHATSAPP_LINK} target="_blank" rel="noopener noreferrer" className="flex items-center gap-2 px-4 xl:px-6 py-2.5 bg-slate-900 text-white rounded-xl text-[13px] font-bold hover:bg-blue-600 transition-all shadow-lg shadow-slate-200 whitespace-nowrap">
              <MessageSquare size={16} />
              WhatsApp
            </a>
          </div>

          <div className="lg:hidden flex items-center gap-2 flex-shrink-0">
            <button onClick={onOpenCheckout} className="relative p-2 text-slate-700 hover:text-blue-600">
              <ShoppingCart size={24} />
              {cartCount > 0 && <span className="absolute -top-1 -right-1 bg-blue-600 text-white text-[10px] font-bold w-5 h-5 flex items-center justify-center rounded-full border-2 border-white">{cartCount}</span>}
            </button>
            <button onClick={() => setIsOpen(!isOpen)} className="p-2 rounded-xl text-slate-900">
              {isOpen ? <X size={28} className="text-red-700" /> : <Menu size={28} />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu */}
      {isOpen && (
        <div className="lg:hidden bg-white border-t border-gray-100 overflow-y-auto max-h-[calc(100vh-64px)] animate-in fade-in slide-in-from-top-4 duration-300">
          <div className="px-6 pt-6 pb-12 space-y-4">
            <a href="#home" onClick={() => setIsOpen(false)} className="block py-3 text-lg font-bold text-slate-700">Home</a>
            
            <button 
              onClick={() => { setIsOpen(false); onOpenPage?.('product-list'); }} 
              className="w-full text-left block py-3 text-lg font-bold text-slate-700 flex items-center gap-2"
            >
              <Package size={20} className="text-blue-600" />
              Product List
            </button>

            <div className="space-y-3">
              <div className="flex items-center justify-between">
                <p className="text-[11px] font-black text-slate-300 uppercase tracking-widest">Expert Solutions</p>
                <ChevronRight size={12} className="text-blue-400" />
              </div>
              <div className="grid grid-cols-1 gap-2">
                {SERVICES.map((s) => (
                  <button key={s.id} onClick={() => { setIsOpen(false); onSelectService?.(s.id); }} className="flex items-center gap-4 p-4 bg-white border border-slate-100 rounded-2xl text-left">
                    <div className={`p-2.5 bg-gradient-to-br ${s.color} rounded-xl text-white`}>
                      {React.createElement(IconMap[s.icon], { size: 18 })}
                    </div>
                    <span className="text-sm font-black text-slate-900">{s.title}</span>
                  </button>
                ))}
              </div>
            </div>

            <div className="space-y-3">
              <div className="flex items-center justify-between">
                <p className="text-[11px] font-black text-slate-300 uppercase tracking-widest">Premium Free Tools</p>
                <Sparkles size={12} className="text-blue-400" />
              </div>
              <div className="grid grid-cols-1 gap-2 max-h-[400px] overflow-y-auto pr-2 custom-scroll-thin">
                <button onClick={() => handleInternalToolClick('image-generator')} className="flex items-center gap-4 p-4 bg-indigo-50 rounded-[1.25rem] text-left border border-indigo-100">
                  <Sparkles className="text-indigo-600" size={20} />
                  <span className="text-sm font-black text-slate-900">AI Asset Generator</span>
                </button>

                <a href="https://en1.savefrom.net/1-youtube-video-downloader-13sg/" target="_blank" rel="noopener noreferrer" className="flex items-center gap-4 p-4 bg-rose-50 rounded-[1.25rem] text-left">
                  <div className="p-2.5 bg-white rounded-xl shadow-sm border border-slate-100"><OriginalYoutubeLogo className="w-5 h-5" /></div>
                  <span className="text-sm font-black text-slate-900">Youtube Video Downloader</span>
                </a>
                
                <button onClick={() => handleInternalToolClick('pdf-editor')} className="flex items-center gap-4 p-4 bg-red-50 rounded-[1.25rem] text-left">
                  <FileText className="text-red-600" size={20} />
                  <span className="text-sm font-black text-slate-900">PDF Suite Pro</span>
                </button>

                <a href="https://texttohandwriting.com" target="_blank" rel="noopener noreferrer" className="flex items-center gap-4 p-4 bg-slate-50 rounded-[1.25rem] text-left">
                  <Pen className="text-slate-900" size={20} />
                  <span className="text-sm font-black text-slate-900">Text To Hand Writing</span>
                </a>

                {/* Mobile Student Card Generator */}
                <div className="space-y-1">
                  <button 
                    onClick={() => setActiveSubMenu(activeSubMenu === 'mob-student' ? null : 'mob-student')}
                    className="w-full flex items-center justify-between p-4 bg-indigo-50 rounded-[1.25rem] text-left"
                  >
                    <div className="flex items-center gap-4">
                      <Contact className="text-indigo-600" size={20} />
                      <span className="text-sm font-black text-slate-900">Student Card Generator</span>
                    </div>
                    <ChevronDown size={18} className={`text-slate-400 transition-transform ${activeSubMenu === 'mob-student' ? 'rotate-180' : ''}`} />
                  </button>
                  
                  {activeSubMenu === 'mob-student' && (
                    <div className="grid grid-cols-1 gap-1 px-2 animate-in slide-in-from-top-2">
                      {[
                        { name: 'Generator-1', url: 'https://gamitisa.com/tools/student-idcard' },
                        { name: 'Generator-2', url: 'https://mixtoolai.com/student-card-generated/' },
                        { name: 'Generator-3', url: 'https://elitetool.pages.dev/student-id/' }
                      ].map((gen) => (
                        <a 
                          key={gen.name}
                          href={gen.url}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="flex items-center justify-between p-4 bg-white/50 rounded-xl text-xs font-black text-slate-700 border border-slate-100"
                        >
                          {gen.name}
                          <ExternalLink size={14} className="text-blue-600" />
                        </a>
                      ))}
                    </div>
                  )}
                </div>

                <a href="https://mixtoolai.com/gmail-variation-generator" target="_blank" rel="noopener noreferrer" className="flex items-center gap-4 p-4 bg-sky-50 rounded-[1.25rem] text-left">
                  <Mail className="text-sky-600" size={20} />
                  <span className="text-sm font-black text-slate-900">Gmail Variation Generator</span>
                </a>

                <a href="https://www.anyrec.io/image-upscaler" target="_blank" rel="noopener noreferrer" className="flex items-center gap-4 p-4 bg-blue-50 rounded-[1.25rem] text-left">
                  <Maximize className="text-blue-600" size={20} />
                  <span className="text-sm font-black text-slate-900">Image Upscaler</span>
                </a>

                <a href="https://free.upscaler.video" target="_blank" rel="noopener noreferrer" className="flex items-center gap-4 p-4 bg-purple-50 rounded-[1.25rem] text-left">
                  <Video className="text-purple-600" size={20} />
                  <span className="text-sm font-black text-slate-900">Video Upscaler</span>
                </a>

                <a href="https://medicalcertificategenerator.com/fake-doctors-note.php" target="_blank" rel="noopener noreferrer" className="flex items-center gap-4 p-4 bg-rose-50 rounded-[1.25rem] text-left">
                  <Stethoscope className="text-rose-600" size={20} />
                  <span className="text-sm font-black text-slate-900">Fake Doctors Note</span>
                </a>

                <a href="https://namecardonline.com/eng/create-a-rubber-stamp.aspx" target="_blank" rel="noopener noreferrer" className="flex items-center gap-4 p-4 bg-amber-50 rounded-[1.25rem] text-left">
                  <Stamp className="text-amber-600" size={20} />
                  <span className="text-sm font-black text-slate-900">Create Ruber Stamp</span>
                </a>

                <a href="https://fakeiban.org" target="_blank" rel="noopener noreferrer" className="flex items-center gap-4 p-4 bg-cyan-50 rounded-[1.25rem] text-left">
                  <Landmark className="text-cyan-600" size={20} />
                  <span className="text-sm font-black text-slate-900">Fake IBAN Generator</span>
                </a>

                <a href="https://www.apponfly.com/" target="_blank" rel="noopener noreferrer" className="flex items-center gap-4 p-4 bg-slate-50 rounded-[1.25rem] text-left">
                  <Monitor className="text-slate-700" size={20} />
                  <span className="text-sm font-black text-slate-900">Free RDP</span>
                </a>

                <a href="https://ap.pfpmaker.com" target="_blank" rel="noopener noreferrer" className="flex items-center gap-4 p-4 bg-blue-50 rounded-[1.25rem] text-left">
                  <ImagePlus className="text-[#1877F2]" size={20} />
                  <span className="text-sm font-black text-slate-900">Facebook profile Pic Maker</span>
                </a>

                <a href="https://etempmail.com/email?id=1" target="_blank" rel="noopener noreferrer" className="flex items-center gap-4 p-4 bg-indigo-50 rounded-[1.25rem] text-left">
                  <GraduationCap className="text-indigo-600" size={20} />
                  <span className="text-sm font-black text-slate-900">Edu EMail</span>
                </a>

                <a href="https://chromewebstore.google.com/detail/auto-flow-automation-for/lhcmnhdbddgagibbbgppakocflbnknoa" target="_blank" rel="noopener noreferrer" className="flex items-center gap-4 p-4 bg-indigo-50 rounded-[1.25rem] text-left">
                  <Workflow className="text-indigo-600" size={20} />
                  <span className="text-sm font-black text-slate-900">Flow AI Extension</span>
                </a>

                <a href="https://docs.google.com/document/d/10l4WiOkw4JA7TAKv82koA-PV-WnTAV3aLAt6DRGZi9I/edit?usp=sharing" target="_blank" rel="noopener noreferrer" className="flex items-center gap-4 p-4 bg-amber-50 rounded-[1.25rem] text-left">
                  <Library className="text-amber-600" size={20} />
                  <span className="text-sm font-black text-slate-900">Free Account Gallery</span>
                </a>

                <div className="space-y-1">
                  <button 
                    onClick={() => setActiveSubMenu(activeSubMenu === 'mob-whisk' ? null : 'mob-whisk')}
                    className="w-full flex items-center justify-between p-4 bg-pink-50 rounded-[1.25rem] text-left"
                  >
                    <div className="flex items-center gap-4">
                      <ImageIcon className="text-pink-600" size={20} />
                      <span className="text-sm font-black text-slate-900">Whisk AI Extension</span>
                    </div>
                    <ChevronDown size={18} className={`text-slate-400 transition-transform ${activeSubMenu === 'mob-whisk' ? 'rotate-180' : ''}`} />
                  </button>
                  
                  {activeSubMenu === 'mob-whisk' && (
                    <div className="grid grid-cols-1 gap-1 px-2 animate-in slide-in-from-top-2">
                      {[
                        { 
                          name: 'Extension-1', 
                          url: 'https://chromewebstore.google.com/detail/whiskengine-bulk-ai-image/ldmjmchdalaaejgoicmibmcofjkgkfab',
                          icon: ImageIcon,
                          color: 'bg-gradient-to-r from-pink-500 to-rose-600'
                        },
                        { 
                          name: 'Extension-2', 
                          url: 'https://chromewebstore.google.com/detail/auto-whisk-automator-for/gedfnhdibkfgacmkbjgpfjihacalnlpn',
                          icon: Zap,
                          color: 'bg-gradient-to-r from-blue-500 to-indigo-600'
                        }
                      ].map((ext) => (
                        <a 
                          key={ext.name}
                          href={ext.url}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="flex items-center justify-between p-4 bg-white/50 rounded-xl border border-slate-100 group"
                        >
                          <div className="flex items-center gap-3">
                             <div className={`p-1.5 rounded-lg text-white ${ext.color}`}>
                               <ext.icon size={14} />
                             </div>
                             <span className="text-xs font-black text-slate-700 uppercase tracking-tight">{ext.name}</span>
                          </div>
                          <ExternalLink size={14} className="text-blue-600" />
                        </a>
                      ))}
                    </div>
                  )}
                </div>
              </div>
            </div>

            <a href="/about" onClick={(e) => { e.preventDefault(); setIsOpen(false); onOpenPage?.('about'); }} className="block py-3 text-lg font-bold text-slate-700 border-t border-slate-50 pt-5">About Us</a>
            <a href="/faq" onClick={(e) => { e.preventDefault(); setIsOpen(false); onOpenPage?.('faq'); }} className="block py-3 text-lg font-bold text-slate-700 border-t border-slate-50 pt-5">Help & FAQ</a>
          </div>
        </div>
      )}
    </header>
  );
};

export default Header;
