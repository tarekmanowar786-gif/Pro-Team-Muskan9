
import React, { useState, useEffect, useRef } from 'react';
import { X, ShoppingCart, Info, BadgeCheck, Sparkles, CheckCircle2, Package, ImageIcon, ExternalLink, MousePointerClick, CreditCard, ArrowRight, Zap, Clock, Globe, Minus, Plus, Ticket, Workflow, Check } from 'lucide-react';
import { PRODUCTS } from '../constants';
import { Product } from '../types';

interface ProductListModalProps {
  onClose: () => void;
  onAddToCart: (product: Product, wasCouponApplied?: boolean) => void;
  cartCount: number;
  onOpenCart: () => void;
}

const TikTokLogo = ({ className = "w-3 h-3" }: { className?: string }) => (
  <svg viewBox="0 0 24 24" fill="currentColor" className={className}>
    <path d="M12.53.02C13.84 0 15.14.01 16.44 0c.08 1.53.63 3.09 1.75 4.17 1.12 1.11 2.7 1.62 4.24 1.79v4.03c-1.44-.05-2.89-.35-4.2-.97-.57-.26-1.1-.59-1.62-.93-.01 2.92.01 5.84-.02 8.75-.02 1.4-.54 2.79-1.35 3.94-1.31 1.92-3.58 3.17-5.91 3.21-1.43.08-2.86-.31-4.08-1.03-2.02-1.19-3.44-3.37-3.65-5.71-.02-.5-.03-1-.01-1.49.18-1.9 1.12-3.72 2.58-4.96 1.66-1.44 3.98-2.13 6.15-1.72.02 1.48-.04 2.96-.04 4.44-.99-.32-2.15-.23-3.02.37-.63.41-1.11 1.04-1.36 1.75-.21.51-.15 1.07-.14 1.61.24 1.64 1.82 2.89 3.5 2.53 1.53-.3 2.7-1.74 2.62-3.25l.02-12.22z" />
  </svg>
);

interface FlyingItem {
  id: number;
  startX: number;
  startY: number;
  endX: number;
  endY: number;
}

const ProductListModal: React.FC<ProductListModalProps> = ({ onClose, onAddToCart, cartCount, onOpenCart }) => {
  const [selectedProduct, setSelectedProduct] = useState<Product | null>(null);
  const [notification, setNotification] = useState<string | null>(null);
  const [flyingItems, setFlyingItems] = useState<FlyingItem[]>([]);
  const [tiktokCountry, setTiktokCountry] = useState<'BD' | 'USA' | 'UAE' | 'Others'>('BD');
  const [fbCountry, setFbCountry] = useState<'BD' | 'USA' | 'Others'>('BD');
  const [canvaVariant, setCanvaVariant] = useState<'1m' | '1y' | '2y' | '3y'>('1m');
  const [capcutVariant, setCapcutVariant] = useState<'1m' | 'lifetime'>('1m');
  const [chatgptVariant, setChatgptVariant] = useState<'shared' | 'personal'>('shared');
  const [grammarlyPlan, setGrammarlyPlan] = useState<'7' | '15' | '30'>('7');
  const [couponCode, setCouponCode] = useState('');
  const [isCouponApplied, setIsCouponApplied] = useState(false);
  const [addingToCartId, setAddingToCartId] = useState<number | null>(null);
  
  const isTikTok = selectedProduct?.id === 1;
  const isFbBM = selectedProduct?.id === 2;
  const isCanva = selectedProduct?.id === 3;
  const isCapCut = selectedProduct?.id === 10;
  const isChatGpt = selectedProduct?.id === 11;
  const isGrammarly = selectedProduct?.id === 18;
  
  const cartIconRef = useRef<HTMLButtonElement>(null);
  const modalContainerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (selectedProduct) {
      setCouponCode('');
      setIsCouponApplied(false);
      if (selectedProduct.id === 1) setTiktokCountry('BD');
      if (selectedProduct.id === 2) setFbCountry('BD');
      if (selectedProduct.id === 3) setCanvaVariant('1m');
      if (selectedProduct.id === 10) setCapcutVariant('1m');
      if (selectedProduct.id === 11) setChatgptVariant('shared');
      if (selectedProduct.id === 18) setGrammarlyPlan('7');
    }
  }, [selectedProduct]);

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
    if (product.id === 18) {
      if (grammarlyPlan === '15') return 199;
      if (grammarlyPlan === '30') return 350;
      return 99;
    }
    if (product.id === 3) {
      if (canvaVariant === '1y') return 299;
      if (canvaVariant === '2y') return 549;
      if (canvaVariant === '3y') return 799;
      return 50;
    }
    if (product.id === 10) {
      return capcutVariant === 'lifetime' ? 1499 : 299;
    }
    if (product.id === 11) {
      return chatgptVariant === 'personal' ? 450 : 299;
    }
    return parseInt(product.price.replace(/\D/g, '') || "0");
  };

  const calculateFinalPriceStr = (product: Product) => {
    const base = getBaseUnitPrice(product);
    const discount = isCouponApplied ? 50 : 0;
    const final = Math.max(0, base - discount);
    return `৳ ${final.toLocaleString()}`;
  };

  const handleAddToCart = (product: Product, e: React.MouseEvent<HTMLButtonElement>) => {
    const buttonRect = e.currentTarget.getBoundingClientRect();
    const cartRect = cartIconRef.current?.getBoundingClientRect();

    let finalProduct = { ...product };
    if (product.id === 1) finalProduct.name += ` (${tiktokCountry})`;
    if (product.id === 2) finalProduct.name += ` (${fbCountry})`;
    if (product.id === 11) {
      const label = chatgptVariant === 'shared' ? '1 Month Subscription' : '1 Month Personal';
      finalProduct.name += ` (${label})`;
    }
    if (product.id === 18) {
      const label = grammarlyPlan === '7' ? '7 Days' : grammarlyPlan === '15' ? '15 Days' : '1 Month';
      finalProduct.name += ` (${label})`;
    }
    if (product.id === 3) {
      const label = canvaVariant === '1m' ? '1 Month' : canvaVariant === '1y' ? '1 Year' : canvaVariant === '2y' ? '2 Year' : '3 Year';
      finalProduct.name += ` (${label})`;
    }
    if (product.id === 10) {
      const label = capcutVariant === '1m' ? ' 1 Month Subscription ' : ' Lifetime PC Method ';
      finalProduct.name += ` (${label})`;
    }
    
    finalProduct.price = calculateFinalPriceStr(product);

    if (cartRect && modalContainerRef.current) {
      const newItem: FlyingItem = {
        id: Date.now(),
        startX: buttonRect.left + buttonRect.width / 2,
        startY: buttonRect.top + buttonRect.height / 2,
        endX: cartRect.left + cartRect.width / 2,
        endY: cartRect.top + cartRect.height / 2,
      };

      setFlyingItems(prev => [...prev, newItem]);
      
      setTimeout(() => {
        setFlyingItems(prev => prev.filter(item => item.id !== newItem.id));
      }, 0.8 * 1000);
    }

    setAddingToCartId(product.id);
    setTimeout(() => setAddingToCartId(null), 1500);

    onAddToCart(finalProduct, isCouponApplied);
    setNotification(`${finalProduct.name} added to cart!`);
  };

  const applyCouponInList = () => {
    if (couponCode.trim().toLowerCase() === 'newpro') {
      setIsCouponApplied(true);
    } else {
      alert("Invalid Coupon Code");
      setIsCouponApplied(false);
    }
  };

  const getTiktokCountryStyle = (id: string) => {
    const isSelected = tiktokCountry === id;
    if (!isSelected) return 'bg-slate-50 border-slate-200 text-slate-500 hover:border-slate-300';
    
    switch(id) {
      case 'BD': return 'bg-emerald-600 border-emerald-700 text-white shadow-[0_0_25px_rgba(5,150,105,0.7)] scale-[1.1] ring-4 ring-emerald-100';
      case 'USA': return 'bg-blue-700 border-blue-800 text-white shadow-[0_0_25px_rgba(29,78,216,0.7)] scale-[1.1] ring-4 ring-blue-100';
      case 'UAE': return 'bg-rose-600 border-rose-700 text-white shadow-[0_0_25px_rgba(225,29,72,0.7)] scale-[1.1] ring-4 ring-rose-100';
      default: return 'bg-slate-950 border-black text-white shadow-[0_0_25px_rgba(2,6,23,0.7)] scale-[1.1] ring-4 ring-slate-100';
    }
  };

  const getFbCountryStyle = (id: string) => {
    const isSelected = fbCountry === id;
    if (!isSelected) return 'bg-slate-50 border-slate-200 text-slate-500 hover:border-slate-300';
    
    switch(id) {
      case 'BD': return 'bg-emerald-600 border-emerald-700 text-white shadow-[0_0_25px_rgba(5,150,105,0.7)] scale-[1.1] ring-4 ring-emerald-100';
      case 'USA': return 'bg-blue-700 border-blue-800 text-white shadow-[0_0_25px_rgba(29,78,216,0.7)] scale-[1.1] ring-4 ring-blue-100';
      default: return 'bg-slate-950 border-black text-white shadow-[0_0_25px_rgba(2,6,23,0.7)] scale-[1.1] ring-4 ring-slate-100';
    }
  };

  const getChatgptOptionStyle = (id: string) => {
    const isSelected = chatgptVariant === id;
    if (!isSelected) return 'bg-white border-slate-200 text-slate-400 hover:border-slate-300 shadow-sm';
    
    switch(id) {
      case 'shared': return 'bg-blue-600 border-blue-700 text-white scale-[1.05] ring-4 ring-blue-50';
      case 'personal': return 'bg-emerald-600 border-emerald-700 text-white scale-[1.05] ring-4 ring-emerald-50';
      default: return '';
    }
  };

  const getGrammarlyPlanStyle = (id: string) => {
    const isSelected = grammarlyPlan === id;
    if (!isSelected) return 'bg-white border-slate-200 text-slate-400 hover:border-slate-300 shadow-sm';
    
    switch(id) {
      case '7': return 'bg-blue-600 border-blue-700 text-white scale-[1.05] ring-4 ring-blue-50';
      case '15': return 'bg-emerald-600 border-emerald-700 text-white scale-[1.05] ring-4 ring-emerald-50';
      case '30': return 'bg-indigo-600 border-indigo-700 text-white scale-[1.05] ring-4 ring-indigo-50';
      default: return '';
    }
  };

  const getCanvaOptionStyle = (id: string) => {
    const isSelected = canvaVariant === id;
    if (!isSelected) return 'bg-white border-slate-200 text-slate-500 hover:border-slate-300';
    
    switch(id) {
      case '1m': return 'bg-blue-600 border-blue-700 text-white shadow-[0_15px_30px_-5px_rgba(37,99,235,0.4)] scale-[1.08] ring-4 ring-blue-50';
      case '1y': return 'bg-emerald-600 border-emerald-700 text-white shadow-[0_15px_30px_-5px_rgba(5,150,105,0.4)] scale-[1.08] ring-4 ring-emerald-50';
      case '2y': return 'bg-indigo-600 border-indigo-700 text-white shadow-[0_15px_30px_-5px_rgba(79,70,229,0.4)] scale-[1.08] ring-4 ring-indigo-50';
      case '3y': return 'bg-rose-600 border-rose-700 text-white shadow-[0_15px_30px_-5px_rgba(225,29,72,0.4)] scale-[1.08] ring-4 ring-rose-50';
      default: return '';
    }
  };

  const getCapcutOptionStyle = (id: string) => {
    const isSelected = capcutVariant === id;
    if (!isSelected) return 'bg-white border-slate-200 text-slate-400 hover:border-slate-300 shadow-sm';
    
    switch(id) {
      case '1m': return 'bg-blue-600 border-blue-700 text-white scale-[1.05] ring-4 ring-blue-50';
      case 'lifetime': return 'bg-emerald-600 border-emerald-700 text-white scale-[1.05] ring-4 ring-emerald-50';
      default: return '';
    }
  };

  useEffect(() => {
    if (notification) {
      const timer = setTimeout(() => {
        setNotification(null);
      }, 3000);
      return () => clearTimeout(timer);
    }
  }, [notification]);

  return (
    <div ref={modalContainerRef} className="fixed inset-0 z-[100] flex items-center justify-center bg-white animate-in slide-in-from-bottom-full duration-500 overflow-y-auto scroll-smooth">
      <style>
        {`
          @keyframes flyToCart {
            0% {
              transform: translate(0, 0) scale(1);
              opacity: 1;
            }
            100% {
              transform: translate(var(--tx), var(--ty)) scale(0.2);
              opacity: 0.5;
            }
          }
          .flying-particle {
            position: fixed;
            pointer-events: none;
            z-index: 260;
            animation: flyToCart 0.8s cubic-bezier(0.19, 1, 0.22, 1) forwards;
          }
          
          @keyframes cart-bounce {
            0%, 100% { transform: translateY(0); }
            50% { transform: translateY(-5px); }
          }
          .cart-active {
            animation: cart-bounce 1s ease-in-out infinite;
          }

          @keyframes logoFloat {
            0% { transform: translateY(0px) rotate(0deg); }
            50% { transform: translateY(-8px) rotate(2deg); }
            100% { transform: translateY(0px) rotate(0deg); }
          }
          .animate-logo-float {
            animation: logoFloat 3s ease-in-out infinite;
          }
          .sentence-case {
            text-transform: lowercase;
            display: inline-block;
          }
          .sentence-case::first-letter {
            text-transform: uppercase;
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

      {flyingItems.map(item => (
        <div 
          key={item.id}
          className="flying-particle"
          style={{
            left: item.startX,
            top: item.startY,
            '--tx': `${item.endX - item.startX}px`,
            '--ty': `${item.endY - item.startY}px`
          } as React.CSSProperties}
        >
          <div className="bg-yellow-400 p-2 rounded-full shadow-lg border border-white">
            <ShoppingCart size={16} className="text-slate-900" />
          </div>
        </div>
      ))}

      <div className="min-h-screen w-full flex flex-col relative bg-slate-50/30">
        
        <div className="sticky top-0 z-[110] bg-white/90 backdrop-blur-xl px-4 sm:px-8 py-3 flex justify-between items-center border-b border-gray-100/50 shadow-sm">
          <div className="flex items-center group cursor-pointer" onClick={() => modalContainerRef.current?.scrollTo({top: 0, behavior: 'smooth'})}>
            <div className="w-8 h-8 bg-slate-950 rounded-lg flex items-center justify-center mr-3 shadow-lg shadow-slate-200 animate-logo-float">
              <span className="text-[#FFEA00] font-bold text-sm italic">M</span>
            </div>
            <span className="font-bold text-slate-900 tracking-tight text-sm sm:text-lg">Muskan IT Shop</span>
          </div>

          <div className="flex items-center gap-2 sm:gap-4">
             <button 
                ref={cartIconRef} 
                onClick={onOpenCart}
                className={`relative flex items-center gap-2 px-3 sm:px-5 py-2.5 rounded-xl transition-all active:scale-95 border-2 ${
                  cartCount > 0 
                    ? 'bg-blue-600 border-blue-600 text-white shadow-lg shadow-blue-200 cart-active' 
                    : 'bg-slate-100 border-slate-200 text-slate-900'
                }`}
              >
                <ShoppingCart size={18} />
                <span className="hidden sm:inline text-[10px] font-bold uppercase tracking-widest">
                  {cartCount > 0 ? 'Checkout' : 'Cart'}
                </span>
                {cartCount > 0 && (
                  <span className="absolute -top-2 -right-2 bg-yellow-400 text-slate-900 text-[9px] font-bold px-1.5 py-0.5 rounded-full border-2 border-white shadow-md animate-in zoom-in duration-300">
                    {cartCount}
                  </span>
                )}
             </button>

             <button 
              onClick={onClose} 
              className="flex items-center gap-2 px-4 py-2 bg-red-500 text-white rounded-full hover:bg-red-600 transition-all active:scale-95 group border border-red-600 shadow-md"
            >
              <span className="text-[10px] font-bold uppercase tracking-widest hidden sm:inline">Close</span>
              <X size={18} strokeWidth={3} className="text-white" />
            </button>
          </div>
        </div>

        <div className="bg-slate-50 pt-24 pb-16 px-6 border-b border-slate-100">
           <div className="max-w-4xl mx-auto text-center">
             <div className="inline-flex items-center gap-2 px-3 py-1 bg-blue-100 text-blue-700 rounded-full text-[10px] font-bold uppercase tracking-[0.2em] mb-4">
                <Sparkles size={12} />
                Verified Digital Assets
             </div>
             <h1 className="text-4xl sm:text-6xl font-bold text-slate-900 mb-6 tracking-tight">Full <span className="text-blue-600">Inventory</span></h1>
             <p className="text-slate-500 text-sm sm:text-lg font-bold max-w-2xl mx-auto leading-relaxed">
               Secure your scaling infrastructure with premium agency accounts and high-converting marketing tools.
             </p>
           </div>
        </div>

        <div className="max-w-7xl mx-auto w-full px-4 sm:px-6 py-12 sm:py-20">
          <div className="flex flex-col items-center mb-16 text-center">
             <div className="flex items-center gap-3 px-6 py-2 bg-white rounded-full shadow-sm border border-slate-100 mb-6">
                <MousePointerClick size={16} className="text-blue-600 animate-bounce" />
                <span className="text-[11px] font-bold text-slate-900 uppercase tracking-[0.25em]">Choose your product to purchase</span>
             </div>
             <p className="max-w-2xl text-slate-500 font-bold text-sm sm:text-base leading-relaxed mb-8 px-4">
                Muskan IT is a leading E-commerce and Digital Marketing consultancy. 
                We provide high-quality digital products and expert marketing services 
                to scale your brand effectively.
             </p>
             <div className="w-px h-12 bg-gradient-to-b from-blue-600 to-transparent"></div>
          </div>

          <div className="grid grid-cols-1 gap-8 sm:grid-cols-2 sm:gap-12 lg:grid-cols-3">
            {PRODUCTS.map((product) => {
              const isTikTokItem = product.id === 1;
              const isFbBMItem = product.id === 2;
              const isCanvaItem = product.id === 3;
              const isCapCutItem = product.id === 10;
              const isChatGptItem = product.id === 11;
              const isGrammarlyItem = product.id === 18;
              return (
                <div key={product.id} className="group flex flex-col bg-white rounded-[2.5rem] border border-slate-100 shadow-sm hover:shadow-2xl hover:border-blue-100 transition-all duration-500 overflow-hidden h-full">
                  {/* Resized Product List Image Frame */}
                  <div className="relative w-full aspect-[16/10] bg-slate-50 overflow-hidden p-8 flex items-center justify-center">
                    <img 
                      src={product.image} 
                      alt={product.name} 
                      className="max-w-full max-h-full object-contain z-10 transition-transform duration-1000 group-hover:scale-110"
                    />
                    <div className="absolute top-4 right-4 bg-slate-900/95 backdrop-blur-md px-4 py-2 rounded-2xl text-white font-bold text-sm shadow-2xl border border-white/10 z-20">
                      {isTikTokItem || isFbBMItem || isCanvaItem || isCapCutItem || isChatGptItem || isGrammarlyItem ? `৳ ${getBaseUnitPrice(product).toLocaleString()}` : product.price}
                    </div>
                  </div>
                  
                  <div className="p-8 flex-grow flex flex-col">
                    <div className="flex items-start justify-between gap-3 mb-3">
                      <h3 className={`text-xl font-bold transition-colors leading-tight group-hover:text-blue-600`}>
                        {product.name}
                      </h3>
                    </div>

                    <p className="text-slate-500 text-[13px] leading-relaxed mb-8 flex-grow font-bold">
                      {product.benefit}
                    </p>

                    <div className="space-y-3 flex flex-col items-center">
                      <button 
                        onClick={() => setSelectedProduct(product)}
                        className="w-full flex items-center justify-center gap-2 py-3 bg-slate-50 text-slate-500 font-bold text-[10px] uppercase tracking-widest rounded-xl hover:bg-blue-50 hover:text-blue-600 transition-all border border-transparent hover:border-blue-100"
                      >
                        <Info size={14} className="text-blue-600" />
                        View Details
                      </button>
                      <button 
                        onClick={(e) => handleAddToCart(product, e)}
                        className={`w-fit px-10 py-4 font-bold text-[11px] uppercase tracking-widest transition-all active:scale-95 shadow-xl shadow-blue-100/50 flex items-center justify-center gap-3 rounded-xl ${addingToCartId === product.id ? 'bg-emerald-600 text-white' : 'bg-blue-600 text-white hover:bg-blue-700'}`}
                      >
                        {addingToCartId === product.id ? (
                          <div className="flex items-center gap-2 animate-pop">
                            <Check size={18} /> Added!
                          </div>
                        ) : (
                          <>
                            <ShoppingCart size={18} /> Add to Cart
                          </>
                        )}
                      </button>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        <div className="bg-black py-8 text-center border-t border-white/5 mt-auto">
           <p className="text-slate-600 font-bold text-[10px] uppercase tracking-[0.3em]">
             © Muskan IT — Official Digital Logistics Center
           </p>
        </div>

        {selectedProduct && (
          <div className="fixed inset-0 z-[200] flex items-center justify-center p-3 sm:p-6 bg-slate-950/80 backdrop-blur-md animate-in fade-in duration-300 overflow-hidden">
            <div className="bg-white w-full max-w-5xl max-h-[96vh] rounded-[2.5rem] shadow-2xl overflow-hidden flex flex-col animate-in zoom-in-95 duration-300 border border-white/10">
              
              <div className="px-8 py-5 bg-slate-900 text-white flex justify-between items-center shrink-0">
                <div className="flex items-center gap-4">
                  <div className="w-10 h-10 bg-blue-600 rounded-xl flex items-center justify-center">
                    <BadgeCheck size={24} />
                  </div>
                  <div>
                    <h3 className="text-xs font-black tracking-widest uppercase opacity-70 leading-none mb-1">Asset Specifications</h3>
                    <p className="text-lg font-bold truncate max-w-[220px] sm:max-w-[320px] leading-none tracking-tight">{selectedProduct.name}</p>
                  </div>
                </div>
                <button onClick={() => setSelectedProduct(null)} className="p-2.5 hover:bg-white/10 rounded-xl transition-all active:scale-90 border border-white/10">
                  <X size={24} className="text-red-500" strokeWidth={3} />
                </button>
              </div>
              
              <div className="flex-grow overflow-hidden bg-slate-50 p-6 sm:p-10 flex flex-col lg:flex-row gap-10">
                <div className="flex-grow space-y-6 flex flex-col">
                    <div className="bg-slate-900 p-8 rounded-[2.5rem] border border-slate-800 shadow-2xl flex flex-col flex-grow">
                       <div className="flex items-center gap-3 mb-6">
                          <div className="p-2 bg-blue-900/30 rounded-xl"><Info size={16} className="text-blue-400" /></div>
                          <span className="text-[14px] font-bold text-yellow-400">Product Details</span>
                       </div>
                       
                       <div className="text-center mb-8 py-4 bg-black/30 rounded-[2rem] border border-white/5">
                          <p className="text-5xl font-black text-blue-500 leading-none tracking-tighter">
                            {calculateFinalPriceStr(selectedProduct)}
                          </p>
                          {(isTikTok || isFbBM || isCanva || isCapCut || isChatGpt || isGrammarly) && (
                            <p className="mt-4 text-[12px] font-black text-blue-400/80 uppercase tracking-[0.2em] flex items-center justify-center gap-2">
                               <Globe size={12} /> Status: Verified {isCanva ? 'Subscription' : 'Active Node'}
                            </p>
                          )}
                       </div>

                       <div className="mb-6 p-5 bg-black/20 border border-white/5 rounded-2xl">
                          <p className="text-[9px] font-black text-slate-500 uppercase tracking-widest mb-3">Promo Code</p>
                          {isCouponApplied ? (
                            <div className="flex items-center gap-2 px-4 py-3 bg-emerald-900/30 text-emerald-400 rounded-xl border border-emerald-800/30 font-black text-xs uppercase tracking-widest animate-in zoom-in duration-300">
                               <CheckCircle2 size={16} /> Applied
                            </div>
                          ) : (
                            <div className="flex gap-2">
                              <input 
                                type="text" 
                                value={couponCode} 
                                onChange={(e) => setCouponCode(e.target.value)} 
                                placeholder="CODE" 
                                className="flex-grow bg-slate-800 px-4 py-2 border border-slate-700 rounded-xl outline-none font-black text-sm text-white placeholder:text-slate-600" 
                              />
                              <button onClick={applyCouponInList} className="px-6 py-2 bg-blue-600 text-white rounded-xl font-black text-[10px] uppercase tracking-widest hover:bg-blue-500 transition-all shadow-sm">Apply</button>
                            </div>
                          )}
                       </div>

                       <p className="font-sans text-[15px] sm:text-[16px] text-slate-200 leading-relaxed font-bold sentence-case border-t border-white/5 pt-8">
                        {selectedProduct.description}
                      </p>
                      
                      <div className="mt-auto pt-6 flex gap-4">
                        <div className="flex-1 p-5 bg-black/20 rounded-3xl border border-white/5 flex flex-col items-center justify-center text-center shadow-sm">
                          <span className="text-[9px] font-black text-slate-500 uppercase tracking-widest mb-1.5">Asset Status</span>
                          <span className="text-[11px] font-black text-emerald-500 uppercase flex items-center gap-1.5"><CheckCircle2 size={14} /> Official Live</span>
                        </div>
                        <div className="flex-1 p-5 bg-black/20 rounded-3xl border border-white/5 flex flex-col items-center justify-center text-center shadow-sm">
                          <span className="text-[9px] font-black text-slate-500 uppercase tracking-widest mb-1.5">Deployment</span>
                          <span className="text-[11px] font-black text-blue-400 uppercase flex items-center gap-1.5"><Zap size={14} /> Rapid Sync</span>
                        </div>
                      </div>
                    </div>
                </div>

                {isTikTok && (
                  <div className="w-full lg:w-80 shrink-0">
                     <div className="p-6 bg-white rounded-[2.5rem] border border-slate-100 shadow-sm h-full flex flex-col">
                        <p className="text-[11px] font-black text-slate-400 uppercase tracking-[0.25em] mb-6 flex items-center gap-3">
                           <Globe size={16} className="text-blue-600" /> Select Country
                        </p>
                        <div className="grid grid-cols-1 gap-3 flex-grow">
                          {['BD', 'USA', 'UAE', 'Others'].map(country => (
                            <button 
                              key={country}
                              onClick={() => setTiktokCountry(country as any)}
                              className={`w-full py-6 rounded-2xl text-[14px] font-black transition-all border flex items-center justify-between px-8 ${getTiktokCountryStyle(country)}`}
                            >
                              <span>{country}</span>
                              {tiktokCountry === country && <CheckCircle2 size={18} />}
                            </button>
                          ))}
                        </div>
                     </div>
                  </div>
                )}

                {isFbBM && (
                  <div className="w-full lg:w-80 shrink-0">
                     <div className="p-6 bg-white rounded-[2.5rem] border border-slate-100 shadow-sm h-full flex flex-col">
                        <p className="text-[11px] font-black text-slate-400 uppercase tracking-[0.25em] mb-6 flex items-center gap-3">
                           <Globe size={16} className="text-blue-600" /> Select Country
                        </p>
                        <div className="grid grid-cols-1 gap-3 flex-grow">
                          {['BD', 'USA', 'Others'].map(country => (
                            <button 
                              key={country}
                              onClick={() => setFbCountry(country as any)}
                              className={`w-full py-6 rounded-2xl text-[14px] font-black transition-all border flex items-center justify-between px-8 ${getFbCountryStyle(country)}`}
                            >
                              <span>{country}</span>
                              {fbCountry === country && <CheckCircle2 size={18} />}
                            </button>
                          ))}
                        </div>
                     </div>
                  </div>
                )}

                {isGrammarly && (
                  <div className="w-full lg:w-80 shrink-0">
                     <div className="p-6 bg-white rounded-[2.5rem] border border-slate-100 shadow-sm h-full flex flex-col">
                        <p className="text-[11px] font-black text-blue-700 uppercase tracking-[0.25em] mb-6 flex items-center gap-3">
                           <Clock size={16} className="text-blue-600" /> Select Plan
                        </p>
                        <div className="grid grid-cols-1 gap-3 flex-grow">
                          {[
                            { id: '7', label: '7 Days' },
                            { id: '15', label: '15 Days' },
                            { id: '30', label: '1 Month' }
                          ].map(opt => (
                            <button 
                              key={opt.id}
                              onClick={() => setGrammarlyPlan(opt.id as any)}
                              className={`w-full py-6 rounded-2xl text-[14px] font-black transition-all border flex items-center justify-between px-8 ${getGrammarlyPlanStyle(opt.id)}`}
                            >
                              <span>{opt.label}</span>
                              {grammarlyPlan === opt.id && <CheckCircle2 size={18} />}
                            </button>
                          ))}
                        </div>
                     </div>
                  </div>
                )}

                {isChatGpt && (
                  <div className="w-full lg:w-80 shrink-0">
                     <div className="p-6 bg-white rounded-[2.5rem] border border-slate-100 shadow-sm h-full flex flex-col">
                        <p className="text-[11px] font-black text-indigo-700 uppercase tracking-[0.25em] mb-6 flex items-center gap-3">
                           <Zap size={16} className="text-indigo-600" /> Select Plan
                        </p>
                        <div className="grid grid-cols-1 gap-3 flex-grow">
                          {[
                            { id: 'shared', label: '1 Month Subscription' },
                            { id: 'personal', label: '1 Month Personal' }
                          ].map(opt => (
                            <button 
                              key={opt.id}
                              onClick={() => setChatgptVariant(opt.id as any)}
                              className={`w-full py-6 rounded-2xl text-[12px] font-black transition-all border flex items-center justify-between px-6 ${getChatgptOptionStyle(opt.id)}`}
                            >
                              <span className="text-left leading-tight text-[14px]">{opt.label}</span>
                              {chatgptVariant === opt.id && <CheckCircle2 size={18} />}
                            </button>
                          ))}
                        </div>
                     </div>
                  </div>
                )}

                {isCapCut && (
                  <div className="w-full lg:w-80 shrink-0">
                     <div className="p-6 bg-white rounded-[2.5rem] border border-slate-100 shadow-sm h-full flex flex-col">
                        <p className="text-[11px] font-black text-slate-900 uppercase tracking-[0.25em] mb-6 flex items-center gap-3">
                           <Workflow size={16} className="text-emerald-600" /> Select Service
                        </p>
                        <div className="grid grid-cols-1 gap-3 flex-grow">
                          {[
                            { id: '1m', label: ' 1 Month Subscription ' },
                            { id: 'lifetime', label: ' Lifetime PC Method ' }
                          ].map(opt => (
                            <button 
                              key={opt.id}
                              onClick={() => setCapcutVariant(opt.id as any)}
                              className={`w-full py-6 rounded-2xl text-[12px] font-black transition-all border flex items-center justify-between px-6 ${getCapcutOptionStyle(opt.id)}`}
                            >
                              <span className="text-left leading-tight text-[14px]">{opt.label}</span>
                              {capcutVariant === opt.id && <CheckCircle2 size={18} />}
                            </button>
                          ))}
                        </div>
                     </div>
                  </div>
                )}

                {isCanva && (
                  <div className="w-full lg:w-80 shrink-0">
                     <div className="p-6 bg-white rounded-[2.5rem] border border-slate-100 shadow-sm h-full flex flex-col">
                        <p className="text-[11px] font-black text-black uppercase tracking-[0.25em] mb-6 flex items-center gap-3">
                           <Clock size={16} className="text-blue-600" /> Select Month (Validity)
                        </p>
                        <div className="grid grid-cols-1 gap-4 flex-grow">
                          {[
                            { id: '1m', label: '1 Month' },
                            { id: '1y', label: '1 Year' },
                            { id: '2y', label: '2 Year' },
                            { id: '3y', label: '3 Year' }
                          ].map(opt => (
                            <button 
                              key={opt.id}
                              onClick={() => setCanvaVariant(opt.id as any)}
                              className={`w-full py-6 rounded-2xl text-[14px] font-black transition-all border flex items-center justify-between px-8 ${getCanvaOptionStyle(opt.id)}`}
                            >
                              <span>{opt.label}</span>
                              {canvaVariant === opt.id && <CheckCircle2 size={18} />}
                            </button>
                          ))}
                        </div>
                     </div>
                  </div>
                )}
              </div>

              <div className="p-6 sm:p-10 bg-white border-t border-slate-100 flex flex-row items-center justify-center gap-4 sm:gap-6 shrink-0">
                <button 
                  onClick={() => setSelectedProduct(null)}
                  className="px-6 sm:px-12 py-5 bg-red-600 text-white rounded-[1.5rem] font-black text-[12px] uppercase tracking-[0.25em] hover:bg-red-700 transition-all active:scale-95 shadow-lg shadow-red-100 shrink-0"
                >
                  Cancel
                </button>
                <button 
                  onClick={(e) => { handleAddToCart(selectedProduct, e as any); setSelectedProduct(null); }}
                  className="w-fit px-8 sm:px-12 py-5 bg-blue-600 text-white rounded-[1.5rem] font-black text-[13px] uppercase tracking-[0.25em] hover:bg-blue-700 shadow-2xl shadow-blue-100 transition-all active:scale-95 flex items-center justify-center gap-4 shrink-0"
                >
                  <ShoppingCart size={22} /> Add to Cart
                </button>
              </div>
            </div>
          </div>
        )}

        {notification && (
          <div className="fixed bottom-10 left-1/2 -translate-x-1/2 z-[210] animate-in fade-in slide-in-from-bottom-4 duration-300">
            <div className="bg-slate-900 text-white px-8 py-4 rounded-full shadow-2xl flex items-center gap-4 border border-slate-800 cursor-pointer" onClick={onOpenCart}>
              <CheckCircle2 size={20} className="text-green-500" />
              <p className="font-bold text-[11px] uppercase tracking-widest">{notification}</p>
              <ArrowRight size={14} className="ml-2" />
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default ProductListModal;
