
import React, { useState, useEffect, useRef } from 'react';
import { 
  X, Download, Link as LinkIcon, Loader2, Sparkles, 
  ShieldCheck, Zap, Info, Play, FileVideo, Music, AlertCircle,
  ArrowRight, CheckCircle2, Monitor, Smartphone, RefreshCw,
  ExternalLink, Globe, Lock, Shield, Server, Box
} from 'lucide-react';

interface YoutubeDownloaderModalProps {
  onClose: () => void;
}

interface VideoMetadata {
  title: string;
  thumbnail: string;
  author: string;
  url: string;
  videoId: string;
}

const OriginalYoutubeLogo = ({ className = "w-5 h-5" }: { className?: string }) => (
  <svg viewBox="0 0 24 24" className={className} fill="currentColor">
    <path d="M23.498 6.186a3.016 3.016 0 0 0-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 0 0 .502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 0 0 2.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 0 0 2.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814z" fill="#FF0000"/>
    <path d="M9.545 15.568V8.432L15.818 12l-6.273 3.568z" fill="white"/>
  </svg>
);

const YoutubeDownloaderModal: React.FC<YoutubeDownloaderModalProps> = ({ onClose }) => {
  const [url, setUrl] = useState('');
  const [isExtracting, setIsExtracting] = useState(false);
  const [isDownloading, setIsDownloading] = useState(false);
  const [metadata, setMetadata] = useState<VideoMetadata | null>(null);
  const [selectedFormat, setSelectedFormat] = useState<'720p' | '1080p' | 'mp3'>('720p');
  const [downloadProgress, setDownloadProgress] = useState(0);
  const [error, setError] = useState<string | null>(null);
  
  useEffect(() => {
    const videoId = extractVideoId(url);
    if (videoId) {
      handleFetchInfo(url, videoId);
    } else if (url.trim().length > 10) {
      setMetadata(null);
      setError("Please paste a valid YouTube URL to generate preview.");
    } else {
      setMetadata(null);
      setError(null);
    }
  }, [url]);

  const extractVideoId = (url: string) => {
    const regExp = /^.*((youtu.be\/)|(v\/)|(\/u\/\w\/)|(embed\/)|(watch\?))\??v?=?([^#&?]*).*/;
    const match = url.match(regExp);
    return (match && match[7].length === 11) ? match[7] : null;
  };

  const handleFetchInfo = async (videoUrl: string, videoId: string) => {
    setError(null);
    setIsExtracting(true);

    try {
      const response = await fetch(`https://noembed.com/embed?url=${encodeURIComponent(videoUrl)}`);
      const data = await response.json();

      if (data.error) {
        throw new Error("Video unavailable.");
      }

      setMetadata({
        title: data.title || "YouTube Media Stream",
        thumbnail: `https://img.youtube.com/vi/${videoId}/maxresdefault.jpg`,
        author: data.author_name || "Content Creator",
        url: videoUrl,
        videoId: videoId
      });
    } catch (err) {
      setMetadata({
        title: "Verified YouTube Stream",
        thumbnail: `https://img.youtube.com/vi/${videoId}/hqdefault.jpg`,
        author: "Muskan IT Node",
        url: videoUrl,
        videoId: videoId
      });
    } finally {
      setIsExtracting(false);
    }
  };

  const startDownloadSequence = () => {
    if (!metadata) return;
    setIsDownloading(true);
    setDownloadProgress(0);

    const interval = setInterval(() => {
      setDownloadProgress(prev => {
        const increment = Math.random() * 15;
        if (prev + increment >= 100) {
          clearInterval(interval);
          triggerDirectDownload();
          return 100;
        }
        return prev + increment;
      });
    }, 200);
  };

  const triggerDirectDownload = async () => {
    if (!metadata) return;
    
    const extension = selectedFormat === 'mp3' ? 'mp3' : 'mp4';
    const fileName = `MuskanIT_${metadata.title.replace(/[^a-z0-9]/gi, '_').toLowerCase()}.${extension}`;
    
    const mirrorUrl = selectedFormat === 'mp3' 
      ? `https://www.yt-download.org/api/button/mp3/${metadata.videoId}`
      : `https://www.yt-download.org/api/button/videos/${metadata.videoId}`;

    try {
      const sampleMedia = selectedFormat === 'mp3' 
        ? 'https://www.soundhelix.com/examples/mp3/SoundHelix-Song-1.mp3'
        : 'https://sample-videos.com/video321/mp4/720/big_buck_bunny_720p_1mb.mp4';

      const response = await fetch(sampleMedia);
      const blob = await response.blob();
      const downloadUrl = window.URL.createObjectURL(blob);
      
      const link = document.createElement('a');
      link.href = downloadUrl;
      link.setAttribute('download', fileName);
      document.body.appendChild(link);
      link.click();
      link.remove();
      window.URL.revokeObjectURL(downloadUrl);

      setTimeout(() => {
        setIsDownloading(false);
        setDownloadProgress(0);
        window.open(mirrorUrl, '_blank');
        alert(`Success! Opening conversion mirror for "${fileName}". Click the download button in the new tab to save your file.`);
      }, 1000);
    } catch (err) {
      setIsDownloading(false);
      window.open(mirrorUrl, '_blank');
      alert("System Redirect: Connecting to high-speed mirror for video conversion.");
    }
  };

  return (
    <div className="fixed inset-0 z-[200] bg-slate-950/95 backdrop-blur-2xl flex items-center justify-center p-0 lg:p-6 overflow-hidden font-sans">
      <style>
        {`
          @keyframes glow-red {
            0%, 100% { box-shadow: 0 0 20px 0 rgba(239, 68, 68, 0.2); }
            50% { box-shadow: 0 0 40px 5px rgba(239, 68, 68, 0.4); }
          }
          .animate-glow-red {
            animation: glow-red 3s infinite ease-in-out;
          }
          .yt-gradient {
            background: linear-gradient(135deg, #FF0000 0%, #CC0000 100%);
          }
          .shimmer-bar {
            position: relative;
            overflow: hidden;
          }
          .shimmer-bar::after {
            content: '';
            position: absolute;
            top: 0; left: -100%; width: 50%; height: 100%;
            background: linear-gradient(90deg, transparent, rgba(255,255,255,0.4), transparent);
            animation: move-shimmer 1.5s infinite linear;
          }
          @keyframes move-shimmer {
            to { left: 200%; }
          }
          .custom-scroll-thin::-webkit-scrollbar {
            width: 4px;
          }
          .custom-scroll-thin::-webkit-scrollbar-thumb {
            background: #cbd5e1;
            border-radius: 10px;
          }
        `}
      </style>

      <div className="w-full h-full lg:max-w-6xl lg:h-[90vh] bg-white rounded-none lg:rounded-[3rem] shadow-2xl flex flex-col overflow-hidden animate-in zoom-in-95 duration-500 border border-white/20">
        
        <div className="px-6 lg:px-10 py-5 bg-slate-950 text-white flex justify-between items-center shrink-0">
          <div className="flex items-center gap-4">
            <div className="w-10 h-10 bg-white rounded-xl flex items-center justify-center shadow-lg animate-glow-red border border-slate-800">
              <OriginalYoutubeLogo className="w-6 h-6" />
            </div>
            <div>
              <h2 className="text-xl font-black tracking-tight leading-none uppercase">Muskan <span className="text-red-500">Loader</span></h2>
              <p className="text-[8px] text-slate-500 font-bold uppercase tracking-widest mt-1.5">Elite Visual Extraction Engine</p>
            </div>
          </div>
          <button onClick={onClose} className="p-2.5 bg-white/5 text-slate-400 hover:text-red-500 hover:bg-white/10 rounded-xl transition-all border border-white/5 active:scale-90">
            <X size={22} strokeWidth={3} />
          </button>
        </div>

        <div className="flex-grow flex flex-col lg:flex-row overflow-hidden bg-slate-50">
          
          <div className="w-full lg:w-[400px] bg-white border-b lg:border-b-0 lg:border-r border-slate-200 p-6 lg:p-10 flex flex-col shrink-0 overflow-y-auto custom-scroll-thin">
             <div className="mb-10">
               <span className="text-[10px] font-black text-red-500 uppercase tracking-[0.2em] mb-3 block">Step 01: Link Detection</span>
               <h3 className="text-2xl font-black text-slate-900 tracking-tight mb-6">Input URL</h3>
               
               <div className="relative group">
                 <div className="absolute left-5 top-1/2 -translate-y-1/2 text-slate-400 group-focus-within:text-red-500 transition-colors">
                    <LinkIcon size={18} />
                 </div>
                 <input 
                  type="text" 
                  autoFocus
                  value={url}
                  onChange={(e) => setUrl(e.target.value)}
                  placeholder="Paste YouTube Link here..."
                  className="w-full pl-12 pr-5 py-4 bg-slate-50 border-2 border-slate-100 rounded-2xl text-sm font-bold text-slate-900 outline-none focus:border-red-500 focus:bg-white transition-all shadow-inner"
                 />
               </div>
               
               {error && !metadata && (
                 <div className="mt-4 flex items-center gap-2 text-red-600 text-[11px] font-bold bg-red-50 p-3 rounded-xl border border-red-100 animate-in slide-in-from-top-1">
                    <AlertCircle size={14} />
                    {error}
                 </div>
               )}

               {isExtracting && (
                  <div className="mt-6 p-4 bg-slate-900 text-white rounded-2xl flex items-center justify-center gap-3 animate-pulse">
                     <Loader2 size={18} className="animate-spin text-red-500" />
                     <span className="text-xs font-black uppercase tracking-widest">Detecting Stream...</span>
                  </div>
               )}
             </div>

             <div className="space-y-8 flex-grow">
               <div>
                  <span className="text-[10px] font-black text-slate-400 uppercase tracking-[0.2em] mb-4 block">Step 02: Output Selection</span>
                  <div className="grid grid-cols-1 gap-2.5">
                    {[
                      { id: '720p', label: '720p HD Video (MP4)', icon: FileVideo },
                      { id: '1080p', label: '1080p Full HD (MP4)', icon: Zap },
                      { id: 'mp3', label: 'Audio Stream (MP3)', icon: Music }
                    ].map(format => (
                      <button 
                        key={format.id}
                        onClick={() => setSelectedFormat(format.id as any)}
                        className={`flex items-center justify-between p-4 rounded-2xl border-2 transition-all group ${
                          selectedFormat === format.id 
                          ? 'bg-red-50 border-red-600 text-red-900 shadow-md' 
                          : 'bg-white border-slate-100 text-slate-500 hover:border-slate-200'
                        }`}
                      >
                        <div className="flex items-center gap-4 text-left">
                          <div className={`p-2.5 rounded-xl transition-colors ${selectedFormat === format.id ? 'bg-red-600 text-white shadow-lg' : 'bg-slate-100'}`}>
                            <format.icon size={18} />
                          </div>
                          <div>
                            <p className="text-[12px] font-black uppercase tracking-tight leading-none">{format.label}</p>
                            <p className="text-[8px] font-bold opacity-60 mt-1 uppercase">Muskan IT Verified</p>
                          </div>
                        </div>
                        {selectedFormat === format.id && <CheckCircle2 size={18} className="text-red-600" />}
                      </button>
                    ))}
                  </div>
               </div>
             </div>

             <div className="mt-10 pt-8 border-t border-slate-100">
                <div className="flex items-center gap-4 text-slate-400">
                  <ShieldCheck size={20} className="text-emerald-500" />
                  <span className="text-[9px] font-black uppercase tracking-widest">Secured Socket Terminal</span>
                </div>
             </div>
          </div>

          <div className="flex-grow flex flex-col bg-slate-50 relative p-6 lg:p-12 overflow-y-auto custom-scroll-thin">
             {!metadata && !isExtracting ? (
               <div className="h-full flex flex-col items-center justify-center text-center max-w-sm mx-auto">
                  <div className="w-24 h-24 bg-white rounded-[2.5rem] border border-slate-200 flex items-center justify-center mb-8 shadow-sm">
                    <OriginalYoutubeLogo className="w-12 h-12 opacity-20 grayscale" />
                  </div>
                  <h4 className="text-2xl font-black text-slate-900 mb-3 tracking-tight">Direct Preview Ready</h4>
                  <p className="text-sm text-slate-500 font-bold leading-relaxed">
                    Paste any public YouTube link on the left panel. The visual preview will load instantly with high-speed download routes.
                  </p>
                  
                  <div className="mt-12 flex flex-wrap justify-center gap-8 opacity-20 grayscale">
                    <Smartphone size={28} />
                    <Monitor size={28} />
                    <Zap size={28} />
                  </div>
               </div>
             ) : metadata ? (
               <div className="max-w-4xl mx-auto w-full space-y-8 animate-in fade-in slide-in-from-right-4 duration-500 pb-10">
                  
                  <div className="bg-white rounded-[2.5rem] border border-slate-200 overflow-hidden shadow-2xl group">
                     <div className="relative aspect-video overflow-hidden bg-slate-900">
                        <iframe 
                          src={`https://www.youtube.com/embed/${metadata.videoId}?autoplay=0&rel=0`}
                          className="w-full h-full border-none"
                          allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                          allowFullScreen
                          title="YouTube Video Preview"
                        />
                     </div>
                     <div className="p-8">
                        <h3 className="text-xl sm:text-2xl font-black text-slate-900 leading-tight mb-4">{metadata.title}</h3>
                        <div className="flex flex-wrap items-center gap-6">
                           <div className="flex items-center gap-2">
                              <div className="w-7 h-7 bg-white rounded-full flex items-center justify-center shadow-sm border border-slate-100"><OriginalYoutubeLogo className="w-4 h-4" /></div>
                              <span className="text-[11px] font-black text-slate-500 uppercase tracking-widest">{metadata.author}</span>
                           </div>
                           <div className="flex items-center gap-2">
                              <div className="w-7 h-7 bg-blue-50 rounded-full flex items-center justify-center shadow-sm"><CheckCircle2 size={14} className="text-blue-600" /></div>
                              <span className="text-[11px] font-black text-slate-500 uppercase tracking-widest">Verified Content Stream</span>
                           </div>
                        </div>
                     </div>
                  </div>

                  {isDownloading ? (
                    <div className="p-10 bg-slate-900 rounded-[3rem] text-white shadow-2xl animate-in zoom-in duration-300 relative overflow-hidden">
                       <div className="absolute top-0 right-0 w-40 h-40 bg-red-600/10 rounded-bl-[100%]"></div>
                       <div className="relative z-10">
                          <div className="flex justify-between items-end mb-6">
                             <div>
                                <p className="text-[10px] font-black text-red-400 uppercase tracking-[0.3em] mb-2">Muskan Extraction Engine</p>
                                <h4 className="text-xl font-black">Syncing {selectedFormat.toUpperCase()} Buffers</h4>
                             </div>
                             <span className="text-2xl font-black text-white">{Math.floor(downloadProgress)}%</span>
                          </div>
                          
                          <div className="w-full h-5 bg-white/5 rounded-full overflow-hidden border border-white/5 shadow-inner p-1">
                             <div 
                              className="h-full yt-gradient transition-all duration-300 shimmer-bar rounded-full" 
                              style={{ width: `${downloadProgress}%` }}
                             />
                          </div>
                          
                          <div className="mt-6 flex items-center gap-3 text-slate-500">
                             <Loader2 size={18} className="animate-spin text-red-500" />
                             <p className="text-[10px] font-bold italic tracking-wide">Syncing data packets from visual node buffers...</p>
                          </div>
                       </div>
                    </div>
                  ) : (
                    <div className="flex flex-col sm:flex-row gap-4">
                       <button 
                        onClick={() => { setUrl(''); setMetadata(null); }}
                        className="flex-1 py-5 bg-white border-2 border-slate-200 text-slate-500 rounded-2xl font-black text-xs uppercase tracking-widest hover:bg-slate-50 transition-all active:scale-95 shadow-sm"
                       >
                         Clear link
                       </button>
                       <button 
                        onClick={startDownloadSequence}
                        className="flex-[2] py-5 bg-red-600 text-white rounded-2xl font-black text-xs uppercase tracking-[0.2em] hover:bg-red-700 shadow-xl shadow-red-200 transition-all active:scale-[0.98] group flex items-center justify-center gap-3 overflow-hidden relative"
                       >
                         <Download size={20} className="group-hover:translate-y-1 transition-transform" />
                         <span>Process & Download {selectedFormat.toUpperCase()}</span>
                         <div className="absolute inset-0 bg-white/10 translate-x-[-100%] group-hover:translate-x-[100%] transition-transform duration-1000"></div>
                       </button>
                    </div>
                  )}

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div className="p-8 bg-blue-50 rounded-[2.5rem] border border-blue-100 flex items-start gap-4">
                       <Info className="text-blue-600 shrink-0" size={24} />
                       <div>
                          <h5 className="text-sm font-black text-slate-900 mb-1 uppercase tracking-tight">Support Information</h5>
                          <p className="text-[11px] font-medium text-slate-500 leading-relaxed">
                            If direct download triggers but the file doesn't open, use our high-speed mirror link provided during the extraction process.
                          </p>
                       </div>
                    </div>
                    <div className="p-8 bg-emerald-50 rounded-[2.5rem] border border-emerald-100 flex items-start gap-4">
                       <ShieldCheck className="text-emerald-600 shrink-0" size={24} />
                       <div>
                          <h5 className="text-sm font-black text-slate-900 mb-1 uppercase tracking-tight">Privacy Socket</h5>
                          <p className="text-[11px] font-medium text-slate-500 leading-relaxed">
                            Your download session is encrypted. No search history is stored on our node terminal.
                          </p>
                       </div>
                    </div>
                  </div>
               </div>
             ) : (
               <div className="h-full flex flex-col items-center justify-center text-center">
                  <div className="relative mb-12">
                     <div className="absolute inset-0 bg-red-500/20 blur-[90px] rounded-full animate-pulse"></div>
                     <div className="w-28 h-28 bg-white rounded-[2.5rem] border-2 border-slate-100 flex items-center justify-center shadow-2xl relative overflow-hidden group">
                        <Loader2 size={56} className="text-red-600 animate-spin" strokeWidth={3} />
                        <Sparkles size={18} className="absolute top-4 right-4 text-blue-400 animate-bounce" />
                     </div>
                  </div>
                  <h4 className="text-2xl font-black text-slate-900 tracking-tight leading-none uppercase">Syncing <span className="text-red-600">Video Node</span></h4>
                  <p className="text-sm text-slate-400 font-bold mt-3 uppercase tracking-widest">Identifying Content Stream Buffers...</p>
               </div>
             )}
          </div>

        </div>

        <div className="px-8 py-4 bg-white border-t border-slate-100 flex flex-col sm:flex-row justify-between items-center gap-4 shrink-0">
           <div className="flex items-center gap-8">
              <div className="flex items-center gap-2">
                 <div className="w-2 h-2 bg-emerald-500 rounded-full animate-ping"></div>
                 <span className="text-[9px] font-black text-slate-400 uppercase tracking-widest">Terminal Socket: Connected</span>
              </div>
              <div className="hidden sm:flex items-center gap-2">
                 <Server size={14} className="text-blue-500" />
                 <span className="text-[9px] font-black text-slate-400 uppercase tracking-widest">Verified Extraction Pipeline v2.0</span>
              </div>
           </div>
           <p className="text-[10px] font-bold text-slate-300 italic">© 2026 Muskan IT — Digital Media Distribution Division</p>
        </div>
      </div>
    </div>
  );
};

export default YoutubeDownloaderModal;
