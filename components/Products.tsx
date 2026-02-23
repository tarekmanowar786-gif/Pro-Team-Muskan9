
import React, { useState, useEffect } from 'react';
import { 
  ShoppingCart, CheckCircle2, Flame, Zap, Star, ShieldCheck, 
  ArrowRight, AlertTriangle, Sparkles, Info, X, Clock, 
  Shield, StarHalf, Minus, Plus, CreditCard, ShoppingBag,
  ChevronLeft, Check, Share2, Heart, ArrowLeft, Layout,
  BadgeCheck, Award, Rocket, Globe, Terminal, Fingerprint,
  Cpu, Activity, Database, Server, BarChart3, ShieldAlert,
  ZapOff, Settings, Workflow, Briefcase, Boxes, Ticket
} from 'lucide-react';
import { PRODUCTS } from '../constants';
import { Product } from '../types';

interface ProductsProps {
  onAddToCart: (product: Product, quantity?: number, wasCouponApplied?: boolean) => void;
  onOpenCart?: () => void;
}

const Products: React.FC<ProductsProps> = ({ onAddToCart, onOpenCart }) => {
  const [notification, setNotification] = useState<string | null>(null);
  const [selectedProduct, setSelectedProduct] = useState<Product | null>(null);
  const [quantity, setQuantity] = useState(1);
  const [couponCode, setCouponCode] = useState('');
  const [isCouponApplied, setIsCouponApplied] = useState(false);
  const [flatDiscount, setFlatDiscount] = useState(0);
  const [addingToCartId, setAddingToCartId] = useState<number | null>(null);
  
  const [payoneerVariant, setPayoneerVariant] = useState<'virtual' | 'physical'>('virtual');
  const [zoomVariant, setZoomVariant] = useState<'14' | '30'>('14');
  const [canvaVariant, setCanvaVariant] = useState<'1m' | '1y' | '2y' | '3y'>('1m');
  const [capcutVariant, setCapcutVariant] = useState<'1m' | 'lifetime'>('1m');
  const [adobeVariant, setAdobeVariant] = useState<'1m' | '2m' | '3m'>('3m');
  const [tiktokCountry, setTiktokCountry] = useState<'BD' | 'USA' | 'UAE' | 'Others'>('BD');
  const [fbCountry, setFbCountry] = useState<'BD' | 'USA' | 'Others'>('BD');
  const [chatgptVariant, setChatgptVariant] = useState<'shared' | 'personal'>('shared');
  const [grammarlyPlan, setGrammarlyPlan] = useState<'7' | '15' | '30'>('7');

  const handleAddToCart = (product: Product, unitPrice: string, qty: number, isDiscounted: boolean) => {
    let finalName = product.name;
    if (product.id === 2) finalName += ` (${fbCountry})`;
    if (product.id === 1) finalName += ` (${tiktokCountry})`;
    if (product.id === 11) {
      const variantLabel = chatgptVariant === 'shared' ? '1 Month Subscription' : '1 Month Personal';
      finalName += ` (${variantLabel})`;
    }
    if (product.id === 18) {
      const variantLabel = grammarlyPlan === '7' ? '7 Days' : grammarlyPlan === '15' ? '15 Days' : '1 Month';
      finalName += ` (${variantLabel})`;
    }
    if (product.id === 3) {
      const variantLabel = canvaVariant === '1m' ? '1 Month' : canvaVariant === '1y' ? '1 Year' : canvaVariant === '2y' ? '2 Year' : '3 Year';
      finalName += ` (${variantLabel})`;
    }
    if (product.id === 10) {
      const variantLabel = capcutVariant === '1m' ? ' 1 Month Subscription ' : ' Lifetime PC Method ';
      finalName += ` (${variantLabel})`;
    }
    
    const finalProduct = {
      ...product,
      name: finalName,
      price: unitPrice,
    };
    
    onAddToCart(finalProduct, qty, isDiscounted);
    
    setAddingToCartId(product.id);
    setTimeout(() => setAddingToCartId(null), 1500);

    setNotification(`${finalProduct.name} added to cart!`);
  };

  useEffect(() => {
    if (notification) {
      const timer = setTimeout(() => {
        setNotification(null);
      }, 3000);
      return () => clearTimeout(timer);
    }
  }, [notification]);

  useEffect(() => {
    if (selectedProduct) {
      setQuantity(1);
      setFlatDiscount(0);
      setCouponCode('');
      setIsCouponApplied(false);
      if (selectedProduct.id === 1) setTiktokCountry('BD');
      if (selectedProduct.id === 2) setFbCountry('BD');
      if (selectedProduct.id === 11) setChatgptVariant('shared');
      if (selectedProduct.id === 18) setGrammarlyPlan('7');
      if (selectedProduct.id === 28) setPayoneerVariant('virtual');
      if (selectedProduct.id === 22) setZoomVariant('14');
      if (selectedProduct.id === 3) setCanvaVariant('1m');
      if (selectedProduct.id === 10) setCapcutVariant('1m');
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = 'auto';
    }
    return () => { document.body.style.overflow = 'auto'; };
  }, [selectedProduct]);

  const getTagStyle = (tag: string) => {
    switch(tag) {
      case 'HOT': return 'bg-rose-500 text-white';
      case 'NEW': return 'bg-indigo-600 text-white';
      case 'BEST': return 'bg-amber-400 text-slate-900';
      case 'OFFICIAL': return 'bg-slate-900 text-[#FFEA00]';
      case 'LIMITED': return 'bg-orange-500 text-white';
      case 'SALE': return 'bg-emerald-500 text-white';
      default: return 'bg-blue-600 text-white';
    }
  };

  const getBaseUnitPrice = (product: Product) => {
    if (product.id === 1) {
      if (tiktokCountry === 'BD') return 1500;
      if (tiktokCountry === 'USA') return 2000;
      if (tiktokCountry === 'UAE') return 1800;
      return 1200;
    }
    if (product.id === 2) {
      if (fbCountry === 'BD') return 1500;
      if (fbCountry === 'USA') return 2000;
      return 1200;
    }
    if (product.id === 11) {
      return chatgptVariant === 'personal' ? 450 : 299;
    }
    if (product.id === 18) {
      if (grammarlyPlan === '15') return 199;
      if (grammarlyPlan === '30') return 350;
      return 99;
    }
    if (product.id === 28) return payoneerVariant === 'physical' ? 4500 : 4000;
    if (product.id === 22) return zoomVariant === '30' ? 499 : 249;
    if (product.id === 3) {
        if (canvaVariant === '1y') return 299;
        if (canvaVariant === '2y') return 549;
        if (canvaVariant === '3y') return 799;
        return 50;
    }
    if (product.id === 10) {
        return capcutVariant === 'lifetime' ? 1499 : 299;
    }
    if (product.id === 6) {
        if (adobeVariant === '1m') return 250;
        if (adobeVariant === '2m') return 499;
        return 699;
    }
    return parseInt(product.price.replace(/\D/g, '') || "0");
  };

  const calculateFinalPrice = (product: Product) => {
    const base = getBaseUnitPrice(product);
    const total = base * quantity;
    const discounted = Math.max(0, total - flatDiscount);
    return `৳ ${Math.round(discounted).toLocaleString()}`;
  };

  const applyCoupon = () => {
    if (couponCode.trim().toLowerCase() === 'newpro') {
      setFlatDiscount(50);
      setIsCouponApplied(true);
    } else {
      alert("Invalid Coupon Code");
      setFlatDiscount(0);
      setIsCouponApplied(false);
    }
  };

  const getTiktokCountryStyle = (id: string) => {
    const isSelected = tiktokCountry === id;
    if (!isSelected) return 'bg-white border-slate-200 text-slate-400 hover:border-slate-300';
    
    switch(id) {
      case 'BD': return 'bg-emerald-600 border-emerald-700 text-white shadow-[0_0_25px_rgba(5,150,105,0.7)] scale-[1.1] ring-4 ring-emerald-100';
      case 'USA': return 'bg-blue-700 border-blue-800 text-white shadow-[0_0_25px_rgba(29,78,216,0.7)] scale-[1.1] ring-4 ring-blue-100';
      case 'UAE': return 'bg-rose-600 border-rose-700 text-white shadow-[0_0_25px_rgba(225,29,72,0.7)] scale-[1.1] ring-4 ring-rose-100';
      default: return 'bg-slate-950 border-black text-white shadow-[0_0_25px_rgba(2,6,23,0.7)] scale-[1.1] ring-4 ring-slate-100';
    }
  };

  const getFbCountryStyle = (id: string) => {
    const isSelected = fbCountry === id;
    if (!isSelected) return 'bg-white border-slate-200 text-slate-400 hover:border-slate-300';
    
    switch(id) {
      case 'BD': return 'bg-emerald-600 border-emerald-700 text-white shadow-[0_0_25px_rgba(5,150,105,0.7)] scale-[1.1] ring-4 ring-emerald-100';
      case 'USA': return 'bg-blue-700 border-blue-800 text-white shadow-[0_0_25px_rgba(29,78,216,0.7)] scale-[1.1] ring-4 ring-blue-100';
      default: return 'bg-slate-950 border-black text-white shadow-[0_0_25px_rgba(2,6,23,0.7)] scale-[1.1] ring-4 ring-slate-100';
    }
  };

  const getChatgptOptionStyle = (id: string) => {
    const isSelected = chatgptVariant === id;
    if (!isSelected) return 'bg-white border-slate-200 text-slate-400 hover:border-slate-300';
    
    switch(id) {
      case 'shared': return 'bg-blue-600 border-blue-700 text-white scale-[1.05] ring-4 ring-blue-50';
      case 'personal': return 'bg-emerald-600 border-emerald-700 text-white scale-[1.05] ring-4 ring-emerald-50';
      default: return '';
    }
  };

  const getGrammarlyPlanStyle = (id: string) => {
    const isSelected = grammarlyPlan === id;
    if (!isSelected) return 'bg-white border-slate-200 text-slate-400 hover:border-slate-300';
    
    switch(id) {
      case '7': return 'bg-blue-600 border-blue-700 text-white scale-[1.05] ring-4 ring-blue-50';
      case '15': return 'bg-emerald-600 border-emerald-700 text-white scale-[1.05] ring-4 ring-emerald-50';
      case '30': return 'bg-indigo-600 border-indigo-700 text-white scale-[1.05] ring-4 ring-indigo-50';
      default: return '';
    }
  };

  const getCanvaOptionStyle = (id: string) => {
    const isSelected = canvaVariant === id;
    if (!isSelected) return 'bg-white border-slate-100 text-slate-500 hover:border-slate-200 hover:shadow-md';
    
    switch(id) {
      case '1m': return 'bg-blue-600 border-blue-700 text-white shadow-[0_15px_30px_-5px_rgba(37,99,235,0.5)] scale-[1.08] ring-4 ring-blue-100';
      case '1y': return 'bg-emerald-600 border-emerald-700 text-white shadow-[0_15px_30px_-5px_rgba(5,150,105,0.5)] scale-[1.08] ring-4 ring-emerald-100';
      case '2y': return 'bg-indigo-600 border-indigo-700 text-white shadow-[0_15px_30px_-5px_rgba(79,70,229,0.5)] scale-[1.08] ring-4 ring-indigo-100';
      case '3y': return 'bg-rose-600 border-rose-700 text-white shadow-[0_15px_30px_-5px_rgba(225,29,72,0.5)] scale-[1.08] ring-4 ring-rose-100';
      default: return '';
    }
  };

  const getCapcutOptionStyle = (id: string) => {
    const isSelected = capcutVariant === id;
    if (!isSelected) return 'bg-white border-slate-200 text-slate-400 hover:border-slate-300';
    
    switch(id) {
      case '1m': return 'bg-blue-600 border-blue-700 text-white scale-[1.05] ring-4 ring-blue-50';
      case 'lifetime': return 'bg-emerald-600 border-emerald-700 text-white scale-[1.05] ring-4 ring-emerald-50';
      default: return '';
    }
  };

  return (
    <div className="bg-white pt-4 pb-16 sm:pt-6 sm:pb-20 px-4 sm:px-6 lg:px-8 relative overflow-hidden">
      <div className="absolute top-0 left-0 w-full h-full bg-[radial-gradient(#e5e7eb_1px,transparent_1px)] [background-size:24px_24px] [mask-image:radial-gradient(ellipse_50%_50%_at_50%_50%,#000_70%,transparent_100%)] opacity-20 pointer-events-none"></div>

      <style>
        {`
          @keyframes marquee {
            0% { transform: translateX(100%); }
            100% { transform: translateX(-100%); }
          }
          .animate-marquee-slow {
            display: inline-block;
            white-space: nowrap;
            animation: marquee 60s linear infinite;
          }
          .pause-on-hover:hover .animate-marquee-slow {
            animation-play-state: paused;
          }
          .custom-shadow-premium:hover {
            box-shadow: 0 20px 40px -10px rgba(0, 0, 0, 0.08);
          }
          .custom-scrollbar::-webkit-scrollbar {
            width: 5px;
          }
          .custom-scrollbar::-webkit-scrollbar-thumb {
            background: #cbd5e1;
            border-radius: 10px;
          }
          @keyframes pop {
            0% { transform: scale(1); }
            50% { transform: scale(1.1); }
            100% { transform: scale(1); }
          }
          .animate-pop {
            animation: pop 0.3s ease-out;
          }
        `}
      </style>

      <div className="max-w-6xl mx-auto relative z-10">
        <div className="mb-10 sm:mb-12">
          <div className="bg-white rounded-xl h-9 flex items-center overflow-hidden border border-red-100 shadow-md w-full pause-on-hover">
            <div className="bg-red-600 h-full px-4 flex items-center justify-center text-white font-bold text-[10px] z-10 shrink-0 gap-2">
               <AlertTriangle size={12} className="animate-pulse" />
               সতর্কতা
            </div>
            <div className="animate-marquee-slow flex items-center">
              <span className="text-slate-700 font-bold text-[11px] mx-10 flex items-center gap-2 whitespace-nowrap">
                📞 আমাদের একমাত্র অফিসিয়াল নাম্বার: <span className="text-red-600 font-bold px-1">01400933707</span> ,  
                ❌ অন্য কোনো নাম্বার থেকে যোগাযোগ করলে প্রতারিত হতে পারেন। 
                🚨 আমাদের নাম ব্যবহার করে কিছু অসাধu ব্যক্তি স্ক্যাম করছে, সতর্ক থাকুন 🔒
              </span>
            </div>
          </div>
        </div>

        <div className="text-center mb-12">
          <div className="inline-flex items-center gap-2 px-3 py-1 bg-blue-50 text-blue-600 rounded-full text-[9px] font-bold uppercase tracking-[0.2em] mb-3 border border-blue-100">
             <Flame size={10} className="text-orange-500" />
             Assets Catalog
          </div>
          <h2 className="text-3xl sm:text-4xl font-bold text-slate-900 tracking-tighter mb-3">
            Best Selling <span className="text-blue-600 italic">Category</span>
          </h2>
          <p className="text-slate-400 font-bold text-sm max-w-xl mx-auto leading-relaxed text-center">
            Bangladesh's top-tier digital assets. Professional scaling tools for entrepreneurs.
          </p>
        </div>

        <div className="grid grid-cols-2 gap-4 sm:gap-6 lg:grid-cols-4">
          {PRODUCTS.map((product) => (
            <div 
              key={product.id} 
              className="group relative bg-white rounded-2xl overflow-hidden border border-slate-100 transition-all duration-300 flex flex-col custom-shadow-premium hover:-translate-y-1"
            >
              {/* Product Frame with Padding for Medium Image Size */}
              <div className="relative aspect-[4/3] overflow-hidden m-1 rounded-xl bg-slate-50 flex items-center justify-center p-6 sm:p-8">
                <img src={product.image} alt={product.name} className="max-w-full max-h-full object-contain transition-transform duration-700 group-hover:scale-110" />
                <div className="absolute top-2 left-2 z-20">
                  {product.tag && <div className={`px-2 py-0.5 rounded-full text-[7px] font-bold uppercase tracking-wider shadow-sm ${getTagStyle(product.tag)}`}>{product.tag}</div>}
                </div>
                
                <div className="absolute bottom-2 right-2 px-2 py-0.5 bg-white rounded-lg text-blue-600 font-bold text-[10px] shadow-md border border-slate-100 z-20">
                  {product.id === 1 || product.id === 2 || product.id === 10 || product.id === 11 || product.id === 18 ? `৳ ${getBaseUnitPrice(product)}` : product.id === 6 || product.id === 3 ? `৳ ${getBaseUnitPrice(product)}` : product.price}
                </div>
              </div>
              <div className="p-3 pt-1 flex-grow flex flex-col justify-between">
                <div className="mb-2">
                  <div className="flex justify-between items-start">
                    <h3 className="text-[12px] font-bold text-slate-900 group-hover:text-blue-600 transition-colors leading-tight mb-0.5 truncate max-w-[90%]">
                      {product.name}
                    </h3>
                  </div>
                  <p className="text-slate-400 text-[9px] font-bold line-clamp-1 opacity-90">{product.benefit}</p>
                </div>

                <div className="grid grid-cols-2 gap-1.5 mt-auto">
                  <button 
                    onClick={() => setSelectedProduct(product)}
                    className="py-2.5 rounded-lg bg-orange-500 text-white font-bold text-[8px] sm:text-[9px] uppercase tracking-tighter hover:bg-emerald-600 transition-all flex items-center justify-center gap-1 shadow-sm border border-orange-600 hover:border-emerald-700"
                  >
                    <div className="hidden sm:block"><Info size={10} /></div> Details
                  </button>
                  <button 
                    onClick={() => handleAddToCart(product, `৳ ${getBaseUnitPrice(product)}`, 1, false)}
                    className={`py-2.5 rounded-lg font-bold text-[8px] sm:text-[9px] uppercase tracking-tighter transition-all active:scale-95 flex items-center justify-center gap-1 shadow-sm ${addingToCartId === product.id ? 'bg-emerald-600 text-white' : 'bg-blue-600 text-white hover:bg-blue-700'}`}
                  >
                    {addingToCartId === product.id ? (
                      <div className="flex items-center gap-1 animate-pop">
                        <Check size={10} /> Added!
                      </div>
                    ) : (
                      <>
                        <div className="hidden sm:block"><ShoppingCart size={10} /></div> Add to Cart
                      </>
                    )}
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* PRODUCT DETAIL MODAL */}
      {selectedProduct && (
        <div className="fixed inset-0 z-[250] flex items-center justify-center p-4 bg-slate-950/80 backdrop-blur-lg animate-in fade-in duration-300">
          <div className="bg-white w-full max-w-6xl h-auto max-h-[96vh] rounded-[2.5rem] sm:rounded-[3rem] shadow-2xl overflow-hidden flex flex-col animate-in zoom-in-95 duration-500 border border-white/10">
            
            <div className="flex-grow p-6 sm:p-10 flex flex-col md:flex-row gap-6 sm:gap-12 overflow-hidden">
              <div className="w-full md:w-5/12 flex flex-col gap-5">
                {/* Modal Frame with Padding for Medium Image Size */}
                <div className="aspect-square bg-slate-50 rounded-[2.5rem] border border-slate-100 p-8 sm:p-12 flex items-center justify-center shadow-inner group overflow-hidden">
                  <img src={selectedProduct.image} className="max-w-full max-h-full object-contain transition-transform duration-700 group-hover:scale-110" alt={selectedProduct.name} />
                </div>
                <div className="grid grid-cols-2 gap-4">
                   <div className="p-4 bg-blue-50/50 rounded-2xl border border-blue-100 flex items-center justify-center gap-3">
                      <ShieldCheck size={20} className="text-blue-600 shrink-0" />
                      <span className="text-[10px] font-black text-slate-900 uppercase tracking-widest leading-none">Verified Asset</span>
                   </div>
                   <div className="p-4 bg-emerald-50/50 rounded-2xl border border-emerald-100 flex items-center justify-center gap-3">
                      <Zap size={20} className="text-emerald-600 shrink-0" />
                      <span className="text-[10px] font-black text-slate-900 uppercase tracking-widest leading-none">Instant Active</span>
                   </div>
                </div>
              </div>

              <div className="w-full md:w-7/12 flex flex-col justify-between space-y-6">
                <div>
                  <h1 className="text-3xl sm:text-5xl font-black text-slate-900 leading-[1.1] tracking-tighter mb-4">
                    {selectedProduct.name}
                  </h1>
                  
                  <div className="flex items-center gap-2 mb-6">
                    <span className="px-3 py-1 bg-blue-600 text-white text-[10px] font-black uppercase tracking-widest rounded-md shadow-lg shadow-blue-100">Digital Asset</span>
                    <p className="text-slate-400 font-bold text-sm sm:text-base leading-none">{selectedProduct.benefit}</p>
                  </div>

                  <div className="relative p-6 sm:p-8 bg-slate-900 rounded-[2.5rem] border border-slate-800 overflow-hidden group/desc shadow-xl">
                    <div className="relative z-10">
                      <p className="text-[16px] font-bold text-yellow-400 mb-3">Product Details</p>
                      <p className="text-slate-200 text-[14px] sm:text-[16px] leading-relaxed font-medium">
                        {selectedProduct.description || "Get high-performance digital infrastructure for your business. This asset is verified and ready for scaling operations globally."}
                      </p>
                    </div>
                  </div>
                </div>

                <div className="space-y-6">
                  <div className="flex flex-wrap items-center justify-between gap-8 py-8 border-y border-slate-100">
                    <div className="space-y-2 shrink-0">
                      <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest">Investment Plan</p>
                      <p className="text-4xl sm:text-5xl font-black text-blue-600 tracking-tighter leading-none">{calculateFinalPrice(selectedProduct)}</p>
                    </div>

                    <div className="flex gap-6 items-center">
                        <div className="space-y-2">
                           <p className="text-[10px] font-black text-slate-900 uppercase tracking-widest ml-1">Promo Code</p>
                           {isCouponApplied ? (
                             <div className="flex items-center gap-2 px-4 h-12 bg-emerald-50 text-emerald-600 rounded-2xl border border-emerald-100 font-black text-xs uppercase tracking-widest animate-in zoom-in duration-300">
                                <CheckCircle2 size={16} /> Applied
                             </div>
                           ) : (
                             <div className="flex gap-1.5 p-2 bg-slate-50 border border-slate-200 rounded-2xl shadow-inner h-12 items-center">
                               <input 
                                type="text" 
                                placeholder="CODE" 
                                value={couponCode} 
                                onChange={(e) => setCouponCode(e.target.value)} 
                                className="bg-transparent px-3 outline-none font-black text-sm text-slate-950 placeholder:text-slate-300 w-28 tracking-widest" 
                               />
                               <button onClick={applyCoupon} className="px-4 h-full bg-slate-900 text-white rounded-xl font-black text-[10px] uppercase hover:bg-blue-600 transition-all shadow-md active:scale-95">Apply</button>
                             </div>
                           )}
                        </div>

                        <div className="space-y-2">
                           <p className="text-[10px] font-black text-slate-900 uppercase tracking-widest ml-1">Quantity</p>
                           <div className="flex items-center gap-4 bg-slate-50 px-3 rounded-2xl border border-slate-200 h-12">
                              <button onClick={() => setQuantity(Math.max(1, quantity - 1))} className="w-8 h-8 flex items-center justify-center bg-white text-slate-900 rounded-lg shadow-sm hover:text-blue-600 active:scale-90 transition-all border border-slate-100"><Minus size={14} strokeWidth={3} /></button>
                              <span className="w-5 text-center font-black text-lg text-slate-900">{quantity}</span>
                              <button onClick={() => setQuantity(quantity + 1)} className="w-8 h-8 flex items-center justify-center bg-white text-slate-900 rounded-lg shadow-sm hover:text-blue-600 active:scale-90 transition-all border border-slate-100"><Plus size={14} strokeWidth={3} /></button>
                           </div>
                        </div>
                    </div>
                  </div>

                  {(selectedProduct.id === 1 || selectedProduct.id === 2) && (
                    <div className="space-y-4 p-5 bg-blue-50/30 rounded-[2rem] border border-blue-100 shadow-sm w-full">
                      <div className="flex items-center justify-between px-1">
                         <p className="text-[11px] font-black text-blue-700 uppercase tracking-[0.15em] flex items-center gap-2">
                            <Globe size={14} /> Select Country
                         </p>
                      </div>
                      <div className="grid grid-cols-4 gap-3">
                        {selectedProduct.id === 1 ? (
                          [
                            { id: 'BD', label: 'BD Region' },
                            { id: 'USA', label: 'USA Node' },
                            { id: 'UAE', label: 'UAE Node' },
                            { id: 'Others', label: 'Global' }
                          ].map((opt) => (
                            <button 
                              key={opt.id}
                              onClick={() => setTiktokCountry(opt.id as any)}
                              className={`flex flex-col items-center justify-center py-4 rounded-2xl border transition-all duration-300 ${getTiktokCountryStyle(opt.id)}`}
                            >
                              <span className="text-[14px] font-black uppercase tracking-tight">{opt.id}</span>
                            </button>
                          ))
                        ) : (
                          [
                            { id: 'BD', label: 'BD Region' },
                            { id: 'USA', label: 'USA Node' },
                            { id: 'Others', label: 'Global' }
                          ].map((opt) => (
                            <button 
                              key={opt.id}
                              onClick={() => setFbCountry(opt.id as any)}
                              className={`flex flex-col items-center justify-center py-4 rounded-2xl border transition-all duration-300 ${getFbCountryStyle(opt.id)}`}
                            >
                              <span className="text-[14px] font-black uppercase tracking-tight">{opt.id}</span>
                            </button>
                          ))
                        )}
                      </div>
                    </div>
                  )}

                  {selectedProduct.id === 18 && (
                    <div className="space-y-4 p-5 bg-blue-50/20 rounded-[2rem] border border-blue-100 shadow-sm w-full">
                      <div className="flex items-center justify-between px-1">
                         <p className="text-[11px] font-black text-blue-700 uppercase tracking-[0.15em] flex items-center gap-2">
                            <Clock size={14} className="text-blue-600" /> Select Plan
                         </p>
                      </div>
                      <div className="grid grid-cols-3 gap-3">
                        {[
                          { id: '7', label: '7 Days' },
                          { id: '15', label: '15 Days' },
                          { id: '30', label: '1 Month' }
                        ].map((opt) => (
                          <button 
                            key={opt.id}
                            onClick={() => setGrammarlyPlan(opt.id as any)}
                            className={`flex flex-col items-center justify-center py-4 rounded-2xl border transition-all duration-500 ${getGrammarlyPlanStyle(opt.id)}`}
                          >
                            <span className="text-[13px] font-black tracking-tight text-center px-1">{opt.label}</span>
                          </button>
                        ))}
                      </div>
                    </div>
                  )}

                  {selectedProduct.id === 11 && (
                    <div className="space-y-4 p-5 bg-indigo-50/20 rounded-[2rem] border border-indigo-100 shadow-sm w-full">
                      <div className="flex items-center justify-between px-1">
                         <p className="text-[11px] font-black text-indigo-700 uppercase tracking-[0.15em] flex items-center gap-2">
                            <Zap size={14} className="text-indigo-600" /> Select Plan
                         </p>
                      </div>
                      <div className="grid grid-cols-2 gap-3">
                        {[
                          { id: 'shared', label: '1 Month Subscription' },
                          { id: 'personal', label: '1 Month Personal' }
                        ].map((opt) => (
                          <button 
                            key={opt.id}
                            onClick={() => setChatgptVariant(opt.id as any)}
                            className={`flex flex-col items-center justify-center py-4 rounded-2xl border transition-all duration-500 ${getChatgptOptionStyle(opt.id)}`}
                          >
                            <span className="text-[14px] font-black tracking-tight text-center px-2">{opt.label}</span>
                          </button>
                        ))}
                      </div>
                    </div>
                  )}

                  {selectedProduct.id === 10 && (
                    <div className="space-y-4 p-5 bg-emerald-50/10 rounded-[2rem] border border-emerald-100/50 shadow-sm w-full">
                      <div className="flex items-center justify-between px-1">
                         <p className="text-[11px] font-black text-slate-900 uppercase tracking-[0.15em] flex items-center gap-2">
                            <Workflow size={14} className="text-emerald-600" /> Select Service
                         </p>
                      </div>
                      <div className="grid grid-cols-2 gap-3">
                        {[
                          { id: '1m', label: ' 1 Month Subscription ' },
                          { id: 'lifetime', label: ' Lifetime PC Method ' }
                        ].map((opt) => (
                          <button 
                            key={opt.id}
                            onClick={() => setCapcutVariant(opt.id as any)}
                            className={`flex flex-col items-center justify-center py-4 rounded-2xl border transition-all duration-500 ${getCapcutOptionStyle(opt.id)}`}
                          >
                            <span className="text-[15px] font-black tracking-tight text-center px-2">{opt.label}</span>
                          </button>
                        ))}
                      </div>
                    </div>
                  )}

                  {selectedProduct.id === 3 && (
                    <div className="space-y-4 p-6 bg-slate-50 border border-slate-100 rounded-[2.5rem] shadow-sm w-full">
                      <div className="flex items-center justify-between px-1">
                         <p className="text-[11px] font-black text-black uppercase tracking-[0.2em] flex items-center gap-2">
                            <Clock size={16} className="text-blue-600" /> Select Month (Validity)
                         </p>
                      </div>
                      <div className="grid grid-cols-4 gap-4">
                        {[
                          { id: '1m', label: '1 Month' },
                          { id: '1y', label: '1 Year' },
                          { id: '2y', label: '2 Year' },
                          { id: '3y', label: '3 Year' }
                        ].map((opt) => (
                          <button 
                            key={opt.id}
                            onClick={() => setCanvaVariant(opt.id as any)}
                            className={`flex flex-col items-center justify-center py-5 rounded-[1.5rem] border-2 transition-all duration-300 ${getCanvaOptionStyle(opt.id)}`}
                          >
                            <span className="text-[10px] font-black uppercase tracking-tighter whitespace-nowrap text-center">{opt.label}</span>
                          </button>
                        ))}
                      </div>
                    </div>
                  )}

                  {selectedProduct.id === 6 && (
                    <div className="space-y-4 p-5 bg-emerald-50/30 rounded-[2rem] border border-emerald-100 shadow-sm w-full">
                      <div className="flex items-center justify-between px-1">
                         <p className="text-[11px] font-black text-emerald-700 uppercase tracking-[0.15em] flex items-center gap-2">
                            <Clock size={14} /> Validity Term Select
                         </p>
                         <span className="text-[8px] font-bold text-emerald-400 uppercase tracking-widest">Verified Official</span>
                      </div>
                      <div className="grid grid-cols-3 gap-4">
                        {[
                          { id: '1m', label: '1 Month Term' },
                          { id: '2m', label: '2 Month Term' },
                          { id: '3m', label: '3 Month Term' }
                        ].map((opt) => (
                          <button 
                            key={opt.id}
                            onClick={() => setAdobeVariant(opt.id as any)}
                            className={`flex items-center justify-center p-4 rounded-2xl border transition-all duration-300 ${
                              adobeVariant === opt.id 
                              ? 'bg-emerald-600 border-emerald-600 text-white shadow-xl shadow-emerald-100 scale-[1.02]' 
                              : 'bg-white border-emerald-100 text-slate-500 hover:border-emerald-200'
                            }`}
                          >
                            <span className="text-[11px] font-black uppercase tracking-widest">{opt.label}</span>
                          </button>
                        ))}
                      </div>
                    </div>
                  )}
                </div>
              </div>
            </div>

            <div className="bg-slate-50 px-8 sm:px-12 py-8 border-t border-slate-100 shrink-0">
              <div className="flex flex-row items-center justify-center gap-4 sm:gap-6 max-w-2xl mx-auto">
                <button 
                  onClick={() => setSelectedProduct(null)} 
                  className="px-6 sm:px-12 py-5 bg-red-600 text-white rounded-[1.5rem] font-black text-[12px] uppercase tracking-[0.2em] hover:bg-red-700 transition-all active:scale-95 flex items-center justify-center gap-3 shadow-lg shadow-red-100 shrink-0"
                >
                  <X size={18} strokeWidth={3} /> Cancel
                </button>
                
                <button 
                  onClick={() => {
                    const unitBasePrice = getBaseUnitPrice(selectedProduct);
                    const totalBeforeDiscount = unitBasePrice * quantity;
                    const totalAfterDiscount = Math.max(0, totalBeforeDiscount - flatDiscount);
                    const finalUnitPrice = totalAfterDiscount / quantity;
                    
                    handleAddToCart(
                      selectedProduct, 
                      `৳ ${Math.round(finalUnitPrice).toLocaleString()}`, 
                      quantity,
                      isCouponApplied
                    );
                    setSelectedProduct(null);
                  }}
                  className="w-fit px-6 sm:px-12 py-5 bg-blue-600 text-white rounded-[1.5rem] font-black text-[13px] uppercase tracking-[0.2em] hover:bg-blue-700 shadow-2xl shadow-blue-100 transition-all active:scale-95 flex items-center justify-center gap-4 group shrink-0"
                >
                  <ShoppingCart size={22} /> Add to Cart
                  <ArrowRight size={20} className="group-hover:translate-x-1 transition-transform hidden sm:inline" />
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

      {notification && (
        <div className="fixed bottom-10 left-1/2 -translate-x-1/2 z-[300] animate-in fade-in slide-in-from-bottom-8 duration-500">
          <div className="bg-slate-950 text-white px-8 py-4 rounded-full shadow-[0_20px_60px_-10px_rgba(0,0,0,0.4)] flex items-center gap-5 border border-slate-800 backdrop-blur-xl">
            <div className="bg-emerald-50 rounded-xl p-2 flex items-center justify-center shadow-lg shadow-emerald-500/20">
              <Check size={18} className="text-white" strokeWidth={4} />
            </div>
            <p className="text-[11px] text-white font-black tracking-widest uppercase">{notification}</p>
            <div className="w-px h-6 bg-slate-800 mx-1"></div>
            <button 
              onClick={() => {
                setNotification(null);
                if (onOpenCart) onOpenCart();
              }} 
              className="text-[10px] font-black text-blue-400 uppercase tracking-widest hover:text-white flex items-center gap-2 transition-colors group"
            >
              View Cart <ArrowRight size={14} className="group-hover:translate-x-1 transition-transform" />
            </button>
          </div>
        </div>
      )}
    </div>
  );
};

export default Products;
