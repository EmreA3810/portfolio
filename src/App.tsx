/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { HeroSection } from './components/HeroSection';
import { CodeProfileSection } from './components/CodeProfileSection';
import { AboutSection } from './components/AboutSection';
import { ServicesSection } from './components/ServicesSection';
import { ProjectsSection } from './components/ProjectsSection';
import { ContactModal } from './components/ContactModal';
import { ProjectModal } from './components/ProjectModal';
import { ProjectData } from './components/ProjectCard';
import { Footer } from './components/Footer';
import { LiquidCursor } from './components/LiquidCursor';
import { ScrollProgress } from './components/ScrollProgress';

export default function App() {
  const [isContactOpen, setIsContactOpen] = useState(false);
  const [selectedProject, setSelectedProject] = useState<ProjectData | null>(null);

  return (
    <div
      className="min-h-screen w-full bg-[#0C0C0C] text-[#D7E2EA] font-['Kanit',sans-serif] selection:bg-[#3D5AFE]/35 selection:text-white"
      style={{ overflowX: 'clip' }}
    >
      {/* Slim Top Viewport Scroll Progress Indicator */}
      <ScrollProgress />

      {/* Single-circle Liquid & Frosted Glass Cursor */}
      <LiquidCursor />

      {/* 1. Hero Section */}
      <HeroSection onContactClick={() => setIsContactOpen(true)} />

      {/* 2. Interactive Code Profile Section */}
      <CodeProfileSection />

      {/* 3. About Section */}
      <AboutSection onContactClick={() => setIsContactOpen(true)} />

      {/* 4. Services / Interests Section */}
      <ServicesSection />

      {/* 5. Projects Section */}
      <ProjectsSection
        onSelectProject={(project) => setSelectedProject(project)}
      />

      {/* Footer */}
      <Footer onContactClick={() => setIsContactOpen(true)} />

      {/* Interactive Contact & Project Preview Modals */}
      <ContactModal
        isOpen={isContactOpen}
        onClose={() => setIsContactOpen(false)}
      />

      <ProjectModal
        project={selectedProject}
        onClose={() => setSelectedProject(null)}
        onContactClick={() => setIsContactOpen(true)}
      />
    </div>
  );
}
