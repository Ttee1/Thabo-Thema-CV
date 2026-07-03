import { useState, useRef } from 'react';
import { motion, AnimatePresence, useScroll, useTransform } from 'motion/react';
import FolderShowcase from './FolderShowcase';
import FloatingDock from './FloatingDock';
import { 
  Briefcase, 
  GraduationCap, 
  Award, 
  Phone, 
  Mail, 
  Instagram, 
  Camera, 
  ArrowUpRight, 
  CheckCircle2, 
  UserCheck, 
  Sparkles,
  Layers,
  MapPin,
  Cpu,
  ArrowRight
} from 'lucide-react';

interface Experience {
  role: string;
  company: string;
  period: string;
  points: string[];
  references: { name: string; contact: string; email?: string }[];
}

export default function CreativeCV({ onOpenPortfolio }: { onOpenPortfolio?: (projectId?: string) => void }) {
  const [activeTab, setActiveTab] = useState<'experience' | 'skills' | 'achievements'>('experience');
  const [activeExpIndex, setActiveExpIndex] = useState<number>(0);
  const [copiedText, setCopiedText] = useState<string | null>(null);

  const sectionRef = useRef<HTMLElement>(null);

  // Monitor the scroll progress of the entire CV container
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start end", "end start"]
  });

  // Create elegant, multi-layered fluid parallax offsets
  const yLeft = useTransform(scrollYProgress, [0, 1], [-30, 30]);
  const yRight = useTransform(scrollYProgress, [0, 1], [35, -35]);
  const yBackgroundText = useTransform(scrollYProgress, [0, 1], [-90, 90]);
  const yDecorativeCircle = useTransform(scrollYProgress, [0, 1], [-150, 150]);

  const copyToClipboard = (text: string, label: string) => {
    navigator.clipboard.writeText(text);
    setCopiedText(label);
    setTimeout(() => setCopiedText(null), 2000);
  };

  // Human data meticulously extracted from CV screenshots
  const experiences: Experience[] = [
    {
      role: "Creative Director & Brand Lead",
      company: "22 On Sloane",
      period: "Sep 2015 – Nov 2019",
      points: [
        "Led the development and management of the organization's overall brand identity and visual communication strategy.",
        "Directed branding initiatives for innovation hubs, entrepreneurship programs, and strategic business events.",
        "Created and managed the visual identity for the Tech Lab and supporting innovation programmes.",
        "Oversaw the branding and creative execution of the Global Entrepreneurship Network (GEN).",
        "Served as Branding Champion for the Global Entrepreneurship Congress (GEC) 2017.",
        "Developed visual assets and marketing collateral for annual entrepreneurship campaigns and events."
      ],
      references: [
        { name: "Kizito Okechukwu", contact: "076 781 3498", email: "Kizito@22onsloane.co" },
        { name: "Alesimo Mwanga", contact: "081 251 7108" }
      ]
    },
    {
      role: "Advertising Creative Designer",
      company: "Northern Media Group",
      period: "Mar 2015 – Sep 2015",
      points: [
        "Designed high-impact advertising campaigns for multiple newspaper and publication brands.",
        "Produced creative layouts and marketing materials for publications including Polokwane Observer, Express, Review, and Bosveld.",
        "Collaborated with editorial and sales teams to deliver effective advertising solutions for clients."
      ],
      references: [
        { name: "Mariekie Pretorius", contact: "079 523 6346" }
      ]
    },
    {
      role: "Senior Creative Designer",
      company: "BAM-SA Marketing",
      period: "Feb 2010 – Jan 2011",
      points: [
        "Led branding and visual communication projects for major regional and national campaigns.",
        "Contributed to branding initiatives surrounding the FIFA 2010 World Cup in Polokwane.",
        "Developed branding solutions for retail activations and experiential marketing campaigns.",
        "Designed publications and marketing collateral for business chambers, entrepreneurial organizations, and regional outlets.",
        "Managed creative production for magazines, promotional campaigns, and corporate communications."
      ],
      references: [
        { name: "Sumayah Orrie", contact: "084 563 0630" }
      ]
    },
    {
      role: "Senior Creative Designer",
      company: "Pointblink Media",
      period: "Feb 2006 – Dec 2007",
      points: [
        "Designed marketing collateral, promotional materials, and CD packaging for clients across various industries.",
        "Assisted organizations in developing cohesive brand identities and visual communication systems.",
        "Produced print-ready artwork for marketing and advertising campaigns."
      ],
      references: [
        { name: "Simphiwe Mnguni", contact: "082 224 5595", email: "govmailbox@gmail.com" }
      ]
    },
    {
      role: "Creative Designer",
      company: "Kunda IT",
      period: "Sep 2004 – Dec 2006",
      points: [
        "Designed corporate branding materials, stationery systems, and marketing collateral.",
        "Supported business development initiatives through effective visual communication and brand design.",
        "Developed creative assets aligned with corporate identity standards."
      ],
      references: [
        { name: "Dumisani Mkhazi", contact: "076 422 6918", email: "funda@workmail.co.za" }
      ]
    }
  ];

  const skillsWithDots = [
    { name: "Adobe Photoshop", dots: 5 },
    { name: "Adobe Illustrator", dots: 5 },
    { name: "Adobe InDesign", dots: 4 },
    { name: "Adobe After Effects", dots: 5 },
    { name: "Blender 3D", dots: 4 },
    { name: "Figma UI/UX", dots: 5 },
    { name: "AI Builder Systems", dots: 5 }
  ];

  const awards = [
    {
      year: "2018",
      title: "Branding Champion Award",
      loc: "Istanbul, Turkey",
      desc: "Honoured at the global congress for superior brand implementations and creative strategy design."
    },
    {
      year: "2017",
      title: "Branding Champion Award - GEC",
      loc: "Johannesburg",
      desc: "Contributed to the successful execution of the first Global Entrepreneurship Congress hosted in Africa."
    },
    {
      year: "2010",
      title: "FIFA World Cup Branding Contributor",
      loc: "Polokwane",
      desc: "Led complex visual communication campaigns and experiential activations during the historic tournament."
    }
  ];

  const socialHandles = [
    { platform: "Facebook", handle: "THABODESIGNINK", url: "https://facebook.com" },
    { platform: "Instagram", handle: "PIXL_KUBE", alias: "PIXLKUBE", url: "https://instagram.com/pixlkube" },
    { platform: "Behance", handle: "THABOTHEMA", url: "https://behance.net" },
    { platform: "Dribbble", handle: "TTHEMA", url: "https://dribbble.com" }
  ];

  return (
    <motion.section 
      ref={sectionRef}
      id="creative-cv-hub" 
      initial={{ opacity: 0, y: 60 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-100px" }}
      transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
      className="relative w-full bg-[#EAE8E4] text-[#1a1a1b] pt-24 pb-32 px-6 md:px-12 md:pb-40 overflow-hidden font-sans select-none"
    >
      
      {/* SVG filter declaration for the real solid metaball gooey connection */}
      <svg className="absolute w-0 h-0" xmlns="http://www.w3.org/2000/svg" version="1.1">
        <defs>
          <filter id="solid-card-gooey">
            <feGaussianBlur in="SourceGraphic" stdDeviation="15" result="blur" />
            <feColorMatrix in="blur" mode="matrix" values="1 0 0 0 0  0 1 0 0 0  0 0 1 0 0  0 0 0 35 -16" result="goo" />
            <feBlend in="SourceGraphic" in2="goo" />
          </filter>
        </defs>
      </svg>

      {/* Absolute paper millimeter-grid watermark overlay */}
      <div className="absolute inset-0 pointer-events-none opacity-[0.05] select-none">
        <svg className="w-full h-full" xmlns="http://www.w3.org/2000/svg">
          <defs>
            <pattern id="millimeter-grid" width="40" height="40" patternUnits="userSpaceOnUse">
              <rect width="40" height="40" fill="none" stroke="#000000" strokeWidth="1" />
              <circle cx="20" cy="20" r="1.5" fill="#000000" />
            </pattern>
          </defs>
          <rect width="100%" height="100%" fill="url(#millimeter-grid)" />
        </svg>
      </div>

      {/* Parallax Floating Typography & Background Elements */}
      <motion.div 
        style={{ y: yBackgroundText }}
        className="absolute top-[15%] right-[-5%] text-[13vw] font-black tracking-tighter text-[#151516]/[0.025] select-none pointer-events-none uppercase font-sans leading-none z-0 select-none"
      >
        KULTURESHOK
      </motion.div>
      <motion.div 
        style={{ y: yDecorativeCircle }}
        className="absolute top-[45%] left-[-100px] w-96 h-96 rounded-full border border-[#C48C4A]/[0.04] p-12 pointer-events-none z-0 hidden lg:block"
      >
        <div className="w-full h-full rounded-full border border-dashed border-[#C48C4A]/[0.04]" />
      </motion.div>

      <div className="max-w-7xl mx-auto relative z-10 space-y-24">
        
        {/* ================= MASTER BENTO EDITORIAL LAYOUT ================= */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-start">
          
          {/* LEFT RAIL (COL-SPAN-5): THE PORTRAIT & 2 SOLID METABALL MERGED CARDS */}
          <motion.div 
            style={{ y: yLeft }}
            className="lg:col-span-5 flex flex-col gap-12 z-10"
          >
            
            {/* Portrait Block with Ochre Asymmetrical cuts */}
            <div className="relative max-w-[360px] mx-auto lg:mx-0">
              <div className="relative w-full aspect-[4/5] bg-[#D2CDC6] overflow-hidden rounded-tl-[6.5rem] rounded-br-[6.5rem] rounded-tr-[2rem] rounded-bl-[2rem] shadow-xl border border-black/10">
                <img 
                  src="https://bzfdhbhymlrbgrqiwmhi.supabase.co/storage/v1/object/public/Images%20&%20Videos/My%20profile%20banner.jpg"
                  alt="Thabo Thema - Graphic Designer & Creative Storyteller" 
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-cover grayscale contrast-[1.12] brightness-[1.02] sepia-[12%]"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/45 via-transparent to-black/15 mix-blend-multiply pointer-events-none" />
                <div className="absolute top-6 left-6 bg-black text-white text-[8px] font-mono tracking-widest uppercase px-3 py-1 bg-opacity-80 backdrop-blur-sm">
                  CREATIVE ENGINE
                </div>
              </div>

              {/* Ochre design quote mark */}
              <div className="absolute -bottom-6 -right-4 bg-[#C48C4A] text-white p-3 shadow-lg w-16 h-16 flex items-center justify-center font-serif text-5xl font-black rounded-none">
                “
              </div>
            </div>

            {/* THE METABALL MERGED CONTAINER (The 2 grey-brown cards organically fusing) */}
            <div className="relative mt-4">
              
              {/* Solid Gooey Background Mask Layer */}
              <div 
                className="absolute inset-0 pointer-events-none select-none"
                style={{ filter: "url(#solid-card-gooey)" }}
              >
                {/* Visual block representing Top Card background (Contact Card) */}
                <div className="absolute top-0 left-0 right-0 h-[47%] bg-[#1A1A1B] rounded-[2rem]" />
                
                {/* Thick Mercury-style Connecting Bridge that melts the two boundaries */}
                <div className="absolute top-[40%] left-[10%] w-[80%] h-[120px] bg-[#1A1A1B] rounded-full" />
                
                {/* Visual block representing Bottom Card background (Skills Card) */}
                <div className="absolute bottom-0 left-0 right-0 h-[47%] bg-[#1A1A1B] rounded-[2.5rem]" />
              </div>

              {/* CRISP CONTENT LAYERING (Razor-sharp text totally untouched by the gooey filter blur) */}
              <div className="relative z-10 flex flex-col gap-8 p-1">
                
                {/* 1. TOP CARD: THABO THEMA CONTACT CARD & PROFILE */}
                <div className="text-white p-6 sm:p-8 min-h-[300px] flex flex-col justify-between rounded-[2rem]">
                  
                  {/* Card head accent */}
                  <div className="flex items-center justify-between border-b border-white/10 pb-5 mb-5">
                    <div className="flex items-center gap-3">
                      <div className="px-3.5 py-1 bg-[#C48C4A] text-black text-[9px] font-mono font-bold tracking-widest uppercase rounded-full">
                        Identity Connection
                      </div>
                      <span className="w-2 h-2 rounded-full bg-green-400 animate-pulse"></span>
                    </div>
                    <span className="text-[10px] font-mono text-[#C48C4A] uppercase tracking-widest font-bold">Thabo Thema</span>
                  </div>

                  <div className="space-y-4 mb-6">
                    <h3 className="text-lg font-bold uppercase tracking-wider text-[#C48C4A]">
                      Creative Mind & Strategist
                    </h3>
                    <p className="text-xs sm:text-sm text-white/75 leading-relaxed font-sans">
                      Creative Designer with over <strong className="text-white font-bold text-sm">10 years</strong> of experience developing impactful visual identities, marketing campaigns, and brand ecosystems. Passionate about transforming complex business challenges into compelling visual stories that engage.
                    </p>
                  </div>

                  {/* Properly populated Thabo Thema details, removing all Governor mismatches */}
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-[11px] font-mono text-white/60 pt-4 border-t border-white/10">
                    <div className="space-y-1">
                      <div className="text-[9px] uppercase tracking-widest text-[#C48C4A] font-medium">EMAIL DISPATCH</div>
                      <a 
                        href="mailto:themathabo6@gmail.com" 
                        className="text-white hover:text-[#C48C4A] hover:underline cursor-pointer flex items-center gap-1 font-bold tracking-wide transition-colors"
                      >
                        themathabo6@gmail.com
                        <ArrowUpRight className="w-3.5 h-3.5 text-[#C48C4A]" />
                      </a>
                    </div>

                    <div className="space-y-1">
                      <div className="text-[9px] uppercase tracking-widest text-[#C48C4A] font-medium">MOBILE CORE (+27)</div>
                      <div 
                        className="text-white hover:underline cursor-pointer flex items-center gap-1.5 font-bold"
                        onClick={() => copyToClipboard("+27 78 088 5105", "Thabo Thema Phone")}
                      >
                        +27 78 088 5105
                      </div>
                    </div>
                  </div>

                </div>

                {/* Gap to allow visual bridge section flow */}
                <div className="h-4" />

                {/* 2. BOTTOM CARD: THE ARSENAL PROFILE SKILLS RATING */}
                <div className="text-white p-6 sm:p-8 rounded-[2.5rem]">
                  
                  <div className="space-y-5">
                    <div className="flex items-center justify-between text-[11px] font-mono tracking-widest uppercase text-white/50 border-b border-white/10 pb-4 mb-2">
                      <span>Core Arsenal</span>
                      <span className="text-[#C48C4A]">Power Matrix</span>
                    </div>

                    <div className="space-y-4">
                      {skillsWithDots.map((sk, index) => (
                        <div key={index} className="flex items-center justify-between text-xs font-mono">
                          <span className="text-white/90 uppercase tracking-wide font-medium">{sk.name}</span>
                          <div className="flex items-center gap-1.5">
                            {Array.from({ length: 5 }).map((_, i) => (
                              <span 
                                key={i} 
                                className={`w-2.5 h-2.5 rounded-full ${
                                  i < sk.dots ? 'bg-[#C48C4A]' : 'bg-white/10'
                                }`}
                              />
                            ))}
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* Liquid Watermark */}
                  <div className="pt-6 mt-6 border-t border-white/10 flex items-center justify-between text-[8px] font-mono tracking-widest text-white/30 uppercase">
                    <span>LIQUID STATE BLENDED</span>
                    <span>KULTURESHOK // CONSOLE</span>
                  </div>

                </div>

              </div>

              {/* Flash alert inside the card hub */}
              {copiedText && (
                <div className="absolute top-[20px] right-[20px] z-50 bg-[#C48C4A] text-black font-mono text-[9px] font-bold py-1 px-3 uppercase tracking-widest shadow-xl">
                  Copied: {copiedText}
                </div>
              )}

            </div>

          </motion.div>

          {/* RIGHT COL (COL-SPAN-7): TYPOGRAPHY & INTERACTIVE TAB CONSOLE */}
          <motion.div 
            style={{ y: yRight }}
            className="lg:col-span-7 flex flex-col justify-start space-y-12 z-10"
          >
            
            {/* Massive Swiss / Isabella-Style Bold Name Block */}
            <div className="space-y-4">
              <span className="text-[10px] font-mono font-bold tracking-[0.3em] text-[#C48C4A] uppercase block">
                CREATIVE STORYTELLER / DESIGNER
              </span>
              
              <h1 className="text-6xl sm:text-8xl lg:text-9xl font-black text-[#151516] tracking-tighter leading-[0.8] uppercase transition-all duration-500">
                Thabo<br />Thema
              </h1>
              
              <div className="flex flex-wrap items-center gap-x-4 gap-y-2 text-xs text-[#C48C4A] font-mono tracking-widest uppercase pt-2">
                <span>Core Creator</span>
                <span className="text-black/20">|</span>
                <span>3D & Brand Lead</span>
                <span className="text-black/20">|</span>
                <span>10+ Years</span>
              </div>
            </div>

            {/* TAB CONSOLE BOARD AND DETAILS GRID */}
            <div className="bg-white/45 p-6 sm:p-10 border border-black/5 rounded-[2.5rem] shadow-sm relative overflow-hidden backdrop-blur-md space-y-8">
              
              {/* Tabs buttons bar */}
              <div className="flex items-center border-b border-black/15 pb-6 mb-4 gap-6 flex-wrap">
                <button
                  onClick={() => setActiveTab('experience')}
                  className={`py-2 text-[11px] font-mono font-bold uppercase tracking-widest cursor-pointer border-b-2 transition-all ${
                    activeTab === 'experience' ? 'border-[#C48C4A] text-[#151516]' : 'border-transparent text-black/40 hover:text-black/80'
                  }`}
                >
                  Experience Timeline
                </button>
                
                <button
                  onClick={() => setActiveTab('skills')}
                  className={`py-2 text-[11px] font-mono font-bold uppercase tracking-widest cursor-pointer border-b-2 transition-all ${
                    activeTab === 'skills' ? 'border-[#C48C4A] text-[#151516]' : 'border-transparent text-black/40 hover:text-black/80'
                  }`}
                >
                  Core Competencies
                </button>

                <button
                  onClick={() => setActiveTab('achievements')}
                  className={`py-2 text-[11px] font-mono font-bold uppercase tracking-widest cursor-pointer border-b-2 transition-all ${
                    activeTab === 'achievements' ? 'border-[#C48C4A] text-[#151516]' : 'border-transparent text-black/40 hover:text-black/80'
                  }`}
                >
                  Global Accolades
                </button>
              </div>

              {/* Animated Display pane */}
              <AnimatePresence mode="wait">
                {activeTab === 'experience' && (
                  <motion.div
                    key="exp-timeline"
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -10 }}
                    transition={{ duration: 0.3 }}
                    className="space-y-6"
                  >
                    
                    {/* Horizontal drawer selection */}
                    <div className="flex flex-wrap gap-2 mb-6">
                      {experiences.map((exp, idx) => (
                        <button
                          key={idx}
                          onClick={() => setActiveExpIndex(idx)}
                          className={`px-4 py-2 text-[9px] font-mono uppercase tracking-widest cursor-pointer rounded-none border transition-all ${
                            activeExpIndex === idx
                              ? 'bg-[#1A1A1B] text-white border-[#1A1A1B]'
                              : 'bg-transparent border-black/10 text-black/60 hover:bg-black/5 hover:text-black'
                          }`}
                        >
                          {exp.company}
                        </button>
                      ))}
                    </div>

                    {/* Active detailed display item */}
                    <div className="space-y-6">
                      
                      <div className="border-b border-black/10 pb-4">
                        <div className="text-[10px] font-mono tracking-wider text-[#C48C4A] font-bold uppercase mb-1">
                          Active Career Station ({experiences[activeExpIndex].period})
                        </div>
                        <h4 className="text-xl sm:text-2xl font-black text-[#151516] uppercase tracking-tight">
                          {experiences[activeExpIndex].role}
                        </h4>
                        <p className="text-xs uppercase font-mono text-black/50 tracking-widest mt-0.5">
                          @ {experiences[activeExpIndex].company}
                        </p>
                      </div>

                      <ul className="space-y-3.5">
                        {experiences[activeExpIndex].points.map((pt, index) => (
                          <li key={index} className="flex items-start gap-3">
                            <span className="w-1.5 h-1.5 bg-[#C48C4A] shrink-0 mt-2 rotate-45" />
                            <p className="text-xs sm:text-sm text-black/75 leading-relaxed">
                              {pt}
                            </p>
                          </li>
                        ))}
                      </ul>

                      {/* Reference verification matrix */}
                      <div className="bg-black/5 p-5 border border-black/5 rounded-[1.5rem] mt-8 text-xs font-mono space-y-3">
                        <div className="text-[9px] uppercase tracking-widest text-[#C48C4A] font-bold">
                          REFERENCE VALIDATION HUB
                        </div>
                        
                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                          {experiences[activeExpIndex].references.map((rf, idx) => (
                            <div key={idx} className="space-y-1">
                              <div className="font-bold text-black uppercase flex items-center gap-1.5">
                                <UserCheck className="w-3.5 h-3.5 text-[#C48C4A]" />
                                {rf.name}
                              </div>
                              <div className="text-black/60 flex items-center gap-1.5">
                                <Phone className="w-3 h-3 opacity-60" />
                                <span 
                                  onClick={() => copyToClipboard(rf.contact, rf.name)} 
                                  className="cursor-pointer hover:underline hover:text-black font-semibold"
                                >
                                  {rf.contact}
                                </span>
                              </div>
                              {rf.email && (
                                <div className="text-black/60 flex items-center gap-1.5 break-all">
                                  <Mail className="w-3 h-3 opacity-60" />
                                  <span 
                                    onClick={() => copyToClipboard(rf.email!, rf.name)}
                                    className="cursor-pointer hover:underline hover:text-black font-semibold"
                                  >
                                    {rf.email}
                                  </span>
                                </div>
                              )}
                            </div>
                          ))}
                        </div>
                      </div>

                    </div>

                  </motion.div>
                )}

                {activeTab === 'skills' && (
                  <motion.div
                    key="competencies"
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -10 }}
                    transition={{ duration: 0.3 }}
                    className="space-y-6"
                  >
                    <div className="space-y-1 border-b border-black/10 pb-4 mb-4">
                      <h4 className="text-lg font-bold text-[#151516] uppercase tracking-wide">
                        Core Competencies
                      </h4>
                      <p className="text-xs text-black/40 font-mono uppercase tracking-wider">
                        Strategic Skillsets and Execution Capabilities
                      </p>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      {[
                        "Graphic Design & Art Direction",
                        "Brand Identity & Corporate Ecosystems",
                        "Creative Direction & Leadership",
                        "Visual Communication Structures",
                        "Publication & Editorial Layout Design",
                        "User Interface (UI) Design & Prototyping",
                        "Motion Graphics & Dynamic Compositing",
                        "Creative Storytelling & Social Engagement"
                      ].map((skill, index) => (
                        <div key={index} className="flex items-center gap-3 p-3 bg-black/5 hover:bg-black/10 transition-colors">
                          <CheckCircle2 className="w-4 h-4 text-[#C48C4A] shrink-0" />
                          <span className="text-xs font-sans uppercase tracking-[0.05em] text-black/80 font-bold">
                            {skill}
                          </span>
                        </div>
                      ))}
                    </div>

                    {/* Academic block */}
                    <div className="mt-8 pt-6 border-t border-black/10">
                      <div className="text-[10px] font-mono uppercase tracking-widest text-[#C48C4A] font-bold mb-2">
                        Academic Credentialing
                      </div>
                      <div className="text-xs text-black/75 leading-relaxed bg-[#1A1A1B] text-white p-5 rounded-[1.5rem] relative">
                        <strong className="text-white block uppercase text-[11px] tracking-widest font-mono text-[#C48C4A] mb-1">
                          University of Johannesburg
                        </strong>
                        National Diploma in Graphic Design & Digital Communication
                        <div className="text-[9px] text-white/40 block mt-1 font-mono uppercase tracking-widest">
                          Completed: 2003 · Malvern High School Matric Core
                        </div>
                      </div>
                    </div>

                  </motion.div>
                )}

                {activeTab === 'achievements' && (
                  <motion.div
                    key="awards"
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -10 }}
                    transition={{ duration: 0.3 }}
                    className="space-y-8"
                  >
                    <div className="space-y-1 border-b border-black/10 pb-4">
                      <h4 className="text-lg font-bold text-[#151516] uppercase tracking-wide">
                        Global Accolades & Milestones
                      </h4>
                      <p className="text-xs text-black/40 font-mono uppercase tracking-wider">
                        Validated Industry Contributions & Awards Portfolio
                      </p>
                    </div>

                    <div className="space-y-6">
                      {awards.map((aw, index) => (
                        <div key={index} className="relative pl-14 group">
                          
                          {/* Bullet offset dates */}
                          <div className="absolute left-0 top-1 text-[13px] font-mono font-bold text-[#C48C4A] group-hover:scale-105 transition-transform">
                            {aw.year}
                          </div>

                          <div className="space-y-1">
                            <h5 className="text-sm font-black uppercase text-[#151516] tracking-tight flex items-center gap-2">
                              {aw.title}
                            </h5>
                            
                            <div className="text-[10px] uppercase font-mono tracking-widest text-black/40 font-semibold">
                              {aw.loc}
                            </div>

                            <p className="text-xs text-black/70 leading-relaxed max-w-xl">
                              {aw.desc}
                            </p>
                          </div>

                        </div>
                      ))}
                    </div>

                  </motion.div>
                )}
              </AnimatePresence>

            </div>

            {/* Interactive Showcase Folder (Aceternity UI Pro Style) */}
            <div className="mt-12">
              <FolderShowcase onOpenPortfolio={onOpenPortfolio} />
            </div>

          </motion.div>

        </div>


        {/* Floating Dock Hovering Assembly */}
        <div className="my-16 flex justify-center w-full relative z-20 overflow-visible">
          <FloatingDock />
        </div>


        {/* ================= CONNECT TERMINAL SOCIAL GRIDS ================= */}
        <div id="socials-matrix" className="bg-[#1A1A1B] text-white p-8 sm:p-12 rounded-[2.5rem] relative overflow-hidden text-center shadow-xl">
          <div className="absolute inset-0 bg-gradient-to-tr from-black/20 via-transparent to-white/5 pointer-events-none" />
          
          <div className="max-w-2xl mx-auto space-y-6 relative z-10">
            <h3 className="text-xl sm:text-2xl font-black uppercase tracking-wider text-[#C48C4A]">
              Connect With KultureShok Station
            </h3>
            
            <p className="text-xs sm:text-sm text-white/50 leading-relaxed max-w-md mx-auto">
              Ready to explore premium brand ecosystems, campaign templates, and high-impact digital storytelling.
            </p>

            <div className="flex flex-col sm:flex-row items-center justify-center gap-3 pt-2">
              <a 
                href="mailto:themathabo6@gmail.com"
                className="w-full sm:w-auto px-8 py-3.5 bg-white text-black text-xs font-bold uppercase tracking-[0.2em] transition-all hover:bg-neutral-200 text-center"
              >
                Inquire Directly
              </a>
              <a 
                href="https://wa.me/27780885105"
                target="_blank"
                rel="noopener noreferrer"
                className="w-full sm:w-auto px-8 py-3.5 border border-white/20 text-white text-xs font-bold uppercase tracking-[0.2em] transition-all hover:bg-white/5 text-center"
              >
                Connect
              </a>
            </div>

            {/* Social linkages Grid */}
            <div className="border-t border-white/10 pt-8 mt-10 grid grid-cols-2 sm:grid-cols-4 gap-6">
              {socialHandles.map((sc, idx) => (
                <a 
                  key={idx} 
                  href={sc.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="space-y-1 block text-center font-mono group"
                >
                  <div className="text-[9px] uppercase text-[#C48C4A] tracking-wider font-bold font-mono">
                    {sc.platform}
                  </div>
                  <div className="text-[11px] font-black tracking-tight text-white group-hover:text-[#C48C4A] transition-colors flex items-center justify-center gap-1">
                    {sc.handle}
                    <ArrowUpRight className="w-3 h-3 opacity-40 group-hover:opacity-100 transition-opacity" />
                  </div>
                </a>
              ))}
            </div>

          </div>
        </div>

      </div>

    </motion.section>
  );
}
