import React from 'react';
import { FadeIn } from './FadeIn';
import { ProjectCard, ProjectData } from './ProjectCard';

interface ProjectsSectionProps {
  onSelectProject?: (project: ProjectData) => void;
}

/**
 * TODO(Emre): fill in description, highlights, githubUrl/liveUrl and images for each project.
 * Put screenshots in public/projects/<project-folder>/ and list them in `images`
 * (1-3 images look best; WebP or JPG around 1600px wide).
 */
const PROJECTS: ProjectData[] = [
  {
    id: 'project-1',
    number: '01',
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
    id: 'project-2',
    number: '02',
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
  {
    id: 'project-3',
    number: '03',
    title: 'Godot Engine Game Prototype',
    category: 'Godot • GDScript • Game Dev',
    role: 'Gameplay Programming',
    tools: 'Godot Engine, GDScript, Python',
    description: undefined,
    highlights: [],
    images: [],
    githubUrl: undefined,
    liveUrl: undefined,
  },
  {
    id: 'project-4',
    number: '04',
    title: 'Focus App',
    category: 'Flutter • Mobile',
    status: 'In Progress',
    role: 'Mobile App Architecture & UI',
    tools: 'Flutter, Dart, Local Storage, SQL',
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
