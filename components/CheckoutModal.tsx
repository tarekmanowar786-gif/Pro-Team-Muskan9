import React, { useState, useEffect } from 'react';
// Added Info to the lucide-react imports to resolve "Cannot find name 'Info'" error
import { X, Trash2, CreditCard, Smartphone, Building, Send, ChevronRight, ShoppingCart, Sparkles, Plus, Minus, Ticket, CheckCircle2, AlertCircle, ArrowRight, Lock, Copy, Check, PartyPopper, Info, AlertOctagon } from 'lucide-react';
import { CartItem, Product } from '../types';
import { BANGLADESH_BANKS, WHATSAPP_NUMBER } from '../constants';

interface CheckoutModalProps {
  cart: CartItem[];
  onClose: () => void;
  removeFromCart: (id: number) => void;
  onClearCart: () => void;
  isCouponUsedExternally?: boolean;
}

type PaymentMethod = 'bkash' | 'nagad' | 'rocket' | 'bank';

const CheckoutModal: React.FC<CheckoutModalProps> = ({ cart: initialCart, onClose, removeFromCart, onClearCart, isCouponUsedExternally = false }) => {
  const [step, setStep] = useState<1 | 2>(1);
  const [paymentMethod, setPaymentMethod] = useState<PaymentMethod | null>(null);
  const [localCart, setLocalCart] = useState<CartItem[]>(initialCart);
  const [coupon, setCoupon] = useState('');
  const [appliedDiscount, setAppliedDiscount] = useState(0); // Percentage
  const [couponError, setCouponError] = useState<string | null>(null);
  const [copied, setCopied] = useState(false);
  const [showThankYou, setShowThankYou] = useState(false);

  useEffect(() => {
    setLocalCart(initialCart);
  }, [initialCart]);

  const updateQuantity = (id: number, delta: number) => {
    setLocalCart(prev => prev.map(item => {
      if (item.id === id) {
        const newQty = Math.max(1, item.quantity + delta);
        return { ...item, quantity: newQty };
      }
      return item;
    }));
  };

  const handleRemove = (id: number) => {
    setLocalCart(prev => prev.filter(item => item.id !== id));
    removeFromCart(id);
  };

  const subtotal = localCart.reduce((sum, item) => {
    const priceNum = parseInt(item.price.replace(/[৳, ]/g, ''));
    return sum + priceNum * item.quantity;
  }, 0);

  const totalItems = localCart.reduce((sum, item) => sum + item.quantity, 0);
  const uniqueProductsCount = localCart.length;

  const applyCoupon = () => {
    if (coupon.toUpperCase() === 'NEW') {
      // REQUIRE AT LEAST 3 DIFFERENT (UNIQUE) PRODUCTS
      if (uniqueProductsCount >= 3) {
        setAppliedDiscount(10);
        setCouponError(null);
      } else {
        setCouponError('Add at least 3 unique products to use this coupon!');
        setAppliedDiscount(0);
      }
    } else {
      setCouponError('Invalid coupon code.');
      setAppliedDiscount(0);
    }
  };

  const discountAmount = (subtotal * appliedDiscount) / 100;
  const grandTotal = subtotal - discountAmount;

  const [formData, setFormData] = useState({
    name: '',
    bankName: '',
    senderNumber: '',
    transactionId: '',
    amount: grandTotal.toString()
  });

  useEffect(() => {
    setFormData(prev => ({ ...prev, amount: grandTotal.toString() }));
  }, [grandTotal]);

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    
    // LIMIT SENDER MOBILE TO 11 DIGITS
    if (name === 'senderNumber') {
      const numericValue = value.replace(/\D/g, '');
      if (numericValue.length > 11) return;
      setFormData({ ...formData, [name]: numericValue });
      return;
    }

    if (name !== 'amount') {
      setFormData({ ...formData, [name]: value });
    }
  };

  const handleCopy = (text: string) => {
    navigator.clipboard.writeText(text);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const isFormValid = () => {
    if (!paymentMethod) return false;
    if (!formData.name.trim()) return false;
    if (!formData.amount || parseInt(formData.amount) <= 0) return false;

    if (paymentMethod === 'bank') {
      return !!formData.bankName;
    } else {
      return !!formData.senderNumber.trim() && !!formData.transactionId.trim();
    }
  };

  const handleSubmit = () => {
    const itemsList = localCart.map(item => `${item.name} (x${item.quantity}) - ${item.price}`).join('\n');
    let paymentDetails = '';
    const displayAmount = `৳${parseInt(formData.amount || "0").toLocaleString()}`;
    
    if (paymentMethod === 'bank') {
      paymentDetails = `Payment: Bank Transfer\nBank: ${formData.bankName}\nAmount: ${displayAmount}`;
    } else {
      paymentDetails = `Payment: ${paymentMethod?.toUpperCase()}\nSender: ${formData.senderNumber}\nTrxID: ${formData.transactionId}\nAmount: ${displayAmount}`;
    }

    const message = `*New Order from Muskan IT Website*\n\n` +
      `*Client:* ${formData.name}\n\n` +
      `*Items:* \n${itemsList}\n\n` +
      `*Subtotal:* ৳${subtotal.toLocaleString()}\n` +
      (appliedDiscount > 0 ? `*Discount (${appliedDiscount}%):* -৳${discountAmount.toLocaleString()}\n` : '') +
      `*Total Payable:* ${displayAmount}\n\n` +
      `${paymentDetails}`;

    const encodedMessage = encodeURIComponent(message);
    const whatsappUrl = `https://wa.me/${WHATSAPP_NUMBER.replace('+', '')}?text=${encodedMessage}`;
    
    window.open(whatsappUrl, '_blank');
    setShowThankYou(true);
  };

  const handleFinalize = () => {
    onClearCart();
    onClose();
  };

  const getMethodStyles = (id: PaymentMethod, isActive: boolean) => {
    const base = "flex flex-col items-center justify-center p-3 sm:p-4 border-2 rounded-xl sm:rounded-2xl transition-all duration-300 transform active:scale-95 ";
    if (!isActive) return base + "border-gray-100 bg-white text-slate-500 hover:border-gray-200 hover:text-slate-900";
    
    switch (id) {
      case 'bkash': return base + "bg-[#e2136e] border-[#e2136e] text-white shadow-lg shadow-pink-200";
      case 'nagad': return base + "bg-[#f7941d] border-[#f7941d] text-white shadow-lg shadow-orange-200";
      case 'rocket': return base + "bg-[#8c3494] border-[#8c3494] text-white shadow-lg shadow-purple-200";
      case 'bank': return base + "bg-[#0060ad] border-[#0060ad] text-white shadow-lg shadow-blue-200";
      default: return base;
    }
  };

  if (localCart.length === 0 && !showThankYou) {
    return (
      <div className="fixed inset-0 z-[250] flex items-center justify-center p-4 bg-black/50 backdrop-blur-sm">
        <div className="bg-white w-full max-md rounded-[2.5rem] p-8 text-center shadow-2xl animate-in zoom-in duration-200">
          <div className="w-20 h-20 bg-gray-50 rounded-full flex items-center justify-center mx-auto mb-6 text-gray-300">
            <ShoppingCart size={40} />
          </div>
          <h2 className="text-2xl font-bold text-gray-900 mb-2">Your cart is empty</h2>
          <p className="text-gray-500 mb-8">Add some products to see them here.</p>
          <button onClick={onClose} className="w-full py-4 bg-blue-600 text-white rounded-2xl font-bold hover:bg-blue-700 transition-all">
            Continue Shopping
          </button>
        </div>
      </div>
    );
  }

  return (
    <div 
      className="fixed inset-0 z-[250] flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm"
      onClick={(e) => { if (e.target === e.currentTarget) e.stopPropagation(); }}
    >
      <div 
        className="bg-white w-full max-w-4xl max-h-[95vh] rounded-[3rem] shadow-2xl flex flex-col overflow-hidden animate-in fade-in slide-in-from-bottom-4 duration-500 border border-white/20"
        onClick={(e) => e.stopPropagation()}
      >
        
        {/* Compact Header */}
        {!showThankYou && (
          <div className="px-6 sm:px-8 py-3.5 border-b border-gray-100/50 flex justify-between items-center bg-white/80 backdrop-blur-md sticky top-0 z-10">
            <div className="flex items-center gap-3">
              <div className={`w-8 h-8 rounded-lg flex items-center justify-center shadow-sm transition-colors ${step === 1 ? 'bg-blue-600' : 'bg-green-600'}`}>
                <ShoppingCart size={16} className="text-white" />
              </div>
              <div>
                <h2 className="text-sm sm:text-lg font-black text-slate-900 leading-none">
                  {step === 1 ? 'Checkout' : 'Payment'}
                </h2>
                <p className="text-[9px] font-black text-slate-400 uppercase tracking-widest mt-1">
                  Phase {step}/2
                </p>
              </div>
            </div>
            <button onClick={onClose} className="p-2 bg-red-50 text-red-700 hover:bg-red-100 rounded-lg transition-all border border-red-100/20">
              <X size={20} className="text-red-700" />
            </button>
          </div>
        )}

        {/* Content */}
        {!showThankYou ? (
          <div className="flex-grow overflow-y-auto bg-slate-50/20 p-4 sm:p-8">
            {step === 1 ? (
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
                {/* Product List */}
                <div className="lg:col-span-7 space-y-4">
                  <div className="flex items-center justify-between px-2">
                     <h3 className="text-[10px] font-black text-slate-400 uppercase tracking-[0.2em]">Items in Cart</h3>
                     <span className="text-[9px] bg-blue-100 text-blue-600 px-2.5 py-1 rounded-full font-black uppercase tracking-widest">{uniqueProductsCount} Unique Products</span>
                  </div>
                  {localCart.map((item) => (
                    <div key={item.id} className="flex items-center gap-3 sm:gap-4 p-3 sm:p-4 bg-white rounded-2xl sm:rounded-[2rem] border border-slate-100 shadow-sm group hover:border-blue-200 transition-all">
                      <img src={item.image} alt={item.name} className="w-12 h-12 sm:w-16 sm:h-16 rounded-xl sm:rounded-2xl object-cover shadow-sm group-hover:scale-105 transition-transform" />
                      <div className="flex-grow min-w-0">
                        <h4 className="font-bold text-slate-900 truncate text-[13px] sm:text-sm">{item.name}</h4>
                        <p className="text-blue-600 font-black text-[11px] sm:text-xs mt-0.5">{item.price}</p>
                        
                        {/* Quantity Controls */}
                        <div className="flex items-center gap-4 mt-2">
                           <div className="flex items-center bg-slate-50 rounded-lg p-0.5 border border-slate-100">
                              <button onClick={() => updateQuantity(item.id, -1)} className="w-6 h-6 flex items-center justify-center bg-white text-slate-500 rounded-md shadow-sm border border-slate-100"><Minus size={10} strokeWidth={3} /></button>
                              <span className="w-6 text-center font-black text-slate-900 text-xs">{item.quantity}</span>
                              <button onClick={() => updateQuantity(item.id, 1)} className="w-6 h-6 flex items-center justify-center bg-white text-slate-500 rounded-md shadow-sm border border-slate-100"><Plus size={10} strokeWidth={3} /></button>
                           </div>
                        </div>
                      </div>
                      <button 
                        onClick={() => handleRemove(item.id)} 
                        className="p-3 bg-red-50 text-red-700 hover:bg-red-600 hover:text-white rounded-xl transition-all active:scale-95 border border-red-100 shadow-sm"
                        title="Remove from cart"
                      >
                        <Trash2 size={18} />
                      </button>
                    </div>
                  ))}
                </div>

                {/* Bill Summary */}
                <div className="lg:col-span-5 space-y-5 lg:sticky lg:top-4">
                  <div className="p-5 sm:p-6 bg-white rounded-[2rem] border border-slate-100 shadow-sm relative overflow-hidden group">
                     <h4 className="text-[10px] font-black text-slate-900 uppercase tracking-[0.2em] mb-3 flex items-center gap-2">
                        <Ticket size={14} className="text-blue-600" />
                        Promo Code
                     </h4>
                     
                     {isCouponUsedExternally ? (
                       <div className="p-4 bg-red-50 border-2 border-dashed border-red-200 rounded-2xl flex flex-col items-center justify-center animate-pulse">
                         <div className="flex items-center gap-2 text-red-600 mb-1">
                            <AlertOctagon size={14} />
                            <span className="text-[11px] font-black tracking-tight">
                              Already used in detail page
                            </span>
                         </div>
                         <span className="text-[8px] font-bold text-red-400 uppercase tracking-widest">Discount previously applied</span>
                       </div>
                     ) : (
                       <div className="relative flex items-center p-1 bg-slate-50 border-2 border-dashed border-slate-200 rounded-xl group-hover:border-blue-300 transition-all">
                        <input type="text" value={coupon} onChange={(e) => setCoupon(e.target.value)} placeholder="use your Code" className="flex-grow bg-transparent px-3 py-1.5 outline-none font-black text-xs text-slate-950 placeholder:text-slate-400" />
                        <button onClick={applyCoupon} className="px-4 py-2 bg-slate-900 text-white rounded-lg font-black text-[9px] uppercase tracking-widest hover:bg-blue-600 transition-all">Apply</button>
                       </div>
                     )}
                     
                     {couponError && <p className="mt-2 text-red-500 text-[8px] font-black flex items-center gap-1"><AlertCircle size={8} /> {couponError}</p>}
                  </div>

                  <div className="p-6 sm:p-8 bg-slate-900 rounded-[2.5rem] text-white shadow-xl relative overflow-hidden">
                     <div className="relative z-10 space-y-2">
                        <div className="flex justify-between items-center text-white font-bold text-[11px] uppercase tracking-widest opacity-90">
                          <span>Subtotal</span>
                          <span>৳{subtotal.toLocaleString()}</span>
                        </div>
                        {appliedDiscount > 0 && (
                          <div className="flex justify-between items-center text-green-400 font-bold text-[11px]">
                            <span>Discount ({appliedDiscount}%)</span>
                            <span>-৳{discountAmount.toLocaleString()}</span>
                          </div>
                        )}
                        <div className="pt-4 mt-2 border-t border-white/5 flex justify-between items-end">
                          <div className="space-y-1">
                            <p className="text-[8px] font-black uppercase tracking-[0.3em] text-blue-400/80">Net Payable</p>
                            <p className="text-3xl font-black tracking-tight">৳{grandTotal.toLocaleString()}</p>
                          </div>
                          <button onClick={() => setStep(2)} className="flex items-center gap-2 px-6 py-3 bg-yellow-400 text-slate-900 rounded-xl font-black text-[11px] uppercase tracking-widest hover:bg-green-500 hover:text-white transition-all shadow-lg active:scale-95 group">
                            Next <ArrowRight size={14} className="group-hover:translate-x-1 transition-transform" />
                          </button>
                        </div>
                     </div>
                  </div>
                </div>
              </div>
            ) : (
              <div className="max-w-lg mx-auto space-y-6 animate-in slide-in-from-right-8 duration-500">
                <div className="space-y-3">
                  <label className="block text-[11px] font-black text-slate-950 uppercase tracking-[0.3em] ml-2">Select Method</label>
                  <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
                    {[
                      { id: 'bkash', label: 'bKash', icon: Smartphone },
                      { id: 'nagad', label: 'Nagad', icon: Smartphone },
                      { id: 'rocket', label: 'Rocket', icon: Smartphone },
                      { id: 'bank', label: 'Bank', icon: Building },
                    ].map((method) => (
                      <button key={method.id} onClick={() => setPaymentMethod(method.id as PaymentMethod)} className={getMethodStyles(method.id as PaymentMethod, paymentMethod === method.id)}>
                        <method.icon size={20} className="mb-1" />
                        <span className="font-black text-[9px] uppercase tracking-widest">{method.label}</span>
                      </button>
                    ))}
                  </div>
                </div>

                {paymentMethod && (
                  <div className="p-6 bg-white border-2 border-blue-50 rounded-[2rem] shadow-lg animate-in slide-in-from-top-4 duration-500 group relative">
                    <div className="space-y-3">
                      {paymentMethod === 'bank' ? (
                        <div className="text-slate-900 font-bold text-[13px] leading-relaxed">
                          নিচের ব্যাংক একাউন্টে NPSB ট্রান্সফার ( ইনস্ট্যান্ট ট্রান্সফার ) করুন |
                          <div className="mt-3 p-4 bg-slate-50 rounded-2xl border border-slate-100">
                            <p className="text-blue-600 font-black text-sm mb-2">::: 🔥Dutch-Bangla Bank ::🔥</p>
                            <div className="space-y-1 text-xs font-black">
                              <p className="text-slate-500 uppercase text-[9px]">Account Name</p>
                              <p className="mb-2">MUSKAN IT</p>
                              <p className="text-slate-500 uppercase text-[9px]">A/C No</p>
                              <p className="text-base text-blue-600 tracking-wider">2581100372049</p>
                              <p className="text-slate-500 uppercase text-[9px] mt-2">Branch</p>
                              <p>Mohammadpur North, Dhaka</p>
                            </div>
                          </div>
                        </div>
                      ) : (
                        <p className="text-slate-900 font-bold text-[13px] leading-relaxed">
                          সেন্ড মানি করুন:
                          <br />
                          <span className="text-blue-600 font-black text-base tracking-tight select-all">
                            01400933707
                          </span>
                        </p>
                      )}
                      
                      <button 
                        onClick={() => handleCopy(paymentMethod === 'bank' ? '2581100372049' : '01400933707')}
                        className="absolute top-4 right-4 p-2 bg-slate-50 text-slate-400 hover:text-blue-600 hover:bg-blue-50 rounded-lg border border-slate-100 transition-all flex items-center gap-1.5"
                      >
                        {copied ? <Check size={14} className="text-green-500" /> : <Copy size={14} />}
                        <span className="text-[9px] font-black uppercase tracking-widest">{copied ? 'Copied' : 'Copy'}</span>
                      </button>
                    </div>
                  </div>
                )}

                <div className="space-y-4">
                  {paymentMethod && (
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <div className="space-y-1">
                        <label className="block text-[9px] font-black text-slate-950 uppercase tracking-widest ml-1">Sender Name</label>
                        <input name="name" value={formData.name} onChange={handleInputChange} className="w-full px-4 py-3 bg-white border border-slate-200 rounded-xl focus:border-blue-600 outline-none transition-all font-black text-slate-950 text-xs" placeholder="Sender Full Name" />
                      </div>
                      <div className="space-y-1 relative">
                        <label className="block text-[9px] font-black text-slate-950 uppercase tracking-widest ml-1">Amount</label>
                        <input type="number" name="amount" value={formData.amount} readOnly className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-xl outline-none font-black text-blue-600 text-xs cursor-not-allowed" />
                      </div>
                    </div>
                  )}

                  {paymentMethod === 'bank' && (
                    <div className="space-y-1">
                      <label className="block text-[9px] font-black text-slate-950 uppercase tracking-widest ml-1">Your Bank</label>
                      <select name="bankName" value={formData.bankName} onChange={handleInputChange} className="w-full px-4 py-3 bg-white border border-slate-200 rounded-xl focus:border-blue-600 outline-none transition-all font-black text-slate-950 text-xs appearance-none">
                        <option value="">Select Bank...</option>
                        {BANGLADESH_BANKS.map((bank) => (
                          <option key={bank} value={bank}>{bank}</option>
                        ))}
                      </select>
                    </div>
                  )}

                  {(paymentMethod && paymentMethod !== 'bank') && (
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <div className="space-y-1">
                        <label className="block text-[9px] font-black text-slate-950 uppercase tracking-widest ml-1">Sender Mobile (11 Digits)</label>
                        <input 
                          name="senderNumber" 
                          value={formData.senderNumber} 
                          onChange={handleInputChange} 
                          className="w-full px-4 py-3 bg-white border border-slate-200 rounded-xl focus:border-blue-600 outline-none transition-all font-black text-slate-950 text-xs" 
                          placeholder="017XXXXXXXX"
                          type="text"
                        />
                      </div>
                      <div className="space-y-1">
                        <label className="block text-[9px] font-black text-slate-950 uppercase tracking-widest ml-1">TrxID</label>
                        <input name="transactionId" value={formData.transactionId} onChange={handleInputChange} className="w-full px-4 py-3 bg-white border border-slate-200 rounded-xl focus:border-blue-600 outline-none transition-all font-black uppercase text-slate-950 text-xs" placeholder="ID" />
                      </div>
                    </div>
                  )}
                </div>

                <div className="flex gap-3 pt-4">
                  <button onClick={() => setStep(1)} className="flex-1 py-3 bg-slate-950 text-white rounded-xl font-black text-[9px] uppercase tracking-widest hover:bg-blue-600 transition-all">Back</button>
                  <button
                    disabled={!isFormValid()}
                    onClick={handleSubmit}
                    className="flex-[2] flex items-center justify-center gap-3 py-4 bg-yellow-400 text-slate-900 rounded-xl font-black text-[11px] uppercase tracking-widest hover:bg-green-500 hover:text-white transition-all active:scale-95 shadow-xl shadow-yellow-100/50 disabled:opacity-50 disabled:bg-slate-200"
                  >
                    <Send size={16} /> Place Order on WhatsApp
                  </button>
                </div>
              </div>
            )}
          </div>
        ) : (
          /* FULL SCREEN THANK YOU POPUP */
          <div className="flex-grow flex flex-col items-center justify-center p-8 sm:p-12 text-center bg-white animate-in fade-in zoom-in duration-500 overflow-y-auto">
            <div className="w-24 h-24 bg-green-100 text-green-600 rounded-full flex items-center justify-center mb-8 animate-bounce">
              <CheckCircle2 size={48} />
            </div>
            
            <div className="flex items-center gap-2 mb-4 bg-blue-50 px-4 py-1 rounded-full text-blue-600 font-black text-[10px] uppercase tracking-widest">
              <PartyPopper size={14} />
              Order Placed Successfully
            </div>
            
            <h2 className="text-3xl sm:text-5xl font-black text-slate-900 mb-6 tracking-tight leading-tight">
              ধন্যবাদ! (Thank You)
            </h2>
            
            <p className="text-slate-500 text-sm sm:text-lg max-w-xl mx-auto leading-relaxed mb-10 font-medium">
              আপনার অর্ডারটি সফলভাবে প্রক্রিয়া করা হয়েছে। দয়া করে হোয়াটসঅ্যাপে আমাদের পাঠানো অটোমেটেড মেসেজটি পাঠিয়ে দিন। আমাদের টিম শীঘ্রই আপনার পেমেন্ট যাচাই করে সার্ভিসটি এক্টিভেট করে দিবে।
            </p>
            
            <div className="w-full max-w-md p-6 bg-slate-50 border border-slate-100 rounded-[2rem] mb-10 text-left">
               <div className="flex items-center gap-3 mb-4">
                  <div className="w-8 h-8 bg-blue-600 rounded-lg flex items-center justify-center text-white">
                    <Info size={16} />
                  </div>
                  <p className="text-xs font-black text-slate-900 uppercase tracking-widest">Next Steps</p>
               </div>
               <ul className="space-y-3">
                  <li className="flex gap-3 text-xs font-medium text-slate-600">
                    <Check className="text-green-500 shrink-0" size={16} />
                    <span>হোয়াটসঅ্যাপের নতুন ট্যাবে গিয়ে "Send" বাটনে ক্লিক করুন।</span>
                  </li>
                  <li className="flex gap-3 text-xs font-medium text-slate-600">
                    <Check className="text-green-500 shrink-0" size={16} />
                    <span>আমাদের সাপোর্ট এজেন্ট আপনার ট্রানজেকশন আইডি চেক করবেন।</span>
                  </li>
                  <li className="flex gap-3 text-xs font-medium text-slate-600">
                    <Check className="text-green-500 shrink-0" size={16} />
                    <span>সব ঠিক থাকলে ১০-১৫ মিনিটের মধ্যে কনফার্মেশন পাবেন।</span>
                  </li>
               </ul>
            </div>
            
            <button 
              onClick={handleFinalize}
              className="w-full max-w-sm py-5 bg-slate-900 text-white rounded-[1.5rem] font-black text-xs uppercase tracking-[0.2em] hover:bg-blue-600 shadow-2xl transition-all active:scale-95 group flex items-center justify-center gap-3"
            >
              Return to Home
              <ArrowRight size={18} className="group-hover:translate-x-1 transition-transform" />
            </button>
          </div>
        )}
      </div>
    </div>
  );
};

export default CheckoutModal;