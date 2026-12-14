import React from 'react';
import type { LucideIcon } from 'lucide-react';
import { Server, Terminal, Gamepad2, Globe, Smartphone } from 'lucide-react';
import { FadeIn } from './FadeIn';
import { GlassIcon } from './GlassIcon';

interface InterestItem {
  id: string;
  name: string;
  description: string;
  icon: LucideIcon;
}

const INTERESTS: InterestItem[] = [
  {
    id: '01',
    name: 'Java & Backend Architecture',
    icon: Server,
    description:
      'Designing robust system architectures, object-oriented solutions, data structures, and enterprise backend logic with Java.',
  },
  {
    id: '02',
    name: 'Python & Systems / Scripting',
    icon: Terminal,
    description:
      'Writing efficient algorithms, backend services, automated scripts, and exploring data pipelines and computational tools with Python.',
  },
  {
    id: '03',
    name: 'Game Development (Godot Engine)',
    icon: Gamepad2,
    description:
      'Building 2D and 3D gameplay systems, state machines, custom physics, and interactive mechanics using the Godot Engine.',
  },
  {
    id: '04',
    name: 'Web Engineering (React & ASP.NET)',
    icon: Globe,
    description:
      'Crafting dynamic, responsive frontends in React paired with scalable, secure RESTful web APIs built with ASP.NET Core.',
  },
  {
    id: '05',
    name: 'Mobile Development (Flutter) & SQL',
    icon: Smartphone,
    description:
      'Engineering sleek cross-platform Android & iOS apps with Flutter and Dart, backed by structured relational databases and SQL.',
  },
];

export const ServicesSection: React.FC = () => {
  return (
    <section
      id="interests"
      className="relative w-full bg-[#E8EEF5] text-[#0C0C0C] rounded-t-[40px] sm:rounded-t-[50px] md:rounded-t-[60px] px-5 sm:px-8 md:px-10 py-20 sm:py-24 md:py-32 z-0"
    >
      <div className="max-w-5xl mx-auto">
        {/* Heading */}
        <FadeIn delay={0} y={40} duration={0.7} className="w-full text-center mb-16 sm:mb-20 md:mb-28">
          <h2
            className="text-[#0C0C0C] font-black uppercase leading-none tracking-tight text-center"
            style={{ fontSize: 'clamp(3rem, 12vw, 160px)' }}
          >
            Interests
          </h2>
        </FadeIn>

        {/* 5 Interest Items */}
        <div className="w-full border-t border-[rgba(12,12,12,0.15)]">
          {INTERESTS.map((service, index) => (
            <FadeIn
              key={service.id}
              delay={index * 0.1}
              y={25}
              duration={0.7}
              className="w-full border-b border-[rgba(12,12,12,0.15)] py-8 sm:py-10 md:py-12 group hover:bg-[#3D5AFE]/[0.04] transition-colors duration-200"
            >
              <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 sm:gap-8 md:gap-12">
                {/* Number */}
                <div
                  className="font-black text-[#0C0C0C] leading-none shrink-0 select-none tracking-tighter"
                  style={{ fontSize: 'clamp(3rem, 10vw, 140px)' }}
                >
                  {service.id}
                </div>

                {/* Name + Description */}
                <div className="flex flex-col justify-center flex-1">
                  <h3
                    className="font-medium uppercase text-[#0C0C0C] tracking-wide mb-2 sm:mb-3"
                    style={{ fontSize: 'clamp(1rem, 2.2vw, 2.1rem)' }}
                  >
                    {service.name}
                  </h3>
                  <p
                    className="font-light text-[#0C0C0C]/60 leading-relaxed max-w-2xl"
                    style={{ fontSize: 'clamp(0.85rem, 1.6vw, 1.25rem)' }}
                  >
                    {service.description}
                  </p>
                </div>

                {/* Glass icon */}
                <div className="hidden sm:block glass-icon-hover">
                  <GlassIcon icon={service.icon} size={112} />
                </div>
              </div>
            </FadeIn>
          ))}
        </div>
      </div>
    </section>
  );
};
