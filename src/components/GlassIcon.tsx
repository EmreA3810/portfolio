import React, { useId } from 'react';
import type { LucideIcon } from 'lucide-react';

interface GlassIconProps {
  icon: LucideIcon;
  /** Rendered size in px. */
  size?: number;
  /** Use on dark backgrounds: softer shadow, brighter rim. */
  tone?: 'light' | 'dark';
  className?: string;
}

/**
 * A "3D glass" version of any lucide icon, drawn with stacked SVG strokes:
 * extrusion, translucent body, chromatic rim and a specular highlight.
 * No images, so it stays sharp at any size and weighs nothing.
 */
export const GlassIcon: React.FC<GlassIconProps> = ({
  icon: Icon,
  size = 96,
  tone = 'light',
  className = '',
}) => {
  const id = useId().replace(/:/g, '');
  const body = `glass-body-${id}`;
  const depth = `glass-depth-${id}`;
  const rim = `glass-rim-${id}`;
  // Offsets are in px of the rendered icon, scaled from a 96px design.
  const u = size / 96;

  const layer = (style: React.CSSProperties = {}): React.CSSProperties => ({
    position: 'absolute',
    inset: 0,
    width: '100%',
    height: '100%',
    overflow: 'visible',
    ...style,
  });

  return (
    <span
      aria-hidden="true"
      className={`glass-icon relative inline-block shrink-0 ${className}`}
      style={{ width: size, height: size }}
    >
      {/* Gradients shared by the layers below */}
      <svg width="0" height="0" style={{ position: 'absolute' }} focusable="false">
        <defs>
          <linearGradient id={body} x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="#ffffff" stopOpacity="0.95" />
            <stop offset="45%" stopColor="#e6ecfb" stopOpacity="0.75" />
            <stop offset="100%" stopColor="#b9c6ea" stopOpacity="0.85" />
          </linearGradient>
          <linearGradient id={depth} x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="#8ea0cf" />
            <stop offset="60%" stopColor="#6f82b8" />
            <stop offset="100%" stopColor="#c2cdec" />
          </linearGradient>
          <linearGradient id={rim} x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="#ffffff" />
            <stop offset="35%" stopColor="#9fd8ff" />
            <stop offset="55%" stopColor="#ffffff" />
            <stop offset="75%" stopColor="#ffb3d1" />
            <stop offset="100%" stopColor="#7c93ff" />
          </linearGradient>
        </defs>
      </svg>

      {/* Soft cast shadow */}
      <Icon
        strokeWidth={3.4}
        color={tone === 'dark' ? 'rgba(124,147,255,0.35)' : 'rgba(30,40,90,0.28)'}
        style={layer({
          transform: `translate(${4 * u}px, ${9 * u}px)`,
          filter: `blur(${5 * u}px)`,
        })}
      />
      {/* Extrusion: two offset copies give the slab its thickness */}
      <Icon
        strokeWidth={3.3}
        stroke={`url(#${depth})`}
        style={layer({ transform: `translate(${3 * u}px, ${4 * u}px)`, opacity: 0.55 })}
      />
      <Icon
        strokeWidth={3.3}
        stroke={`url(#${depth})`}
        style={layer({ transform: `translate(${1.6 * u}px, ${2.2 * u}px)`, opacity: 0.8 })}
      />
      {/* Glass body */}
      <Icon strokeWidth={3} stroke={`url(#${body})`} style={layer()} />
      {/* Chromatic edges (the rainbow fringe real glass gets) */}
      <Icon
        strokeWidth={0.7}
        color="#ff5f9e"
        style={layer({ transform: `translate(${1.1 * u}px, ${1.3 * u}px)`, opacity: 0.55 })}
      />
      <Icon
        strokeWidth={0.7}
        color="#38bdf8"
        style={layer({ transform: `translate(${-0.9 * u}px, ${-0.6 * u}px)`, opacity: 0.6 })}
      />
      {/* Iridescent rim */}
      <Icon strokeWidth={1.6} stroke={`url(#${rim})`} style={layer({ opacity: 0.7 })} />
      {/* Specular highlight */}
      <Icon
        strokeWidth={0.55}
        color="#ffffff"
        style={layer({ transform: `translate(${-0.8 * u}px, ${-0.9 * u}px)` })}
      />
    </span>
  );
};
