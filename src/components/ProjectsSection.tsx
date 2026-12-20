import React from 'react';
import { FadeIn } from './FadeIn';
import { ProjectCard, ProjectData } from './ProjectCard';

interface ProjectsSectionProps {
  onSelectProject?: (project: ProjectData) => void;
}

/**
 * Project list shown on the page, in this order.
 * Screenshots live in public/projects/<project-folder>/.
 * TODO(Emre): screenshots for Sonova and Factory Lab; your exact role in both.
 */
const PROJECTS: ProjectData[] = [
  {
    id: 'ascend',
    number: '01',
    title: 'Ascend',
    category: 'Flutter • Firebase • Android',
    status: 'Live on Google Play',
    role: 'Solo developer: design, development and release',
    tools: 'Flutter, Dart, Firebase',
    description:
      'A gamified productivity app that turns focus sessions and daily habits into an RPG. Every focused minute deals damage to a procrastination boss, finished quests earn XP, coins and loot chests, and your character levels up as you build better habits.',
    highlights: [
      'Battle Mode focus timer: pick a category (study, sport, reading, coding) and fight a boss with every focused minute',
      'Daily and weekly quests with progress tracking, XP, coins and chest rewards',
      'Character progression with levels, XP and Focus / Energy / Knowledge stats, plus a wardrobe for outfits',
      'Email and Google sign-in, streaks, leagues and clubs, and a built-in lo-fi music player',
    ],
    images: [
      '/projects/ascend/home.webp',
      '/projects/ascend/focus.webp',
      '/projects/ascend/quests.webp',
      '/projects/ascend/login.webp',
    ],
    imageLayout: 'phone',
    githubUrl: undefined,
    liveUrl: 'https://play.google.com/store/apps/details?id=com.everblake.ascend',
    liveLabel: 'Google Play',
  },
  {
    id: 'extendoroot',
    number: '02',
    title: 'Extendoroot',
    category: 'Godot • 2D Pixel Art • Strategy',
    status: 'Game Jam Project',
    role: 'Co-developer in a two-person team',
    tools: 'Godot Engine, HTML5 export',
    description:
      'A 2D pixel-art strategy game about a lone tree recovering after a forest fire. You grow its roots through the soil to reach water, survive storms, heat waves and acid rain, and grow the tree until it brings the polluted air back under control. Playable in the browser on itch.io.',
    highlights: [
      'Root-growing mechanic: extend roots around rocks to find underground water',
      'Linked tree health, water and air pollution systems shaped by weather events',
      'Story cutscenes, difficulty settings and Turkish / English language support',
      'Built with Godot as a two-person team and exported to HTML5 so it runs in the browser',
    ],
    images: [
      '/projects/extendoroot/title.webp',
      '/projects/extendoroot/drought.webp',
      '/projects/extendoroot/healthy-tree.webp',
      '/projects/extendoroot/fire.webp',
    ],
    githubUrl: undefined,
    liveUrl: 'https://jeeareen-games.itch.io/extendoroot',
    liveLabel: 'Play on itch.io',
  },
  {
    id: 'device-manual-rag',
    number: '03',
    title: 'Device Manual RAG Assistant',
    category: 'Python • RAG • Local LLM',
    status: 'Open Source',
    role: 'Solo developer',
    tools: 'Python, Streamlit, Microsoft Foundry Local, phi-3.5-mini, qwen3-embedding, SQLite',
    description:
      'An offline question-answering assistant for device manuals. Upload PDF manuals of phones, TVs or ovens and ask questions in plain language; it finds the relevant pages and answers with a local language model. Nothing leaves the machine: documents, questions and models all stay local.',
    highlights: [
      'Retrieval built from scratch: chunked PDFs, embeddings stored as SQLite BLOBs and cosine similarity search, no external vector database',
      'Hallucination guard: questions below a 0.58 similarity score skip the LLM and are rejected in about 1 second',
      'Tuned chunk size and top-K with an evaluation script, reaching 6/6 correct answers on the test set',
      'Streamlit UI with a multi-PDF library, streaming answers, a source and similarity panel and Markdown chat export',
    ],
    images: ['/projects/device-manual-rag/chat.webp'],
    githubUrl: 'https://github.com/EmreA3810/device-manual-rag',
    liveUrl: undefined,
  },
  {
    id: 'karanlik',
    number: '04',
    title: 'Karanlık',
    category: 'Vanilla JavaScript • HTML5 Canvas • Web Audio API',
    status: 'Playable in the browser',
    role: 'Solo developer',
    tools: 'Vanilla JavaScript, HTML5 Canvas, Web Audio API',
    description:
      'A horror maze escape game that runs in the browser. You find keys in pitch-dark labyrinths with only a flashlight that runs on battery, hide from monsters and piece the story together from notes you find on the way to the surface.',
    highlights: [
      'Story mode with 10 mazes and 3 save slots, plus endless mode and a daily maze with best times',
      'Three monster types that sense you differently: one sees your flashlight, one follows sound, one freezes in light',
      'Stealth tools: throw bottles to lure monsters, hide in closets with limited breath, manage flashlight battery',
      'Local two-player co-op with separate roles, plus three difficulty levels',
    ],
    images: ['/projects/karanlik/gameplay.webp', '/projects/karanlik/menu.webp'],
    githubUrl: undefined,
    liveUrl: 'https://karanlikgame.vercel.app/',
    liveLabel: 'Play now',
  },
  {
    id: 'sonova',
    number: '05',
    title: 'Sonova',
    category: 'Python • ESP32 • Signal Processing',
    status: 'In Progress',
    role: 'Computer engineering member of a five-person interdisciplinary team',
    tools: 'Python, NumPy FFT, ESP32 (Arduino), 16x2 LCD, USB serial',
    description:
      'A low-cost acoustic early-warning prototype for noisy workstations. A laptop microphone measures A-weighted sound levels and the dominant frequency in 5-second windows, and an ESP32-driven LCD shows a real-time prompt to wear hearing protection when noise gets dangerous. Built as a university team project (GLB 300).',
    highlights: [
      'Signal pipeline: 16 kHz capture, Hann-windowed FFT for dominant frequency and IEC 61672 A-weighting, sent to the ESP32 over serial',
      'Calibrated against a Class 2 sound level meter with 1.20 dB mean error and 95% alert accuracy over 20 trials',
      'In a 15-person user study, 93% put on hearing protection within 10 seconds with the display, versus 40% without it',
      'ESP32 firmware for a 16x2 LCD in 4-bit write-only mode, on a hardware budget of 562 TL',
    ],
    images: [],
    githubUrl: 'https://github.com/EmreA3810/sonova-glb300',
    liveUrl: undefined,
  },
  {
    id: 'factory-lab',
    number: '06',
    title: 'The Factory Lab',
    category: 'Python • Streamlit • Optimization',
    status: 'Hackathon Project',
    role: undefined,
    tools: 'Python, Streamlit, Pandas, GAMSPy',
    description:
      'A cyberpunk-themed management game where you recruit engineers, manage a budget and solve daily factory crises. An optimization model built with GAMSPy recommends the best team assignment under department constraints.',
    highlights: [
      'Recruitment and crisis gameplay loop across multiple levels, with budget carried between levels and bonuses for high efficiency',
      'GAMSPy optimization model that assigns staff to departments under skill and teamwork constraints',
      'Candidate cards with stats, hidden traits and role-based avatars',
      'Streamlit dashboard with a custom cyberpunk theme and session-state game flow',
    ],
    images: [],
    githubUrl: 'https://github.com/EmreA3810/FactoryLab',
    liveUrl: undefined,
  },
];

export const ProjectsSection: React.FC<ProjectsSectionProps> = ({ onSelectProject }) => {
  return (
    <section
      id="projects"
      className="relative w-full bg-[#0C0C0C] rounded-t-[40px] sm:rounded-t-[50px] md:rounded-t-[60px] -mt-10 sm:-mt-12 md:-mt-14 z-10 px-4 sm:px-6 md:px-10 pt-20 sm:pt-24 md:pt-32 pb-32"
    >
      {/* Heading: "Projects" */}
      <FadeIn delay={0} y={40} duration={0.7} className="w-full text-center mb-16 sm:mb-24">
        <h2
          className="hero-heading font-black uppercase leading-none tracking-tight text-center"
          style={{ fontSize: 'clamp(3rem, 12vw, 160px)' }}
        >
          Projects
        </h2>
        <p className="text-[#D7E2EA]/60 font-light text-sm sm:text-base max-w-xl mx-auto mt-4">
          Things I have built in web, mobile and game development. Open a card for details and links.
        </p>
      </FadeIn>

      {/* Sticky Stacking Project Cards */}
      <div className="relative w-full max-w-6xl mx-auto flex flex-col gap-12 sm:gap-16">
        {PROJECTS.map((project, index) => (
          <ProjectCard
            key={project.id}
            project={project}
            index={index}
            totalCards={PROJECTS.length}
            onSelectProject={onSelectProject}
          />
        ))}
      </div>
    </section>
  );
};
