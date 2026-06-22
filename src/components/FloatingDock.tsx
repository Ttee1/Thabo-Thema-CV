import React, { useState, useRef } from 'react';
import { motion, AnimatePresence, useMotionValue, useSpring, useTransform } from 'motion/react';
import { Youtube, Instagram, Dribbble, ArrowUpRight, Facebook } from 'lucide-react';

// Custom, pixel-perfect Behance SVG icon to match Lucide's 2px stroke weight
function BehanceIcon() {
  return (
    <svg 
      viewBox="0 0 24 24" 
      fill="none" 
      stroke="currentColor" 
      strokeWidth="2" 
      strokeLinecap="round" 
      strokeLinejoin="round" 
      className="w-full h-full"
    >
      <path d="M9 12H4.5M9 8.5H4.5M9 15.5H4.5" />
      <path d="M4.5 15.5V8.5H9c1.2 0 2.2.6 2.2 1.75 0 .8-.4 1.4-1.2 1.75 1 .4 1.4 1 1.4 2 0 1.2-.8 1.5-2.2 1.5z" />
      <path d="M13.5 12c0-1.8 1.3-3 2.8-3s2.8 1.2 2.8 3h-5.6z" />
      <path d="M13.5 12c0 1.8 1.3 3 2.8 3s2.8-1 2.8-1" />
      <line x1="14" y1="6" x2="18.5" y2="6" strokeWidth="2" />
    </svg>
  );
}

// Custom, beautiful Flickr SVG icon for premium look
function FlickrIcon() {
  return (
    <svg 
      viewBox="0 0 24 24" 
      fill="none" 
      stroke="currentColor" 
      strokeWidth="2" 
      strokeLinecap="round" 
      strokeLinejoin="round" 
      className="w-full h-full"
    >
      <circle cx="8" cy="12" r="4" fill="#0063db" stroke="none" />
      <circle cx="16" cy="12" r="4" fill="#ff0084" stroke="none" />
    </svg>
  );
}

interface DockItem {
  title: string;
  icon: React.ReactNode;
  href: string;
  isExternal?: boolean;
}

function IconContainer({ 
  mouseX, 
  title, 
  icon, 
  href, 
  isExternal 
}: { 
  key?: React.Key;
  mouseX: any; 
  title: string; 
  icon: React.ReactNode; 
  href: string; 
  isExternal?: boolean; 
}) {
  const ref = useRef<HTMLDivElement>(null);

  const distance = useTransform(mouseX, (val: number) => {
    const bounds = ref.current?.getBoundingClientRect() ?? { x: 0, width: 0 };
    return val - bounds.x - bounds.width / 2;
  });

  // Smooth standard Apple style elastic range behavior
  const widthTransform = useTransform(distance, [-150, 0, 150], [48, 80, 48]);
  const heightTransform = useTransform(distance, [-150, 0, 150], [48, 80, 48]);

  const width = useSpring(widthTransform, {
    mass: 0.1,
    stiffness: 150,
    damping: 12,
  });
  const height = useSpring(heightTransform, {
    mass: 0.1,
    stiffness: 150,
    damping: 12,
  });

  // Also scale up icon inside
  const iconSizeTransform = useTransform(distance, [-150, 0, 150], [20, 32, 20]);
  const iconSize = useSpring(iconSizeTransform, {
    mass: 0.1,
    stiffness: 150,
    damping: 12,
  });

  const [hovered, setHovered] = useState(false);

  return (
    <div ref={ref} className="relative overflow-visible">
      <AnimatePresence>
        {hovered && (
          <motion.div 
            initial={{ opacity: 0, scale: 0.8, y: -4, x: "-50%" }}
            animate={{ opacity: 1, scale: 1, y: -12, x: "-50%" }}
            exit={{ opacity: 0, scale: 0.8, y: -4, x: "-50%" }}
            transition={{ type: "spring", stiffness: 220, damping: 14 }}
            className="absolute left-1/2 -top-10 -translate-x-1/2 bg-[#121213] text-[#C48C4A] text-[9px] font-mono tracking-[0.15em] font-black uppercase px-2.5 py-1.5 rounded-lg border border-white/20 pointer-events-none whitespace-nowrap shadow-2xl z-50 flex items-center gap-1"
          >
            <span>{title}</span>
            {isExternal && <ArrowUpRight className="w-2.5 h-2.5" />}
          </motion.div>
        )}
      </AnimatePresence>

      <motion.a
        href={href}
        target={isExternal ? "_blank" : undefined}
        rel={isExternal ? "noopener noreferrer" : undefined}
        onMouseEnter={() => setHovered(true)}
        onMouseLeave={() => setHovered(false)}
        style={{ width, height }}
        className="rounded-2xl border flex items-center justify-center text-white/80 hover:text-[#C48C4A] bg-white/5 border-white/10 shadow-lg relative overflow-visible cursor-pointer outline-none focus-visible:ring-2 focus-visible:ring-[#C48C4A] hover:bg-[rgba(196,140,74,0.15)] hover:border-[rgba(196,140,74,0.3)] transition-colors duration-200"
      >
        <motion.div 
          style={{ width: iconSize, height: iconSize }} 
          className="flex items-center justify-center [&>svg]:w-full [&>svg]:h-full"
        >
          {icon}
        </motion.div>
      </motion.a>
    </div>
  );
}

export default function FloatingDock() {
  const [isDockHovered, setIsDockHovered] = useState(false);
  const mouseX = useMotionValue(Infinity);

  const dockItems: DockItem[] = [
    { 
      title: "Behance Portfolio", 
      icon: <BehanceIcon />, 
      href: "https://www.behance.net/thabothema", 
      isExternal: true 
    },
    { 
      title: "Dribbble Profile", 
      icon: <Dribbble />, 
      href: "https://dribbble.com/Tthema", 
      isExternal: true 
    },
    { 
      title: "Pixl Kube Instagram", 
      icon: <Instagram className="text-amber-500" />, 
      href: "https://www.instagram.com/pixl_kube/", 
      isExternal: true 
    },
    { 
      title: "Pixlkube Studio", 
      icon: <Instagram className="text-yellow-500" />, 
      href: "https://www.instagram.com/pixlkube/", 
      isExternal: true 
    },
    { 
      title: "Thabo Thema Instagram", 
      icon: <Instagram className="text-rose-500" />, 
      href: "https://www.instagram.com/thabothema/", 
      isExternal: true 
    },
    { 
      title: "YouTube Channel", 
      icon: <Youtube />, 
      href: "https://www.youtube.com/channel/UCMBGCfgNIwbvTjZyg3xMCew", 
      isExternal: true 
    },
    { 
      title: "PixlKube Facebook", 
      icon: <Facebook className="text-blue-500" />, 
      href: "https://www.facebook.com/PixlKube/", 
      isExternal: true 
    },
    { 
      title: "Design Photography (Flickr)", 
      icon: <FlickrIcon />, 
      href: "https://www.flickr.com/photos/unleashingideas/albums/72157681380419055/", 
      isExternal: true 
    },
    { 
      title: "Personal Flickr Stream", 
      icon: <FlickrIcon />, 
      href: "https://www.flickr.com/photos/166091562@N02/", 
      isExternal: true 
    },
  ];

  return (
    <div 
      className="w-full flex flex-col items-center justify-center relative py-12 overflow-visible select-none"
      onMouseEnter={() => setIsDockHovered(true)}
      onMouseLeave={() => {
        setIsDockHovered(false);
        mouseX.set(Infinity);
      }}
    >
      {/* 3D Virtual Floor Shadow under the Floating Dock to make it look like it's hovering in the air */}
      <motion.div 
        className="absolute bottom-10 w-96 h-3.5 bg-black/40 rounded-full blur-md mix-blend-multiply dark:bg-black/90"
        animate={isDockHovered ? {
          scaleX: 0.85,
          scaleY: 0.7,
          opacity: 0.15,
          filter: "blur(10px)",
          y: 6
        } : {
          scaleX: [0.95, 1.08, 0.95],
          scaleY: [0.9, 1.05, 0.9],
          opacity: [0.35, 0.45, 0.35],
          filter: ["blur(6px)", "blur(4px)", "blur(6px)"],
          y: 0
        }}
        transition={isDockHovered ? {
          type: 'spring',
          stiffness: 100,
          damping: 15
        } : {
          repeat: Infinity,
          repeatType: "reverse",
          duration: 3,
          ease: "easeInOut"
        }}
      />

      {/* Main floating dock container assembly */}
      <motion.div
        className="relative overflow-visible z-10"
        onMouseMove={(e) => mouseX.set(e.clientX)}
        onMouseLeave={() => mouseX.set(Infinity)}
        animate={isDockHovered ? {
          y: -14
        } : {
          y: [0, -6, 0]
        }}
        transition={isDockHovered ? {
          type: 'spring',
          stiffness: 120,
          damping: 15
        } : {
          repeat: Infinity,
          repeatType: "reverse",
          duration: 3,
          ease: "easeInOut"
        }}
      >
        <div 
          id="aceternity-floating-dock"
          className="flex items-end justify-center gap-3 bg-neutral-900/90 dark:bg-neutral-950/95 backdrop-blur-xl px-4 pb-3 pt-3 rounded-[2rem] border border-white/10 shadow-[0_20px_50px_rgba(0,0,0,0.5)] relative overflow-visible h-16"
        >
          {dockItems.map((item, idx) => (
            <IconContainer 
              key={idx}
              mouseX={mouseX}
              title={item.title}
              icon={item.icon}
              href={item.href}
              isExternal={item.isExternal}
            />
          ))}
        </div>
      </motion.div>
    </div>
  );
}
