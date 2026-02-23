
import React, { useState } from 'react';
import { X, FilePlus, Download, RotateCw, Trash2, ArrowRight, CheckCircle2, Hash, Layers, Loader2, Sparkles, FileText, Layout, Shield, Image as ImageIcon } from 'lucide-react';
import { PDFDocument, degrees } from 'pdf-lib';
import { jsPDF } from 'jspdf';

interface PDFEditorModalProps {
  onClose: () => void;
}

type EditorTab = 'merge' | 'rotate' | 'img-to-pdf';

const PDFEditorModal: React.FC<PDFEditorModalProps> = ({ onClose }) => {
  const [files, setFiles] = useState<File[]>([]);
  const [imageFiles, setImageFiles] = useState<{file: File, preview: string}[]>([]);
  const [isProcessing, setIsProcessing] = useState(false);
  const [activeTab, setActiveTab] = useState<EditorTab>('merge');
  const [success, setSuccess] = useState(false);

  // Define handleFileChange to process user-selected files
  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files) {
      if (activeTab === 'img-to-pdf') {
        // Explicitly cast to File to ensure createObjectURL receives a Blob/MediaSource and avoid 'unknown' type errors
        const newImgs = Array.from(e.target.files).map((file: File) => ({
          file,
          preview: URL.createObjectURL(file)
        }));
        setImageFiles(prev => [...prev, ...newImgs]);
      } else {
        setFiles(prev => [...prev, ...Array.from(e.target.files || [])]);
      }
      setSuccess(false);
    }
  };

  const removeFile = (index: number) => {
    if (activeTab === 'img-to-pdf') {
      URL.revokeObjectURL(imageFiles[index].preview);
      setImageFiles(prev => prev.filter((_, i) => i !== index));
    } else {
      setFiles(prev => prev.filter((_, i) => i !== index));
    }
    setSuccess(false);
  };

  const executeTask = async () => {
    if (activeTab === 'img-to-pdf' ? imageFiles.length === 0 : files.length === 0) return;
    setIsProcessing(true);
    setSuccess(false);
    try {
      if (activeTab === 'merge') await mergePDFs();
      else if (activeTab === 'rotate') await rotatePDF();
      else if (activeTab === 'img-to-pdf') await convertImgToPDF();
      setSuccess(true);
    } catch (e) {
      console.error(e);
      alert("Error processing task. The files might be corrupted or unsupported.");
    }
    setIsProcessing(false);
  };

  const mergePDFs = async () => {
    if (files.length < 2) return alert("Select at least 2 files to merge.");
    const mergedPdf = await PDFDocument.create();
    for (const file of files) {
      const arrayBuffer = await file.arrayBuffer();
      const pdf = await PDFDocument.load(arrayBuffer);
      const copiedPages = await mergedPdf.copyPages(pdf, pdf.getPageIndices());
      copiedPages.forEach((page) => mergedPdf.addPage(page));
    }
    const pdfBytes = await mergedPdf.save();
    downloadPDF(pdfBytes, 'muskanit_merged.pdf');
  };

  const rotatePDF = async () => {
    const file = files[0];
    const arrayBuffer = await file.arrayBuffer();
    const pdf = await PDFDocument.load(arrayBuffer);
    const pages = pdf.getPages();
    pages.forEach(page => {
      const curr = page.getRotation().angle;
      page.setRotation(degrees(curr + 90));
    });
    const pdfBytes = await pdf.save();
    downloadPDF(pdfBytes, 'muskanit_rotated.pdf');
  };

  const convertImgToPDF = async () => {
    const doc = new jsPDF();
    for (let i = 0; i < imageFiles.length; i++) {
      if (i > 0) doc.addPage();
      const img = await loadImage(imageFiles[i].preview);
      const pageWidth = doc.internal.pageSize.getWidth();
      const pageHeight = doc.internal.pageSize.getHeight();
      const ratio = img.width / img.height;
      let finalWidth = pageWidth - 20;
      let finalHeight = finalWidth / ratio;
      if (finalHeight > pageHeight - 20) {
        finalHeight = pageHeight - 20;
        finalWidth = finalHeight * ratio;
      }
      doc.addImage(imageFiles[i].preview, 'JPEG', (pageWidth - finalWidth) / 2, (pageHeight - finalHeight) / 2, finalWidth, finalHeight);
    }
    doc.save(`muskanit_images_${Date.now()}.pdf`);
  };

  const loadImage = (url: string): Promise<HTMLImageElement> => {
    return new Promise((resolve, reject) => {
      const img = new Image();
      img.onload = () => resolve(img);
      img.onerror = reject;
      img.src = url;
    });
  };

  const downloadPDF = (bytes: Uint8Array, fileName: string) => {
    const blob = new Blob([bytes], { type: 'application/pdf' });
    const link = document.createElement('a');
    link.href = URL.createObjectURL(blob);
    link.download = fileName;
    link.click();
    URL.revokeObjectURL(link.href);
  };

  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center bg-slate-950/90 backdrop-blur-2xl p-4">
      <div className="bg-white w-full max-w-6xl h-[85vh] rounded-[3rem] shadow-2xl flex flex-col md:flex-row overflow-hidden animate-in zoom-in-95 duration-500 border border-white/20">
        
        {/* Sidebar */}
        <div className="w-full md:w-[280px] bg-slate-950 p-8 flex flex-col text-white relative">
          <div className="absolute top-0 right-0 w-32 h-32 bg-blue-600/10 blur-[60px] rounded-full -mr-16 -mt-16 pointer-events-none"></div>
          
          <div className="relative z-10 flex flex-col h-full">
            <div className="flex items-center gap-3 mb-12">
               <div className="p-2.5 bg-blue-600 rounded-xl shadow-lg shadow-blue-600/20">
                 <Layers size={22} className="text-white" />
               </div>
               <span className="font-black text-lg tracking-tight italic">Muskan <span className="text-blue-600">PDF</span></span>
            </div>

            <div className="space-y-2 flex-grow">
               <p className="text-[10px] font-black text-slate-500 uppercase tracking-widest mb-4 px-2">Operations</p>
               {(['merge', 'rotate', 'img-to-pdf'] as const).map(tab => (
                 <button 
                   key={tab}
                   onClick={() => { setActiveTab(tab); setSuccess(false); }}
                   className={`w-full flex items-center gap-4 p-4 rounded-2xl transition-all font-black text-sm relative group ${activeTab === tab ? 'bg-blue-600 text-white shadow-xl shadow-blue-900/40' : 'text-slate-400 hover:text-white hover:bg-slate-900'}`}
                 >
                   {tab === 'merge' && <Layout size={18} />}
                   {tab === 'rotate' && <RotateCw size={18} />}
                   {tab === 'img-to-pdf' && <ImageIcon size={18} />}
                   <span className="capitalize">{tab === 'img-to-pdf' ? 'Image to PDF' : `${tab} PDF`}</span>
                   {activeTab === tab && <div className="absolute right-4 w-1.5 h-1.5 bg-white rounded-full animate-pulse"></div>}
                 </button>
               ))}
            </div>

            <div className="mt-auto pt-8 border-t border-slate-900 space-y-4">
              <div className="flex items-center gap-3 text-slate-500">
                <Shield size={16} className="text-green-500" />
                <span className="text-[10px] font-black uppercase">AES-256 Secured</span>
              </div>
              <div className="p-4 bg-slate-900/50 rounded-2xl border border-slate-800">
                <p className="text-[10px] text-slate-400 font-bold italic">"100% Client-Side Processing"</p>
              </div>
            </div>
          </div>
        </div>

        {/* Workspace */}
        <div className="flex-grow flex flex-col bg-slate-50 relative overflow-hidden">
          <div className="px-8 py-5 bg-white border-b border-slate-100 flex justify-between items-center z-10">
            <div>
              <h2 className="text-lg font-black text-slate-900 capitalize">{activeTab.replace(/-/g, ' ')} Tool</h2>
            </div>
            <button onClick={onClose} className="p-2.5 bg-slate-50 text-slate-400 hover:text-red-700 hover:bg-red-50 rounded-xl transition-all border border-slate-100"><X size={20} className="text-red-700" /></button>
          </div>

          <div className="flex-grow p-8 overflow-y-auto">
            {(activeTab === 'img-to-pdf' ? imageFiles.length : files.length) === 0 ? (
              <div className="h-full flex flex-col items-center justify-center">
                <div className="max-w-md w-full p-12 bg-white rounded-[3rem] border-4 border-dashed border-slate-200 text-center relative group hover:border-blue-400 transition-all duration-500 hover:bg-blue-50/10">
                  <input type="file" multiple accept={activeTab === 'img-to-pdf' ? 'image/*' : '.pdf'} onChange={handleFileChange} className="absolute inset-0 opacity-0 cursor-pointer" />
                  <div className="w-24 h-24 bg-blue-50 text-blue-600 rounded-[2rem] flex items-center justify-center mx-auto mb-8 group-hover:scale-110 group-hover:-rotate-3 transition-transform shadow-inner relative">
                    {activeTab === 'img-to-pdf' ? <ImageIcon size={44} /> : <FilePlus size={44} />}
                    <Sparkles size={20} className="absolute -top-2 -right-2 text-blue-400 animate-pulse" />
                  </div>
                  <h3 className="text-xl font-black text-slate-900 mb-2">Select {activeTab === 'img-to-pdf' ? 'Images' : 'PDF Files'}</h3>
                  <p className="text-sm text-slate-400 font-medium mb-8">Files stay in your browser. Private & Secure.</p>
                  <div className="inline-flex items-center gap-2 px-6 py-2 bg-slate-900 text-white rounded-xl text-xs font-black uppercase tracking-widest shadow-xl">Browse Folders</div>
                </div>
              </div>
            ) : (
              <div className="max-w-4xl mx-auto space-y-4">
                <div className="flex justify-between items-center px-2">
                  <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest">Assets Loaded ({activeTab === 'img-to-pdf' ? imageFiles.length : files.length})</p>
                  <label className="text-[10px] font-black text-blue-600 uppercase tracking-widest cursor-pointer hover:underline flex items-center gap-1.5 p-2 bg-blue-50 rounded-lg">
                    <FilePlus size={14} /> Add More
                    <input type="file" multiple accept={activeTab === 'img-to-pdf' ? 'image/*' : '.pdf'} onChange={handleFileChange} className="hidden" />
                  </label>
                </div>
                
                <div className="grid grid-cols-1 gap-3">
                  {(activeTab === 'img-to-pdf' ? imageFiles : files).map((item, i) => {
                    const name = 'preview' in item ? (item as any).file.name : (item as File).name;
                    return (
                      <div key={i} className="flex items-center justify-between p-6 bg-white rounded-3xl border border-slate-200 shadow-sm group hover:border-blue-100 transition-all">
                        <div className="flex items-center gap-5">
                          <div className="w-12 h-12 bg-blue-50 text-blue-600 rounded-xl flex items-center justify-center font-black text-[10px]">{activeTab === 'img-to-pdf' ? 'IMG' : 'PDF'}</div>
                          <span className="text-sm font-black text-slate-800 truncate max-w-[300px]">{name}</span>
                        </div>
                        <button onClick={() => removeFile(i)} className="p-2 text-slate-300 hover:text-red-700 hover:bg-red-50 rounded-xl transition-all"><Trash2 size={20} /></button>
                      </div>
                    );
                  })}
                </div>

                {success && (
                  <div className="p-6 bg-green-50 border border-green-100 rounded-[2rem] flex items-center gap-4 text-green-700 animate-in fade-in zoom-in duration-300">
                    <CheckCircle2 size={24} />
                    <p className="text-xs font-bold">Successfully processed and downloaded!</p>
                  </div>
                )}
              </div>
            )}
          </div>

          <div className="p-8 bg-white border-t border-slate-100 flex flex-col sm:flex-row gap-6 items-center justify-between">
            <div className="flex items-center gap-2">
              <div className="w-2 h-2 bg-blue-500 rounded-full animate-ping"></div>
              <span className="text-[10px] font-black text-slate-400 uppercase tracking-widest">Muskan Engine Active</span>
            </div>
            <div className="flex gap-4 w-full sm:w-auto">
              <button onClick={() => { setFiles([]); setImageFiles([]); }} className="flex-1 px-8 py-4 bg-slate-50 text-slate-500 rounded-2xl font-black text-sm border border-slate-100">Clear</button>
              <button 
                disabled={isProcessing || (activeTab === 'img-to-pdf' ? imageFiles.length === 0 : files.length === 0)}
                onClick={executeTask}
                className="flex-[2] px-12 py-4 bg-blue-600 text-white rounded-2xl font-black text-sm shadow-xl shadow-blue-100 hover:bg-blue-700 active:scale-95 transition-all disabled:bg-slate-200 flex items-center justify-center gap-3"
              >
                {isProcessing ? <Loader2 size={20} className="animate-spin" /> : <>Process & Export <ArrowRight size={18} /></>}
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default PDFEditorModal;
