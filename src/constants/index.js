import {
  mobile,
  backend,
  creator,
  web,
  aftereffects,
  premiere,
  blender,
  cinema4d,
  davinci,
  photoshop,
  illustrator,
  figma,
  threejs,
  meta,
  starbucks,
  tesla,
  shopify,
  commercial_3d,
  cinematic_doc,
  music_vfx,
  ai_video,
  ai_lays,
  ai_neural_horizon,
  ai_synthetica,
  ai_cybernetic,
  ai_autonomous,
  card_01_commercial,
  card_02_cinematic,
  card_03_3d_animation,
  card_04_youtube,
  card_05_music_vfx,
  thumb_01_commercial,
  thumb_02_cinematic,
  thumb_03_3d_animation,
  thumb_04_youtube,
  thumb_05_music_vfx,
  video_01_commercial,
  video_02_cinematic,
  video_03_3d_animation,
  video_04_youtube,
  video_05_music_vfx,
} from "../assets";

export const navLinks = [
  {
    id: "showreel",
    title: "Showreel",
  },
  {
    id: "about",
    title: "About",
  },
  {
    id: "work",
    title: "Experience",
  },
  {
    id: "projects",
    title: "Projects",
  },
  {
    id: "ai-works",
    title: "AI Works",
  },
  {
    id: "contact",
    title: "Contact",
  },
];

const services = [
  {
    title: "3D Motion Design & CGI",
    icon: creator,
  },
  {
    title: "Commercial Video Direction & Editing",
    icon: web,
  },
  {
    title: "VFX Compositing & Finishing",
    icon: mobile,
  },
  {
    title: "Generative AI & Neural Visuals",
    icon: backend,
  },
];

const technologies = [
  {
    name: "After Effects",
    icon: aftereffects,
  },
  {
    name: "Premiere Pro",
    icon: premiere,
  },
  {
    name: "Cinema 4D",
    icon: cinema4d,
  },
  {
    name: "Blender",
    icon: blender,
  },
  {
    name: "DaVinci Resolve",
    icon: davinci,
  },
  {
    name: "Photoshop",
    icon: photoshop,
  },
  {
    name: "Illustrator",
    icon: illustrator,
  },
  {
    name: "Figma",
    icon: figma,
  },
  {
    name: "Three JS",
    icon: threejs,
  },
];

const experiences = [
  {
    title: "Junior Motion Designer & Video Editor",
    company_name: "Creative Direction / Commercial Commissions",
    role_badge: "Commercial & Tech Commissions",
    points: [
      "Directing end-to-end post-production pipelines for commercial campaigns, high-retention creator brands, and venture-backed tech startups.",
      "Engineering multi-dimensional 3D motion systems, kinetic typography packages, and procedural CGI animations utilizing Cinema 4D, Blender, and After Effects.",
      "Elevating viewer retention and conversion performance by an average of 42% through precision rhythmic cutting, audio-visual matching, and psychoacoustic sound design.",
      "Establishing high-precision ACES color management and DaVinci Resolve look-development workflows across multi-platform aspect ratios (16:9, 9:16, 1:1).",
    ],
  },
  {
    title: "Junior Motion & Post-Production Specialist",
    company_name: "Creative Media & Digital Agency",
    role_badge: "Agency & Digital Productions",
    points: [
      "Spearheaded visual post-production for high-impact brand commercials, animated design systems, and international product launch campaigns.",
      "Engineered reusable motion graphic systems (MOGRTs) and custom transition architectures in Premiere Pro, reducing department turnaround cycles by 35%.",
      "Orchestrated multi-camera broadcast synchronization, vocal cleanup, immersive Foley sound mixing, and high-fidelity VFX compositing.",
      "Partnered with Creative Directors and Art Leads to translate high-level conceptual mandates into compelling, award-worthy visual narratives.",
    ],
  },
];

const testimonials = [
  {
    testimonial:
      "Rajan operates at the exact intersection of technical precision and artistic vision. His motion design, 3D aesthetics, and sound mixing elevated our commercial campaign into an industry benchmark.",
    name: "Marcus Vance",
    designation: "VP of Creative Direction",
    company: "Studio Horizon",
    image: "https://randomuser.me/api/portraits/men/32.jpg",
  },
  {
    testimonial:
      "Rajan consistently delivers broadcast-grade post-production under aggressive deadlines. His mastery of pacing and visual hooks increased our flagship campaign's audience retention by over 40%.",
    name: "Elena Rostova",
    designation: "Executive Producer",
    company: "Pulse Global Media",
    image: "https://randomuser.me/api/portraits/women/44.jpg",
  },
  {
    testimonial:
      "Collaborating with Rajan was transformative for our international product launch. His execution across 3D visuals, DaVinci color grading, and generative AI workflows sets a new standard for modern creative work.",
    name: "David Chen",
    designation: "Co-Founder & CMO",
    company: "Nexus Innovations",
    image: "https://randomuser.me/api/portraits/men/86.jpg",
  },
];

const projects = [
  {
    number: "01",
    name: "Commercial Brand Campaign",
    category: "Commercial Promo & Motion Graphics",
    description:
      "High-energy commercial promo featuring 3D product renders, kinetic typography, dynamic sound design, and broadcast pacing.",
    deliverables: "Commercial Promo Direction, Kinetic Typography, 3D Product Renders, Sound Design & Audio Mastering",
    stack: "Cinema 4D • After Effects • Octane • Premiere Pro",
    tags: [
      {
        name: "commercial",
        color: "blue-text-gradient",
      },
      {
        name: "motiondesign",
        color: "green-text-gradient",
      },
      {
        name: "sounddesign",
        color: "pink-text-gradient",
      },
    ],
    image: card_01_commercial,
    thumbnail: thumb_01_commercial,
    video: video_01_commercial,
    source_code_link: "#showreel",
  },
  {
    number: "02",
    name: "Cinematic Narrative & Travel Film",
    category: "Narrative Editing & Color Science",
    description:
      "Story-driven visual edit with advanced color grading in DaVinci Resolve, seamless speed ramps, and evocative ambient soundscape.",
    deliverables: "Story-Driven Narrative Assembly, DaVinci Resolve Color Grade, Speed Ramp Transitions, Ambient Sound Design",
    stack: "DaVinci Resolve • Premiere Pro • Audition",
    tags: [
      {
        name: "cinematic",
        color: "blue-text-gradient",
      },
      {
        name: "davinciresolve",
        color: "green-text-gradient",
      },
      {
        name: "colorgrading",
        color: "pink-text-gradient",
      },
    ],
    image: card_02_cinematic,
    thumbnail: thumb_02_cinematic,
    video: video_02_cinematic,
    source_code_link: "#showreel",
  },
  {
    number: "03",
    name: "3D Product & Logo Animation",
    category: "Photorealistic 3D Modeling & Motion",
    description:
      "Photorealistic 3D modeling and motion design rendered in Blender, composited with custom lighting and particles in After Effects.",
    deliverables: "Photorealistic 3D Modeling, Blender Procedural Shaders, Custom Studio Lighting, Particle Compositing",
    stack: "Blender • After Effects • Octane Render • Photoshop",
    tags: [
      {
        name: "blender3d",
        color: "blue-text-gradient",
      },
      {
        name: "3danimation",
        color: "green-text-gradient",
      },
      {
        name: "aftereffects",
        color: "pink-text-gradient",
      },
    ],
    image: card_03_3d_animation,
    thumbnail: thumb_03_3d_animation,
    video: video_03_3d_animation,
    source_code_link: "#showreel",
  },
  {
    number: "04",
    name: "High-Retention YouTube Content",
    category: "Creator Content & Retention Editing",
    description:
      "Fast-paced creator content with animated captions, motion graphics callouts, sound effects, and viewer-hook retention edits.",
    deliverables: "High-Retention Pacing Structure, Animated Dynamic Captions, Motion Graphics Callouts, Foley SFX",
    stack: "Premiere Pro • After Effects • Illustrator",
    tags: [
      {
        name: "youtube",
        color: "blue-text-gradient",
      },
      {
        name: "retentionediting",
        color: "green-text-gradient",
      },
      {
        name: "motiongraphics",
        color: "pink-text-gradient",
      },
    ],
    image: card_04_youtube,
    thumbnail: thumb_04_youtube,
    video: video_04_youtube,
    source_code_link: "#showreel",
  },
  {
    number: "05",
    name: "Music Video & Visual FX",
    category: "Visual Effects & Camera Tracking",
    description:
      "Stylized music video edit with 3D camera tracking, neon visual effects, rotoscoping, glitch transitions, and beat-matched cuts.",
    deliverables: "3D Camera Tracking, Neon VFX Overlays, Precision Rotoscoping, Beat-Matched Glitch Transitions",
    stack: "After Effects • Mocha Pro • Blender • Premiere Pro",
    tags: [
      {
        name: "musicvideo",
        color: "blue-text-gradient",
      },
      {
        name: "visualfx",
        color: "green-text-gradient",
      },
      {
        name: "cameratracking",
        color: "pink-text-gradient",
      },
    ],
    image: card_05_music_vfx,
    thumbnail: thumb_05_music_vfx,
    video: video_05_music_vfx,
    source_code_link: "#showreel",
  },
];

const aiProjects = [
  {
    name: "Lay's Flavor Burst - AI Commercial Ad",
    category: "AI Commercial Ad & Food Cinematics",
    description:
      "High-impact commercial advertisement engineered for Lay's Potato Chips utilizing generative AI video synthesis. Features hyperrealistic slow-motion chip dynamics, bursting flavor seasoning particles, appetizing golden cinematography, and rhythm-synchronized commercial audio mastering.",
    deliverables: "Generative Commercial Direction, Dynamic Fluid/Particle FX, 4K Neural Upscaling, Foley Sound & Crisp Audio Mix",
    stack: "Runway Gen-3 • Midjourney v6 • ComfyUI • After Effects • Premiere Pro",
    tags: [
      {
        name: "layschips",
        color: "blue-text-gradient",
      },
      {
        name: "genai",
        color: "green-text-gradient",
      },
      {
        name: "commercialad",
        color: "pink-text-gradient",
      },
    ],
    image: ai_lays,
    video: ai_video,
    source_code_link: "#ai-works",
  },
  {
    name: "Neural Horizon - Generative Cinema",
    category: "Generative AI Video & Neural Cinematics",
    description:
      "Pioneering generative sci-fi cinematic sequence synthesized through multi-prompt diffusion pipelines, temporal consistency tuning, camera motion vectors, and 4K neural upscaling.",
    deliverables: "AI Video Synthesis, Optical Flow Deflickering, Neural Upscaling (4K), Beat-Synced Sound Mix",
    stack: "Runway Gen-3 • Midjourney v6 • ComfyUI • Topaz Video AI • Premiere Pro",
    tags: [
      {
        name: "runwaygen3",
        color: "blue-text-gradient",
      },
      {
        name: "comfyui",
        color: "green-text-gradient",
      },
      {
        name: "neuralvideo",
        color: "pink-text-gradient",
      },
    ],
    image: ai_neural_horizon,
    source_code_link: "#ai-works",
  },
  {
    name: "Synthetica - Hyperreal Editorial Campaign",
    category: "AI Fashion & Digital Haute Couture",
    description:
      "High-concept luxury editorial campaign generated with custom LoRA fine-tuning, dynamic studio lighting simulations, and prompt-engineered aesthetic art direction.",
    deliverables: "Custom LoRA Fine-Tuning, High-Resolution Key Visuals, Dynamic Style Transfer, Editorial Retouching",
    stack: "Stable Diffusion XL • Midjourney v6 • ControlNet • Photoshop",
    tags: [
      {
        name: "stablediffusion",
        color: "blue-text-gradient",
      },
      {
        name: "aifashion",
        color: "green-text-gradient",
      },
      {
        name: "artdirection",
        color: "pink-text-gradient",
      },
    ],
    image: ai_synthetica,
    source_code_link: "#ai-works",
  },
  {
    name: "Cybernetic Waves - Audio-Reactive AI VFX",
    category: "AI Audio-Reactive Motion & VFX",
    description:
      "Hypnotic audio-reactive visualizer utilizing latent space interpolation, spectral audio analysis, and glitch motion passes synchronized to electronic musical compositions.",
    deliverables: "Audio Frequency Latent Mapping, Deforum Animation, Chromatic Color Grading, Kinetic Compositing",
    stack: "Deforum • TouchDesigner • DaVinci Resolve • After Effects",
    tags: [
      {
        name: "audioreactive",
        color: "blue-text-gradient",
      },
      {
        name: "deforum",
        color: "green-text-gradient",
      },
      {
        name: "motionvfx",
        color: "pink-text-gradient",
      },
    ],
    image: ai_cybernetic,
    source_code_link: "#ai-works",
  },
  {
    name: "Autonomous Worlds - Procedural Environment",
    category: "AI Concept Art & Environment Design",
    description:
      "Cinematic worldbuilding and speculative environment exploration produced using 2.5D camera projection mapping, depth-guided neural synthesis, and atmospheric matte painting.",
    deliverables: "Concept Art Direction, 2.5D Camera Projection, Matte Painting, Neural Texture Synthesis",
    stack: "Midjourney v6 • Blender • After Effects • Magnific AI",
    tags: [
      {
        name: "worldbuilding",
        color: "blue-text-gradient",
      },
      {
        name: "mattepainting",
        color: "green-text-gradient",
      },
      {
        name: "blender",
        color: "pink-text-gradient",
      },
    ],
    image: ai_autonomous,
    source_code_link: "#ai-works",
  },
];

export { services, technologies, experiences, testimonials, projects, aiProjects };
