import React from 'react';

interface LogoProps {
  variant?: 'horizontal' | 'stacked';
  theme?: 'dark' | 'light';
  subtitle?: string;
  className?: string;
}

export const SteelPartsLogo: React.FC<LogoProps> = ({
  variant = 'horizontal',
  theme = 'dark',
  subtitle,
  className = '',
}) => {
  const primaryFill = theme === 'light' ? '#181B20' : '#FFFFFF';
  const subtitleColor = theme === 'light' ? '#525A68' : '#D4D8DF';

  if (variant === 'stacked') {
    return (
      <div className={`inline-flex flex-col items-start select-none ${className}`}>
        <svg
          viewBox="0 0 320 116"
          className="h-20 w-auto max-w-full"
          role="img"
          aria-label="SteelParts Soluciones de Dirección y Suspensión"
        >
          <g transform="translate(82 6) skewX(-14)">
            <path
              d="M15 2C8 2 3 6.8 3 13.4V22.5C3 28.8 7.8 33 14.5 33H37V39.5H6L2 55H38C45.8 55 51.5 50.2 51.5 42.6V30.8C51.5 24.4 46.8 20.2 39.8 20.2H18.5V14.4H48.5L52.5 2H15Z"
              fill={primaryFill}
            />
            <path
              d="M61 2L50.5 55H68L72.4 33.8H86.8C96 33.8 102.8 27.6 102.8 17.6C102.8 7.8 96 2 86.8 2H61ZM75.5 20.4L77.2 13.8H83.5C86.1 13.8 87.8 15.1 87.8 17.1C87.8 19.2 86.1 20.4 83.5 20.4H75.5Z"
              fill="#6EC80E"
            />
          </g>
          <text
            x="160"
            y="88"
            textAnchor="middle"
            fontFamily="'Chakra Petch', sans-serif"
            fontWeight="700"
            fontStyle="italic"
            fontSize="32"
            letterSpacing="1.8"
          >
            <tspan fill={primaryFill}>STEEL</tspan>
            <tspan fill="#6EC80E">PARTS</tspan>
          </text>
          <text
            x="160"
            y="107"
            textAnchor="middle"
            fontFamily="'Chakra Petch', sans-serif"
            fontWeight="600"
            fontSize="10"
            letterSpacing="1.8"
            fill={subtitleColor}
          >
            {subtitle || 'SOLUCIONES DE DIRECCIÓN Y SUSPENSIÓN'}
          </text>
        </svg>
      </div>
    );
  }

  return (
    <div className={`inline-flex items-center gap-2.5 select-none ${className}`}>
      <svg
        viewBox="0 0 112 62"
        className="h-8 w-auto shrink-0"
        aria-hidden="true"
      >
        <g transform="translate(8 4) skewX(-14)">
          <path
            d="M14 2C7.4 2 2.8 6.4 2.8 12.8V21.5C2.8 27.4 7.2 31.4 13.6 31.4H35.5V37.6H5.8L2 52.5H36.6C44 52.5 49.4 48 49.4 40.8V29.6C49.4 23.4 44.8 19.4 38.2 19.4H17.8V13.8H46.5L50.2 2H14Z"
            fill={primaryFill}
          />
          <path
            d="M58.5 2L48.5 52.5H65.2L69.4 32.4H83.2C92 32.4 98.4 26.5 98.4 16.9C98.4 7.5 92 2 83.2 2H58.5ZM72.4 19.6L74 13.3H80C82.4 13.3 84.1 14.5 84.1 16.4C84.1 18.4 82.4 19.6 80 19.6H72.4Z"
            fill="#6EC80E"
          />
        </g>
      </svg>
      <div className="flex flex-col leading-none">
        <span className="font-[family-name:var(--font-display)] text-[1.18rem] font-bold italic tracking-[0.05em]">
          <span className={theme === 'light' ? 'text-[#14171b]' : 'text-white'}>
            STEEL
          </span>
          <span className="text-[#6EC80E]">PARTS</span>
        </span>
        <span
          className={`text-[9px] font-semibold uppercase tracking-[0.18em] hidden sm:block mt-0.5 ${
            theme === 'light' ? 'text-[#5c6575]' : 'text-[#b7c0ce]'
          }`}
        >
          {subtitle || 'DIRECCIÓN Y SUSPENSIÓN'}
        </span>
      </div>
    </div>
  );
};
