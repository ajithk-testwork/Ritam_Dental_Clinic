import React from 'react';

interface TreatmentArtworkProps {
  id: string;
  index: string;
  compact?: boolean;
}

export const TreatmentArtwork: React.FC<TreatmentArtworkProps> = ({
  id,
  index,
  compact = false,
}) => {
  const renderMotif = () => {
    switch (id) {
      case 'general-dentistry':
        return (
          <svg
            viewBox="0 0 240 160"
            className="w-full h-full"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
            aria-hidden="true"
          >
            <circle cx="120" cy="80" r="54" fill="#ECE6DC" />
            <circle cx="120" cy="80" r="39" stroke="#C8BCAE" strokeWidth="1" strokeDasharray="3 4" />
            <path
              d="M96 63C96 50.85 104.5 44 113 44C116.5 44 118.4 45.8 120 47C121.6 45.8 123.5 44 127 44C135.5 44 144 50.85 144 63C144 77 137 87 134 103C132.4 111.5 130.5 120 126.5 120C123.2 120 122.4 108 120 100C117.6 108 116.8 120 113.5 120C109.5 120 107.6 111.5 106 103C103 87 96 77 96 63Z"
              stroke="#111111"
              strokeWidth="1.4"
              strokeLinejoin="round"
            />
            <path
              d="M107 62C111.5 66.5 128.5 66.5 133 62"
              stroke="#8A7F70"
              strokeWidth="1.2"
              strokeLinecap="round"
            />
          </svg>
        );
      case 'dental-braces':
        return (
          <svg
            viewBox="0 0 240 160"
            className="w-full h-full"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
            aria-hidden="true"
          >
            <rect x="44" y="40" width="152" height="80" rx="40" fill="#ECE6DC" />
            <path
              d="M52 80C82 96 158 96 188 80"
              stroke="#111111"
              strokeWidth="1.4"
              strokeLinecap="round"
            />
            {[74, 102, 130, 158].map((x, idx) => (
              <g key={x}>
                <rect
                  x={x - 9}
                  y={idx === 1 || idx === 2 ? 78 : 74}
                  width="18"
                  height="18"
                  rx="4"
                  fill="#FFFFFF"
                  stroke="#111111"
                  strokeWidth="1.3"
                />
                <circle
                  cx={x}
                  cy={idx === 1 || idx === 2 ? 87 : 83}
                  r="2"
                  fill="#8A7F70"
                />
              </g>
            ))}
          </svg>
        );
      case 'clear-aligners':
        return (
          <svg
            viewBox="0 0 240 160"
            className="w-full h-full"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
            aria-hidden="true"
          >
            <path
              d="M54 96C66 56 174 56 186 96"
              fill="#ECE6DC"
            />
            <path
              d="M62 94C74 56 166 56 178 94C166 112 74 112 62 94Z"
              fill="#FFFFFF"
              fillOpacity="0.65"
              stroke="#111111"
              strokeWidth="1.4"
              strokeLinejoin="round"
            />
            <path
              d="M78 86C88 64 152 64 162 86"
              stroke="#8A7F70"
              strokeWidth="1.2"
              strokeLinecap="round"
              strokeDasharray="4 4"
            />
            <path
              d="M90 100V80M120 103V74M150 100V80"
              stroke="#C8BCAE"
              strokeWidth="1.1"
              strokeLinecap="round"
            />
          </svg>
        );
      case 'root-canal':
        return (
          <svg
            viewBox="0 0 240 160"
            className="w-full h-full"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
            aria-hidden="true"
          >
            <circle cx="120" cy="80" r="52" fill="#ECE6DC" />
            <path
              d="M96 58C96 47 104 40 112.5 40C116 40 118 42 120 43.5C122 42 124 40 127.5 40C136 40 144 47 144 58C144 73 137 83 133 102C131.5 111 129.5 121 125.5 121C122.5 121 122 108 120 99C118 108 117.5 121 114.5 121C110.5 121 108.5 111 107 102C103 83 96 73 96 58Z"
              fill="#FFFFFF"
              fillOpacity="0.6"
              stroke="#111111"
              strokeWidth="1.4"
              strokeLinejoin="round"
            />
            <path
              d="M120 56V76M120 76C116 83 114 96 113 112M120 76C124 83 126 96 127 112"
              stroke="#8A7F70"
              strokeWidth="1.35"
              strokeLinecap="round"
            />
            <circle cx="120" cy="60" r="4.5" stroke="#111111" strokeWidth="1.2" fill="#F4F2EE" />
          </svg>
        );
      case 'teeth-whitening':
        return (
          <svg
            viewBox="0 0 240 160"
            className="w-full h-full"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
            aria-hidden="true"
          >
            <circle cx="120" cy="80" r="56" fill="#FFFFFF" fillOpacity="0.6" />
            <circle cx="120" cy="80" r="42" stroke="#D8CFC2" strokeWidth="1.2" />
            <circle cx="120" cy="80" r="28" fill="#ECE6DC" />
            <path
              d="M120 34V46M120 114V126M74 80H86M154 80H166M88 48L96 56M144 104L152 112M152 48L144 56M96 104L88 112"
              stroke="#111111"
              strokeWidth="1.3"
              strokeLinecap="round"
            />
            <path
              d="M120 62L123.5 76.5L138 80L123.5 83.5L120 98L116.5 83.5L102 80L116.5 76.5L120 62Z"
              stroke="#111111"
              strokeWidth="1.3"
              fill="#FFFFFF"
              strokeLinejoin="round"
            />
          </svg>
        );
      case 'dental-implants':
        return (
          <svg
            viewBox="0 0 240 160"
            className="w-full h-full"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
            aria-hidden="true"
          >
            <rect x="68" y="34" width="104" height="92" rx="18" fill="#ECE6DC" />
            <path
              d="M100 50C100 42 106 38 114 38H126C134 38 140 42 140 50C140 60 135 68 128 70H112C105 68 100 60 100 50Z"
              fill="#FFFFFF"
              stroke="#111111"
              strokeWidth="1.4"
            />
            <rect x="111" y="70" width="18" height="8" stroke="#111111" strokeWidth="1.3" fill="#F4F2EE" />
            <path
              d="M110 78H130L126 118C125.6 121 123 123 120 123C117 123 114.4 121 114 118L110 78Z"
              fill="#D8CFC2"
              stroke="#111111"
              strokeWidth="1.3"
              strokeLinejoin="round"
            />
            <path
              d="M111 86L129 89M112 95L128 98M113 104L127 107M114 113L126 115"
              stroke="#111111"
              strokeWidth="1.1"
              strokeLinecap="round"
            />
          </svg>
        );
      case 'smile-makeover':
        return (
          <svg
            viewBox="0 0 240 160"
            className="w-full h-full"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
            aria-hidden="true"
          >
            <ellipse cx="120" cy="80" rx="68" ry="44" fill="#ECE6DC" />
            <path
              d="M68 72C88 108 152 108 172 72"
              stroke="#111111"
              strokeWidth="1.5"
              strokeLinecap="round"
            />
            <path
              d="M78 72C94 94 146 94 162 72"
              stroke="#8A7F70"
              strokeWidth="1.2"
              strokeLinecap="round"
            />
            <line x1="120" y1="36" x2="120" y2="124" stroke="#C8BCAE" strokeWidth="1" strokeDasharray="3 4" />
            <line x1="56" y1="72" x2="184" y2="72" stroke="#C8BCAE" strokeWidth="1" strokeDasharray="3 4" />
            <circle cx="120" cy="92" r="3" fill="#111111" />
          </svg>
        );
      default:
        return (
          <svg
            viewBox="0 0 240 160"
            className="w-full h-full"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
            aria-hidden="true"
          >
            <circle cx="110" cy="82" r="44" fill="#ECE6DC" />
            <path
              d="M90 50C90 42 98 38 108 38H132C142 38 150 42 150 50V94C150 112 136 122 120 122C104 122 90 112 90 94V50Z"
              fill="#FFFFFF"
              fillOpacity="0.8"
              stroke="#111111"
              strokeWidth="1.4"
            />
            <path
              d="M104 50C104 44 110 42 118 42H142C150 42 156 44 156 50V92C156 106 146 116 134 118"
              stroke="#8A7F70"
              strokeWidth="1.2"
              strokeLinecap="round"
              strokeDasharray="3 3"
            />
            <path
              d="M106 66C114 70 126 70 134 66"
              stroke="#C8BCAE"
              strokeWidth="1.2"
              strokeLinecap="round"
            />
          </svg>
        );
    }
  };

  return (
    <div
      className={`relative w-full h-full bg-surface-warm overflow-hidden flex items-center justify-center transition-colors duration-300 group-hover:bg-[#EFEBE4] ${
        compact ? 'p-4' : 'p-6 md:p-8'
      }`}
    >
      <span className="absolute top-3.5 left-4 font-display text-xs font-semibold tabular-nums text-muted/80 tracking-wide">
        {index}
      </span>
      <div className="w-full h-full max-w-[240px] max-h-[160px] transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-105">
        {renderMotif()}
      </div>
    </div>
  );
};
