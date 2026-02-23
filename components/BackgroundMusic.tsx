
import React, { useState, useEffect, useRef } from 'react';
import { Volume2, VolumeX, Music } from 'lucide-react';

const BackgroundMusic: React.FC = () => {
  const [isPlaying, setIsPlaying] = useState(false);
  const audioRef = useRef<HTMLAudioElement | null>(null);

  // High-quality royalty-free Islamic background nasheed/instrumental
  const AUDIO_SRC = "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-1.mp3"; // Placeholder: Replace with your specific Nasheed URL

  useEffect(() => {
    // Attempt to play on first user interaction
    const handleFirstInteraction = () => {
      if (audioRef.current && !isPlaying) {
        audioRef.current.play().then(() => {
          setIsPlaying(true);
        }).catch(err => console.log("Auto-play prevented:", err));
        
        // Remove listeners once playback starts
        window.removeEventListener('click', handleFirstInteraction);
        window.removeEventListener('touchstart', handleFirstInteraction);
        window.removeEventListener('scroll', handleFirstInteraction);
      }
    };

    window.addEventListener('click', handleFirstInteraction);
    window.addEventListener('touchstart', handleFirstInteraction);
    window.addEventListener('scroll', handleFirstInteraction);

    return () => {
      window.removeEventListener('click', handleFirstInteraction);
      window.removeEventListener('touchstart', handleFirstInteraction);
      window.removeEventListener('scroll', handleFirstInteraction);
    };
  }, [isPlaying]);

  const toggleMusic = () => {
    if (audioRef.current) {
      if (isPlaying) {
        audioRef.current.pause();
      } else {
        audioRef.current.play();
      }
      setIsPlaying(!isPlaying);
    }
  };

  return (
    <div className="fixed bottom-24 left-6 z-[60] flex items-center group">
      <audio
        ref={audioRef}
        src={AUDIO_SRC}
        loop
        preload="auto"
      />
      
      <button
        onClick={toggleMusic}
        className={`flex items-center justify-center w-12 h-12 rounded-full shadow-2xl transition-all duration-500 transform hover:scale-110 active:scale-90 border-2 ${
          isPlaying 
            ? 'bg-white border-blue-600 text-blue-600' 
            : 'bg-slate-900 border-slate-800 text-slate-400'
        }`}
        aria-label="Toggle Background Music"
      >
        {isPlaying ? (
          <div className="relative">
            <Volume2 size={20} />
            <span className="absolute -top-1 -right-1 flex h-2 w-2">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-blue-400 opacity-75"></span>
              <span className="relative inline-flex rounded-full h-2 w-2 bg-blue-500"></span>
            </span>
          </div>
        ) : (
          <VolumeX size={20} />
        )}
      </button>

      <div className={`ml-3 px-3 py-1.5 bg-slate-900 text-white text-[9px] font-black uppercase tracking-[0.2em] rounded-lg transition-all duration-300 pointer-events-none shadow-xl ${
        isPlaying ? 'opacity-0 translate-x-[-10px] group-hover:opacity-100 group-hover:translate-x-0' : 'opacity-100'
      }`}>
        {isPlaying ? 'Islamic Ambient On' : 'Enable Audio Experience'}
      </div>
      
      {/* Visual pulse for new visitors */}
      {!isPlaying && (
        <div className="absolute inset-0 rounded-full bg-blue-500/20 animate-ping pointer-events-none -z-10"></div>
      )}
    </div>
  );
};

export default BackgroundMusic;
