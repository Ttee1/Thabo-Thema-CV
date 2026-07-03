import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  ArrowLeft, 
  X, 
  ChevronLeft, 
  ChevronRight, 
  Share2, 
  ShieldCheck, 
  MoveUpRight,
  Maximize2
} from 'lucide-react';

interface PortfolioImage {
  id: number;
  url: string;
  title: string;
  category: string;
  desc: string;
}

interface Project {
  id: string;
  title: string;
  tagline: string;
  category: string;
  year: string;
  role: string;
  client: string;
  medium: string;
  coverImage: string;
  description: string;
  accentText?: string;
  accentTextGreen?: string;
  coordinates: string;
  images: PortfolioImage[];
}

interface PortfolioPageProps {
  onClose: () => void;
  initialProjectId?: string | null;
}

export default function PortfolioPage({ onClose, initialProjectId = null }: PortfolioPageProps) {
  const [selectedProjectId, setSelectedProjectId] = useState<string | null>(initialProjectId);
  const [selectedImageIndex, setSelectedImageIndex] = useState<number | null>(null);
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    // Force background to black and remove scrollbars on load if needed
    document.body.style.backgroundColor = '#000000';
    return () => {
      document.body.style.backgroundColor = '';
    };
  }, []);

  const projects: Project[] = [
    {
      id: "frio",
      title: "FRIO BRAND",
      tagline: "REIMAGINING THE SONIC LANDSCAPE OF MODERN BEVERAGE MARKETING THROUGH KINETIC TYPOGRAPHY AND SURREALIST VISUALS.",
      category: "VISUAL IDENTITY & MOTION",
      year: "2026",
      role: "LEAD CREATIVE",
      client: "FRIO BEVERAGES",
      medium: "3D Identity / OOH Campaign",
      coordinates: "EQ.GRID // SP.4-FRIO",
      coverImage: "https://bzfdhbhymlrbgrqiwmhi.supabase.co/storage/v1/object/public/Images%20&%20Videos/Portfolio/Frio%20Brand/1779468335841-019e5092-c643-74cb-a29c-ef075bcde8a7.png",
      description: "FRIO IS A VISIONARY BEVERAGE BRAND THAT CHALLENGES THE STATUS QUO. WE WERE TASKED WITH CREATING A LAUNCH CAMPAIGN THAT CAPTURES THE \"CHILL\" ESSENCE WHILE MAINTAINING A HIGH-ENERGY, FUTURISTIC VIBE.",
      accentText: "ENERGY",
      accentTextGreen: "IN GLASS.",
      images: [
        {
          id: 1,
          url: "https://bzfdhbhymlrbgrqiwmhi.supabase.co/storage/v1/object/public/Images%20&%20Videos/Portfolio/Frio%20Brand/1779468335841-019e5092-c643-74cb-a29c-ef075bcde8a7.png",
          title: "FRIO BRAND KEY VISUAL",
          category: "BRAND IDENTITY",
          desc: "High-contrast hero presentation combining minimal typography with sensory gradients."
        },
        {
          id: 2,
          url: "https://bzfdhbhymlrbgrqiwmhi.supabase.co/storage/v1/object/public/Images%20&%20Videos/Portfolio/Frio%20Brand/1779461139953-019e5025-a210-7b1b-b8e8-02a57a829a8d.png",
          title: "ALUMINIUM CAN ARCHITECTURE",
          category: "PRODUCT MOCKUP",
          desc: "Precision 3D modeling of the classic beverage can featuring clean branding guidelines."
        },
        {
          id: 3,
          url: "https://bzfdhbhymlrbgrqiwmhi.supabase.co/storage/v1/object/public/Images%20&%20Videos/Portfolio/Frio%20Brand/1778592149626-019e1c59-f8a8-778d-91d0-5787a0020e9b.png",
          title: "SENSORY FLUID GEOMETRY",
          category: "MOTION GRAPHIC ASSET",
          desc: "Liquid metaballs simulating pure icy refreshment in high-contrast matte black space."
        },
        {
          id: 4,
          url: "https://bzfdhbhymlrbgrqiwmhi.supabase.co/storage/v1/object/public/Images%20&%20Videos/Portfolio/Frio%20Brand/FRIO_Campaign_Poster_Duo.png",
          title: "CAMPAIGN POSTER DUO",
          category: "PRINT & EXHIBITION",
          desc: "Dual layout street posters juxtaposing bold sans-serif with refreshing color blocks."
        },
        {
          id: 5,
          url: "https://bzfdhbhymlrbgrqiwmhi.supabase.co/storage/v1/object/public/Images%20&%20Videos/Portfolio/Frio%20Brand/FRIO_Campaign_Story_Vertical.png",
          title: "SOCIAL CAMPAIGN STORY",
          category: "DIGITAL MARKETING",
          desc: "Sleek vertical composition optimized for modern mobile-first interactive channels."
        },
        {
          id: 6,
          url: "https://bzfdhbhymlrbgrqiwmhi.supabase.co/storage/v1/object/public/Images%20&%20Videos/Portfolio/Frio%20Brand/1778592247619-019e1c5b-7a71-72f9-8ffd-6849716436a5.png",
          title: "CHROMATIC GRADIENT WAVE",
          category: "BRAND GRAPHIC",
          desc: "Vibrant mesh gradients contrasting with deep slate elements to evoke cold, crisp temperatures."
        },
        {
          id: 7,
          url: "https://bzfdhbhymlrbgrqiwmhi.supabase.co/storage/v1/object/public/Images%20&%20Videos/1778593348369-019e1c6b-71c8-7c80-bbbd-0a8f3d0172f9.jpg",
          title: "AESTHETIC SPATIAL PRESENTATION",
          category: "EXHIBITION VISUAL",
          desc: "Atmospheric brand lifestyle mockup establishing a high-end editorial presence."
        },
        {
          id: 8,
          url: "https://bzfdhbhymlrbgrqiwmhi.supabase.co/storage/v1/object/public/Images%20&%20Videos/FRIO_Billboard_Roadside_Mockup.png",
          title: "ROADSIDE BILLBOARD SHOWCASE",
          category: "OUT-OF-HOME MEDIA",
          desc: "Industrial billboard mockup placing the campaign directly in an urban environment."
        }
      ]
    },
    {
      id: "kasi",
      title: "KASI ICE CREAM",
      tagline: "DRENCHING THE STREETS IN VIBRANT COLOURS AND BOLD URBAN FLAVOURS THROUGH GRAPHIC STORYTELLING.",
      category: "VISUAL IDENTITY & PACKAGING",
      year: "2026",
      role: "ART DIRECTOR",
      client: "KASI CO.",
      medium: "Packaging System / Social Campaign",
      coordinates: "EQ.GRID // KA.2-KASI",
      coverImage: "https://bzfdhbhymlrbgrqiwmhi.supabase.co/storage/v1/object/public/Images%20&%20Videos/Kasi%20Ice%20Cream/Kasi_Social_Post_3_Urban.png",
      description: "AN ULTRA-VIBRANT, YOUTH-CENTRIC CAMPAIGN CELEBRATING STREET SUBCULTURES, INCORPORATING BOLD URBAN GRAPHICS, AND TRANSITIONING TRADITIONAL FLAVOURS INTO AN INTERACTIVE SENSORY JOURNEY.",
      accentText: "STREET CULTURE",
      accentTextGreen: "IN SCOOPS.",
      images: [
        {
          id: 1,
          url: "https://bzfdhbhymlrbgrqiwmhi.supabase.co/storage/v1/object/public/Images%20&%20Videos/Kasi%20Ice%20Cream/Kasi_Social_Post_3_Urban.png",
          title: "KASI STREET SOCIAL",
          category: "CAMPAIGN KEY VISUAL",
          desc: "Urban social storytelling combining vibrant illustrations with raw concrete aesthetics."
        },
        {
          id: 2,
          url: "https://bzfdhbhymlrbgrqiwmhi.supabase.co/storage/v1/object/public/Images%20&%20Videos/Kasi%20Ice%20Cream/1781018289670-019eacf5-9fa8-7ab2-9d04-92c23e716afa.png",
          title: "STREET ART TYPOGRAPHY",
          category: "BRAND IDENTITY",
          desc: "Bold typographical treatments merging classic script styles with contemporary street tag style."
        },
        {
          id: 3,
          url: "https://bzfdhbhymlrbgrqiwmhi.supabase.co/storage/v1/object/public/Images%20&%20Videos/Kasi%20Ice%20Cream/1781025695603-019ead67-2358-7363-938e-0402fb8d3cd5.png",
          title: "NEON CHERRY CHILL",
          category: "PRODUCT COLLATERAL",
          desc: "High-contrast vector assets designed for vibrant local community pop-ups."
        },
        {
          id: 4,
          url: "https://bzfdhbhymlrbgrqiwmhi.supabase.co/storage/v1/object/public/Images%20&%20Videos/Kasi%20Ice%20Cream/1781028389986-019ead90-1a3a-7303-a744-f91f77447db2.jpeg",
          title: "KASI VIBES COVER",
          category: "EDITORIAL PACKAGING",
          desc: "Sleek, tactile branding elements juxtaposed against a striking minimalist layout."
        },
        {
          id: 5,
          url: "https://bzfdhbhymlrbgrqiwmhi.supabase.co/storage/v1/object/public/Images%20&%20Videos/Kasi%20Ice%20Cream/1781030986632-019eadb1-b723-7a17-b73e-cc20c6b1f6ae.png",
          title: "VIBRANT FLAVOUR SPECTRUM",
          category: "BRAND STRATEGY",
          desc: "Dynamic palette explorations showcasing high-octane fruit and cream infusions."
        },
        {
          id: 6,
          url: "https://bzfdhbhymlrbgrqiwmhi.supabase.co/storage/v1/object/public/Images%20&%20Videos/Kasi%20Ice%20Cream/1781074107521-019eb048-bf6d-70f9-be5e-bd5c2dd68c09.png",
          title: "MONO-LINE ICONOGRAPHY",
          category: "LINE ART ASSETS",
          desc: "Iconic street-focused badges utilized across modern apparel and merchandise items."
        },
        {
          id: 7,
          url: "https://bzfdhbhymlrbgrqiwmhi.supabase.co/storage/v1/object/public/Images%20&%20Videos/Kasi%20Ice%20Cream/Kasi%20Cream.jpg",
          title: "CREAMY TEXTURE COMPOSITION",
          category: "INGREDIENT ARTISTRY",
          desc: "An elegant, high-contrast close-up capturing the rich, velvety density of slow-churned gelato."
        },
        {
          id: 8,
          url: "https://bzfdhbhymlrbgrqiwmhi.supabase.co/storage/v1/object/public/Images%20&%20Videos/Kasi%20Ice%20Cream/Kasi%20editorial.jpg",
          title: "URBAN SCOOPS EDITORIAL",
          category: "CONCEPT PHOTOGRAPHY",
          desc: "High-fashion street capture placing the vibrant cones in deep contrasting shadows."
        },
        {
          id: 9,
          url: "https://bzfdhbhymlrbgrqiwmhi.supabase.co/storage/v1/object/public/Images%20&%20Videos/Kasi%20Ice%20Cream/Kasi_Social_Post_1_Picnic.png",
          title: "SUMMER PICNIC SOCIAL",
          category: "DIGITAL EXPERIENCE",
          desc: "Vibrant, illustrative digital asset celebrating outdoor leisure and shared sweet moments."
        },
        {
          id: 10,
          url: "https://bzfdhbhymlrbgrqiwmhi.supabase.co/storage/v1/object/public/Images%20&%20Videos/Kasi%20Ice%20Cream/Kasi_Social_Post_2_Beach.png",
          title: "COASTAL BREEZE EDITION",
          category: "DIGITAL EXPERIENCE",
          desc: "Vibrant seaside campaign asset highlighting the refreshing, playful nature of the collection."
        },
        {
          id: 11,
          url: "https://bzfdhbhymlrbgrqiwmhi.supabase.co/storage/v1/object/public/Images%20&%20Videos/Kasi%20Ice%20Cream/Kasi_Social_Post_4_Pool%20(1).png",
          title: "POOL PARTY SOCIAL",
          category: "DIGITAL EXPERIENCE",
          desc: "Dynamic, high-energy pool party illustration focusing on youth culture and social experiences."
        }
      ]
    },
    {
      id: "gec",
      title: "22ONSLOANE / GEC",
      tagline: "GLOBAL ENTREPRENEURSHIP CONGRESS VISUAL ECOSYSTEM & CAMPUS ACTIVATION SYSTEM.",
      category: "EVENT IDENTITY & SPATIAL DESIGN",
      year: "2017/18",
      role: "LEAD BRAND DESIGNER",
      client: "GEN AFRICA / 22ONSLOANE",
      medium: "Identity System / Environmental Graphics",
      coordinates: "EQ.GRID // SL.22-GEC",
      coverImage: "https://bzfdhbhymlrbgrqiwmhi.supabase.co/storage/v1/object/public/Images%20&%20Videos/22onsloane/GEC%20Brand/22onsloane%20arial%20view.jpg",
      description: "CRAFTING A COMPLETE VISUAL ECOSYSTEM FOR GEC 2017/18. THE PROJECT COMPRISES A FLEXIBLE GRAPHIC FRAMEWORK, WAYFINDING GRAPHICS, DYNAMIC STAGE ENVIRONMENTALS, AND HIGH-CONTRAST WAYPOINTS INTERSECTING GLOBAL STARTUP CULTURES.",
      accentText: "GLOBAL STARTUP",
      accentTextGreen: "ECOSYSTEM.",
      images: [
        {
          id: 1,
          url: "https://bzfdhbhymlrbgrqiwmhi.supabase.co/storage/v1/object/public/Images%20&%20Videos/22onsloane/GEC%20Brand/22onsloane%20arial%20view.jpg",
          title: "22ONSLOANE CAMPUS",
          category: "AERIAL LANDMARK",
          desc: "Panoramic aerial view of Africa's largest startup campus in Johannesburg activated during GEC 2017/18."
        },
        {
          id: 2,
          url: "https://bzfdhbhymlrbgrqiwmhi.supabase.co/storage/v1/object/public/Images%20&%20Videos/22onsloane/GEC%20Brand/20171113_105506.jpg",
          title: "CAMPUS LAUNCH CEREMONY",
          category: "HISTORIC ACTIVATION",
          desc: "Dignitaries and global business delegates gathered at the grand opening of the 22onSloane development incubator."
        },
        {
          id: 3,
          url: "https://bzfdhbhymlrbgrqiwmhi.supabase.co/storage/v1/object/public/Images%20&%20Videos/22onsloane/GEC%20Brand/20170316_090506.jpg",
          title: "CREATIVE WORKING WING",
          category: "SPATIAL ARCHITECTURE",
          desc: "Clean modular spatial layouts designed to foster rapid iteration and open entrepreneurial collaboration."
        },
        {
          id: 4,
          url: "https://bzfdhbhymlrbgrqiwmhi.supabase.co/storage/v1/object/public/Images%20&%20Videos/22onsloane/GEC%20Brand/DSC_7894.jpg",
          title: "GEN LEADERSHIP DIALOGUES",
          category: "EXECUTIVE SUMMIT",
          desc: "High-profile panel keynotes discussing financial integration and cross-border innovation networks."
        },
        {
          id: 5,
          url: "https://bzfdhbhymlrbgrqiwmhi.supabase.co/storage/v1/object/public/Images%20&%20Videos/22onsloane/GEC%20Brand/DSC_9622.jpg",
          title: "SUMMIT PLENARY HUB",
          category: "COMMUNITY PLATFORM",
          desc: "Ecosystem builders, founders, and international policymakers aligning during GEC session tracks."
        },
        {
          id: 6,
          url: "https://bzfdhbhymlrbgrqiwmhi.supabase.co/storage/v1/object/public/Images%20&%20Videos/22onsloane/GEC%20Brand/IMG_4201.jpg",
          title: "CO-INCUBATION LOUNGES",
          category: "INTERIOR BRANDING",
          desc: "Modern campus workstations dynamically configured to host active development teams and accelerators."
        },
        {
          id: 7,
          url: "https://bzfdhbhymlrbgrqiwmhi.supabase.co/storage/v1/object/public/Images%20&%20Videos/22onsloane/GEC%20Brand/IMG_6179.jpg",
          title: "REGIONAL COLLATIVE PAVILION",
          category: "EVENT GRAPHICS",
          desc: "High-contrast visual waypoints and ambient graphic installations greeting world delegates."
        },
        {
          id: 8,
          url: "https://bzfdhbhymlrbgrqiwmhi.supabase.co/storage/v1/object/public/Images%20&%20Videos/22onsloane/GEC%20Brand/_DSC5616.jpg",
          title: "GEC 2017 SUMMIT STAGE",
          category: "EVENT IDENTITY",
          desc: "Grand spatial activation showcasing keynotes and strategic panel talks during the GEC 2017 event."
        },
        {
          id: 9,
          url: "https://bzfdhbhymlrbgrqiwmhi.supabase.co/storage/v1/object/public/Images%20&%20Videos/22onsloane/GEC%20Brand/GEC%202017%20Visual.jpg",
          title: "GEC 2017 CORE VISUAL",
          category: "KEY ARTWORK",
          desc: "High-contrast dynamic creative visual incorporating rich graphic shapes and corporate identity systems."
        },
        {
          id: 10,
          url: "https://bzfdhbhymlrbgrqiwmhi.supabase.co/storage/v1/object/public/Images%20&%20Videos/22onsloane/GEC%20Brand/GEC%20Brand%20screenshots.jpg",
          title: "GEC BRAND ARCHITECTURE",
          category: "IDENTITY COLLATERAL",
          desc: "Comprehensive screenshots showcasing digital touchpoints, user journey wireframes, and layout configurations."
        },
        {
          id: 11,
          url: "https://bzfdhbhymlrbgrqiwmhi.supabase.co/storage/v1/object/public/Images%20&%20Videos/22onsloane/GEC%20Brand/GEC%20visual%20concept%202.jpg",
          title: "GEC GRAPHIC STUDY",
          category: "CONCEPT DESIGN",
          desc: "A vibrant exploration of abstract geographic vectors and organic elements designed for regional promotion."
        }
      ]
    },
    {
      id: "starbucks",
      title: "STARBUCKS POSTER BUILD",
      tagline: "A BOLD RE-IMAGINATION OF STARBUCKS EDITORIAL GRAPHICS AND POSTER DESIGN CELEBRATING COFFEE CRAFT.",
      category: "EDITORIAL & POSTER DESIGN",
      year: "2026",
      role: "VISUAL DIRECTOR",
      client: "STARBUCKS BRAND",
      medium: "Campaign Posters / Print Production",
      coordinates: "EQ.GRID // SB.1-STARBUCKS",
      coverImage: "https://bzfdhbhymlrbgrqiwmhi.supabase.co/storage/v1/object/public/Images%20&%20Videos/Starbucks%20Brand/1782742618588-019f13bd-3383-7979-b35e-159fc67ffef0.png",
      description: "RECONTEXTUALIZING THE STARBUCKS HERITAGE THROUGH BOLD HIGH-CONTRAST TYPOGRAPHY, RAW TEXTURES, AND EMOTIVE COFFEE DIALOGUES.",
      accentText: "COFFEE CRAFT",
      accentTextGreen: "IN PRINT.",
      images: [
        {
          id: 1,
          url: "https://bzfdhbhymlrbgrqiwmhi.supabase.co/storage/v1/object/public/Images%20&%20Videos/Starbucks%20Brand/1782742618588-019f13bd-3383-7979-b35e-159fc67ffef0.png",
          title: "OFFICIAL CAMPAIGN BANNER",
          category: "POSTER IDENTITY",
          desc: "Main campaign showcase poster detailing Starbucks heritage in a premium high-contrast editorial format."
        },
        {
          id: 2,
          url: "https://bzfdhbhymlrbgrqiwmhi.supabase.co/storage/v1/object/public/Images%20&%20Videos/Starbucks%20Brand/visual-director-1767539343684.png",
          title: "VISUAL DIRECTOR EDITORIAL",
          category: "KEY VISUAL",
          desc: "Master visual direction framework exploring high-contrast layouts and tactile brand aesthetics."
        },
        {
          id: 3,
          url: "https://bzfdhbhymlrbgrqiwmhi.supabase.co/storage/v1/object/public/Images%20&%20Videos/Starbucks%20Brand/591749821_1494454552680311_5251112285461611667_n.jpg",
          title: "SIREN SILHOUETTE POSTER",
          category: "POSTER ARTWORK",
          desc: "A bold re-interpretation of the iconic Starbucks Siren silhouette embedded with expressive typographic statements."
        },
        {
          id: 4,
          url: "https://bzfdhbhymlrbgrqiwmhi.supabase.co/storage/v1/object/public/Images%20&%20Videos/Starbucks%20Brand/591750833_1494452686013831_5382625202420316460_n.jpg",
          title: "ROASTING ARTISTRY SPREAD",
          category: "CAMPAIGN COLLATERAL",
          desc: "Tactile visual storytelling capturing the intense heat, aroma, and dedication behind the coffee roasting process."
        },
        {
          id: 5,
          url: "https://bzfdhbhymlrbgrqiwmhi.supabase.co/storage/v1/object/public/Images%20&%20Videos/Starbucks%20Brand/591840165_1494410496018050_77662589457588694_n.jpg",
          title: "COFFEE HERITAGE POSTER",
          category: "EDITORIAL DISPLAY",
          desc: "High-impact brand layout celebrating coffee farm origins, bean selection, and standard-setting quality."
        },
        {
          id: 6,
          url: "https://bzfdhbhymlrbgrqiwmhi.supabase.co/storage/v1/object/public/Images%20&%20Videos/Starbucks%20Brand/593360184_1494451236013976_4375647689206618906_n.jpg",
          title: "BREWING ELEVATION",
          category: "ADVERTISING ART",
          desc: "Dynamic composition featuring bold typographic hierarchy layered over dramatic dark textures."
        },
        {
          id: 7,
          url: "https://bzfdhbhymlrbgrqiwmhi.supabase.co/storage/v1/object/public/Images%20&%20Videos/Starbucks%20Brand/594964308_1494452692680497_8340529709527292601_n.jpg",
          title: "SENSORY HARMONY COMPOSITION",
          category: "BRAND STORYTELLING",
          desc: "Minimalist but evocative brand presentation emphasizing the deep connection between sensory pleasure and daily rituals."
        }
      ]
    },
    {
      id: "creative_design",
      title: "CREATIVE DESIGN",
      tagline: "A MULTI-DISCIPLINARY SHOWCASE OF HIGH-CONTRAST TYPOGRAPHIC ESSAYS, BIO-DIGITAL PACKAGING CONCEPTS, AND RETRO-FUTURE ARTIFACTS.",
      category: "EXPERIMENTAL ART & GRAPHICS",
      year: "2025",
      role: "CREATIVE DIRECTOR",
      client: "EQUILIBRIUM CONCEPTS",
      medium: "Visual Artworks / Experimental Print",
      coordinates: "EQ.GRID // CD.5-CREATIVE",
      coverImage: "https://bzfdhbhymlrbgrqiwmhi.supabase.co/storage/v1/object/public/Images%20&%20Videos/Creative%20Design/flux-2-max-20251222_a_recreate_the_image_i.jpeg",
      description: "AN INTENSIVE EXPLORATION INVESTIGATING THE RIFT BETWEEN CLASSIC TYPOGRAPHIC RESTRAINT AND RAW RETRO-FUTURE EXPRESSIONIST BRAND DESIGN.",
      accentText: "DESIGN EXPERIMENTS",
      accentTextGreen: "WITHOUT BOUNDS.",
      images: [
        {
          id: 1,
          url: "https://bzfdhbhymlrbgrqiwmhi.supabase.co/storage/v1/object/public/Images%20&%20Videos/Creative%20Design/flux-2-max-20251222_a_recreate_the_image_i.jpeg",
          title: "CHROME & FLUX COMPOSITION",
          category: "EXPERIMENTAL POSTER",
          desc: "A surreal cyber-organic key poster showcasing metallic liquid geometry, high-gloss gradients, and sharp technical grids."
        },
        {
          id: 2,
          url: "https://bzfdhbhymlrbgrqiwmhi.supabase.co/storage/v1/object/public/Images%20&%20Videos/Creative%20Design/Retro%20Tech.jpg",
          title: "RETRO-FUTURE TECH POSTER",
          category: "TYPOGRAPHIC DESIGN",
          desc: "Stark industrial typography and micro-gridded layouts structured to capture the architectural simplicity of retro-future computer interfaces."
        },
        {
          id: 3,
          url: "https://bzfdhbhymlrbgrqiwmhi.supabase.co/storage/v1/object/public/Images%20&%20Videos/Creative%20Design/263080931_3013000112361985_6128351557564609689_n.jpg",
          title: "HIGH-CONTRAST VECTOR FLYER",
          category: "BRAND POSTER",
          desc: "Clean graphic grids intersecting bold saturated neon outlines, structural wireframes, and layered editorial texts."
        },
        {
          id: 4,
          url: "https://bzfdhbhymlrbgrqiwmhi.supabase.co/storage/v1/object/public/Images%20&%20Videos/Creative%20Design/278267040_4723320934446184_262039070517471126_n.jpeg",
          title: "MONOCHROME EDITORIAL POSTER",
          category: "PRINT PRODUCTION",
          desc: "A high-impact print study showcasing stark contrast, balanced white space, and bold typography pairing across a clean layout."
        },
        {
          id: 5,
          url: "https://bzfdhbhymlrbgrqiwmhi.supabase.co/storage/v1/object/public/Images%20&%20Videos/Creative%20Design/633989388_1558926859566413_1783257501562354609_n.jpg",
          title: "KINETIC COLLAGE POSTER",
          category: "EXPRESSIVE GRAPHIC",
          desc: "Dynamic graphic composition blending expressive overlapping strokes, organic shapes, and structured geometric blocks."
        },
        {
          id: 6,
          url: "https://bzfdhbhymlrbgrqiwmhi.supabase.co/storage/v1/object/public/Images%20&%20Videos/Creative%20Design/ELT.jpg",
          title: "ELT CAMPAIGN POSTER",
          category: "EXHIBITION IDENTITY",
          desc: "A textured conceptual poster utilizing industrial typography, heavy tracking, and raw close-up portrait photography."
        },
        {
          id: 7,
          url: "https://bzfdhbhymlrbgrqiwmhi.supabase.co/storage/v1/object/public/Images%20&%20Videos/Creative%20Design/Ink%20Poster%20%20.jpg",
          title: "ORGANIC INK BLEED POSTER",
          category: "EXPERIMENTAL FLYER",
          desc: "A tactile print design showcasing organic ink bleed dispersion framed against sharp, disciplined sans-serif margins."
        },
        {
          id: 8,
          url: "https://bzfdhbhymlrbgrqiwmhi.supabase.co/storage/v1/object/public/Images%20&%20Videos/Creative%20Design/pic7.jpg",
          title: "CHROMATIC INTENSITY DISPLAY",
          category: "CONCEPTUAL POSTER",
          desc: "Saturated studio lighting poster study capturing high-contrast shadows, rich color grading, and evocative human silhouettes."
        },
        {
          id: 9,
          url: "https://bzfdhbhymlrbgrqiwmhi.supabase.co/storage/v1/object/public/Images%20&%20Videos/Creative%20Design/Pill%20Concept.jpg",
          title: "3D ORGANIC PILL POSTER",
          category: "PACKAGING STUDY",
          desc: "Futuristic digital art poster highlighting clinical, high-end medical capsule structures paired with sleek editorial labels."
        },
        {
          id: 10,
          url: "https://bzfdhbhymlrbgrqiwmhi.supabase.co/storage/v1/object/public/Images%20&%20Videos/Creative%20Design/Prompt.jpg",
          title: "PROMPT VECTOR ICON",
          category: "MINIMALIST POSTER",
          desc: "A stark corporate identity poster focusing on clean vector geometric shapes, sharp intersections, and bold emblem design."
        },
        {
          id: 11,
          url: "https://bzfdhbhymlrbgrqiwmhi.supabase.co/storage/v1/object/public/Images%20&%20Videos/Creative%20Design/Puma%20.jpg",
          title: "PUMA ADVERTISING SPREAD",
          category: "SPORT CAMPAIGN",
          desc: "High-octane sports campaign poster featuring kinetic panning motion blur, rich teal tones, and a sleek product placement."
        },
        {
          id: 12,
          url: "https://bzfdhbhymlrbgrqiwmhi.supabase.co/storage/v1/object/public/Images%20&%20Videos/Creative%20Design/xabamedia%20flyer%20outlines_2.jpg",
          title: "XABAMEDIA GRAPHIC FLYER",
          category: "LAYOUT OUTLINES",
          desc: "Stark vector wireframe grids and structural layout subdivisions combined with clean corporate messaging blocks."
        }
      ]
    }
  ];

  const activeProject = projects.find(p => p.id === selectedProjectId);

  const handleNext = (e: React.MouseEvent) => {
    e.stopPropagation();
    if (activeProject && selectedImageIndex !== null) {
      setSelectedImageIndex((selectedImageIndex + 1) % activeProject.images.length);
    }
  };

  const handlePrev = (e: React.MouseEvent) => {
    e.stopPropagation();
    if (activeProject && selectedImageIndex !== null) {
      setSelectedImageIndex((selectedImageIndex - 1 + activeProject.images.length) % activeProject.images.length);
    }
  };

  const copyShareLink = () => {
    navigator.clipboard.writeText(window.location.href);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <motion.div 
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
      className="fixed inset-0 z-50 overflow-y-auto bg-black text-white selection:bg-[#C48C4A]/30 font-sans"
    >
      <AnimatePresence mode="wait">
        {!selectedProjectId ? (
          /* =========================================================================
             1. MAIN EXHIBITION / SHOWROOM (Strictly matching Screenshot 1)
             ========================================================================= */
          <motion.div
            key="showroom"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.4 }}
            className="min-h-screen bg-black flex flex-col justify-between"
          >
            {/* Minimal Header */}
            <header className="sticky top-0 z-30 bg-black border-b border-white/10 py-6 px-6 md:px-12 flex items-center justify-between">
              <div 
                className="flex items-center gap-1 cursor-pointer font-sans" 
                onClick={() => setSelectedProjectId(null)}
              >
                <span className="font-extrabold text-white text-base tracking-widest uppercase">EQUILIBRIUM</span>
                <span className="font-extrabold text-[#C48C4A] text-base tracking-widest bg-black px-1 py-0.5 uppercase">STUDIO</span>
              </div>
              
              <div className="flex items-center gap-8 text-[11px] font-mono tracking-widest text-white/50">
                <button 
                  onClick={() => setSelectedProjectId(null)} 
                  className="hover:text-[#C48C4A] transition-colors uppercase bg-transparent border-none cursor-pointer"
                >
                  WORK
                </button>
                <span className="text-white/20">/</span>
                <button 
                  onClick={onClose} 
                  className="hover:text-[#C48C4A] transition-colors uppercase bg-transparent border-none cursor-pointer text-white"
                >
                  CLOSE [X]
                </button>
              </div>
            </header>

            {/* Core Hero Editorial section */}
            <main className="max-w-7xl mx-auto px-6 md:px-12 pt-12 pb-24 flex-1 w-full">
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start border-b border-white/10 pb-16 mb-16">
                <div className="lg:col-span-7 space-y-2">
                  <span className="text-[11px] font-mono tracking-[0.25em] text-[#C48C4A] uppercase font-bold block">
                    SELECTED WORKS
                  </span>
                  <h1 className="text-6xl sm:text-8xl md:text-[9.5rem] font-black uppercase tracking-tighter text-white leading-[0.85] font-sans">
                    ARCHIVE <br />
                    01-12
                  </h1>
                </div>

                <div className="lg:col-span-5 lg:pt-16 text-white/50 text-xs md:text-sm tracking-widest leading-relaxed uppercase max-w-md lg:ml-auto">
                  PROPELLING BRANDS THROUGH THE STRATOSPHERE OF DESIGN. FROM UNDERGROUND SUBCULTURES TO GLOBAL TECH GIANTS.
                </div>
              </div>

              {/* Three-Column Portfolio Cards (Images strictly fill the frame, text below) */}
              <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                {projects.map((proj) => (
                  <div 
                    key={proj.id} 
                    className="group cursor-pointer flex flex-col"
                    onClick={() => setSelectedProjectId(proj.id)}
                  >
                    {/* Image frame completely filled, aspect 3:4 */}
                    <div className="aspect-[3/4] w-full overflow-hidden bg-[#111] relative">
                      <img 
                        src={proj.coverImage} 
                        alt={proj.title}
                        className="w-full h-full object-cover grayscale opacity-90 group-hover:grayscale-0 group-hover:opacity-100 group-hover:scale-105 transition-all duration-700 ease-[0.16, 1, 0.3, 1]"
                        referrerPolicy="no-referrer"
                      />
                    </div>
                    {/* Text placement strictly below */}
                    <div className="flex items-center justify-between mt-4">
                      <h3 className="text-2xl font-black uppercase tracking-tighter text-white group-hover:text-[#C48C4A] transition-colors font-sans flex items-center gap-1.5">
                        <span>{proj.title}</span>
                        <MoveUpRight className="w-5 h-5 text-[#C48C4A] opacity-0 -translate-x-1 translate-y-1 group-hover:opacity-100 group-hover:translate-x-0 group-hover:translate-y-0 transition-all duration-300 ease-out shrink-0" />
                      </h3>
                      <span className="text-xs font-mono text-white/40">{proj.year}</span>
                    </div>
                  </div>
                ))}
              </div>
            </main>

            {/* Subdued footer */}
            <footer className="border-t border-white/10 py-8 text-center bg-black">
              <span className="text-[10px] font-mono tracking-[0.25em] text-white/30 uppercase">
                EQUILIBRIUM STUDIO SYSTEM © {new Date().getFullYear()}
              </span>
            </footer>
          </motion.div>
        ) : (
          /* =========================================================================
             2. CASE STUDY DETAIL VIEW (Strictly matching Screenshot 2, 3, 4)
             ========================================================================= */
          <motion.div
            key="case-study"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
            className="min-h-screen bg-black flex flex-col justify-between"
          >
            {/* Detail view Header */}
            <header className="sticky top-0 z-30 bg-black border-b border-white/10 py-6 px-6 md:px-12 flex items-center justify-between">
              <button 
                onClick={() => setSelectedProjectId(null)}
                className="group flex items-center gap-3 text-xs font-mono tracking-widest uppercase text-white/60 hover:text-white transition-colors cursor-pointer outline-none border-none bg-transparent"
              >
                <ArrowLeft className="w-4 h-4 text-[#C48C4A] group-hover:-translate-x-1 transition-transform" />
                <span>RETURN TO GALLERY</span>
              </button>

              <div 
                className="flex items-center gap-1 cursor-pointer font-sans" 
                onClick={() => setSelectedProjectId(null)}
              >
                <span className="font-extrabold text-white text-base tracking-widest uppercase">EQUILIBRIUM</span>
                <span className="font-extrabold text-[#C48C4A] text-base tracking-widest bg-black px-1 py-0.5 uppercase">STUDIO</span>
              </div>

              <div className="flex items-center gap-4">
                <button 
                  onClick={copyShareLink}
                  className="p-2 border border-white/10 hover:border-[#C48C4A]/40 rounded-none hover:bg-white/5 transition-all text-white/70 hover:text-white flex items-center justify-center cursor-pointer outline-none bg-transparent"
                  title="Share Case Study"
                >
                  <Share2 className="w-3.5 h-3.5" />
                </button>
                <button 
                  onClick={() => setSelectedProjectId(null)}
                  className="p-2 border border-white/10 hover:border-white/20 rounded-none hover:bg-white/5 text-white/70 hover:text-white flex items-center justify-center cursor-pointer outline-none bg-transparent"
                  title="Close Detail"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>
            </header>

            {/* Detail view Body Content */}
            <main className="max-w-7xl mx-auto px-6 md:px-12 pt-16 pb-24 flex-1 w-full">
              {/* Green breadcrumb */}
              <div className="text-[10px] font-mono tracking-[0.25em] text-[#C48C4A] uppercase font-bold mb-4 block">
                ARCHIVE / PROJECT 0{projects.findIndex(p => p.id === activeProject?.id) + 1}
              </div>

              {/* Massive Title Block (First word solid white, next words styled outline) */}
              <h1 className="text-6xl sm:text-8xl md:text-[11rem] font-black uppercase tracking-tighter leading-[0.85] font-sans">
                <span className="text-white block">{activeProject?.title.split(' ')[0]}</span>
                <span className="block text-transparent" style={{ WebkitTextStroke: "1.5px rgba(255,255,255,0.45)" }}>
                  {activeProject?.title.split(' ').slice(1).join(' ')}
                </span>
              </h1>

              {/* Tagline, Details table */}
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 pt-16 border-t border-white/10 mt-16 pb-16">
                {/* Left column: Tagline & badges */}
                <div className="lg:col-span-6 space-y-8">
                  <p className="text-xl sm:text-2xl font-bold uppercase tracking-tight text-white/90 leading-snug">
                    {activeProject?.tagline}
                  </p>
                  <div className="flex flex-wrap gap-2">
                    {activeProject?.category.split(' & ').map((tag) => (
                      <span key={tag} className="px-4 py-1.5 border border-white/25 rounded-full text-[9px] font-mono tracking-widest text-white/60">
                        {tag}
                      </span>
                    ))}
                    <span className="px-4 py-1.5 border border-white/25 rounded-full text-[9px] font-mono tracking-widest text-white/60">
                      {activeProject?.medium.split(' / ')[0]}
                    </span>
                  </div>
                </div>

                {/* Right column: Description & specs table */}
                <div className="lg:col-span-6 lg:pl-12 flex flex-col justify-between space-y-8 lg:space-y-0">
                  <p className="text-xs sm:text-sm text-white/50 tracking-wider leading-relaxed uppercase">
                    {activeProject?.description}
                  </p>

                  {/* Specification 3-column table */}
                  <div className="grid grid-cols-3 gap-4 pt-8 border-t border-white/10">
                    <div>
                      <span className="text-white/30 font-mono text-[9px] uppercase tracking-widest block mb-1">YEAR</span>
                      <span className="font-bold text-white text-xs font-mono">{activeProject?.year}</span>
                    </div>
                    <div>
                      <span className="text-white/30 font-mono text-[9px] uppercase tracking-widest block mb-1">CLIENT</span>
                      <span className="font-bold text-white text-xs font-mono uppercase truncate block" title={activeProject?.client}>
                        {activeProject?.client}
                      </span>
                    </div>
                    <div>
                      <span className="text-white/30 font-mono text-[9px] uppercase tracking-widest block mb-1">ROLE</span>
                      <span className="font-bold text-white text-xs font-mono uppercase truncate block" title={activeProject?.role}>
                        {activeProject?.role}
                      </span>
                    </div>
                  </div>
                </div>
              </div>

              {/* Grid Showcase of Case Study Elements (strictly without vignettes or blur effects, images fill frame) */}
              <div className="space-y-12">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-8 items-stretch">
                  {(() => {
                    const items: React.ReactNode[] = [];
                    activeProject?.images.forEach((img, idx) => {
                      if (idx === 1) {
                        items.push(
                          <div key="textual-brand-banner" className="aspect-[3/4] md:aspect-auto bg-[#070708] border border-white/10 flex flex-col justify-end p-8 sm:p-12 min-h-[350px]">
                            <h2 className="text-4xl sm:text-5xl md:text-6xl font-black uppercase tracking-tighter leading-none text-white font-sans">
                              {activeProject.accentText} <br />
                              CAPTURED <br />
                              <span className="text-[#C48C4A] underline decoration-[#C48C4A] decoration-2 underline-offset-4">
                                {activeProject.accentTextGreen}
                              </span>
                            </h2>
                          </div>
                        );
                      }

                      items.push(
                        <div 
                          key={img.id}
                          className="group relative overflow-hidden bg-black border border-white/10 cursor-pointer"
                          onClick={() => setSelectedImageIndex(idx)}
                        >
                          <div className="aspect-[3/4] w-full overflow-hidden">
                            <img 
                              src={img.url} 
                              alt={img.title} 
                              className="w-full h-full object-cover grayscale opacity-90 group-hover:grayscale-0 group-hover:opacity-100 group-hover:scale-105 transition-all duration-700 ease-out"
                              referrerPolicy="no-referrer"
                            />
                          </div>
                          {/* Elegant direct overlay details */}
                          <div className="absolute bottom-0 left-0 right-0 p-6 bg-gradient-to-t from-black via-black/80 to-transparent pt-12">
                            <div className="flex items-start justify-between">
                              <div>
                                <span className="text-[9px] font-mono tracking-widest text-[#C48C4A] uppercase block mb-1">
                                  {img.category}
                                </span>
                                <h4 className="text-base font-bold uppercase tracking-tight text-white">
                                  {img.title}
                                </h4>
                              </div>
                              <div className="bg-[#C48C4A]/10 border border-[#C48C4A]/25 p-1.5 text-[#C48C4A] opacity-0 translate-y-2 group-hover:opacity-100 group-hover:translate-y-0 transition-all duration-300 shrink-0">
                                <MoveUpRight className="w-4 h-4" />
                              </div>
                            </div>
                            <p className="text-xs text-white/40 font-sans mt-2 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                              {img.desc}
                            </p>
                          </div>
                        </div>
                      );
                    });

                    if (activeProject?.images.length === 1) {
                      items.push(
                        <div key="textual-brand-banner-single" className="aspect-[3/4] md:aspect-auto bg-[#070708] border border-white/10 flex flex-col justify-end p-8 sm:p-12 min-h-[350px]">
                          <h2 className="text-4xl sm:text-5xl md:text-6xl font-black uppercase tracking-tighter leading-none text-white font-sans">
                            {activeProject.accentText} <br />
                            CAPTURED <br />
                            <span className="text-[#C48C4A] underline decoration-[#C48C4A] decoration-2 underline-offset-4">
                              {activeProject.accentTextGreen}
                            </span>
                          </h2>
                        </div>
                      );
                    }

                    return items;
                  })()}
                </div>
              </div>
            </main>

            {/* Standard detail view footer */}
            <footer className="border-t border-white/10 py-10 bg-black text-center mt-12">
              <span className="text-[10px] font-mono tracking-[0.25em] text-white/30 uppercase">
                EQUILIBRIUM COGNITIVE EXHIBITION PORTAL
              </span>
            </footer>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Direct copy share toast */}
      <AnimatePresence>
        {copied && (
          <motion.div 
            initial={{ opacity: 0, y: 10, x: "-50%" }}
            animate={{ opacity: 1, y: 0, x: "-50%" }}
            exit={{ opacity: 0, y: -10, x: "-50%" }}
            className="fixed bottom-10 left-1/2 -translate-x-1/2 z-55 bg-[#C48C4A] text-black text-[10px] font-mono font-black tracking-[0.2em] uppercase px-6 py-3 border border-white/10 shadow-2xl"
          >
            <ShieldCheck className="w-4 h-4 inline mr-2" />
            <span>LINK_COPIED_TO_CLIPBOARD</span>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Immersive Fullscreen Lightbox Modal (Sharp, no blur effects) */}
      <AnimatePresence>
        {activeProject && selectedImageIndex !== null && (
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-55 bg-black flex flex-col justify-between p-6 select-none"
            onClick={() => setSelectedImageIndex(null)}
          >
            {/* Topbar inside Lightbox */}
            <div className="flex items-center justify-between z-10 border-b border-white/10 pb-4">
              <div className="flex items-center gap-4">
                <span className="text-xs font-mono text-[#C48C4A] font-extrabold uppercase bg-black px-2 py-0.5 border border-[#C48C4A]/30">
                  {activeProject.images[selectedImageIndex].category.toUpperCase()}
                </span>
                <span className="text-xs font-mono text-white/40 font-bold">
                  DIMENSION_0{selectedImageIndex + 1} OF 0{activeProject.images.length}
                </span>
              </div>
              <button 
                onClick={() => setSelectedImageIndex(null)}
                className="p-2 border border-white/10 hover:border-white/20 hover:bg-white/5 text-white/70 hover:text-white transition-all cursor-pointer outline-none bg-transparent"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Core Image Slide Area */}
            <div className="relative flex-1 w-full flex items-center justify-center max-h-[75vh] my-6">
              <button 
                onClick={handlePrev}
                className="absolute left-2 md:left-6 p-3.5 border border-white/10 bg-black hover:bg-[#C48C4A] hover:text-black text-white/70 transition-all z-10 cursor-pointer outline-none"
              >
                <ChevronLeft className="w-5 h-5" />
              </button>

              <motion.img 
                key={selectedImageIndex}
                initial={{ opacity: 0, scale: 0.98 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.98 }}
                transition={{ duration: 0.35 }}
                src={activeProject.images[selectedImageIndex].url} 
                alt={activeProject.images[selectedImageIndex].title} 
                className="max-w-full max-h-full object-contain border border-white/10"
                referrerPolicy="no-referrer"
                onClick={(e) => e.stopPropagation()} 
              />

              <button 
                onClick={handleNext}
                className="absolute right-2 md:right-6 p-3.5 border border-white/10 bg-black hover:bg-[#C48C4A] hover:text-black text-white/70 transition-all z-10 cursor-pointer outline-none"
              >
                <ChevronRight className="w-5 h-5" />
              </button>
            </div>

            {/* Description Area inside Lightbox */}
            <div className="max-w-2xl mx-auto text-center z-10 pb-6 border-t border-white/10 pt-4" onClick={(e) => e.stopPropagation()}>
              <h2 className="text-xl font-black uppercase text-white tracking-tight">
                {activeProject.images[selectedImageIndex].title}
              </h2>
              <p className="text-xs text-white/60 font-sans mt-2.5 leading-relaxed">
                {activeProject.images[selectedImageIndex].desc}
              </p>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.div>
  );
}
