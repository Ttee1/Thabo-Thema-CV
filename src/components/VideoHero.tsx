/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useRef, useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Play, Pause, Volume2, VolumeX, Eye, HelpCircle, Code, Maximize2, Settings, Compass, RefreshCw } from 'lucide-react';
import { MaskConfig, MaskType, VideoInfo } from '../types';

interface VideoHeroProps {
  config: MaskConfig;
  contrast1: number;
  contrast2: number;
  grayscale1: number;
  grayscale2: number;
  hueShift: number;
  onHoverStateChange: (isHovered: boolean) => void;
  onMouseMove: (coords: { x: number; y: number; pctX: number; pctY: number }) => void;
  titleText: string;
  subtitleText: string;
}

export default function VideoHero(props: VideoHeroProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const video1Ref = useRef<HTMLVideoElement>(null);
  const video2Ref = useRef<HTMLVideoElement>(null);

  const [mousePos, setMousePos] = useState({ x: 0, y: 0, pctX: 50, pctY: 50 });
  const [isHovered, setIsHovered] = useState(false);
  const [isLoading1, setIsLoading1] = useState(true);
  const [isLoading2, setIsLoading2] = useState(true);
  const [isPlaying, setIsPlaying] = useState(true);
  const [isMuted, setIsMuted] = useState(true);
  const [copiedCode, setCopiedCode] = useState(false);
  const [playbackSpeed, setPlaybackSpeed] = useState<number>(1);
  const [activeVideoSource, setActiveVideoSource] = useState<'both' | 'vid1' | 'vid2'>('both');

  // Liquid metaball mouse trail setup
  const mousePosRef = useRef({ x: 0, y: 0 });
  const trailLength = 15;
  const [trail, setTrail] = useState<{ x: number; y: number; r: number }[]>(() => {
    const list = [];
    for (let i = 0; i < trailLength; i++) {
      list.push({ x: 0, y: 0, r: 0 });
    }
    return list;
  });

  // Dynamic satellite droplets that float orbits around the main cursor to create organic liquid blobs breaking off
  const [satellites, setSatellites] = useState<{ x: number; y: number; r: number }[]>([]);

  // Keep trail animated continuously at 60fps moving fluidly towards target mousePos
  useEffect(() => {
    let rId: number;

    const updateTrail = () => {
      const time = performance.now();

      setTrail((prev) => {
        const { size, scaleOnHover } = props.config;
        const scaleFactor = scaleOnHover && isHovered ? 1.25 : 1.0;
        const currentSize = size * scaleFactor;

        const newTrail = [...prev];
        if (newTrail.length === 0) {
          const list = [];
          for (let i = 0; i < trailLength; i++) {
            list.push({ x: mousePosRef.current.x, y: mousePosRef.current.y, r: 0 });
          }
          return list;
        }

        // Beautifully spaced exponential radius attenuation factors for liquid metaball oozing effect
        const radiusFactors = Array.from({ length: trailLength }, (_, i) => {
          return Math.pow(1 - i / trailLength, 1.2);
        });

        // Slowly interpolate lead point (Leader)
        newTrail[0] = {
          x: newTrail[0].x + (mousePosRef.current.x - newTrail[0].x) * 0.28,
          y: newTrail[0].y + (mousePosRef.current.y - newTrail[0].y) * 0.28,
          r: currentSize * radiusFactors[0],
        };

        // Followers interpolate towards preceding points with elastic easing for physical viscous behavior
        for (let i = 1; i < newTrail.length; i++) {
          const delayFactor = 0.22 - (i * 0.005);
          newTrail[i] = {
            x: newTrail[i].x + (newTrail[i - 1].x - newTrail[i].x) * Math.max(0.12, delayFactor),
            y: newTrail[i].y + (newTrail[i - 1].y - newTrail[i].y) * Math.max(0.12, delayFactor),
            r: currentSize * radiusFactors[i] * (1 + 0.08 * Math.sin(time * 0.004 + i)),
          };
        }

        return newTrail;
      });

      // Synchronously animate satellite liquid droplets drifting with a physical hover wobble
      const { size, scaleOnHover } = props.config;
      const scaleFactor = scaleOnHover && isHovered ? 1.25 : 1.0;
      const baseRadius = size * scaleFactor;

      setSatellites([
        // Satellite 1: Medium orbital blob
        {
          x: mousePosRef.current.x + Math.cos(time * 0.002) * (baseRadius * 0.85 + Math.sin(time * 0.003) * 12),
          y: mousePosRef.current.y + Math.sin(time * 0.002) * (baseRadius * 0.85 + Math.cos(time * 0.003) * 12),
          r: baseRadius * 0.38 * (1 + 0.12 * Math.sin(time * 0.005)),
        },
        // Satellite 2: Small fast orbital blob that slips away and re-merges
        {
          x: mousePosRef.current.x + Math.sin(time * 0.0028) * (baseRadius * 1.15 + Math.cos(time * 0.001) * 18),
          y: mousePosRef.current.y + Math.cos(time * 0.0034) * (baseRadius * 1.05 + Math.sin(time * 0.001) * 18),
          r: baseRadius * 0.22 * (1 + 0.18 * Math.cos(time * 0.006)),
        },
        // Satellite 3: Hover fluid droplet
        {
          x: mousePosRef.current.x + Math.cos(time * 0.0012 + 2) * (baseRadius * 0.65),
          y: mousePosRef.current.y + Math.sin(time * 0.0016 + 1) * (baseRadius * 0.65),
          r: baseRadius * 0.28 * (1 + 0.1 * Math.sin(time * 0.003)),
        },
        // Satellite 4: External droplet that trails further behind
        {
          x: mousePosRef.current.x + Math.sin(time * 0.0015 - 1) * (baseRadius * 1.4) + Math.sin(time * 0.005) * 10,
          y: mousePosRef.current.y + Math.cos(time * 0.0018 + 3) * (baseRadius * 1.4) + Math.cos(time * 0.005) * 10,
          r: baseRadius * 0.16 * (1 + 0.25 * Math.sin(time * 0.007)),
        }
      ]);

      rId = requestAnimationFrame(updateTrail);
    };

    rId = requestAnimationFrame(updateTrail);

    return () => {
      cancelAnimationFrame(rId);
    };
  }, [props.config.size, props.config.scaleOnHover, isHovered]);

  // Video assets provided in the prompt
  const video1Url = "https://bzfdhbhymlrbgrqiwmhi.supabase.co/storage/v1/object/public/Images%20&%20Videos/Tbozz%20Banner.mp4";
  const video2Url = "https://bzfdhbhymlrbgrqiwmhi.supabase.co/storage/v1/object/public/Images%20&%20Videos/Man_working_couch_on_fire_202606191834.mp4";

  // Handle speed and play state changes
  useEffect(() => {
    if (video1Ref.current) {
      video1Ref.current.playbackRate = playbackSpeed;
      if (isPlaying) {
        video1Ref.current.play().catch(() => {});
      } else {
        video1Ref.current.pause();
      }
    }
    if (video2Ref.current) {
      video2Ref.current.playbackRate = playbackSpeed;
      if (isPlaying) {
        video2Ref.current.play().catch(() => {});
      } else {
        video2Ref.current.pause();
      }
    }
  }, [playbackSpeed, isPlaying]);

  // Synchronize play state
  const togglePlay = () => {
    setIsPlaying(prev => !prev);
  };

  const toggleMute = () => {
    setIsMuted(prev => !prev);
  };

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!containerRef.current) return;
    const rect = containerRef.current.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    const pctX = Math.max(0, Math.min(100, (x / rect.width) * 100));
    const pctY = Math.max(0, Math.min(100, (y / rect.height) * 100));

    const newCoords = { x, y, pctX, pctY };
    setMousePos(newCoords);
    props.onMouseMove(newCoords);
    
    // Update ref for 60fps gooey simulation
    mousePosRef.current = { x, y };
  };

  const handleMouseEnter = (e: React.MouseEvent<HTMLDivElement>) => {
    setIsHovered(true);
    props.onHoverStateChange(true);

    // Snappoint all trail nodes to immediate cursor coordinates to prevent lag snapping from old positions
    if (containerRef.current) {
      const rect = containerRef.current.getBoundingClientRect();
      const x = e.clientX - rect.left;
      const y = e.clientY - rect.top;
      mousePosRef.current = { x, y };

      const { size, scaleOnHover } = props.config;
      const scaleFactor = scaleOnHover ? 1.25 : 1.0;
      const currentSize = size * scaleFactor;
      const radiusFactors = Array.from({ length: trailLength }, (_, i) => {
        return Math.pow(1 - i / trailLength, 1.2);
      });

      setTrail(prev => prev.map((_, i) => ({
        x,
        y,
        r: currentSize * radiusFactors[i]
      })));
    }
  };

  const handleMouseLeave = () => {
    setIsHovered(false);
    props.onHoverStateChange(false);
  };

  const handleReloadVideos = () => {
    setIsLoading1(true);
    setIsLoading2(true);
    if (video1Ref.current) {
      video1Ref.current.load();
    }
    if (video2Ref.current) {
      video2Ref.current.load();
    }
  };

  // Generate dynamic styles for video layers based on configuration
  const getMaskStyle = (): React.CSSProperties => {
    const { type, size, feather, invert, blendMode, scaleOnHover } = props.config;
    const scaleFactor = scaleOnHover && isHovered ? 1.25 : 1.0;
    const currentSize = size * scaleFactor;

    // Normalizing coordinates for CSS gradients
    const posX = mousePos.x;
    const posY = mousePos.y;

    if (type === 'cursor') {
      return {
        WebkitMaskImage: 'url(#liquid-goo-mask)',
        maskImage: 'url(#liquid-goo-mask)',
        opacity: isHovered ? 1 : 0,
        mixBlendMode: blendMode as any,
        transition: 'opacity 0.4s ease-in-out',
      };
    } else if (type === 'split-h') {
      const splitPct = isHovered ? mousePos.pctX : 50;
      return {
        clipPath: `polygon(0 0, ${splitPct}% 0, ${splitPct}% 100%, 0 100%)`,
        opacity: 1,
        transition: 'clip-path 0.15s cubic-bezier(0.16, 1, 0.3, 1)',
      };
    } else if (type === 'split-v') {
      const splitPct = isHovered ? mousePos.pctY : 50;
      return {
        clipPath: `polygon(0 0, 100% 0, 100% ${splitPct}%, 0 ${splitPct}%)`,
        opacity: 1,
        transition: 'clip-path 0.15s cubic-bezier(0.16, 1, 0.3, 1)',
      };
    } else {
      // Default Smooth Fade mode requested literally. 
      // When hovered, show underneath video 2, fade out video 1.
      return {
        opacity: isHovered ? 1 : 0,
        transition: 'opacity 0.6s cubic-bezier(0.25, 1, 0.5, 1)',
      };
    }
  };

  // Generate CSS string for the interactive code view panel
  const getCSSSnippet = () => {
    const { type, size, feather, invert, blendMode } = props.config;
    if (type === 'cursor') {
      return `.under-video-reveal {
  mask-image: radial-gradient(circle ${size}px at ${Math.round(mousePos.x)}px ${Math.round(mousePos.y)}px, ${invert ? 'transparent 0%' : 'black 0%'}, ${invert ? 'black 100%' : 'transparent 100%'});
  mix-blend-mode: ${blendMode};
  transition: opacity 0.4s ease;
}`;
    } else if (type === 'split-h') {
      return `.under-video-reveal {
  clip-path: polygon(0 0, ${Math.round(mousePos.pctX)}% 0, ${Math.round(mousePos.pctX)}% 100%, 0 100%);
}`;
    } else {
      return `.under-video-reveal {
  opacity: ${isHovered ? '1.0' : '0.0'};
  transition: opacity 0.6s cubic-bezier(0.25, 1, 0.5, 1);
}`;
    }
  };

  const copyCodeToClipboard = () => {
    navigator.clipboard.writeText(getCSSSnippet());
    setCopiedCode(true);
    setTimeout(() => setCopiedCode(false), 2000);
  };

  return (
    <div 
      ref={containerRef}
      id="hero-mask-stage"
      className="group relative w-full h-screen rounded-none overflow-hidden bg-black transition-all duration-700 cursor-crosshair border-none"
      onMouseMove={handleMouseMove}
      onMouseEnter={handleMouseEnter}
      onMouseLeave={handleMouseLeave}
    >
      {/* Floating Dynamic HUD Banner Over Video Stream */}
      <div className="absolute top-24 left-0 right-0 z-35 flex items-center justify-between px-6 md:px-12 py-3 bg-gradient-to-b from-black/20 to-transparent text-[10px] text-white/50 font-mono tracking-widest uppercase pointer-events-none">
        <div className="flex items-center gap-3">
          <div className="w-2.5 h-2.5 bg-white flex items-center justify-center">
            <div className="w-1 h-1 bg-black"></div>
          </div>
          <span>ENGINE STATUS: <strong className="text-white">ACTIVE NATIVE_8K</strong></span>
        </div>
        <div className="flex items-center gap-6">
          <span className="hidden md:inline">TYPE: <strong className="text-white">{props.config.type}</strong></span>
          <span className="hidden md:inline text-white/20">|</span>
          <span>REVEAL STATE: <strong className={isHovered ? "text-orange-500 font-bold" : "text-white/40"}>{isHovered ? "REVEALING" : "STANDBY"}</strong></span>
        </div>
      </div>
        {/* Loading Overlay */}
        {(isLoading1 || isLoading2) && (
          <div className="absolute inset-0 z-50 bg-[#050505] flex flex-col items-center justify-center gap-4">
            <div className="relative">
              <div className="h-12 w-12 border-t-2 border-r-2 border-white animate-spin rounded-none" />
              <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-4 h-4 bg-white" />
            </div>
            <div className="text-center font-mono">
              <p className="text-xs uppercase tracking-[0.4em] text-white">SYNCHRONIZING AUDIO-VISUAL LAYERS</p>
              <p className="text-[10px] text-white/40 mt-2">
                STREAM_A: {isLoading1 ? 'STALLED' : 'ENGAGED'} • STREAM_B: {isLoading2 ? 'STALLED' : 'ENGAGED'}
              </p>
            </div>
          </div>
        )}

        {/* Video Pool Group */}
        <div className="absolute inset-0 w-full h-full pointer-events-none">
          {/* BASE LAYER (Video 1) - Tbozz Banner */}
          <video
            ref={video1Ref}
            src={video1Url}
            className="absolute inset-0 w-full h-full object-cover"
            style={{
              filter: `contrast(${props.contrast1}%) grayscale(${props.grayscale1}%) hue-rotate(${props.hueShift}deg)`,
              transform: isHovered && props.config.type === 'fade' ? 'scale(1.02)' : 'scale(1)',
              transition: 'transform 8s cubic-bezier(0.16, 1, 0.3, 1), filter 0.8s ease',
            }}
            loop
            muted={isMuted}
            playsInline
            autoPlay
            onLoadedData={() => setIsLoading1(false)}
          />

          {/* BACKGROUND SOLID OVERLAY TO KEEP LAYOUT ULTRA-PREMIUM */}
          <div className="absolute inset-0 bg-black/30 pointer-events-none mix-blend-multiply" />

          {/* REVEALED LAYER (Video 2) - Man working on couch on fire */}
          <video
            ref={video2Ref}
            src={video2Url}
            className="absolute inset-0 w-full h-full object-cover"
            style={{
              ...getMaskStyle(),
              filter: `contrast(${props.contrast2}%) grayscale(${props.grayscale2}%) hue-rotate(${props.hueShift}deg)`,
              transform: isHovered ? 'scale(1.01)' : 'scale(1.04)',
              transition: props.config.type === 'cursor' ? 'filter 0.8s ease' : 'transform 8s cubic-bezier(0.16, 1, 0.3, 1), filter 0.8s ease',
            }}
            loop
            muted={isMuted}
            playsInline
            autoPlay
            onLoadedData={() => setIsLoading2(false)}
          />
        </div>

        {/* Cinematic abstract corner marks (Geometric Balance) */}
        <div className="absolute top-6 left-6 w-3 h-3 border-t border-l border-white/30 pointer-events-none z-10" />
        <div className="absolute top-6 right-6 w-3 h-3 border-t border-r border-white/30 pointer-events-none z-10" />
        <div className="absolute bottom-6 left-6 w-3 h-3 border-b border-l border-white/30 pointer-events-none z-10" />
        <div className="absolute bottom-6 right-6 w-3 h-3 border-b border-r border-white/30 pointer-events-none z-10" />

        {/* Static Ambient Dark Blur Borders at top & bottom edge for premium TV cinema looks */}
        <div className="absolute inset-x-0 top-0 h-32 bg-gradient-to-b from-black via-black/40 to-transparent pointer-events-none z-10" />
        <div className="absolute inset-x-0 bottom-0 h-32 bg-gradient-to-t from-black via-black/40 to-transparent pointer-events-none z-10" />

        {/* Floating Geometric scroll indicator / design column (Geometric Balance) */}
        <div className="absolute top-12 left-8 z-20 hidden md:flex flex-col gap-4 items-center pointer-events-none">
          <div className="w-px h-16 bg-white/20"></div>
          <span className="text-[9px] uppercase tracking-[0.3em] text-white/40 font-mono [writing-mode:vertical-lr] rotate-180">
            STRETCH_RATIO_88%
          </span>
        </div>

        {/* Floating Interactive Labels overlay inside Stage */}
        <div className="absolute inset-x-0 bottom-0 p-8 md:px-12 md:py-10 z-20 flex flex-col md:flex-row items-end justify-between gap-6 pointer-events-none">
          <div className="max-w-xl text-left">
            <motion.div 
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8 }}
              className="space-y-3"
            >
              <div className="inline-flex items-center gap-2 px-3 py-1 bg-white/5 border border-white/10 rounded-none backdrop-blur-sm">
                <span className="h-1.5 w-1.5 bg-white" />
                <span className="text-[9px] uppercase tracking-[0.2em] text-white/80 font-mono">CINEMATIC INSTINCT</span>
              </div>
              
              <h1 className="text-3xl md:text-5xl font-sans font-black uppercase tracking-tighter text-white leading-tight drop-shadow-md">
                {props.titleText}
              </h1>
              
              <p className="text-[11px] md:text-xs text-white/70 tracking-wide font-sans leading-relaxed max-w-lg">
                {props.subtitleText}
              </p>
            </motion.div>
          </div>

          <div className="flex items-center gap-4 pointer-events-auto">
            {/* Play/Pause control for matching streams */}
            <button 
              onClick={togglePlay}
              id="hero-play-btn"
              className="w-11 h-11 flex items-center justify-center bg-black/95 hover:bg-white text-white hover:text-black border border-white/20 hover:border-white transition-all duration-300"
              title={isPlaying ? "Pause Streams" : "Start Streams"}
            >
              {isPlaying ? <Pause className="h-4 w-4" /> : <Play className="h-4 w-4 fill-current" />}
            </button>

            {/* Audio Mute/Unmute override */}
            <button 
              onClick={toggleMute}
              id="hero-mute-btn"
              className="w-11 h-11 flex items-center justify-center bg-black/95 hover:bg-white text-white hover:text-black border border-white/20 hover:border-white transition-all duration-300"
              title={isMuted ? "Unmute Sound" : "Mute Sound"}
            >
              {isMuted ? <VolumeX className="h-4 w-4" /> : <Volume2 className="h-4 w-4" />}
            </button>

            {/* Reset Video Buffer Trigger */}
            <button 
              onClick={handleReloadVideos}
              id="hero-refresh-btn"
              className="w-11 h-11 flex items-center justify-center bg-black/95 hover:bg-white text-white hover:text-black border border-white/20 hover:border-white transition-all duration-300"
              title="Resynchronize Streams"
            >
              <RefreshCw className="h-4 w-4" />
            </button>
          </div>
        </div>



        {/* Scanning Split Screen Indicators/Borders (Geometric Balance) */}
        {isHovered && props.config.type === 'split-h' && (
          <div 
            className="absolute top-0 bottom-0 w-px bg-white pointer-events-none z-30 opacity-80"
            style={{ left: `${mousePos.pctX}%` }}
          />
        )}

        {isHovered && props.config.type === 'split-v' && (
          <div 
            className="absolute left-0 right-0 h-px bg-white pointer-events-none z-30 opacity-80"
            style={{ top: `${mousePos.pctY}%` }}
          />
        )}

        {/* Inline vector SVG elements forming the hardware-accelerated liquid metaball mask */}
        <svg className="absolute inset-0 w-full h-full pointer-events-none z-10" style={{ pointerEvents: 'none' }}>
          <defs>
            {/* The Gooey filter matrix converts soft-blurs into highly solid, organic liquid interfaces */}
            <filter id="liquid-goo">
              <feGaussianBlur in="SourceGraphic" stdDeviation="24" result="blur" />
              <feColorMatrix in="blur" mode="matrix" values="1 0 0 0 0  0 1 0 0 0  0 0 1 0 0  0 0 0 50 -24" result="goo" />
            </filter>
            <mask id="liquid-goo-mask">
              {/* Backplate determines positive/negative space based on inversion controller */}
              <rect width="100%" height="100%" fill={props.config.invert ? "white" : "black"} />
              <g filter="url(#liquid-goo)">
                {/* Visual trail elements */}
                {trail.map((pt, index) => (
                  <circle 
                    key={`trail-${index}`} 
                    cx={pt.x} 
                    cy={pt.y} 
                    r={pt.r} 
                    fill={props.config.invert ? "black" : "white"} 
                  />
                ))}
                
                {/* Organic satellite splatter/droplet elements that merge on range proximity */}
                {satellites.map((pt, index) => (
                  <circle 
                    key={`sat-${index}`} 
                    cx={pt.x} 
                    cy={pt.y} 
                    r={pt.r} 
                    fill={props.config.invert ? "black" : "white"} 
                  />
                ))}
              </g>
            </mask>
          </defs>
        </svg>
      </div>
  );
}
