import React from 'react';

export type LogoVariant = 'primary' | 'secondary' | 'monogram' | 'favicon' | 'light' | 'dark' | 'symbol-only';

interface PortflowLogoProps {
  variant?: LogoVariant;
  size?: 'sm' | 'md' | 'lg' | 'xl' | '2xl' | 'custom';
  customHeight?: number;
  showTagline?: boolean;
  className?: string;
  showConstructionGrid?: boolean;
}

export const PortflowSymbol: React.FC<{
  className?: string;
  isLightBg?: boolean;
  showConstructionGrid?: boolean;
}> = ({ className = 'w-10 h-10', isLightBg = false, showConstructionGrid = false }) => {
  const primaryColor = isLightBg ? '#07141F' : '#F4F6F3';
  const oceanColor = '#1677A8';
  const signalColor = isLightBg ? '#0E9F6E' : '#54D68C';
  const mutedColor = isLightBg ? '#64748B' : '#A8B3BA';

  return (
    <div className={`relative inline-flex items-center justify-center ${className}`}>
      <svg
        viewBox="0 0 120 120"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className="w-full h-full"
      >
        <defs>
          {/* Signal Gradient for Flow Route */}
          <linearGradient id={`flowGrad-${isLightBg ? 'light' : 'dark'}`} x1="10" y1="110" x2="110" y2="10" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#1677A8" />
            <stop offset="60%" stopColor={signalColor} />
            <stop offset="100%" stopColor="#38BDF8" />
          </linearGradient>

          {/* Container Isometric Gradient */}
          <linearGradient id={`boxGrad1-${isLightBg ? 'light' : 'dark'}`} x1="30" y1="20" x2="70" y2="60" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor={isLightBg ? '#0D202D' : '#1677A8'} stopOpacity={isLightBg ? "0.9" : "0.85"} />
            <stop offset="100%" stopColor={isLightBg ? '#07141F' : '#0D202D'} stopOpacity="0.95" />
          </linearGradient>

          <linearGradient id={`boxGrad2-${isLightBg ? 'light' : 'dark'}`} x1="60" y1="50" x2="100" y2="90" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor={signalColor} stopOpacity="0.25" />
            <stop offset="100%" stopColor={oceanColor} stopOpacity="0.4" />
          </linearGradient>

          {/* Glow filter for Dark Mode */}
          {!isLightBg && (
            <filter id="symbolGlow" x="-20%" y="-20%" width="140%" height="140%">
              <feGaussianBlur stdDeviation="3" result="blur" />
              <feComposite in="SourceGraphic" in2="blur" operator="over" />
            </filter>
          )}
        </defs>

        {/* Optional Construction Grid Overlay */}
        {showConstructionGrid && (
          <g opacity="0.35" stroke="#38BDF8" strokeWidth="0.75" strokeDasharray="2 2">
            <circle cx="60" cy="60" r="50" fill="none" />
            <circle cx="60" cy="60" r="30" fill="none" />
            <line x1="10" y1="60" x2="110" y2="60" />
            <line x1="60" y1="10" x2="60" y2="110" />
            <line x1="15" y1="15" x2="105" y2="105" />
            <line x1="105" y1="15" x2="15" y2="105" />
            <rect x="25" y="25" width="70" height="70" rx="6" fill="none" stroke="#54D68C" />
          </g>
        )}

        {/* 1. CONTAINER MODULAR GEOMETRY (Isometric Precision & Yard Stacking) */}
        {/* Container Node A - Top Left Terminal Block */}
        <path
          d="M32 28 L60 14 L88 28 L60 42 Z"
          fill={`url(#boxGrad1-${isLightBg ? 'light' : 'dark'})`}
          stroke={primaryColor}
          strokeWidth="2.5"
          strokeLinejoin="round"
        />
        <path
          d="M32 28 L32 54 L60 68 L60 42 Z"
          fill={isLightBg ? '#1677A8' : '#07141F'}
          fillOpacity={isLightBg ? "0.8" : "0.9"}
          stroke={primaryColor}
          strokeWidth="2.5"
          strokeLinejoin="round"
        />
        <path
          d="M60 42 L60 68 L88 54 L88 28 Z"
          fill={isLightBg ? '#0D202D' : '#1677A8'}
          fillOpacity={isLightBg ? "0.95" : "0.5"}
          stroke={primaryColor}
          strokeWidth="2.5"
          strokeLinejoin="round"
        />

        {/* 2. DYNAMIC MARITIME FLOW ROUTE (Connected Fairway Arc) */}
        {/* Curving fairway channel originating from approach corridor, weaving under container, and soaring upward */}
        <path
          d="M16 88 C 24 104, 52 108, 70 94 C 88 80, 96 58, 96 42"
          stroke={`url(#flowGrad-${isLightBg ? 'light' : 'dark'})`}
          strokeWidth="6"
          strokeLinecap="round"
          filter={!isLightBg ? "url(#symbolGlow)" : undefined}
        />

        {/* Inner Secondary Route Canal (Interlocking Flow) */}
        <path
          d="M24 72 C 34 84, 58 86, 76 74 C 92 62, 98 46, 102 34"
          stroke={oceanColor}
          strokeWidth="2"
          strokeLinecap="round"
          strokeDasharray="4 3"
          opacity={isLightBg ? "0.7" : "0.85"}
        />

        {/* Approach Entry Vector Line */}
        <path
          d="M14 62 L32 76"
          stroke={signalColor}
          strokeWidth="3"
          strokeLinecap="round"
        />

        {/* 3. NAVIGATION WAYPOINT NODES (Telemetry & Connected System Nodes) */}
        {/* Waypoint 1: Approach Entry Beacon */}
        <circle cx="14" cy="62" r="4" fill={signalColor} stroke={isLightBg ? '#FFFFFF' : '#07141F'} strokeWidth="1.5" />
        
        {/* Waypoint 2: Berth Quay Intersection */}
        <circle cx="70" cy="94" r="5" fill={signalColor} stroke={isLightBg ? '#FFFFFF' : '#07141F'} strokeWidth="2" />
        <circle cx="70" cy="94" r="2" fill={isLightBg ? '#07141F' : '#FFFFFF'} />

        {/* Waypoint 3: Fairway Apex Waypoint */}
        <circle cx="96" cy="42" r="4.5" fill="#38BDF8" stroke={isLightBg ? '#FFFFFF' : '#07141F'} strokeWidth="1.5" />

        {/* Container Corner Anchor Node */}
        <circle cx="60" cy="14" r="3" fill={primaryColor} />
      </svg>
    </div>
  );
};

export const PortflowLogo: React.FC<PortflowLogoProps> = ({
  variant = 'primary',
  size = 'md',
  customHeight,
  showTagline = false,
  className = '',
  showConstructionGrid = false,
}) => {
  const isLight = variant === 'light';
  const isFavicon = variant === 'favicon';
  const isMonogram = variant === 'monogram';
  const isSymbolOnly = variant === 'symbol-only';
  const isSecondary = variant === 'secondary';

  // Size mapping
  const symbolSizeClasses = {
    sm: 'w-7 h-7',
    md: 'w-9 h-9',
    lg: 'w-12 h-12',
    xl: 'w-16 h-16',
    '2xl': 'w-24 h-24',
    custom: '',
  }[size];

  const brandTextSizes = {
    sm: 'text-base',
    md: 'text-xl',
    lg: 'text-2xl',
    xl: 'text-3xl',
    '2xl': 'text-5xl',
    custom: 'text-2xl',
  }[size];

  // 1. FAVICON (Ultra compact pixel-crisp variant)
  if (isFavicon) {
    return (
      <div 
        className={`relative flex items-center justify-center rounded-lg ${
          isLight ? 'bg-[#F4F6F3] border border-[#CBD5E1]' : 'bg-[#07141F] border border-[#1677A8]/50'
        } p-1 shadow-sm ${className}`}
        style={customHeight ? { width: customHeight, height: customHeight } : undefined}
      >
        <PortflowSymbol className="w-full h-full" isLightBg={isLight} showConstructionGrid={showConstructionGrid} />
      </div>
    );
  }

  // 2. MONOGRAM / ICON (Square badge with telemetry crosshairs)
  if (isMonogram) {
    return (
      <div 
        className={`relative group inline-flex items-center justify-center rounded-xl p-3 ${
          isLight 
            ? 'bg-[#FFFFFF] border-2 border-[#1677A8]/30 shadow-md' 
            : 'bg-[#0D202D] border border-[#1677A8]/50 shadow-xl'
        } ${className}`}
        style={customHeight ? { width: customHeight, height: customHeight } : undefined}
      >
        {/* Subtle coordinate corner ticks */}
        <span className={`absolute top-1.5 left-1.5 text-[8px] font-mono ${isLight ? 'text-slate-400' : 'text-[#1677A8]'}`}>+</span>
        <span className={`absolute top-1.5 right-1.5 text-[8px] font-mono ${isLight ? 'text-slate-400' : 'text-[#1677A8]'}`}>+</span>
        <span className={`absolute bottom-1.5 left-1.5 text-[8px] font-mono ${isLight ? 'text-slate-400' : 'text-[#1677A8]'}`}>+</span>
        <span className={`absolute bottom-1.5 right-1.5 text-[8px] font-mono ${isLight ? 'text-slate-400' : 'text-[#1677A8]'}`}>+</span>

        <PortflowSymbol className={symbolSizeClasses} isLightBg={isLight} showConstructionGrid={showConstructionGrid} />
      </div>
    );
  }

  // 3. SYMBOL ONLY
  if (isSymbolOnly) {
    return (
      <PortflowSymbol className={`${symbolSizeClasses} ${className}`} isLightBg={isLight} showConstructionGrid={showConstructionGrid} />
    );
  }

  // 4. SECONDARY LOGO (Vertical / Stacked Lockup)
  if (isSecondary) {
    return (
      <div className={`inline-flex flex-col items-center text-center gap-3 ${className}`}>
        <div className={`p-3.5 rounded-2xl ${isLight ? 'bg-[#FFFFFF] border border-slate-200 shadow-md' : 'bg-[#0D202D] border border-[#1677A8]/40 shadow-xl'}`}>
          <PortflowSymbol className={symbolSizeClasses} isLightBg={isLight} showConstructionGrid={showConstructionGrid} />
        </div>
        <div>
          <div className={`font-heading font-bold tracking-tight ${brandTextSizes} ${isLight ? 'text-[#07141F]' : 'text-white'}`}>
            PORT<span className={isLight ? 'text-[#0E9F6E]' : 'text-[#54D68C]'}>FLOW</span>
          </div>
          <p className={`text-xs font-medium tracking-wide mt-1 font-sans ${isLight ? 'text-[#475569]' : 'text-[#A8B3BA]'}`}>
            Smart Port Operations. Connected Intelligence.
          </p>
          <div className="flex items-center justify-center gap-2 mt-2">
            <span className={`text-[10px] font-mono uppercase px-2 py-0.5 rounded ${
              isLight ? 'bg-slate-100 text-slate-700 border border-slate-300' : 'bg-[#07141F] text-[#38BDF8] border border-[#1677A8]/30'
            }`}>
              MARITIME OPERATING SYSTEM
            </span>
          </div>
        </div>
      </div>
    );
  }

  // 5. PRIMARY / LIGHT / DARK (Horizontal Lockup)
  return (
    <div className={`inline-flex items-center gap-3.5 ${className}`}>
      <div className={`relative flex items-center justify-center p-1.5 rounded-xl transition-all ${
        isLight 
          ? 'bg-[#FFFFFF] border border-slate-200 shadow-sm' 
          : 'bg-[#0D202D] border border-[#1677A8]/50 shadow-md'
      }`}>
        <PortflowSymbol className={symbolSizeClasses} isLightBg={isLight} showConstructionGrid={showConstructionGrid} />
      </div>

      <div className="flex flex-col">
        <div className="flex items-center gap-2">
          <span className={`font-heading font-bold tracking-tight ${brandTextSizes} ${isLight ? 'text-[#07141F]' : 'text-[#FFFFFF]'}`}>
            PORT<span className={isLight ? 'text-[#0E9F6E]' : 'text-[#54D68C]'}>FLOW</span>
          </span>
          <span className={`text-[9px] font-mono uppercase px-1.5 py-0.5 rounded tracking-wider ${
            isLight ? 'bg-slate-100 text-slate-700 border border-slate-300' : 'bg-[#1677A8]/20 text-[#38BDF8] border border-[#1677A8]/30'
          }`}>
            v4.8
          </span>
        </div>

        {showTagline ? (
          <p className={`text-[11px] font-medium tracking-wide font-sans ${isLight ? 'text-[#475569]' : 'text-[#A8B3BA]'}`}>
            Smart Port Operations. Connected Intelligence.
          </p>
        ) : (
          <span className={`text-[10px] font-mono tracking-wider uppercase font-medium ${isLight ? 'text-[#64748B]' : 'text-[#A8B3BA]'}`}>
            SMART PORT OPERATIONS
          </span>
        )}
      </div>
    </div>
  );
};
