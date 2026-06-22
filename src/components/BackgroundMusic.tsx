import React, { useState, useRef, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Play, Pause, Volume2, VolumeX, Music } from 'lucide-react';

export default function BackgroundMusic() {
  const audioUrl = "https://bzfdhbhymlrbgrqiwmhi.supabase.co/storage/v1/object/public/Images%20&%20Videos/Back%20on%20the%20Brownstone%20Steps%20(1).mp3";
  const audioRef = useRef<HTMLAudioElement | null>(null);

  const [isPlaying, setIsPlaying] = useState(false);
  const [isMuted, setIsMuted] = useState(false);
  const [volume, setVolume] = useState(0.5);
  const [showVolumeSlider, setShowVolumeSlider] = useState(false);

  // Initialize Audio
  useEffect(() => {
    const audio = new Audio(audioUrl);
    audio.loop = true;
    audio.volume = volume;
    audioRef.current = audio;

    // Handle audio completion or error if any
    audio.addEventListener('error', (e) => {
      console.warn("Audio load/playback issue:", e);
    });

    return () => {
      audio.pause();
      audioRef.current = null;
    };
  }, []);

  // Control Play/Pause
  const togglePlay = () => {
    if (!audioRef.current) return;

    if (isPlaying) {
      audioRef.current.pause();
      setIsPlaying(false);
    } else {
      audioRef.current.play()
        .then(() => {
          setIsPlaying(true);
        })
        .catch((err) => {
          console.warn("Browser prevented autoplay before interaction:", err);
          // Try playing again after a tiny delay
          audioRef.current?.play().then(() => setIsPlaying(true));
        });
    }
  };

  // Control Mute/Unmute
  const toggleMute = () => {
    if (!audioRef.current) return;
    const newMute = !isMuted;
    audioRef.current.muted = newMute;
    setIsMuted(newMute);
  };

  // Handle Volume change
  const handleVolumeChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const newVolume = parseFloat(e.target.value);
    setVolume(newVolume);
    if (audioRef.current) {
      audioRef.current.volume = newVolume;
      audioRef.current.muted = newVolume === 0;
      setIsMuted(newVolume === 0);
    }
  };

  return (
    <div className="fixed bottom-6 right-6 md:right-12 z-45">
      <motion.div 
        initial={{ opacity: 0, y: 15, scale: 0.95 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        transition={{ type: "spring", stiffness: 200, damping: 20 }}
        className="flex items-center gap-3 bg-neutral-900/95 dark:bg-neutral-950/98 border border-white/10 px-4 py-2.5 rounded-full shadow-[0_15px_30px_rgba(0,0,0,0.5)] backdrop-blur-xl max-w-sm"
      >
        {/* Animated Waveform/Equallizer when music is active */}
        <div className="flex items-end gap-0.5 h-6 px-1 cursor-pointer" onClick={togglePlay}>
          {[...Array(6)].map((_, i) => (
            <motion.div
              key={i}
              className="w-[2.5px] bg-[#C48C4A]/90 rounded-t-sm"
              animate={isPlaying ? {
                height: [6, 24, 8, 20, 10, 24][i % 6],
                scaleY: [1, 2.8, 1.2, 2.4, 0.8, 3.0][i % 6],
              } : {
                height: 4,
                scaleY: 1
              }}
              transition={isPlaying ? {
                duration: [0.6, 0.8, 0.7, 0.9, 0.5, 0.85][i % 6],
                repeat: Infinity,
                repeatType: "reverse",
                ease: "easeInOut",
                delay: i * 0.1
              } : { duration: 0.2 }}
            />
          ))}
        </div>

        {/* Track info & play button */}
        <div className="flex flex-col select-none pr-1">
          <span className="text-[9px] font-mono tracking-[0.18em] text-[#C48C4A] font-black uppercase">
            BACKGROUND AUDIO
          </span>
          <span className="text-[10px] text-white/80 font-bold truncate max-w-[120px] tracking-wide">
            Back on the Brownstone Steps
          </span>
        </div>

        {/* Controls Container */}
        <div className="flex items-center gap-1 border-l border-white/15 pl-2">
          {/* Play/Pause Button */}
          <button 
            onClick={togglePlay}
            className="w-8 h-8 rounded-full bg-[#C48C4A]/10 hover:bg-[#C48C4A]/25 border border-[#C48C4A]/30 text-white flex items-center justify-center transition-colors duration-200 cursor-pointer outline-none"
            title={isPlaying ? "Pause Music" : "Play Music"}
          >
            {isPlaying ? (
              <Pause className="w-3.5 h-3.5 fill-white" />
            ) : (
              <Play className="w-3.5 h-3.5 fill-white translate-x-[1px]" />
            )}
          </button>

          {/* Volume Indicator & hover Slider */}
          <div 
            className="relative flex items-center"
            onMouseEnter={() => setShowVolumeSlider(true)}
            onMouseLeave={() => setShowVolumeSlider(false)}
          >
            <button 
              onClick={toggleMute}
              className="w-8 h-8 rounded-full hover:bg-white/5 flex items-center justify-center text-white/70 hover:text-white transition-colors cursor-pointer outline-none"
              title={isMuted ? "Unmute" : "Mute"}
            >
              {isMuted || volume === 0 ? (
                <VolumeX className="w-3.5 h-3.5 text-red-400" />
              ) : (
                <Volume2 className="w-3.5 h-3.5" />
              )}
            </button>

            <AnimatePresence>
              {showVolumeSlider && (
                <motion.div
                  initial={{ opacity: 0, width: 0, marginLeft: 0 }}
                  animate={{ opacity: 1, width: 60, marginLeft: 4 }}
                  exit={{ opacity: 0, width: 0, marginLeft: 0 }}
                  transition={{ duration: 0.15 }}
                  className="overflow-hidden flex items-center h-8"
                >
                  <input 
                    type="range" 
                    min="0" 
                    max="1" 
                    step="0.05" 
                    value={isMuted ? 0 : volume} 
                    onChange={handleVolumeChange}
                    className="w-14 h-1 bg-white/20 rounded-lg appearance-none cursor-pointer accent-[#C48C4A]"
                  />
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </div>
      </motion.div>
    </div>
  );
}
