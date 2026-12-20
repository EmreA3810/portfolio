import React, { useEffect, useMemo, useRef, useState } from 'react';
import { RotateCcw, Terminal } from 'lucide-react';
import { FadeIn } from './FadeIn';
import {
  CODE_PROFILE_TRACKS,
  ProfileTrackId,
  TerminalTokenKind,
  countProfileChars,
  getProfileTrack,
  sliceScrambledProfileLines,
} from '../utils/codeProfile';

// Curated high-contrast syntax palette against the monochrome black/white terminal
const TOKEN_CLASSES: Record<TerminalTokenKind, string> = {
  prompt: 'text-white/45',
  keyword: 'text-[#82AFFF] font-medium',
  string: 'text-[#F5C27A]',
  type: 'text-[#7DD3FC]',
  number: 'text-[#C4B5FD]',
  operator: 'text-white/40',
  plain: 'text-[#E8EEF5]',
};

const SETTLE_CHARS_PER_SECOND = 120;
const SCRAMBLE_WINDOW_CHARS = 4;
const SCRAMBLE_FRAME_MS = 46;

export const CodeProfileSection: React.FC = () => {
  const [activeTrackId, setActiveTrackId] = useState<ProfileTrackId>('backend');
  const [runNonce, setRunNonce] = useState<number>(0);
  const [hasEnteredView, setHasEnteredView] = useState<boolean>(false);
  const [settledChars, setSettledChars] = useState<number>(0);
  const [scrambleTick, setScrambleTick] = useState<number>(0);
  const sectionRef = useRef<HTMLElement>(null);

  const activeTrack = useMemo(
    () => getProfileTrack(activeTrackId),
    [activeTrackId]
  );

  const totalChars = useMemo(
    () => countProfileChars(activeTrack.lines),
    [activeTrack]
  );

  const isDecoding = settledChars < totalChars;

  useEffect(() => {
    const node = sectionRef.current;
    if (!node) return;

    const observer = new IntersectionObserver(
      (entries) => {
        if (entries.some((entry) => entry.isIntersecting)) {
          setHasEnteredView(true);
          observer.disconnect();
        }
      },
      { threshold: 0.15 }
    );

    observer.observe(node);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (!hasEnteredView) return;

    const prefersReducedMotion =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    if (prefersReducedMotion) {
      setSettledChars(totalChars);
      return;
    }

    setSettledChars(0);
    setScrambleTick(0);

    let rafId = 0;
    let startTime: number | null = null;
    let lastScrambleSwap = 0;
    let currentTick = 0;

    const step = (timestamp: number) => {
      if (startTime === null) {
        startTime = timestamp;
        lastScrambleSwap = timestamp;
      }

      const elapsedSeconds = (timestamp - startTime) / 1000;
      const nextSettled = Math.min(
        totalChars,
        Math.floor(elapsedSeconds * SETTLE_CHARS_PER_SECOND)
      );
      setSettledChars(nextSettled);

      if (timestamp - lastScrambleSwap >= SCRAMBLE_FRAME_MS) {
        currentTick += 1;
        lastScrambleSwap = timestamp;
        setScrambleTick(currentTick);
      }

      if (nextSettled < totalChars) {
        rafId = window.requestAnimationFrame(step);
      }
    };

    rafId = window.requestAnimationFrame(step);
    return () => window.cancelAnimationFrame(rafId);
  }, [activeTrackId, runNonce, hasEnteredView, totalChars]);

  const renderedLines = useMemo(
    () =>
      sliceScrambledProfileLines(
        activeTrack.lines,
        settledChars,
        SCRAMBLE_WINDOW_CHARS,
        scrambleTick
      ),
    [activeTrack.lines, settledChars, scrambleTick]
  );

  const handleSelectTrack = (id: ProfileTrackId) => {
    setHasEnteredView(true);
    if (id === activeTrackId) {
      setRunNonce((n) => n + 1);
    } else {
      setActiveTrackId(id);
    }
  };

  const handleReplay = () => {
    setHasEnteredView(true);
    setRunNonce((n) => n + 1);
  };

  return (
    <section
      id="profile"
      ref={sectionRef}
      aria-label="Terminal Profile"
      className="relative z-20 w-full bg-[#0C0C0C] text-[#D7E2EA] py-12 sm:py-16 px-5 sm:px-8 md:px-10"
    >
      <div className="max-w-4xl mx-auto">
        <FadeIn delay={0.05} y={20} duration={0.65}>
          <div className="rounded-xl sm:rounded-2xl bg-[#09090B] border border-white/15 overflow-hidden shadow-[0_24px_60px_rgba(0,0,0,0.7)]">
            {/* Terminal Top Bar — monochrome black & white */}
            <div className="bg-[#121215] border-b border-white/10 px-4 sm:px-5 py-2.5 flex flex-col sm:flex-row sm:items-center justify-between gap-2.5">
              {/* Left: Running filename */}
              <div className="flex items-center justify-between sm:justify-start gap-3 min-w-0">
                <div className="flex items-center gap-2.5 min-w-0">
                  <div
                    className="flex items-center gap-1.5 font-['JetBrains_Mono',ui-monospace,SFMono-Regular,Menlo,monospace] text-xs sm:text-[13px] text-white truncate"
                    aria-live="polite"
                  >
                    <Terminal className="w-3.5 h-3.5 text-white/75 shrink-0" />
                    <span className="truncate">{activeTrack.runningHeader}</span>
                  </div>
                </div>

                {/* Mobile replay button */}
                <button
                  type="button"
                  onClick={handleReplay}
                  aria-label={`Replay ${activeTrack.filename}`}
                  className="sm:hidden inline-flex items-center gap-1 px-2 py-1 rounded-md text-[11px] font-['JetBrains_Mono',ui-monospace,SFMono-Regular,Menlo,monospace] text-white/65 hover:text-white hover:bg-white/10 transition-colors cursor-pointer shrink-0"
                >
                  <RotateCcw className="w-3 h-3" />
                  <span>Replay</span>
                </button>
              </div>

              {/* Right: 3-Track Switcher + Replay */}
              <div className="flex items-center justify-between sm:justify-end gap-2">
                <div
                  role="tablist"
                  aria-label="Developer specialty tracks"
                  className="inline-flex items-center p-0.5 rounded-lg bg-[#09090B] border border-white/15 w-full sm:w-auto"
                >
                  {CODE_PROFILE_TRACKS.map((track) => {
                    const isActive = track.id === activeTrackId;
                    return (
                      <button
                        key={track.id}
                        role="tab"
                        id={`tab-${track.id}`}
                        aria-selected={isActive}
                        aria-controls={`panel-${track.id}`}
                        type="button"
                        onClick={() => handleSelectTrack(track.id)}
                        data-cursor="pointer"
                        className={`flex-1 sm:flex-none px-3 py-1 rounded-md font-['JetBrains_Mono',ui-monospace,SFMono-Regular,Menlo,monospace] text-[11px] sm:text-xs font-medium tracking-wide transition-colors duration-150 cursor-pointer whitespace-nowrap shrink-0 ${
                          isActive
                            ? 'bg-white text-[#09090B]'
                            : 'text-white/65 hover:text-white'
                        }`}
                      >
                        {track.label}
                      </button>
                    );
                  })}
                </div>

                <button
                  type="button"
                  onClick={handleReplay}
                  aria-label={`Replay ${activeTrack.filename}`}
                  data-cursor="pointer"
                  className="hidden sm:inline-flex items-center gap-1.5 px-2.5 py-1 rounded-md font-['JetBrains_Mono',ui-monospace,SFMono-Regular,Menlo,monospace] text-xs text-white/65 hover:text-white hover:bg-white/10 transition-colors cursor-pointer whitespace-nowrap shrink-0"
                >
                  <RotateCcw className="w-3 h-3" />
                  <span>Replay</span>
                </button>
              </div>
            </div>

            {/* Black & White Command Prompt Body (no source code, no line numbers) */}
            <div
              role="tabpanel"
              id={`panel-${activeTrack.id}`}
              aria-labelledby={`tab-${activeTrack.id}`}
              className="px-4 sm:px-6 py-5 sm:py-6 min-h-[210px] sm:min-h-[220px] flex flex-col justify-start font-['JetBrains_Mono',ui-monospace,SFMono-Regular,Menlo,monospace]"
            >
              <pre className="text-[11.5px] sm:text-[13px] leading-[1.85] overflow-x-auto select-text">
                <code>
                  {renderedLines.map((line) => (
                    <div
                      key={`${activeTrack.id}-line-${line.lineNumber}`}
                      className={`min-h-[1.85em] whitespace-pre-wrap break-words sm:whitespace-pre ${
                        line.lineNumber === 1
                          ? 'mb-1.5'
                          : line.lineNumber === activeTrack.lines.length
                          ? 'mt-1.5'
                          : ''
                      }`}
                    >
                      {line.segments.map((seg, idx) => (
                        <span
                          key={`${line.lineNumber}-${idx}`}
                          data-token-kind={seg.isScrambling ? 'scramble' : seg.kind}
                          className={
                            seg.isScrambling
                              ? 'text-white'
                              : TOKEN_CLASSES[seg.kind]
                          }
                        >
                          {seg.text}
                        </span>
                      ))}
                      {line.hasCursor && (
                        <span
                          aria-hidden="true"
                          className={`inline-block align-middle ml-[2px] ${
                            isDecoding ? 'opacity-100' : 'computer-caret-blink'
                          }`}
                          style={{
                            width: '7px',
                            height: '1.1em',
                            backgroundColor: '#FFFFFF',
                          }}
                        />
                      )}
                    </div>
                  ))}
                </code>
              </pre>
            </div>

            {/* Single-Line Small Belonging Technologies Bar at Bottom */}
            <div className="border-t border-white/10 bg-[#121215] px-4 sm:px-6 py-2.5 flex items-center gap-3 overflow-x-auto font-['JetBrains_Mono',ui-monospace,SFMono-Regular,Menlo,monospace] text-[11px] sm:text-xs">
              <span className="text-white/45 shrink-0 whitespace-nowrap">
                # stack:
              </span>
              <p className="text-white/85 whitespace-nowrap tracking-wide">
                {activeTrack.technologies.join('   ·   ')}
              </p>
            </div>
          </div>
        </FadeIn>
      </div>
    </section>
  );
};
