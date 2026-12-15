import React from 'react';
import { FadeIn } from './FadeIn';
import { ProjectCard, ProjectData } from './ProjectCard';

interface ProjectsSectionProps {
  onSelectProject?: (project: ProjectData) => void;
}

/**
 * Project list shown on the page, in this order.
 * Screenshots live in public/projects/<project-folder>/.
 * TODO(Emre): add tech stack and your role for Ascend and Extendoroot; fill in projects 03 and 04.
 */
const PROJECTS: ProjectData[] = [
  {
    id: 'ascend',
    number: '01',
    title: 'Ascend',
    category: 'Mobile App • Android',
    status: 'Live on Google Play',
    role: undefined,
    tools: undefined,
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
    status: 'In Development',
    role: undefined,
    tools: 'Godot Engine, HTML5 export',
    description:
      'A 2D pixel-art strategy game about a lone tree recovering after a forest fire. You grow its roots through the soil to reach water, survive storms, heat waves and acid rain, and grow the tree until it brings the polluted air back under control. Playable in the browser on itch.io.',
    highlights: [
      'Root-growing mechanic: extend roots around rocks to find underground water',
      'Linked tree health, water and air pollution systems shaped by weather events',
      'Story cutscenes, difficulty settings and Turkish / English language support',
      'Built with Godot and exported to HTML5 so it runs in the browser',
    ],
    images: [
      '/projects/extendoroot/title.webp',
      '/projects/extendoroot/intro.webp',
      '/projects/extendoroot/healthy-tree.webp',
      '/projects/extendoroot/autumn-tree.webp',
      '/projects/extendoroot/drought.webp',
      '/projects/extendoroot/fire.webp',
    ],
    githubUrl: undefined,
    liveUrl: 'https://jeeareen-games.itch.io/extendoroot',
    liveLabel: 'Play on itch.io',
  },
  {
    id: 'project-3',
    number: '03',
    title: 'Full-Stack Web Platform',
    category: 'React • ASP.NET Core • SQL',
    role: 'Full-Stack Development',
    tools: 'React, ASP.NET Core, SQL, REST APIs',
    description: undefined,
    highlights: [],
    images: [],
    githubUrl: undefined,
    liveUrl: undefined,
  },
  {
    id: 'project-4',
    number: '04',
    title: 'Flutter Cross-Platform App',
    category: 'Flutter • Dart • REST API',
    role: 'Mobile Application Development',
    tools: 'Flutter, Dart, REST API, SQL',
    description: undefined,
    highlights: [],
    images: [],
    githubUrl: undefined,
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
