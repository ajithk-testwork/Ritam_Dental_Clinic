import React from 'react';

interface SplitLinesProps {
  lines: string[];
  className?: string;
  as?: 'h1' | 'h2' | 'h3';
  hero?: boolean;
  direction?: 'top' | 'bottom' | 'left' | 'right';
}

export const SplitHeading: React.FC<SplitLinesProps> = ({
  lines,
  className = '',
  as: Tag = 'h2',
  hero = false,
  direction = 'top',
}) => {
  return (
    <Tag
      className={className}
      data-gsap={hero ? 'hero-heading' : 'text-reveal'}
      data-dir={direction}
      aria-label={lines.join(' ')}
    >
      {lines.map((line, lineIdx) => (
        <span
          key={`${line}-${lineIdx}`}
          className="block overflow-hidden pb-[0.06em] -mb-[0.06em]"
          aria-hidden="true"
        >
          <span className="inline-flex flex-wrap gap-x-[0.26em]">
            {line.split(' ').map((word, wordIdx) => (
              <span
                key={`${word}-${wordIdx}`}
                data-word
                className="inline-block will-change-transform"
              >
                {word}
              </span>
            ))}
          </span>
        </span>
      ))}
    </Tag>
  );
};
