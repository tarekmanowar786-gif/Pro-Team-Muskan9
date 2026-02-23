
import React, { useState } from 'react';
import { X, Image as ImageIcon, Download, Trash2, ArrowRight, Settings2, Sparkles, Layout, RotateCw, FileText, CheckCircle2, Loader2 } from 'lucide-react';
import { jsPDF } from 'jspdf';

interface ImageToPDFModalProps {
  onClose: () => void;
}

const ImageToPDFModal: React.FC<ImageToPDFModalProps> = ({ onClose }) => {
  const [images, setImages] = useState<{file: File, preview: string}[]>([]);
  const [isConverting, setIsConverting] = useState(false);
  const [success, setSuccess] = useState(false);
  const [config, setConfig] = useState({
    format: 'a4',
    orientation: 'p' as 'p' | 'l',
    margin: 10
  });

  // Define handleImageUpload to handle incoming image files and generate previews
  const handleImageUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files) {
      // Explicitly cast the callback parameter 'file' to 'File' to resolve type 'unknown' which cannot be passed to createObjectURL
      const newFiles = Array.from(e.target.files).map((file: File) => ({
        file,
        preview: URL.createObjectURL(file)
      }));
      setImages(prev => [...prev, ...newFiles]);
      setSuccess(false);
    }
  };

  const removeImage = (index: number) => {
    const newImages = [...images];
    URL.revokeObjectURL(newImages[index].preview);
    setImages(prev => prev.filter((_, i) => i !== index));
    setSuccess(false);
  };

  const convertToPDF = async () => {
    if (images.length === 0) return;
    setIsConverting(true);
    setSuccess(false);
    
    try {
      const doc = new jsPDF({
        orientation: config.orientation,
        unit: 'mm',
        format: config.format
      });

      const pageWidth = doc.internal.pageSize.getWidth();
      const pageHeight = doc.internal.pageSize.getHeight();

      for (let i = 0; i < images.length; i++) {
        if (i > 0) doc.addPage();
        
        const img = await loadImage(images[i].preview);
        const ratio = img.width / img.height;
        
        let finalWidth = pageWidth - (config.margin * 2);
        let finalHeight = finalWidth / ratio;

        if (finalHeight > pageHeight - (config.margin * 2)) {
          finalHeight = pageHeight - (config.margin * 2);
          finalWidth = finalHeight * ratio;
        }

        // Center the image on the page
        const xOffset = (pageWidth - finalWidth) / 2;
        const yOffset = (pageHeight - finalHeight) / 2;

        doc.addImage(images[i].preview, 'JPEG', xOffset, yOffset, finalWidth, finalHeight);
      }

      doc.save(`muskanit_gallery_${Date.now()}.pdf`);
      setSuccess(true);
    } catch (error) {
      console.error(error);
      alert("Conversion failed. Please check image formats.");
    }
    setIsConverting(false);
  };

  const loadImage = (url: string): Promise<HTMLImageElement> => {
    return new Promise((resolve, reject) => {
      const img = new Image();
      img.onload = () => resolve(img);
      img.onerror = reject;
      img.src = url;
    });
  };

  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center bg-slate-950/90 backdrop-blur-2xl p-4">
      <div className="bg-white w-full max-w-6xl h-[85vh] rounded-[3rem] shadow-2xl flex flex-col md:flex-row overflow-hidden animate-in zoom-in-95 duration-500 border border-white/20">
        
        {/* Sidebar Configuration */}
        <div className="w-full md:w-[280px] bg-slate-900 p-8 flex flex-col text-white relative">
          <div className="absolute bottom-0 left-0 w-32 h-32 bg-orange-600/10 blur-[60px] rounded-full -ml-16 -mb-16 pointer-events-none"></div>
          
          <div className="relative z-10 flex flex-col h-full">
            <div className="flex items-center gap-3 mb-12">
               <div className="p-2.5 bg-orange-500 rounded-xl shadow-lg shadow-orange-500/20">
                 <ImageIcon size={22} className="text-white" />
               </div>
               <span className="font-black text-lg tracking-tight italic">Img to <span className="text-orange-500">PDF</span></span>
            </div>

            <div className="space-y-8 flex-grow">
               <div>
                  <label className="text-[10px] font-black text-slate-500 uppercase tracking-widest mb-4 block px-2 flex items-center gap-2">
                    <Layout size={12} /> Page Orientation
                  </label>
                  <div className="grid grid-cols-2 gap-2">
                    <button 
                      onClick={() => setConfig({...config, orientation: 'p'})}
                      className={`py-3 rounded-xl text-xs font-black transition-all ${config.orientation === 'p' ? 'bg-orange-500 text-white shadow-lg shadow-orange-900/40' : 'bg-slate-800 text-slate-400 hover:text-white'}`}
                    >Portrait</button>
                    <button 
                      onClick={() => setConfig({...config, orientation: 'l'})}
                      className={`py-3 rounded-xl text-xs font-black transition-all ${config.orientation === 'l' ? 'bg-orange-500 text-white shadow-lg shadow-orange-900/40' : 'bg-slate-800 text-slate-400 hover:text-white'}`}
                    >Landscape</button>
                  </div>
               </div>

               <div>
                  <label className="text-[10px] font-black text-slate-500 uppercase tracking-widest mb-4 block px-2 flex items-center gap-2">
                    <Settings2 size={12} /> Output Format
                  </label>
                  <select 
                    value={config.format}
                    onChange={(e) => setConfig({...config, format: e.target.value})}
                    className="w-full px-4 py-3 bg-slate-800 border-none rounded-xl text-xs font-black text-slate-300 outline-none focus:ring-2 focus:ring-orange-500 transition-all appearance-none cursor-pointer"
                  >
                    <option value="a4">A4 (Standard)</option>
                    <option value="letter">Letter (US)</option>
                    <option value="legal">Legal (US)</option>
                    <option value="a3">A3 (Poster)</option>
                  </select>
               </div>
            </div>

            <div className="mt-auto pt-8 border-t border-slate-800">
               <div className="p-4 bg-orange-500/5 rounded-2xl border border-orange-500/20 text-center">
                  <p className="text-[10px] text-orange-400 font-black uppercase tracking-widest">Premium Quality</p>
                  <p className="text-[9px] text-slate-500 mt-1 font-bold">DPI Optimized Conversion</p>
               </div>
            </div>
          </div>
        </div>

        {/* Workspace Area */}
        <div className="flex-grow flex flex-col bg-slate-50 overflow-hidden relative">
          {/* Header */}
          <div className="px-8 py-5 bg-white border-b border-slate-100 flex justify-between items-center z-10">
            <div>
              <h2 className="text-lg font-black text-slate-900">Asset Gallery</h2>
              <p className="text-[10px] text-slate-400 font-black uppercase tracking-widest mt-0.5">Muskan IT Visual Engine</p>
            </div>
            <button onClick={onClose} className="p-2.5 bg-slate-50 text-slate-400 hover:text-red-700 hover:bg-red-50 rounded-xl transition-all border border-slate-100">
              <X size={20} className="text-red-700" />
            </button>
          </div>

          {/* Canvas */}
          <div className="flex-grow p-8 overflow-y-auto">
            {images.length === 0 ? (
              <div className="h-full flex flex-col items-center justify-center">
                <div className="max-w-md w-full p-12 bg-white rounded-[3rem] border-4 border-dashed border-slate-200 text-center relative group hover:border-orange-400 transition-all duration-500 hover:bg-orange-50/10">
                  <input type="file" multiple accept="image/*" onChange={handleImageUpload} className="absolute inset-0 opacity-0 cursor-pointer" />
                  <div className="w-24 h-24 bg-orange-50 text-orange-600 rounded-[2rem] flex items-center justify-center mx-auto mb-8 group-hover:scale-110 group-hover:rotate-6 transition-transform shadow-inner relative">
                    <ImageIcon size={44} />
                    <Sparkles size={20} className="absolute -top-2 -right-2 text-orange-400 animate-pulse" />
                  </div>
                  <h3 className="text-xl font-black text-slate-900 mb-2">Select Your Images</h3>
                  <p className="text-sm text-slate-400 font-medium mb-8">JPG, PNG, or WEBP supported.</p>
                  
                  <div className="inline-flex items-center gap-2 px-6 py-2 bg-slate-900 text-white rounded-xl text-xs font-black uppercase tracking-widest shadow-xl">
                    Import Assets
                  </div>
                </div>
              </div>
            ) : (
              <div className="max-w-5xl mx-auto space-y-8">
                <div className="flex justify-between items-center px-2">
                  <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest">Image Batch ({images.length})</p>
                  <label className="text-[10px] font-black text-orange-600 uppercase tracking-widest cursor-pointer hover:underline flex items-center gap-1.5 p-2 bg-orange-50 rounded-lg">
                    <ImageIcon size={14} /> Add More
                    <input type="file" multiple accept="image/*" onChange={handleImageUpload} className="hidden" />
                  </label>
                </div>

                <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-6">
                  {images.map((img, i) => (
                    <div key={i} className="group relative aspect-square rounded-[2rem] overflow-hidden border border-slate-200 bg-white p-2 shadow-sm hover:shadow-xl transition-all animate-in zoom-in duration-300">
                      <img src={img.preview} alt="Preview" className="w-full h-full object-cover rounded-[1.5rem]" />
                      <div className="absolute inset-2 bg-slate-900/40 opacity-0 group-hover:opacity-100 transition-opacity rounded-[1.5rem] flex items-center justify-center backdrop-blur-[2px]">
                        <button 
                          onClick={() => removeImage(i)} 
                          className="p-3 bg-red-600 text-white rounded-2xl shadow-xl hover:scale-110 active:scale-95 transition-all"
                        >
                          <Trash2 size={20} />
                        </button>
                      </div>
                      <div className="absolute bottom-4 left-4 right-4 text-center">
                         <span className="inline-block px-3 py-1 bg-white/90 backdrop-blur-sm text-[8px] font-black text-slate-900 rounded-full shadow-sm">PAGE {i+1}</span>
                      </div>
                    </div>
                  ))}
                </div>

                {success && (
                  <div className="p-6 bg-green-50 border border-green-100 rounded-[2rem] flex items-center gap-4 text-green-700 animate-in fade-in zoom-in duration-300">
                    <div className="p-3 bg-white rounded-xl shadow-sm"><CheckCircle2 size={24} /></div>
                    <div>
                      <p className="text-sm font-black uppercase tracking-tight">Export Complete</p>
                      <p className="text-xs font-bold opacity-80">Document generated and downloaded safely.</p>
                    </div>
                  </div>
                )}
              </div>
            )}
          </div>

          {/* Bottom Bar */}
          <div className="p-8 bg-white border-t border-slate-100 flex flex-col sm:flex-row gap-8 items-center justify-between">
            <div className="flex items-center gap-6">
               <div className="flex items-center gap-2">
                 <div className="w-2 h-2 bg-orange-500 rounded-full animate-ping"></div>
                 <span className="text-[10px] font-black text-slate-400 uppercase tracking-widest">Optimizing Assets</span>
               </div>
               <div className="hidden sm:flex items-center gap-2 text-slate-300">
                 <FileText size={14} />
                 <span className="text-[10px] font-bold uppercase tracking-widest">Local-Only Processing</span>
               </div>
            </div>

            <div className="flex gap-4 w-full sm:w-auto">
               <button 
                onClick={() => setImages([])}
                className="flex-1 sm:flex-none px-8 py-4 bg-slate-50 text-slate-500 rounded-2xl font-black text-sm hover:bg-slate-100 transition-all border border-slate-100"
               >
                 Discard All
               </button>
               <button 
                disabled={images.length === 0 || isConverting}
                onClick={convertToPDF}
                className="flex-[2] sm:flex-none px-12 py-4 bg-orange-500 text-white rounded-2xl font-black text-sm shadow-xl shadow-orange-200 hover:bg-orange-600 active:scale-95 transition-all disabled:opacity-50 disabled:bg-slate-300 disabled:shadow-none flex items-center justify-center gap-3 relative overflow-hidden group"
               >
                {isConverting ? (
                  <>
                    <Loader2 size={20} className="animate-spin" />
                    Converting...
                  </>
                ) : (
                  <>
                    <span>Convert & Export</span>
                    <Download size={18} className="group-hover:translate-y-0.5 transition-transform" />
                  </>
                )}
                <div className="absolute inset-0 bg-gradient-to-tr from-white/10 to-transparent pointer-events-none"></div>
               </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ImageToPDFModal;
