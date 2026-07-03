import React, { useState } from 'react';
import { motion } from 'motion/react';
import { Folder, FolderOpen, Eye, Image as ImageIcon, FileText, LayoutTemplate, ArrowUpRight } from 'lucide-react';

interface CardItem {
  id: number;
  title: string;
  category: string;
  color: string;
  tag: string;
  link?: string;
  image?: string;
}

export default function FolderShowcase({ onOpenPortfolio }: { onOpenPortfolio?: (projectId?: string) => void }) {
  const [isHovered, setIsHovered] = useState(false);
  const [hoveredCardId, setHoveredCardId] = useState<number | null>(null);

  // Stellar custom design case cards of Thabo Thema
  const cards: CardItem[] = [
    {
      id: 1,
      title: "Xabamedia Web",
      category: "Digital Branding Architecture",
      color: "from-black/70 to-black/95",
      tag: "XABAMEDIA",
      link: "https://xabamedias.co.za",
      image: "https://bzfdhbhymlrbgrqiwmhi.supabase.co/storage/v1/object/public/Images%20&%20Videos/wan2.7-image-pro_a_upscale_and_enhance_.png"
    },
    {
      id: 2,
      title: "Pixlkube Web",
      category: "3D Sensory Ecosystem",
      color: "from-[#C48C4A] to-[#8E5E2A]",
      tag: "ACTIVE BASELINE",
      link: "https://pixlkube.framer.website/",
      image: "https://bzfdhbhymlrbgrqiwmhi.supabase.co/storage/v1/object/public/Images%20&%20Videos/Screenshot%202026-06-20%20at%2016.17.20.png"
    },
    {
      id: 3,
      title: "Frio Brand",
      category: "Pure Refreshment Space",
      color: "from-[#2A2B2D] to-[#1A1A1B]",
      tag: "FRIO DRINK",
      link: "https://friodrink.netlify.app/",
      image: "https://bzfdhbhymlrbgrqiwmhi.supabase.co/storage/v1/object/public/Images%20&%20Videos/Portfolio/Frio%20Brand/1779468335841-019e5092-c643-74cb-a29c-ef075bcde8a7.png"
    }
  ];

  // Dynamically compute Card 1 values (ID: 1, Left Card)
  let card1Y = 0;
  let card1X = 0;
  let card1Rotate = 0;
  let card1Scale = 0.85;
  let card1ZIndex = 5;
  let card1Opacity = 1;

  if (isHovered) {
    if (hoveredCardId === 1) {
      card1Y = -145;
      card1X = -65;
      card1Rotate = -5;
      card1Scale = 1.15;
      card1ZIndex = 50;
      card1Opacity = 1;
    } else if (hoveredCardId !== null) {
      card1Y = -95;
      card1X = -75;
      card1Rotate = -22;
      card1Scale = 0.88;
      card1ZIndex = 10;
      card1Opacity = 1;
    } else {
      card1Y = -100;
      card1X = -62;
      card1Rotate = -15;
      card1Scale = 0.98;
      card1ZIndex = 25;
      card1Opacity = 1;
    }
  }

  // Dynamically compute Card 2 values (ID: 2, Center Card)
  let card2Y = 0;
  let card2X = 0;
  let card2Rotate = 0;
  let card2Scale = 0.9;
  let card2ZIndex = 6;
  let card2Opacity = 1;

  if (isHovered) {
    if (hoveredCardId === 2) {
      card2Y = -165;
      card2X = 0;
      card2Rotate = 0;
      card2Scale = 1.18;
      card2ZIndex = 50;
      card2Opacity = 1;
    } else if (hoveredCardId !== null) {
      card2Y = -115;
      card2X = 0;
      card2Rotate = -2;
      card2Scale = 0.88;
      card2ZIndex = 10;
      card2Opacity = 1;
    } else {
      card2Y = -135;
      card2X = 0;
      card2Rotate = -2;
      card2Scale = 1.06;
      card2ZIndex = 30;
      card2Opacity = 1;
    }
  }

  // Dynamically compute Card 3 values (ID: 3, Right Card)
  let card3Y = 0;
  let card3X = 0;
  let card3Rotate = 0;
  let card3Scale = 0.85;
  let card3ZIndex = 4;
  let card3Opacity = 1;

  if (isHovered) {
    if (hoveredCardId === 3) {
      card3Y = -145;
      card3X = 65;
      card3Rotate = 5;
      card3Scale = 1.15;
      card3ZIndex = 50;
      card3Opacity = 1;
    } else if (hoveredCardId !== null) {
      card3Y = -95;
      card3X = 75;
      card3Rotate = 22;
      card3Scale = 0.88;
      card3ZIndex = 10;
      card3Opacity = 1;
    } else {
      card3Y = -100;
      card3X = 62;
      card3Rotate = 15;
      card3Scale = 0.98;
      card3ZIndex = 24;
      card3Opacity = 1;
    }
  }

  return (
    <div 
      id="folder-reveal-container"
      className="w-full relative overflow-visible select-none py-4"
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
    >
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center overflow-visible">
        
        {/* Left Side: Editorial Descriptive Copy (aligned with light theme #EAE8E4) */}
        <div className="lg:col-span-5 space-y-5 text-left relative z-10">
          <div className="flex items-center gap-2">
            <span className="w-2 h-2 rounded-full bg-[#C48C4A] animate-pulse" />
            <span className="text-[10px] font-mono tracking-[0.2em] text-[#C48C4A] uppercase font-black">
              ACTIVE EXHIBIT LOCKER
            </span>
          </div>
          
          <h3 className="text-2xl sm:text-3xl font-black uppercase tracking-tighter text-[#151516] leading-none">
            Tactile Project <br/>
            <span className="text-[#C48C4A]">Dossier</span> Archive
          </h3>
          
          <p className="text-xs sm:text-sm text-[#1A1A1B]/70 leading-relaxed font-sans max-w-sm">
            Hover over the floating physical folder component to open the storage drawer and fan out Thabo's selected design case cards. Experience responsive skeuomorphic layering.
          </p>

          <div className="flex flex-col sm:flex-row sm:items-center gap-4 pt-1">
            <div className="flex items-center gap-2 text-[10px] font-mono text-[#151516] tracking-wider uppercase font-bold bg-black/5 px-2.5 py-1 rounded-full border border-black/5 w-fit">
              <Eye className="w-3.5 h-3.5 text-[#C48C4A]" />
              <span>Fluid Interaction</span>
            </div>
            <div className="flex items-center gap-1.5 text-[10px] font-mono text-black/40">
              <span>Aceternity Engine</span>
              <ArrowUpRight className="w-3 h-3 text-[#C48C4A]" />
            </div>
          </div>

          {onOpenPortfolio && (
            <div className="pt-2">
              <button 
                type="button"
                onClick={() => onOpenPortfolio()}
                className="group flex items-center gap-2.5 bg-black hover:bg-[#C48C4A] text-white hover:text-black font-bold uppercase tracking-[0.2em] text-[10px] py-3.5 px-6 rounded-none transition-all outline-none border-none cursor-pointer shadow-lg hover:shadow-[#C48C4A]/20"
              >
                <span>Launch Portfolio</span>
                <ArrowUpRight className="w-4 h-4 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
              </button>
            </div>
          )}
        </div>

        {/* Right Side: The Centerpiece Floating Folder Component */}
        <div className="lg:col-span-7 h-[300px] flex flex-col items-center justify-center relative overflow-visible select-none">
          
          {/* Virtual Floor Shadow to give authentic floating physical depth */}
          <motion.div 
            className="absolute bottom-6 w-44 h-3.5 bg-black/15 rounded-full blur-md"
            animate={isHovered ? {
              scaleX: 0.82,
              scaleY: 0.8,
              opacity: 0.12,
              filter: "blur(9px)",
              y: 5
            } : {
              scaleX: [0.92, 1.05, 0.92],
              scaleY: [0.9, 1.05, 0.9],
              opacity: [0.22, 0.32, 0.22],
              filter: ["blur(6px)", "blur(4px)", "blur(6px)"],
              y: 0
            }}
            transition={isHovered ? {
              type: 'spring',
              stiffness: 100,
              damping: 15
            } : {
              repeat: Infinity,
              repeatType: "reverse",
              duration: 3.5,
              ease: "easeInOut"
            }}
          />

          {/* MAIN FLOATING ASSEMBLY CONTAINER */}
          <motion.div 
            className="relative w-full max-w-[280px] h-full flex flex-col items-center justify-end pb-12 overflow-visible"
            animate={isHovered ? {
              y: -15
            } : {
              y: [0, -8, 0]
            }}
            transition={isHovered ? {
              type: 'spring',
              stiffness: 120,
              damping: 14
            } : {
              repeat: Infinity,
              repeatType: "reverse",
              duration: 3.5,
              ease: "easeInOut"
            }}
          >
            
            {/* Card 1: Left Fanned Card */}
            <motion.a 
              href={cards[0].link}
              target="_blank"
              rel="noopener noreferrer"
              onMouseEnter={() => setHoveredCardId(1)}
              onMouseLeave={() => setHoveredCardId(null)}
              className={`absolute bottom-20 w-[174px] aspect-[4/3] bg-gradient-to-br ${cards[0].color} rounded-2xl p-3.5 border border-white/5 shadow-[0_12px_28px_rgba(0,0,0,0.35)] flex flex-col justify-between text-left cursor-pointer outline-none focus-visible:ring-2 focus-visible:ring-[#C48C4A] ${isHovered ? 'pointer-events-auto' : 'pointer-events-none'}`}
              style={{ 
                backgroundImage: cards[0].image ? `linear-gradient(to bottom, rgba(0, 0, 0, 0.45), rgba(0, 0, 0, 0.82)), url("${cards[0].image}")` : undefined, 
                backgroundSize: 'cover', 
                backgroundPosition: 'center' 
              }}
              animate={{
                y: card1Y,
                x: card1X,
                rotate: card1Rotate,
                scale: card1Scale,
                zIndex: card1ZIndex,
                opacity: card1Opacity
              }}
              transition={{
                type: 'spring',
                stiffness: 140,
                damping: 15
              }}
            >
              <div className="flex items-center justify-between">
                <span className="text-[7px] font-mono tracking-widest text-[#C48C4A] font-extrabold uppercase bg-white/5 px-2 py-0.5 rounded border border-white/5">
                  {cards[0].tag}
                </span>
                <LayoutTemplate className="w-3.5 h-3.5 text-[#C48C4A]" />
              </div>
              <div className="space-y-1">
                <p className="text-[10px] font-black uppercase tracking-tight text-white line-clamp-2 leading-tight">
                  {cards[0].title}
                </p>
                <p className="text-[7.5px] font-mono text-white/40 uppercase tracking-widest">
                  {cards[0].category}
                </p>
              </div>
            </motion.a>

            {/* Card 3: Right Fanned Card */}
            <motion.button 
              type="button"
              onClick={(e) => {
                e.preventDefault();
                if (onOpenPortfolio) {
                  onOpenPortfolio("frio");
                } else if (cards[2].link) {
                  window.open(cards[2].link, "_blank", "noopener,noreferrer");
                }
              }}
              onMouseEnter={() => setHoveredCardId(3)}
              onMouseLeave={() => setHoveredCardId(null)}
              className={`absolute bottom-20 w-[174px] aspect-[4/3] bg-gradient-to-br ${cards[2].color} rounded-2xl p-3.5 border border-white/5 shadow-[0_12px_28px_rgba(0,0,0,0.35)] flex flex-col justify-between text-left cursor-pointer outline-none focus-visible:ring-2 focus-visible:ring-[#C48C4A] ${isHovered ? 'pointer-events-auto' : 'pointer-events-none'}`}
              style={{ 
                backgroundImage: cards[2].image ? `linear-gradient(to bottom, rgba(0, 0, 0, 0.45), rgba(0, 0, 0, 0.82)), url("${cards[2].image}")` : undefined, 
                backgroundSize: 'cover', 
                backgroundPosition: 'center' 
              }}
              animate={{
                y: card3Y,
                x: card3X,
                rotate: card3Rotate,
                scale: card3Scale,
                zIndex: card3ZIndex,
                opacity: card3Opacity
              }}
              transition={{
                type: 'spring',
                stiffness: 140,
                damping: 15
              }}
            >
              <div className="flex items-center justify-between">
                <span className="text-[7px] font-mono tracking-widest text-[#C48C4A] font-extrabold uppercase bg-white/5 px-2 py-0.5 rounded border border-white/5">
                  {cards[2].tag}
                </span>
                <FileText className="w-3.5 h-3.5 text-[#C48C4A]" />
              </div>
              <div className="space-y-1">
                <p className="text-[10px] font-black uppercase tracking-tight text-white line-clamp-2 leading-tight">
                  {cards[2].title}
                </p>
                <p className="text-[7.5px] font-mono text-white/40 uppercase tracking-widest">
                  {cards[2].category}
                </p>
              </div>
            </motion.button>

            {/* Card 2: Centerpiece Highlight Card */}
            <motion.a 
              href={cards[1].link}
              target="_blank"
              rel="noopener noreferrer"
              onMouseEnter={() => setHoveredCardId(2)}
              onMouseLeave={() => setHoveredCardId(null)}
              className={`absolute bottom-20 w-[184px] aspect-[4/3] bg-gradient-to-br ${cards[1].color} rounded-2xl p-4 border border-[#C48C4A]/30 shadow-[0_15px_35px_rgba(0,0,0,0.4)] flex flex-col justify-between text-left cursor-pointer outline-none focus-visible:ring-2 focus-visible:ring-white ${isHovered ? 'pointer-events-auto' : 'pointer-events-none'}`}
              style={{ 
                backgroundImage: cards[1].image ? `linear-gradient(to bottom, rgba(0, 0, 0, 0.45), rgba(0, 0, 0, 0.82)), url("${cards[1].image}")` : undefined, 
                backgroundSize: 'cover', 
                backgroundPosition: 'center' 
              }}
              animate={{
                y: card2Y,
                x: card2X,
                rotate: card2Rotate,
                scale: card2Scale,
                zIndex: card2ZIndex,
                opacity: card2Opacity
              }}
              transition={{
                type: 'spring',
                stiffness: 140,
                damping: 15
              }}
            >
              <div className="flex items-center justify-between">
                <span className="text-[7px] font-mono tracking-widest text-black bg-[#C48C4A] px-2 py-0.5 rounded font-black">
                  {cards[1].tag}
                </span>
                <ImageIcon className="w-4 h-4 text-[#C48C4A]" />
              </div>
              <div className="space-y-1">
                <p className="text-[11px] font-black uppercase tracking-tight text-white leading-tight">
                  {cards[1].title}
                </p>
                <p className="text-[8px] font-mono text-[#C48C4A] uppercase tracking-widest font-bold">
                  {cards[1].category}
                </p>
              </div>
            </motion.a>

            {/* SKEUOMORPHIC LEATHER FOLDER BODY */}
            <div className="absolute bottom-6 w-[214px] h-[134px] z-20 pointer-events-none perspective-[1000px]">
              
              {/* Folder Backing Flap */}
              <div className="absolute inset-0 bg-[#A6753B] rounded-t-[1.5rem] rounded-b-[1rem] shadow-sm overflow-hidden border-t border-white/10">
                {/* Visual accent inside folder */}
                <div className="p-3">
                  <div className="w-8 h-1 bg-black/10 rounded-full" />
                </div>
              </div>

              {/* Folder Front Face with 3D Opening Rotate Motion */}
              <motion.div 
                className="absolute inset-0 bg-[#C48C4A] rounded-t-[1rem] rounded-b-[1rem] border-t border-white/20 shadow-[0_-8px_24px_rgba(0,0,0,0.25)] origin-bottom flex flex-col justify-between p-4"
                animate={{
                  rotateX: isHovered ? -22 : 0,
                  y: isHovered ? 8 : 0,
                  scale: isHovered ? 1.01 : 1,
                  boxShadow: isHovered 
                    ? "0 22px 38px rgba(0,0,0,0.4), inset 0 2px 4px rgba(255,255,255,0.25)" 
                    : "0 -8px 24px rgba(0,0,0,0.22), inset 0 1px 2px rgba(255,255,255,0.15)"
                }}
                transition={{
                  type: 'spring',
                  stiffness: 130,
                  damping: 15
                }}
              >
                {/* Folder Tab Detail */}
                <div className="absolute -top-3.5 left-4 w-16 h-4 bg-[#C48C4A] rounded-t-lg border-l border-t border-white/10" />

                <div className="flex items-start justify-between relative z-10">
                  {isHovered ? (
                    <FolderOpen className="w-5.5 h-5.5 text-black/80" />
                  ) : (
                    <Folder className="w-5.5 h-5.5 text-black/80" />
                  )}
                  <span className="text-[7.5px] font-mono text-black/40 tracking-widest uppercase font-black">
                    KultureShok Arch.
                  </span>
                </div>

                <div className="text-left space-y-1 relative z-10">
                  <div className="text-[9.5px] font-mono font-black tracking-tight text-black uppercase truncate leading-none">
                    Interactive Portfolio
                  </div>
                  <div className="text-[7px] text-black/50 font-mono tracking-widest uppercase font-bold">
                    Thabo's Dossier Container (3)
                  </div>
                </div>
              </motion.div>

            </div>

          </motion.div>

        </div>

      </div>

    </div>
  );
}
