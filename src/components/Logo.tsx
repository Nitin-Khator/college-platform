import React from 'react';

export function Logo({ className = "", isFooter = false }: { className?: string, isFooter?: boolean }) {
  return (
    <div className={`flex items-center gap-3 group ${className}`}>
      {/* Animated Star/Fan Icon */}
      <div className={`relative flex items-center justify-center shrink-0 ${isFooter ? 'w-8 h-8' : 'w-10 h-10'}`}>
        <svg viewBox="0 0 100 100" className={isFooter ? 'w-8 h-8' : 'w-10 h-10'}>
          <g className="animate-needle" style={{ transformOrigin: '50px 50px' }}>
            {/* Top white */}
            <polygon points="50,5 60,50 40,50" fill="#FFFFFF" />
            {/* Right light blue */}
            <polygon points="95,50 50,60 50,40" fill="#38BDF8" />
            {/* Bottom dark blue */}
            <polygon points="50,95 40,50 60,50" fill="#1E3A8A" />
            {/* Left medium blue */}
            <polygon points="5,50 50,40 50,60" fill="#1D4ED8" />
            {/* Center dot */}
            <circle cx="50" cy="50" r="6" fill="#FFFFFF" />
          </g>
        </svg>
      </div>

      {/* Stacked Text with Typing Animation */}
      <div className="flex flex-col justify-center">
        <span className={`${isFooter ? 'text-[8px]' : 'text-[10px]'} tracking-[0.3em] text-slate-400 font-bold uppercase leading-none mb-1`}>
          Campus
        </span>
        <div className="relative overflow-hidden h-6 md:h-8">
          <span className={`${isFooter ? 'text-xl' : 'text-2xl md:text-3xl'} font-black tracking-tight text-white leading-none block animate-typing-compass`}>
            Compass
          </span>
        </div>
      </div>
    </div>
  );
}
