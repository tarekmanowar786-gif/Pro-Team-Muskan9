
import React, { useEffect, useRef, useState } from 'react';

const WelcomeGreeting: React.FC = () => {
  const [hasInteracted, setHasInteracted] = useState(false);
  const audioRef = useRef<HTMLAudioElement | null>(null);

  // Link to a high-quality "Assalamu Alaikum" voice clip
  const GREETING_URL = "https://www.soundjay.com/misc/sounds/bell-ringing-05.mp3"; // Fallback, we'll use a TTS engine or a dedicated link if possible.
  // For a "beautiful Arabic voice," we can use the Web Speech API as a more reliable fallback for "beautiful" since it uses high-quality OS voices.
  
  useEffect(() => {
    const handleInteraction = () => {
      if (!hasInteracted) {
        setHasInteracted(true);
        playBeautifulGreeting();
        // Remove listeners once played
        window.removeEventListener('click', handleInteraction);
        window.removeEventListener('scroll', handleInteraction);
        window.removeEventListener('touchstart', handleInteraction);
      }
    };

    const playBeautifulGreeting = () => {
      if ('speechSynthesis' in window) {
        const msg = new SpeechSynthesisUtterance();
        msg.text = "السَّلَامُ عَلَيْكُمْ"; // Assalamu Alaikum in Arabic
        msg.lang = 'ar-SA';
        msg.rate = 0.8; // Slightly slower for beauty
        msg.pitch = 1.1; 
        window.speechSynthesis.speak(msg);
      }
    };

    window.addEventListener('click', handleInteraction);
    window.addEventListener('scroll', handleInteraction);
    window.addEventListener('touchstart', handleInteraction);

    return () => {
      window.removeEventListener('click', handleInteraction);
      window.removeEventListener('scroll', handleInteraction);
      window.removeEventListener('touchstart', handleInteraction);
    };
  }, [hasInteracted]);

  return null; // Component does not render any UI
};

export default WelcomeGreeting;
