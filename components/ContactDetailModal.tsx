
import React, { useState } from 'react';
import { X, MessageCircle, Mail, Phone, MapPin, Send, MessageSquare } from 'lucide-react';
import { WHATSAPP_LINK, WHATSAPP_NUMBER } from '../constants';

interface ContactDetailModalProps {
  onClose: () => void;
}

const ContactDetailModal: React.FC<ContactDetailModalProps> = ({ onClose }) => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: 'Product Inquiry',
    message: ''
  });

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleFormSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const waMessage = `*New Inquiry from Muskan IT Website Form*\n\n` +
      `*Name:* ${formData.name}\n` +
      `*Email:* ${formData.email}\n` +
      `*Subject:* ${formData.subject}\n` +
      `*Message:* ${formData.message}`;
    const encodedMessage = encodeURIComponent(waMessage);
    const whatsappUrl = `https://wa.me/${WHATSAPP_NUMBER.replace('+', '')}?text=${encodedMessage}`;
    window.open(whatsappUrl, '_blank');
  };

  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center bg-white animate-in slide-in-from-bottom-full duration-500 overflow-y-auto">
      <div className="min-h-screen w-full flex flex-col">
        {/* Compact Navigation Bar */}
        <div className="sticky top-0 z-20 bg-white/70 backdrop-blur-md px-4 sm:px-8 py-3 flex justify-between items-center border-b border-gray-100/50">
          <div className="flex items-center">
            <div className="w-7 h-7 bg-blue-600 rounded-lg flex items-center justify-center mr-2 shadow-sm">
              <MessageSquare size={14} className="text-white" />
            </div>
            <span className="font-black text-slate-900 tracking-tight text-sm">Contact Muskan IT</span>
          </div>
          <button onClick={onClose} className="p-2 hover:bg-red-50 text-red-700 rounded-lg transition-colors">
            <X size={20} className="text-red-700" />
          </button>
        </div>

        <div className="flex-grow">
          {/* Header Section */}
          <div className="bg-slate-50 pt-12 sm:pt-20 border-b border-slate-100 text-center">
             <div className="max-w-3xl mx-auto px-6 mb-12">
               <span className="text-[10px] font-black text-blue-600 uppercase tracking-[0.3em] mb-3 block">Get Support</span>
               <h1 className="text-3xl sm:text-5xl font-black text-slate-900 mb-8 tracking-tight">Let's <span className="text-blue-600">Connect</span></h1>
             </div>
             
             {/* Deep Green Full Width Banner */}
             <div className="w-full bg-[#006400] py-6 sm:py-8 shadow-inner border-y border-green-900">
                <div className="max-w-4xl mx-auto px-6">
                  <p className="text-white text-base sm:text-xl font-black leading-relaxed tracking-wide uppercase">
                    Reach out for service quotes or technical product assistance.
                  </p>
                </div>
             </div>
          </div>

          <div className="max-w-7xl mx-auto px-4 sm:px-6 py-10 sm:py-20">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-10">
              
              <div className="lg:col-span-5 space-y-4">
                 <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-1 gap-3">
                   <div className="p-6 bg-white rounded-2xl border border-slate-100 shadow-sm flex flex-col justify-center">
                      <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest mb-1.5">WhatsApp Official</p>
                      <p className="font-black text-slate-900 text-lg">{WHATSAPP_NUMBER}</p>
                   </div>
                   <div className="p-6 bg-white rounded-2xl border border-slate-100 shadow-sm flex flex-col justify-center">
                      <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest mb-1.5">Support Email</p>
                      <p className="font-black text-slate-900 text-lg">muskanit@outlook.com</p>
                   </div>
                 </div>
                 
                 <div className="p-8 bg-blue-50 rounded-[2.5rem] border border-blue-100">
                    <p className="text-[10px] font-black text-blue-600 uppercase tracking-widest mb-4">Location Hub</p>
                    <p className="font-bold text-slate-700 leading-relaxed text-sm">
                      Our experts are based in Dhaka, Bangladesh, providing services globally to scaling entrepreneurs.
                    </p>
                 </div>
              </div>

              <div className="lg:col-span-7">
                <div className="bg-white p-6 sm:p-12 rounded-[3rem] border border-slate-100 shadow-2xl shadow-slate-100 relative overflow-hidden group">
                   <div className="absolute top-0 right-0 w-32 h-32 bg-blue-50 rounded-bl-[100%] pointer-events-none group-hover:scale-110 transition-transform"></div>
                   <h2 className="text-2xl font-black mb-8 relative z-10">Inquiry <span className="text-blue-600">Form</span></h2>
                   <form className="space-y-5 relative z-10" onSubmit={handleFormSubmit}>
                     <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                        <div className="space-y-1.5">
                          <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest ml-1">Full Name</label>
                          <input type="text" name="name" value={formData.name} onChange={handleInputChange} required placeholder="e.g. Sabbir Ahmed" className="w-full px-5 py-4 bg-slate-50 border border-transparent rounded-2xl focus:bg-white focus:border-blue-600 outline-none transition-all font-bold text-sm" />
                        </div>
                        <div className="space-y-1.5">
                          <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest ml-1">Email Address</label>
                          <input type="email" name="email" value={formData.email} onChange={handleInputChange} required placeholder="support@domain.com" className="w-full px-5 py-4 bg-slate-50 border border-transparent rounded-2xl focus:bg-white focus:border-blue-600 outline-none transition-all font-bold text-sm" />
                        </div>
                     </div>
                     <div className="space-y-1.5">
                        <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest ml-1">Inquiry Subject</label>
                        <select name="subject" value={formData.subject} onChange={handleInputChange} className="w-full px-5 py-4 bg-slate-50 border border-transparent rounded-2xl focus:bg-white focus:border-blue-600 outline-none transition-all font-bold text-sm appearance-none">
                            <option>Product Inquiry</option>
                            <option>Marketing Quote</option>
                            <option>Technical Support</option>
                            <option>Other</option>
                        </select>
                     </div>
                     <div className="space-y-1.5">
                        <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest ml-1">Detailed Message</label>
                        <textarea name="message" value={formData.message} onChange={handleInputChange} required rows={5} placeholder="How can our experts help you today?" className="w-full px-5 py-4 bg-slate-50 border border-transparent rounded-2xl focus:bg-white focus:border-blue-600 outline-none transition-all font-bold text-sm resize-none"></textarea>
                     </div>
                     <button type="submit" className="w-full py-5 bg-slate-900 text-white rounded-[1.5rem] font-black shadow-xl flex items-center justify-center gap-3 hover:bg-blue-600 transition-all active:scale-[0.98] text-[11px] uppercase tracking-[0.2em]">
                        <Send size={18} /> Submit Order Request
                     </button>
                   </form>
                </div>
              </div>

            </div>
          </div>
        </div>

        <div className="bg-slate-950 py-10 px-6 text-center text-white mt-auto">
          <p className="text-slate-500 font-bold text-[10px] uppercase tracking-[0.3em]">© {new Date().getFullYear()} Muskan IT Support Centre Dhaka. All Rights Reserved.</p>
        </div>
      </div>
    </div>
  );
};

export default ContactDetailModal;
