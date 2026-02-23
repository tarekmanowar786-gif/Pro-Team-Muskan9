
import React, { useState, useEffect } from 'react';
import { X, Eraser, Download, Image as ImageIcon, Sparkles, Loader2, ArrowLeftRight, AlertCircle } from 'lucide-react';
import { removeBackground, Config } from '@imgly/background-removal';

interface BGRemoverModalProps {
  onClose: () => void;
}

const BGRemoverModal: React.FC<BGRemoverModalProps> = ({ onClose }) => {
  const [originalImage, setOriginalImage] = useState<string | null>(null);
  const [resultImage, setResultImage] = useState<string | null>(null);
  const [isProcessing, setIsProcessing] = useState(false);
  const [loadingStep, setLoadingStep] = useState<string>('');
  const [bgType, setBgType] = useState<'transparent' | 'white' | 'blue'>('transparent');

  const handleUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      // Clear previous results to manage memory
      if (originalImage) URL.revokeObjectURL(originalImage);
      if (resultImage) URL.revokeObjectURL(resultImage);
      
      const url = URL.createObjectURL(file);
      setOriginalImage(url);
      setResultImage(null);
      processImage(file);
    }
  };

  const processImage = async (file: File) => {
    setIsProcessing(true);
    setLoadingStep('Initializing AI...');
    
    try {
      /**
       * Configuration:
       * Switching to jsdelivr as it often has better availability and CORS settings
       * for WASM and binary model files in diverse network environments.
       */
      const config: Config = {
        publicPath: 'https://cdn.jsdelivr.net/npm/@imgly/background-removal@1.4.5/dist/',
        model: 'isnet', // 'isnet' is the standard model.
        progress: (step, progress) => {
          const percentage = Math.round(progress * 100);
          const stepName = step.charAt(0).toUpperCase() + step.slice(1);
          setLoadingStep(`${stepName}: ${percentage}%`);
        }
      };

      const blob = await removeBackground(file, config);
      const url = URL.createObjectURL(blob);
      setResultImage(url);
    } catch (e: any) {
      console.error('BG Removal Detailed Error:', e);
      let errorMessage = "AI processing failed.";
      
      // Handle "Failed to fetch" specifically which is a network error
      if (e.message?.toLowerCase().includes('fetch')) {
        errorMessage = "Network Error: Failed to download the AI model. This can happen if your internet is unstable, or if an ad-blocker/VPN is blocking the connection to our AI resource server (jsDelivr).";
      } else if (e.message?.includes('WebAssembly')) {
        errorMessage = "Browser Error: Your browser doesn't support WebAssembly or it is disabled. Please try a modern browser like Chrome or Edge.";
      } else if (e.message?.includes('not found')) {
        errorMessage = "Asset Error: The AI model files could not be located. This might be a temporary CDN issue. Please try again in a few minutes.";
      }
      
      alert(errorMessage);
      setOriginalImage(null);
    } finally {
      setIsProcessing(false);
      setLoadingStep('');
    }
  };

  const downloadResult = () => {
    if (!resultImage) return;
    const link = document.createElement('a');
    link.href = resultImage;
    link.download = `muskanit_bg_removed_${Date.now()}.png`;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  // Cleanup URLs on unmount to prevent memory leaks
  useEffect(() => {
    return () => {
      if (originalImage) URL.revokeObjectURL(originalImage);
      if (resultImage) URL.revokeObjectURL(resultImage);
    };
  }, []);

  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center bg-slate-950/95 backdrop-blur-2xl p-4">
      <div className="bg-white w-full max-w-4xl max-h-[90vh] rounded-[3rem] shadow-2xl flex flex-col overflow-hidden animate-in zoom-in-95 duration-300 border border-white/20">
        <div className="px-8 py-6 bg-blue-600 text-white flex justify-between items-center shadow-lg">
          <div className="flex items-center gap-3">
            <div className="p-2 bg-white/20 rounded-xl">
              <Eraser size={24} />
            </div>
            <h2 className="text-xl font-black tracking-tight">AI Background Remover</h2>
          </div>
          <button onClick={onClose} className="p-2 hover:bg-white/10 rounded-full transition-colors"><X size={24} className="text-red-700" /></button>
        </div>

        <div className="flex-grow overflow-y-auto p-6 sm:p-12 bg-slate-50">
          {!originalImage ? (
            <div className="h-full min-h-[350px] flex flex-col items-center justify-center border-4 border-dashed border-slate-200 rounded-[3rem] bg-white relative group transition-all hover:border-blue-400 hover:bg-blue-50/10 shadow-inner">
              <input type="file" accept="image/*" onChange={handleUpload} className="absolute inset-0 opacity-0 cursor-pointer" />
              <div className="p-10 bg-blue-50 text-blue-600 rounded-full mb-6 group-hover:scale-110 transition-transform shadow-inner">
                <ImageIcon size={64} />
              </div>
              <p className="text-xl font-black text-slate-900">Upload Your Photo</p>
              <p className="text-sm text-slate-400 mt-2 font-medium">Clear subjects work best for AI</p>
              
              <div className="mt-12 flex items-center gap-2 px-6 py-3 bg-slate-100 rounded-full text-[10px] font-black text-slate-500 uppercase tracking-widest shadow-sm">
                <Sparkles size={12} className="text-blue-500" />
                No data is sent to our servers • Secure
              </div>
            </div>
          ) : (
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 h-full">
               <div className="space-y-4">
                  <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest px-1">Source Image</p>
                  <div className="rounded-[2.5rem] overflow-hidden border border-slate-200 bg-white aspect-square shadow-sm flex items-center justify-center p-4">
                    <img src={originalImage} className="max-w-full max-h-full object-contain rounded-xl" />
                  </div>
               </div>
               <div className="space-y-4">
                  <p className="text-[10px] font-black text-blue-600 uppercase tracking-widest flex items-center gap-2 px-1">
                    AI Processing
                    {isProcessing && <Loader2 size={12} className="animate-spin" />}
                  </p>
                  <div className={`rounded-[2.5rem] overflow-hidden border border-slate-200 aspect-square shadow-xl relative transition-all flex items-center justify-center p-4 ${
                    bgType === 'transparent' ? 'bg-[url("https://www.transparenttextures.com/patterns/cubes.png")] bg-slate-200' : 
                    bgType === 'white' ? 'bg-white' : 'bg-blue-600'
                  }`}>
                    {resultImage ? (
                      <img src={resultImage} className="max-w-full max-h-full object-contain animate-in fade-in zoom-in duration-500 drop-shadow-2xl" />
                    ) : (
                      <div className="w-full h-full flex flex-col items-center justify-center text-slate-500 gap-6 px-10 text-center">
                        <div className="relative">
                          <div className="absolute inset-0 bg-blue-400/30 blur-2xl rounded-full animate-pulse"></div>
                          <Loader2 size={64} className="text-blue-600 animate-spin relative" />
                        </div>
                        <div className="relative z-10">
                          <p className="text-xl font-black text-slate-900 tracking-tight">{loadingStep || 'AI is thinking...'}</p>
                          <p className="text-xs text-slate-400 mt-2 font-bold leading-relaxed max-w-[220px] mx-auto">
                            Downloading AI Model (small). Please don't refresh or close this window.
                          </p>
                        </div>
                      </div>
                    )}
                    
                    {resultImage && (
                      <div className="absolute bottom-6 left-1/2 -translate-x-1/2 flex gap-3 p-2.5 bg-white/95 backdrop-blur-xl rounded-2xl shadow-2xl border border-white">
                        {(['transparent', 'white', 'blue'] as const).map(type => (
                          <button 
                            key={type}
                            onClick={() => setBgType(type)}
                            className={`w-10 h-10 rounded-xl border-2 transition-all shadow-sm ${bgType === type ? 'border-blue-600 scale-110 ring-4 ring-blue-100' : 'border-slate-200 hover:scale-105'}`}
                            style={{ 
                              backgroundColor: type === 'transparent' ? '#cbd5e1' : type === 'blue' ? '#2563eb' : '#ffffff',
                              backgroundImage: type === 'transparent' ? 'url("https://www.transparenttextures.com/patterns/cubes.png")' : 'none'
                            }}
                          />
                        ))}
                      </div>
                    )}
                  </div>
               </div>
            </div>
          )}
        </div>

        <div className="p-8 bg-white border-t border-slate-100 flex flex-col sm:flex-row gap-4">
          <button 
            onClick={() => { setOriginalImage(null); setResultImage(null); }}
            className="px-8 py-4 border-2 border-slate-100 text-slate-500 rounded-2xl font-black hover:bg-slate-50 transition-all flex items-center justify-center gap-2"
          >
            <ImageIcon size={20} />
            Try Another
          </button>
          <button 
            disabled={!resultImage || isProcessing}
            onClick={downloadResult}
            className="flex-grow flex items-center justify-center gap-3 py-4 bg-blue-600 text-white rounded-2xl font-black shadow-xl shadow-blue-100 hover:bg-blue-700 active:scale-95 transition-all disabled:opacity-50 disabled:bg-slate-300 disabled:shadow-none"
          >
            <Download size={20} />
            Download Clean Image
          </button>
        </div>
      </div>
    </div>
  );
};

export default BGRemoverModal;
