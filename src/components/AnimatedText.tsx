import React, { useRef } from 'react';
import { motion, useScroll, useTransform, MotionValue } from 'framer-motion';

interface AnimatedCharProps {
  char: string;
  progress: MotionValue<number>;
  range: [number, number];
}

const AnimatedChar: React.FC<AnimatedCharProps> = ({ char, progress, range }) => {
  const opacity = useTransform(progress, range, [0.2, 1]);

  return (
    <span className="relative inline-block">
      {/* Invisible placeholder for natural layout & spacing */}
      <span className="invisible select-none pointer-events-none">{char}</span>
      {/* Absolute positioned animated character */}
      <motion.span style={{ opacity }} className="absolute inset-0">
        {char}
      </motion.span>
    </span>
  );
};

interface AnimatedTextProps {
  text: string;
  className?: string;
  style?: React.CSSProperties;
}

export const AnimatedText: React.FC<AnimatedTextProps> = ({
  text,
  className = '',
  style,
}) => {
  const containerRef = useRef<HTMLParagraphElement>(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ['start 0.8', 'end 0.2'],
  });

  const words = text.split(' ');
  const totalChars = text.length;
  let charCounter = 0;

  return (
    <p
      ref={containerRef}
      style={style}
      className={`relative select-none ${className}`}
    >
      {/* Screen readers get the plain sentence; the per-letter animation is visual only */}
      <span className="sr-only">{text}</span>
      <span aria-hidden="true">
      {words.map((word, wordIndex) => {
        const wordChars = word.split('');
        const startIndex = charCounter;
        charCounter += word.length + (wordIndex < words.length - 1 ? 1 : 0);

        return (
          <React.Fragment key={wordIndex}>
            <span className="inline-block whitespace-nowrap">
              {wordChars.map((char, charIdxInWord) => {
                const globalIndex = startIndex + charIdxInWord;
                const start = globalIndex / totalChars;
                const end = Math.min(1, (globalIndex + 1) / totalChars);

                return (
                  <AnimatedChar
                    key={charIdxInWord}
                    char={char}
                    progress={scrollYProgress}
                    range={[start, end]}
                  />
                );
              })}
            </span>
            {wordIndex < words.length - 1 && (
              <span className="inline-block whitespace-pre">
                <AnimatedChar
                  char=" "
                  progress={scrollYProgress}
                  range={[
                    (startIndex + word.length) / totalChars,
                    Math.min(1, (startIndex + word.length + 1) / totalChars),
                  ]}
                />
              </span>
            )}
          </React.Fragment>
        );
      })}
      </span>
    </p>
  );
};
