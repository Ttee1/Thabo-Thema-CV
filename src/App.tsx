/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  Eye, 
  Settings, 
  Trash2, 
  Sparkles, 
  HelpCircle, 
  Code, 
  Info,
  Maximize2, 
  Sliders, 
  Tv, 
  Compass, 
  Heart,
  Github,
  Zap,
  Flame,
  Music,
  User
} from 'lucide-react';
import { MaskConfig, MaskType } from './types';
import VideoHero from './components/VideoHero';
import CreativeCV from './components/CreativeCV';
import BackgroundMusic from './components/BackgroundMusic';
import PortfolioPage from './components/PortfolioPage';
import { PRESETS, Preset } from './utils/presets';

export default function App() {
  // Master configuration states
  const [config, setConfig] = useState<MaskConfig>({
    type: 'cursor',
    size: 160,
    feather: 80,
    invert: false,
    scaleOnHover: true,
    blendMode: 'normal'
  });

  // Dual cinematic filters state
  const [contrast1, setContrast1] = useState<number>(100);
  const [contrast2, setContrast2] = useState<number>(120);
  const [grayscale1, setGrayscale1] = useState<number>(10);
  const [grayscale2, setGrayscale2] = useState<number>(0);
  const [hueShift, setHueShift] = useState<number>(0);

  // Active hover indicator & telemetry
  const [isHovered, setIsHovered] = useState<boolean>(false);
  const [telemetry, setTelemetry] = useState({ x: 0, y: 0, pctX: 50, pctY: 50 });
  const [isPortfolioOpen, setIsPortfolioOpen] = useState<boolean>(false);
  const [selectedPortfolioProject, setSelectedPortfolioProject] = useState<string | null>(null);

  // Custom Typography Header controllers
  const [titleText, setTitleText] = useState("Sculpting Creative Design & Immersive Dimensions");
  const [subtitleText, setSubtitleText] = useState("Hover over the stage with your mouse cursor. The cinematic fireplace underneath pierces through the neon music banner, displaying an immersive audio-visual spectrum.");

  // Apply visual preset helper
  const applyPreset = (preset: Preset) => {
    setConfig(preset.config);
    setContrast1(preset.contrast1);
    setContrast2(preset.contrast2);
    setGrayscale1(preset.grayscale1);
    setGrayscale2(preset.grayscale2);
    setHueShift(preset.hueShift);
  };

  const handleMaskTypeChange = (type: MaskType) => {
    setConfig(prev => ({
      ...prev,
      type,
      // Adjust default sizing for better fit depending on type
      size: type === 'cursor' ? 160 : 180,
      feather: type === 'cursor' ? 80 : 30
    }));
  };

  return (
    <div className="min-h-screen bg-[#050505] text-white font-sans selection:bg-white/20 selection:text-white">
      
      {/* Navigation Bar - Geometric Balance Theme (Absolute Full Bleed Overlay) */}
      <nav className="absolute top-0 left-0 right-0 h-24 px-6 md:px-12 flex items-center justify-between bg-gradient-to-b from-black/95 via-black/50 to-transparent z-45 border-none">
        <div className="flex items-center gap-3">
          <div className="w-8 h-8 bg-white flex items-center justify-center">
            <div className="w-4 h-4 bg-black"></div>
          </div>
          <span className="text-lg font-black tracking-tighter uppercase font-sans">
            KultureShok <span className="text-white/40 text-[9px] block md:inline md:ml-1 tracking-widest font-mono font-medium">STUDIO</span>
          </span>
        </div>
        <div className="hidden md:flex gap-8 text-[11px] font-bold uppercase tracking-widest text-white/50">
          <span className="text-white">Dual Video Stencil</span>
          <button 
            type="button"
            onClick={() => {
              const element = document.getElementById("creative-cv-hub");
              if (element) {
                element.scrollIntoView({ behavior: "smooth" });
              }
            }}
            className="hover:text-white cursor-pointer transition-colors bg-transparent border-none p-0 uppercase tracking-widest text-[11px] font-bold outline-none text-white/50"
          >
            Creative Burn
          </button>
          <button 
            type="button"
            onClick={() => {
              setIsPortfolioOpen(true);
              setSelectedPortfolioProject(null);
            }}
            className="hover:text-white cursor-pointer transition-colors bg-transparent border-none p-0 uppercase tracking-widest text-[11px] font-bold outline-none text-[#C48C4A] hover:text-white"
          >
            Portfolio
          </button>
        </div>
        <button className="px-5 py-2 border border-white text-[10px] font-bold uppercase tracking-[0.2em] bg-transparent hover:bg-white hover:text-black transition-all rounded-none cursor-pointer">
          Inquiry
        </button>
      </nav>

      {/* Main Container */}
      <main className="w-full max-w-none p-0">
        
        {/* Cinematic Dual Video Stage */}
        <VideoHero 
          config={config}
          contrast1={contrast1}
          contrast2={contrast2}
          grayscale1={grayscale1}
          grayscale2={grayscale2}
          hueShift={hueShift}
          onHoverStateChange={setIsHovered}
          onMouseMove={setTelemetry}
          titleText={titleText}
          subtitleText={subtitleText}
        />

        {/* Dynamic & Creative Interactive Professional CV Deck */}
        <CreativeCV onOpenPortfolio={(projectId) => {
          setIsPortfolioOpen(true);
          setSelectedPortfolioProject(projectId || null);
        }} />

      </main>

      {/* Futuristic Cinema Footer */}
      <footer className="mt-20 bg-black border-t border-white/10 py-10 px-6 md:px-12 text-[10px] text-white/40 font-mono tracking-widest uppercase">
        <div className="max-w-7xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <span className="text-white font-black text-xs">KULTURESHOK STUDIO</span>
            <span className="text-white/20">|</span>
            <span>CINEMATIC PORTFOLIO</span>
          </div>
          <div>
            <span>SYSTEM_SPEC: REACT + HARDWARE ACCELERATED LIQUID GOO ENGINE</span>
          </div>
        </div>
      </footer>

      {/* Floating Ambient Background Music Controller */}
      <BackgroundMusic />

      <AnimatePresence>
        {isPortfolioOpen && (
          <PortfolioPage 
            onClose={() => {
              setIsPortfolioOpen(false);
              setSelectedPortfolioProject(null);
            }} 
            initialProjectId={selectedPortfolioProject}
          />
        )}
      </AnimatePresence>
    </div>
  );
}
