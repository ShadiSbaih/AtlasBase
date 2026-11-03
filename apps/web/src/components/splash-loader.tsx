'use client';

import { useState, useEffect } from 'react';
import { BrandLogo } from '@/components/brand-logo';

export function SplashLoader() {
  const [isFading, setIsFading] = useState(false);
  const [isRemoved, setIsRemoved] = useState(false);

  useEffect(() => {
    // Lock scrolling during splash
    document.body.style.overflow = 'hidden';

    // Display for a brief few milliseconds (~750ms), then begin smooth fade-out
    const fadeTimer = setTimeout(() => {
      setIsFading(true);
      document.body.style.overflow = '';
    }, 750);

    // Unmount from DOM after transition completes
    const removeTimer = setTimeout(() => {
      setIsRemoved(true);
    }, 850);

    return () => {
      clearTimeout(fadeTimer);
      clearTimeout(removeTimer);
      document.body.style.overflow = '';
    };
  }, []);

  if (isRemoved) return null;

  return (
    <div
      className={`fixed inset-0 z-[100] flex flex-col items-center justify-center bg-[#151515] transition-all duration-400 ease-out select-none ${
        isFading ? 'opacity-0 scale-[0.98] pointer-events-none' : 'opacity-100 scale-100'
      }`}
      aria-hidden={isFading}
    >
      {/* Soft Ambient Lime Glow for Premium Depth */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute w-[420px] h-[420px] rounded-full bg-[#faff69]/[0.08] blur-[120px]"
      />

      {/* Big, Clean Logo & App Name */}
      <div className="relative flex flex-col items-center gap-6">
        <div className="transition-transform duration-500 ease-out">
          <BrandLogo size={76} />
        </div>

        <h1 className="font-mono text-4xl sm:text-5xl font-bold tracking-tight text-[#ffffff] flex items-baseline">
          Atlas<span className="text-[#faff69]">Base</span>
        </h1>
      </div>
    </div>
  );
}
