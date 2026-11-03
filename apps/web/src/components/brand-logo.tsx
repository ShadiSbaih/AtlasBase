import React from 'react';

interface BrandLogoProps {
  size?: number;
  className?: string;
  withWordmark?: boolean;
  wordmarkClassName?: string;
}

export function BrandLogo({
  size = 24,
  className = '',
  withWordmark = false,
  wordmarkClassName = '',
}: BrandLogoProps) {
  return (
    <div className={`inline-flex items-center gap-2.5 select-none ${className}`}>
      {/* Architectural Monogram 'A' Emblem */}
      <svg
        width={size}
        height={size}
        viewBox="0 0 32 32"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className="shrink-0 transition-transform duration-200 group-hover:scale-105"
        aria-label="AtlasBase Logo"
      >
        {/* Dark container backdrop */}
        <rect
          width="32"
          height="32"
          rx="7"
          fill="#151515"
          stroke="#333333"
          strokeWidth="1.2"
        />

        {/* Left Architectural Pylon (Clean Polar White) */}
        <path
          d="M16 5.5L7 26.5H11.5L14.2 19.5H16V5.5Z"
          fill="#FFFFFF"
        />

        {/* Right Architectural Pylon (Technical Alloy) */}
        <path
          d="M16 5.5V19.5H17.8L20.5 26.5H25L16 5.5Z"
          fill="#9CA3AF"
        />

        {/* High-Velocity Prism Crossbar (Electric Lime) */}
        <path
          d="M11.2 18H20.8L18.8 22.5H13.2L11.2 18Z"
          fill="#FAFF69"
        />

        {/* Core Apex Cut */}
        <path
          d="M16 9.5L17.8 15H14.2L16 9.5Z"
          fill="#151515"
        />
      </svg>

      {/* Product Wordmark */}
      {withWordmark && (
        <span
          className={`font-mono font-bold tracking-tight text-white flex items-baseline ${
            wordmarkClassName || 'text-base'
          }`}
        >
          Atlas<span className="text-[#faff69]">Base</span>
        </span>
      )}
    </div>
  );
}
