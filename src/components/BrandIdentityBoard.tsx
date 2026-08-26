import React, { useState } from 'react';
import { 
  PortflowLogo, 
  PortflowSymbol, 
  LogoVariant 
} from './PortflowLogo';
import { 
  Palette, 
  Type, 
  Sparkles, 
  Layers, 
  Copy, 
  Check, 
  Download, 
  Compass, 
  Grid3X3, 
  ShieldCheck, 
  ChevronRight, 
  ArrowRight, 
  Search, 
  ExternalLink, 
  CheckCircle2, 
  AlertTriangle, 
  AlertOctagon, 
  Info, 
  X, 
  Eye, 
  Ship, 
  Activity, 
  Radio, 
  Sliders, 
  Sun, 
  Moon,
  Maximize2,
  Terminal,
  RefreshCw,
  Send,
  Loader2,
  CheckCheck,
  ChevronDown
} from 'lucide-react';

export const BrandIdentityBoard: React.FC = () => {
  const [copiedHex, setCopiedHex] = useState<string | null>(null);
  const [copiedSvgVariant, setCopiedSvgVariant] = useState<string | null>(null);
  const [showConstructionGrid, setShowConstructionGrid] = useState(false);
  const [selectedBgPreview, setSelectedBgPreview] = useState<'dark' | 'darker' | 'light' | 'white'>('dark');
  
  // Interactive UI Component Sandbox States
  const [activeTabDemo, setActiveTabDemo] = useState<'vts' | 'berth' | 'yard'>('vts');
  const [activeUnderlineTab, setActiveUnderlineTab] = useState<'realtime' | 'historical' | 'predictive'>('realtime');
  const [inputVal, setInputVal] = useState('CMA CGM JACQUES SAADE');
  const [inputErrorVal, setInputErrorVal] = useState('IMO 983917999'); // invalid format demo
  const [selectBerthVal, setSelectBerthVal] = useState('M2-01');
  const [isSelectOpen, setIsSelectOpen] = useState(false);
  const [isBtnLoading, setIsBtnLoading] = useState(false);
  const [btnCounter, setBtnCounter] = useState(0);
  const [showTooltip, setShowTooltip] = useState(false);
  const [dismissedAlerts, setDismissedAlerts] = useState<{ [key: string]: boolean }>({});
  const [customSpecimenText, setCustomSpecimenText] = useState('Connected Intelligence for Global Maritime Terminals');

  const copyToClipboard = (text: string, identifier: string) => {
    navigator.clipboard.writeText(text);
    if (identifier.startsWith('#')) {
      setCopiedHex(identifier);
      setTimeout(() => setCopiedHex(null), 2000);
    } else {
      setCopiedSvgVariant(identifier);
      setTimeout(() => setCopiedSvgVariant(null), 2000);
    }
  };

  const handleSimulateAction = () => {
    setIsBtnLoading(true);
    setTimeout(() => {
      setIsBtnLoading(false);
      setBtnCounter((prev) => prev + 1);
    }, 1200);
  };

  // Color Palette Definitions
  const colorPalette = [
    {
      hex: '#07141F',
      name: 'Deep Navy',
      role: 'Primary Background & Core Foundation',
      rgb: 'RGB 7, 20, 31',
      hsl: 'HSL 208°, 63%, 7%',
      cmyk: 'C 89 M 72 Y 54 K 74',
      contrast: 'WCAG AAA (20.4:1 on White)',
      usage: 'App background, dark mode foundation, primary contrast anchor.',
      textColor: 'text-white'
    },
    {
      hex: '#0D202D',
      name: 'Dark Navy',
      role: 'Surface Elevators & Container Modules',
      rgb: 'RGB 13, 32, 45',
      hsl: 'HSL 204°, 55%, 11%',
      cmyk: 'C 84 M 64 Y 48 K 58',
      contrast: 'WCAG AAA (16.2:1 on White)',
      usage: 'Card surfaces, table rows, modal backdrops, elevated panels.',
      textColor: 'text-white'
    },
    {
      hex: '#1677A8',
      name: 'Ocean Blue',
      role: 'Maritime Fairways & Navigational Accent',
      rgb: 'RGB 22, 119, 168',
      hsl: 'HSL 200°, 77%, 37%',
      cmyk: 'C 85 M 40 Y 10 K 0',
      contrast: 'WCAG AA (4.8:1 on Dark / 4.6:1 on Light)',
      usage: 'Nautical routing lines, active navigation tabs, secondary borders.',
      textColor: 'text-white'
    },
    {
      hex: '#54D68C',
      name: 'Signal Green',
      role: 'Operational Success & Primary CTA',
      rgb: 'RGB 84, 214, 140',
      hsl: 'HSL 146°, 61%, 58%',
      cmyk: 'C 60 M 0 Y 60 K 0',
      contrast: 'WCAG AAA (9.8:1 on Deep Navy)',
      usage: 'Primary buttons, active AIS vessel beacon, green shore power, live states.',
      textColor: 'text-slate-950'
    },
    {
      hex: '#F4F6F3',
      name: 'Off White',
      role: 'Primary Typographic Text & Headings',
      rgb: 'RGB 244, 246, 243',
      hsl: 'HSL 100°, 12%, 96%',
      cmyk: 'C 2 M 1 Y 2 K 0',
      contrast: 'WCAG AAA (18.1:1 on Deep Navy)',
      usage: 'Body copy, H1-H3 display headings, data values.',
      textColor: 'text-slate-900'
    },
    {
      hex: '#FFFFFF',
      name: 'Pure White',
      role: 'High-Contrast Accents & Badges',
      rgb: 'RGB 255, 255, 255',
      hsl: 'HSL 0°, 0%, 100%',
      cmyk: 'C 0 M 0 Y 0 K 0',
      contrast: 'WCAG AAA (21:1 on Deep Navy)',
      usage: 'Key metric counters, selected navigation labels, modal titles.',
      textColor: 'text-slate-900'
    },
    {
      hex: '#A8B3BA',
      name: 'Soft Gray',
      role: 'Secondary Telemetry & Structural Dividers',
      rgb: 'RGB 168, 179, 186',
      hsl: 'HSL 203°, 12%, 69%',
      cmyk: 'C 28 M 16 Y 14 K 0',
      contrast: 'WCAG AA (7.4:1 on Deep Navy)',
      usage: 'Subtitles, NMEA telemetry coordinates, unit indicators, inactive borders.',
      textColor: 'text-slate-950'
    }
  ];

  // Symbol Concept Pillars
  const conceptPillars = [
    {
      title: 'Port Routes & Approach Fairways',
      desc: 'Fluid, curving dynamic fairway arcs trace the safe approach channel of container vessels navigating deepwater corridors.',
      icon: Compass,
      token: '#1677A8 Ocean Blue'
    },
    {
      title: 'Dynamic Operational Flow',
      desc: 'Uninterrupted swept vectors represent continuous throughput, eliminating bottlenecks across quays, cranes, and gates.',
      icon: Activity,
      token: '#54D68C Signal Green'
    },
    {
      title: 'Modular Container Logistics',
      desc: 'Isometric rectangular geometries anchor the symbol, reflecting intermodal container stacking and ISO dimensional precision.',
      icon: Grid3X3,
      token: 'Isometric 30° Axis'
    },
    {
      title: 'Navigation & Waypoint Nodes',
      desc: 'Precision circular coordinates mark critical pilot boarding, berth tie-up, and tidal depth threshold waypoints.',
      icon: Radio,
      token: 'AIS Dual Beacons'
    },
    {
      title: 'Connected Systems Intelligence',
      desc: 'Integrated circuit-like vector topology uniting TOS, AIS VHF feeds, automated cranes, and carrier EDIFACT streams.',
      icon: Layers,
      token: 'Digital OS Matrix'
    }
  ];

  return (
    <div className="space-y-16 max-w-7xl mx-auto pb-16">
      
      {/* 1. MASTER BRAND IDENTITY HEADER */}
      <section className="relative p-8 sm:p-10 rounded-2xl bg-gradient-to-br from-[#0D202D] via-[#0E2536] to-[#07141F] border border-[#1677A8]/50 shadow-2xl overflow-hidden">
        {/* Decorative background grid and coordinates */}
        <div className="absolute inset-0 opacity-10 pointer-events-none bg-[radial-gradient(#54D68C_1px,transparent_1px)] [background-size:20px_20px]" />
        <div className="absolute top-4 right-4 text-[10px] font-mono text-[#A8B3BA] hidden sm:block">
          51°58&apos;30&quot;N 004°00&apos;00&quot;E • BRAND SYSTEM v4.8
        </div>

        <div className="relative z-10 space-y-6">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#07141F] border border-[#54D68C]/40 text-xs font-mono text-[#54D68C]">
            <Sparkles className="w-3.5 h-3.5" />
            <span>OFFICIAL BRAND IDENTITY & DESIGN SYSTEM BOARD</span>
          </div>

          <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-6 border-b border-[#1677A8]/30 pb-6">
            <div>
              <h1 className="text-4xl sm:text-5xl font-bold font-heading text-white tracking-tight">
                PORT<span className="text-[#54D68C]">FLOW</span>
              </h1>
              <p className="text-lg sm:text-xl font-medium text-[#F4F6F3] mt-1 font-sans">
                Smart Port Operations. Connected Intelligence.
              </p>
              <p className="text-xs sm:text-sm text-[#A8B3BA] max-w-2xl mt-2 leading-relaxed">
                A unified visual identity engineered for the next generation of global maritime terminal operating systems. Built on principles of mathematical precision, high-contrast operational visibility, and zero generic visual clichés.
              </p>
            </div>

            {/* Interactive Construction Grid Toggle */}
            <div className="flex items-center gap-3 bg-[#07141F]/80 p-3 rounded-xl border border-[#1677A8]/40 shrink-0">
              <div className="text-xs">
                <span className="font-mono text-[#54D68C] block font-bold">GEOMETRY OVERLAY</span>
                <span className="text-[11px] text-[#A8B3BA]">Show 45° & circle vector guides</span>
              </div>
              <button
                onClick={() => setShowConstructionGrid(!showConstructionGrid)}
                className={`px-3 py-1.5 rounded-lg text-xs font-mono font-bold transition-all ${
                  showConstructionGrid 
                    ? 'bg-[#54D68C] text-black shadow-lg' 
                    : 'bg-[#0D202D] text-[#A8B3BA] border border-[#1677A8]/40 hover:text-white'
                }`}
              >
                {showConstructionGrid ? 'GRID ON' : 'GRID OFF'}
              </button>
            </div>
          </div>

          {/* Quick Stats Grid */}
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 text-xs font-mono pt-2">
            <div className="p-3 rounded-lg bg-[#07141F]/60 border border-[#1677A8]/20">
              <span className="text-[#A8B3BA] block">SYSTEM TYPOGRAPHY:</span>
              <span className="text-white font-bold">Space Grotesk + Inter</span>
            </div>
            <div className="p-3 rounded-lg bg-[#07141F]/60 border border-[#1677A8]/20">
              <span className="text-[#A8B3BA] block">PRIMARY COLOR TOKENS:</span>
              <span className="text-[#54D68C] font-bold">7 Exact Maritime Tokens</span>
            </div>
            <div className="p-3 rounded-lg bg-[#07141F]/60 border border-[#1677A8]/20">
              <span className="text-[#A8B3BA] block">SYMBOL MOTIF:</span>
              <span className="text-[#38BDF8] font-bold">Container × Flow Routes</span>
            </div>
            <div className="p-3 rounded-lg bg-[#07141F]/60 border border-[#1677A8]/20">
              <span className="text-[#A8B3BA] block">WCAG COMPLIANCE:</span>
              <span className="text-[#54D68C] font-bold">AAA Standard (20.4:1)</span>
            </div>
          </div>
        </div>
      </section>

      {/* 2. THE 6 REQUIRED LOGO FORMATS & MARKS */}
      <section className="space-y-6">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-[#1677A8]/30 pb-4">
          <div>
            <div className="flex items-center gap-2">
              <h2 className="text-2xl font-bold font-heading text-white">
                1. The Six Core Logo Formats
              </h2>
              <span className="text-xs font-mono px-2 py-0.5 rounded bg-[#54D68C]/20 text-[#54D68C] border border-[#54D68C]/40 font-bold">
                100% Vector SVG
              </span>
            </div>
            <p className="text-xs sm:text-sm text-[#A8B3BA] mt-1">
              Engineered for seamless fidelity across harbor tower monitors, vessel AIS electronic chart tables, mobile pilot tablets, and official maritime documentation.
            </p>
          </div>

          {/* Background Canvas Selector for Visual Testing */}
          <div className="flex items-center gap-2 bg-[#0D202D] p-1.5 rounded-lg border border-[#1677A8]/40 text-xs">
            <span className="text-[10px] font-mono text-[#A8B3BA] px-2">CANVAS:</span>
            <button
              onClick={() => setSelectedBgPreview('dark')}
              className={`px-2 py-1 rounded text-xs transition-colors ${
                selectedBgPreview === 'dark' ? 'bg-[#1677A8] text-white font-bold' : 'text-[#A8B3BA] hover:text-white'
              }`}
            >
              Navy #07141F
            </button>
            <button
              onClick={() => setSelectedBgPreview('light')}
              className={`px-2 py-1 rounded text-xs transition-colors ${
                selectedBgPreview === 'light' ? 'bg-[#F4F6F3] text-black font-bold' : 'text-[#A8B3BA] hover:text-white'
              }`}
            >
              Off-White #F4F6F3
            </button>
            <button
              onClick={() => setSelectedBgPreview('white')}
              className={`px-2 py-1 rounded text-xs transition-colors ${
                selectedBgPreview === 'white' ? 'bg-white text-black font-bold' : 'text-[#A8B3BA] hover:text-white'
              }`}
            >
              Pure White #FFF
            </button>
          </div>
        </div>

        {/* 6 Logo Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          
          {/* Format 1: Primary Logo (Horizontal Lockup) */}
          <div className="p-6 rounded-xl bg-[#0D202D] border border-[#1677A8]/40 space-y-4 flex flex-col justify-between shadow-lg">
            <div className="space-y-2">
              <div className="flex items-center justify-between">
                <span className="font-mono text-xs font-bold text-[#54D68C]">01. PRIMARY LOGO</span>
                <span className="text-[10px] font-mono text-[#A8B3BA]">Horizontal Lockup</span>
              </div>
              <p className="text-xs text-[#A8B3BA]">
                The default master identity mark. Integrates the abstract flow symbol, high-contrast Space Grotesk wordmark, and OS version badge.
              </p>
            </div>

            {/* Logo Display Area */}
            <div className="p-6 rounded-lg bg-[#07141F] border border-[#1677A8]/30 flex items-center justify-center min-h-[120px]">
              <PortflowLogo variant="primary" size="lg" showConstructionGrid={showConstructionGrid} />
            </div>

            <div className="flex items-center justify-between pt-2 border-t border-[#1677A8]/20 text-xs font-mono">
              <span className="text-[#A8B3BA]">Primary App Bar / Reports</span>
              <button
                onClick={() => copyToClipboard('<PortflowLogo variant="primary" size="lg" />', 'primary')}
                className="flex items-center gap-1 text-[#54D68C] hover:underline"
              >
                {copiedSvgVariant === 'primary' ? <Check className="w-3.5 h-3.5" /> : <Copy className="w-3.5 h-3.5" />}
                <span>{copiedSvgVariant === 'primary' ? 'Copied' : 'Copy JSX'}</span>
              </button>
            </div>
          </div>

          {/* Format 2: Secondary Logo (Stacked / Vertical Lockup) */}
          <div className="p-6 rounded-xl bg-[#0D202D] border border-[#1677A8]/40 space-y-4 flex flex-col justify-between shadow-lg">
            <div className="space-y-2">
              <div className="flex items-center justify-between">
                <span className="font-mono text-xs font-bold text-[#38BDF8]">02. SECONDARY LOGO</span>
                <span className="text-[10px] font-mono text-[#A8B3BA]">Stacked Vertical Lockup</span>
              </div>
              <p className="text-xs text-[#A8B3BA]">
                Balanced vertical arrangement centered for terminal splash screens, login portals, print collateral, and official certificates.
              </p>
            </div>

            {/* Logo Display Area */}
            <div className="p-6 rounded-lg bg-[#07141F] border border-[#1677A8]/30 flex items-center justify-center min-h-[140px]">
              <PortflowLogo variant="secondary" size="lg" showConstructionGrid={showConstructionGrid} />
            </div>

            <div className="flex items-center justify-between pt-2 border-t border-[#1677A8]/20 text-xs font-mono">
              <span className="text-[#A8B3BA]">Splash / Hero / Portals</span>
              <button
                onClick={() => copyToClipboard('<PortflowLogo variant="secondary" size="lg" />', 'secondary')}
                className="flex items-center gap-1 text-[#38BDF8] hover:underline"
              >
                {copiedSvgVariant === 'secondary' ? <Check className="w-3.5 h-3.5" /> : <Copy className="w-3.5 h-3.5" />}
                <span>{copiedSvgVariant === 'secondary' ? 'Copied' : 'Copy JSX'}</span>
              </button>
            </div>
          </div>

          {/* Format 3: Monogram / App Icon */}
          <div className="p-6 rounded-xl bg-[#0D202D] border border-[#1677A8]/40 space-y-4 flex flex-col justify-between shadow-lg">
            <div className="space-y-2">
              <div className="flex items-center justify-between">
                <span className="font-mono text-xs font-bold text-[#54D68C]">03. MONOGRAM / ICON</span>
                <span className="text-[10px] font-mono text-[#A8B3BA]">Framed Telemetry Badge</span>
              </div>
              <p className="text-xs text-[#A8B3BA]">
                Stand-alone emblem framed with coordinate crosshair ticks. Designed for mobile app icons, desktop docks, and crane tablet hardware.
              </p>
            </div>

            {/* Logo Display Area */}
            <div className="p-6 rounded-lg bg-[#07141F] border border-[#1677A8]/30 flex items-center justify-center min-h-[120px]">
              <PortflowLogo variant="monogram" size="xl" showConstructionGrid={showConstructionGrid} />
            </div>

            <div className="flex items-center justify-between pt-2 border-t border-[#1677A8]/20 text-xs font-mono">
              <span className="text-[#A8B3BA]">Mobile / Hardware Dock</span>
              <button
                onClick={() => copyToClipboard('<PortflowLogo variant="monogram" size="xl" />', 'monogram')}
                className="flex items-center gap-1 text-[#54D68C] hover:underline"
              >
                {copiedSvgVariant === 'monogram' ? <Check className="w-3.5 h-3.5" /> : <Copy className="w-3.5 h-3.5" />}
                <span>{copiedSvgVariant === 'monogram' ? 'Copied' : 'Copy JSX'}</span>
              </button>
            </div>
          </div>

          {/* Format 4: Favicon & Micro-Marks */}
          <div className="p-6 rounded-xl bg-[#0D202D] border border-[#1677A8]/40 space-y-4 flex flex-col justify-between shadow-lg">
            <div className="space-y-2">
              <div className="flex items-center justify-between">
                <span className="font-mono text-xs font-bold text-[#38BDF8]">04. FAVICON</span>
                <span className="text-[10px] font-mono text-[#A8B3BA]">16px • 32px • 64px Px-Aligned</span>
              </div>
              <p className="text-xs text-[#A8B3BA]">
                Ultra-compact pixel-crisp variant with boosted stroke contrast and optical compensation for browser tabs, bookmark bars, and push notifications.
              </p>
            </div>

            {/* Favicon Display with Browser Tab Simulation */}
            <div className="p-4 rounded-lg bg-[#07141F] border border-[#1677A8]/30 space-y-3">
              {/* Browser tab simulation */}
              <div className="flex items-center gap-2 bg-[#0D202D] px-3 py-1.5 rounded-t-lg border border-b-0 border-[#1677A8]/40 max-w-[220px]">
                <PortflowLogo variant="favicon" customHeight={16} />
                <span className="text-[11px] font-mono text-white truncate">PORTFLOW Terminal OS</span>
                <X className="w-3 h-3 text-[#A8B3BA] ml-auto" />
              </div>

              {/* Sizes Comparison */}
              <div className="flex items-center justify-center gap-6 pt-2">
                <div className="flex flex-col items-center gap-1">
                  <PortflowLogo variant="favicon" customHeight={16} />
                  <span className="text-[9px] font-mono text-[#A8B3BA]">16px</span>
                </div>
                <div className="flex flex-col items-center gap-1">
                  <PortflowLogo variant="favicon" customHeight={32} />
                  <span className="text-[9px] font-mono text-[#A8B3BA]">32px</span>
                </div>
                <div className="flex flex-col items-center gap-1">
                  <PortflowLogo variant="favicon" customHeight={48} />
                  <span className="text-[9px] font-mono text-[#A8B3BA]">48px</span>
                </div>
                <div className="flex flex-col items-center gap-1">
                  <PortflowLogo variant="favicon" customHeight={64} />
                  <span className="text-[9px] font-mono text-[#A8B3BA]">64px</span>
                </div>
              </div>
            </div>

            <div className="flex items-center justify-between pt-2 border-t border-[#1677A8]/20 text-xs font-mono">
              <span className="text-[#A8B3BA]">Browser Tabs / PWA</span>
              <button
                onClick={() => copyToClipboard('<PortflowLogo variant="favicon" customHeight={32} />', 'favicon')}
                className="flex items-center gap-1 text-[#38BDF8] hover:underline"
              >
                {copiedSvgVariant === 'favicon' ? <Check className="w-3.5 h-3.5" /> : <Copy className="w-3.5 h-3.5" />}
                <span>{copiedSvgVariant === 'favicon' ? 'Copied' : 'Copy JSX'}</span>
              </button>
            </div>
          </div>

          {/* Format 5: Light Logo Variant */}
          <div className="p-6 rounded-xl bg-[#0D202D] border border-[#1677A8]/40 space-y-4 flex flex-col justify-between shadow-lg">
            <div className="space-y-2">
              <div className="flex items-center justify-between">
                <span className="font-mono text-xs font-bold text-slate-300">05. LIGHT LOGO</span>
                <span className="text-[10px] font-mono text-[#A8B3BA]">Inverse Light Background</span>
              </div>
              <p className="text-xs text-[#A8B3BA]">
                Calibrated with high-contrast `#07141F` Deep Navy typography and emerald `#0E9F6E` signal accents for paper bills of lading, white papers, and sunny outdoor tablets.
              </p>
            </div>

            {/* Light Logo on White Canvas */}
            <div className="p-6 rounded-lg bg-[#FFFFFF] border border-slate-300 flex items-center justify-center min-h-[120px] shadow-inner">
              <PortflowLogo variant="light" size="lg" showConstructionGrid={showConstructionGrid} />
            </div>

            <div className="flex items-center justify-between pt-2 border-t border-[#1677A8]/20 text-xs font-mono">
              <span className="text-[#A8B3BA]">Bills of Lading / Light UI</span>
              <button
                onClick={() => copyToClipboard('<PortflowLogo variant="light" size="lg" />', 'light')}
                className="flex items-center gap-1 text-white hover:underline"
              >
                {copiedSvgVariant === 'light' ? <Check className="w-3.5 h-3.5 text-[#54D68C]" /> : <Copy className="w-3.5 h-3.5" />}
                <span>{copiedSvgVariant === 'light' ? 'Copied' : 'Copy JSX'}</span>
              </button>
            </div>
          </div>

          {/* Format 6: Dark Logo Variant */}
          <div className="p-6 rounded-xl bg-[#0D202D] border border-[#1677A8]/40 space-y-4 flex flex-col justify-between shadow-lg">
            <div className="space-y-2">
              <div className="flex items-center justify-between">
                <span className="font-mono text-xs font-bold text-[#54D68C]">06. DARK LOGO</span>
                <span className="text-[10px] font-mono text-[#A8B3BA]">Deep Navy #07141F Canvas</span>
              </div>
              <p className="text-xs text-[#A8B3BA]">
                The quintessential dark mode variant featuring luminous `#54D68C` Signal Green flow vectors and `#FFFFFF` high-contrast typography for 24/7 port control centers.
              </p>
            </div>

            {/* Dark Logo on Pure Dark Navy Canvas */}
            <div className="p-6 rounded-lg bg-[#07141F] border border-[#1677A8]/50 flex items-center justify-center min-h-[120px]">
              <PortflowLogo variant="primary" size="lg" showTagline={true} showConstructionGrid={showConstructionGrid} />
            </div>

            <div className="flex items-center justify-between pt-2 border-t border-[#1677A8]/20 text-xs font-mono">
              <span className="text-[#A8B3BA]">24/7 VTS Dispatch Rooms</span>
              <button
                onClick={() => copyToClipboard('<PortflowLogo variant="dark" size="lg" showTagline={true} />', 'dark')}
                className="flex items-center gap-1 text-[#54D68C] hover:underline"
              >
                {copiedSvgVariant === 'dark' ? <Check className="w-3.5 h-3.5" /> : <Copy className="w-3.5 h-3.5" />}
                <span>{copiedSvgVariant === 'dark' ? 'Copied' : 'Copy JSX'}</span>
              </button>
            </div>
          </div>

        </div>
      </section>

      {/* 3. SYMBOLIC RATIONALE & ABSTRACT GEOMETRY DECONSTRUCTION */}
      <section className="p-8 rounded-2xl bg-[#0D202D] border border-[#1677A8]/40 space-y-8 shadow-xl">
        <div className="border-b border-[#1677A8]/30 pb-4">
          <div className="flex items-center gap-2">
            <Compass className="w-5 h-5 text-[#54D68C]" />
            <h3 className="text-xl font-bold font-heading text-white">
              2. Abstract Geometric Symbol Anatomy & Rationale
            </h3>
          </div>
          <p className="text-xs sm:text-sm text-[#A8B3BA] mt-1">
            Rejects cliché anchor and standard boat shapes in favor of an abstract mathematical mark communicating interconnected flow, ISO container geometry, and waypoint telemetry.
          </p>
        </div>

        {/* Diagram & Pillar Breakdown */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          
          {/* Left 5 Cols: Large Symbol with Live Construction Overlay */}
          <div className="lg:col-span-5 p-8 rounded-xl bg-[#07141F] border border-[#1677A8]/50 flex flex-col items-center justify-center relative">
            <span className="absolute top-3 left-3 text-[10px] font-mono text-[#54D68C]">VECTOR GEOMETRY 120×120</span>
            <PortflowSymbol className="w-48 h-48 sm:w-56 sm:h-56" showConstructionGrid={true} />
            <div className="mt-4 text-center">
              <span className="font-mono text-xs font-bold text-white block">PORTFLOW INTERLOCKING EMBLEM</span>
              <span className="text-[11px] text-[#A8B3BA]">30° Isometric Axis • Logarithmic Flow Bezier</span>
            </div>
          </div>

          {/* Right 7 Cols: The 5 Strategic Rationale Pillars */}
          <div className="lg:col-span-7 space-y-4">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
              {conceptPillars.map((pillar, idx) => {
                const Icon = pillar.icon;
                return (
                  <div key={idx} className="p-4 rounded-lg bg-[#07141F] border border-[#1677A8]/30 space-y-1.5">
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-2">
                        <Icon className="w-4 h-4 text-[#54D68C]" />
                        <span className="font-heading font-bold text-white text-xs">{pillar.title}</span>
                      </div>
                    </div>
                    <p className="text-[11px] text-[#A8B3BA] leading-relaxed">
                      {pillar.desc}
                    </p>
                    <span className="inline-block text-[10px] font-mono text-[#38BDF8] pt-1">
                      {pillar.token}
                    </span>
                  </div>
                );
              })}
            </div>
          </div>

        </div>
      </section>

      {/* 4. OFFICIAL COLOR PALETTE */}
      <section className="space-y-6">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-[#1677A8]/30 pb-4">
          <div>
            <div className="flex items-center gap-2">
              <Palette className="w-5 h-5 text-[#54D68C]" />
              <h3 className="text-2xl font-bold font-heading text-white">
                3. Precise Color Palette Tokens
              </h3>
            </div>
            <p className="text-xs sm:text-sm text-[#A8B3BA] mt-1">
              Calibrated strictly for high-contrast visibility in 24/7 port dispatch towers and harsh outdoor sunlight.
            </p>
          </div>

          <span className="text-xs font-mono text-[#54D68C] bg-[#0D202D] px-3 py-1.5 rounded-lg border border-[#1677A8]/40">
            Click any swatch to copy HEX code
          </span>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {colorPalette.map((color) => (
            <div
              key={color.hex}
              onClick={() => copyToClipboard(color.hex, color.hex)}
              className="rounded-xl bg-[#0D202D] border border-[#1677A8]/30 overflow-hidden shadow-lg hover:border-[#54D68C] transition-all cursor-pointer group flex flex-col justify-between"
            >
              {/* Color Block */}
              <div
                className="h-28 w-full p-3 flex flex-col justify-between border-b border-black/20 relative"
                style={{ backgroundColor: color.hex }}
              >
                <div className="flex items-center justify-between">
                  <span className={`text-[10px] font-mono font-bold px-2 py-0.5 rounded shadow ${
                    color.textColor === 'text-white' ? 'bg-black/60 text-white' : 'bg-white/80 text-black'
                  }`}>
                    {color.contrast.split(' ')[0]} {color.contrast.split(' ')[1]}
                  </span>
                  <div className="p-1 rounded bg-black/40 text-white group-hover:scale-110 transition-transform">
                    {copiedHex === color.hex ? <Check className="w-3.5 h-3.5 text-[#54D68C]" /> : <Copy className="w-3.5 h-3.5" />}
                  </div>
                </div>

                <div className="flex items-center justify-between">
                  <span className={`font-mono font-bold text-sm ${color.textColor}`}>
                    {color.hex}
                  </span>
                  {copiedHex === color.hex && (
                    <span className="text-[10px] font-mono px-1.5 py-0.5 rounded bg-[#54D68C] text-black font-bold">
                      COPIED!
                    </span>
                  )}
                </div>
              </div>

              {/* Specs & Usage */}
              <div className="p-4 space-y-2 text-xs">
                <div>
                  <div className="font-heading font-bold text-white text-sm">{color.name}</div>
                  <div className="text-[11px] text-[#54D68C] font-mono">{color.role}</div>
                </div>

                <div className="space-y-1 font-mono text-[10px] text-[#A8B3BA] pt-2 border-t border-[#1677A8]/20">
                  <div>{color.rgb}</div>
                  <div>{color.hsl}</div>
                  <div>{color.cmyk}</div>
                </div>

                <p className="text-[11px] text-[#A8B3BA] pt-2 leading-relaxed">
                  {color.usage}
                </p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* 5. TYPOGRAPHY SYSTEM: SPACE GROTESK & INTER */}
      <section className="p-8 rounded-2xl bg-[#0D202D] border border-[#1677A8]/40 space-y-8 shadow-xl">
        <div className="border-b border-[#1677A8]/30 pb-4 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div>
            <div className="flex items-center gap-2">
              <Type className="w-5 h-5 text-[#38BDF8]" />
              <h3 className="text-xl font-bold font-heading text-white">
                4. Typography Hierarchy: Space Grotesk & Inter
              </h3>
            </div>
            <p className="text-xs sm:text-sm text-[#A8B3BA] mt-1">
              Paired to balance structural display weight with high-density data readability and telemetry precision.
            </p>
          </div>

          <span className="text-xs font-mono text-[#38BDF8] bg-[#07141F] px-3 py-1.5 rounded-lg border border-[#1677A8]/40">
            Ratio 1.25 Major Third Scale
          </span>
        </div>

        {/* Font Family Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          
          <div className="p-5 rounded-xl bg-[#07141F] border border-[#1677A8]/30 space-y-3">
            <div className="flex items-center justify-between">
              <span className="font-mono text-xs font-bold text-[#54D68C]">DISPLAY & HEADINGS</span>
              <span className="text-[10px] font-mono text-[#A8B3BA]">Google Fonts</span>
            </div>
            <h4 className="text-2xl font-bold font-heading text-white">Space Grotesk</h4>
            <p className="text-xs text-[#A8B3BA]">
              Used for master brand wordmarks, H1-H3 section headlines, KPI counters, and operational modal titles.
            </p>
            <div className="font-heading text-sm text-white space-y-1 pt-2 border-t border-[#1677A8]/20">
              <div className="font-normal">Space Grotesk Regular 400</div>
              <div className="font-medium">Space Grotesk Medium 500</div>
              <div className="font-bold">Space Grotesk Bold 700</div>
            </div>
          </div>

          <div className="p-5 rounded-xl bg-[#07141F] border border-[#1677A8]/30 space-y-3">
            <div className="flex items-center justify-between">
              <span className="font-mono text-xs font-bold text-[#38BDF8]">BODY & UI CONTROLS</span>
              <span className="text-[10px] font-mono text-[#A8B3BA]">Google Fonts</span>
            </div>
            <h4 className="text-2xl font-bold font-sans text-white">Inter</h4>
            <p className="text-xs text-[#A8B3BA]">
              Used for general interface copy, data tables, form inputs, tooltips, alert messages, and dense manifests.
            </p>
            <div className="font-sans text-sm text-white space-y-1 pt-2 border-t border-[#1677A8]/20">
              <div className="font-normal">Inter Regular 400</div>
              <div className="font-medium">Inter Medium 500</div>
              <div className="font-semibold">Inter SemiBold 600</div>
            </div>
          </div>

          <div className="p-5 rounded-xl bg-[#07141F] border border-[#1677A8]/30 space-y-3">
            <div className="flex items-center justify-between">
              <span className="font-mono text-xs font-bold text-amber-300">TELEMETRY & AIS CODE</span>
              <span className="text-[10px] font-mono text-[#A8B3BA]">Google Fonts</span>
            </div>
            <h4 className="text-2xl font-bold font-mono text-white">JetBrains Mono</h4>
            <p className="text-xs text-[#A8B3BA]">
              Used for latitude/longitude coordinates, IMO numbers, timestamps, NMEA 0183 strings, and port codes.
            </p>
            <div className="font-mono text-xs text-white space-y-1 pt-2 border-t border-[#1677A8]/20">
              <div>LAT 51°58.5N LON 003°59.2E</div>
              <div>IMO: 9839179 • MMSI: 228386600</div>
              <div>14:24:00 UTC / ZULU (SLA: 99.98%)</div>
            </div>
          </div>

        </div>

        {/* Live Typography Specimen Editor */}
        <div className="p-6 rounded-xl bg-[#07141F] border border-[#1677A8]/40 space-y-4">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
            <span className="text-xs font-mono text-[#54D68C] font-bold uppercase">
              Interactive Typography Specimen Sandbox
            </span>
            <input
              type="text"
              value={customSpecimenText}
              onChange={(e) => setCustomSpecimenText(e.target.value)}
              className="bg-[#0D202D] border border-[#1677A8]/50 rounded px-3 py-1 text-xs text-white max-w-sm"
              placeholder="Type specimen text..."
            />
          </div>

          <div className="space-y-4 pt-2 divide-y divide-[#1677A8]/20">
            <div className="pt-2">
              <span className="text-[10px] font-mono text-[#A8B3BA] block">Display 48px (Space Grotesk Bold)</span>
              <div className="text-3xl sm:text-5xl font-bold font-heading text-white tracking-tight mt-1">
                {customSpecimenText}
              </div>
            </div>

            <div className="pt-4">
              <span className="text-[10px] font-mono text-[#A8B3BA] block">H2 28px (Space Grotesk SemiBold)</span>
              <div className="text-xl sm:text-2xl font-bold font-heading text-white mt-1">
                {customSpecimenText}
              </div>
            </div>

            <div className="pt-4">
              <span className="text-[10px] font-mono text-[#A8B3BA] block">Body 16px (Inter Regular)</span>
              <div className="text-base font-sans text-[#F4F6F3] mt-1 leading-relaxed">
                {customSpecimenText} — PORTFLOW coordinates automated quay cranes, deep draught tidal windows, and rail intermodal dispatch.
              </div>
            </div>

            <div className="pt-4">
              <span className="text-[10px] font-mono text-[#A8B3BA] block">Telemetry 12px (JetBrains Mono)</span>
              <div className="text-xs font-mono text-[#54D68C] mt-1">
                {customSpecimenText.toUpperCase()} // STATUS: OPTIMAL • LATENCY: 24MS
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 6. DESIGN SYSTEM UI COMPONENT SUITE (ALL REQUIRED ITEMS) */}
      <section className="space-y-8">
        <div className="border-b border-[#1677A8]/30 pb-4">
          <div className="flex items-center gap-2">
            <Layers className="w-6 h-6 text-[#54D68C]" />
            <h3 className="text-2xl font-bold font-heading text-white">
              5. Production Design System UI Component Suite
            </h3>
          </div>
          <p className="text-xs sm:text-sm text-[#A8B3BA] mt-1">
            Every core interface primitive designed in strict accordance with PORTFLOW design system tokens, mathematical padding, and interactive states.
          </p>
        </div>

        {/* 1. BUTTONS (PRIMARY, SECONDARY, SIZES, STATES) */}
        <div className="p-6 rounded-xl bg-[#0D202D] border border-[#1677A8]/40 space-y-6">
          <div className="flex items-center justify-between border-b border-[#1677A8]/20 pb-3">
            <div>
              <h4 className="font-heading font-bold text-white text-base">Buttons: Primary & Secondary</h4>
              <p className="text-xs text-[#A8B3BA]">Supports default, hover, active, disabled, loading spinner, and icon variations.</p>
            </div>
            <span className="text-xs font-mono text-[#54D68C]">Interactive</span>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            
            {/* Primary Buttons */}
            <div className="space-y-3">
              <span className="text-xs font-mono text-[#54D68C] font-bold block">PRIMARY BUTTON VARIANTS (#54D68C Signal Green)</span>
              
              <div className="flex flex-wrap items-center gap-3">
                {/* Default Primary */}
                <button 
                  onClick={handleSimulateAction}
                  className="px-4 py-2 rounded-lg bg-[#54D68C] hover:bg-[#48be7c] active:scale-95 text-black font-semibold text-xs transition-all shadow-md flex items-center gap-1.5"
                >
                  <Ship className="w-3.5 h-3.5" />
                  <span>Assign Berth ({btnCounter})</span>
                </button>

                {/* Loading Primary */}
                <button 
                  disabled
                  className="px-4 py-2 rounded-lg bg-[#54D68C]/80 text-black font-semibold text-xs flex items-center gap-1.5 cursor-wait"
                >
                  <Loader2 className="w-3.5 h-3.5 animate-spin" />
                  <span>Processing...</span>
                </button>

                {/* Disabled Primary */}
                <button 
                  disabled
                  className="px-4 py-2 rounded-lg bg-[#07141F] border border-[#1677A8]/30 text-slate-500 font-semibold text-xs cursor-not-allowed"
                >
                  Disabled Action
                </button>
              </div>

              {/* Sizes */}
              <div className="flex items-center gap-3 pt-2">
                <button className="px-2.5 py-1 rounded text-[11px] bg-[#54D68C] text-black font-bold">Small (sm)</button>
                <button className="px-4 py-2 rounded-lg text-xs bg-[#54D68C] text-black font-bold">Medium (md)</button>
                <button className="px-5 py-2.5 rounded-lg text-sm bg-[#54D68C] text-black font-bold">Large (lg)</button>
              </div>
            </div>

            {/* Secondary Buttons */}
            <div className="space-y-3">
              <span className="text-xs font-mono text-[#38BDF8] font-bold block">SECONDARY BUTTON VARIANTS (#1677A8 & #0D202D)</span>
              
              <div className="flex flex-wrap items-center gap-3">
                {/* Outline Ocean Blue */}
                <button className="px-4 py-2 rounded-lg bg-[#07141F] hover:bg-[#1677A8]/20 active:scale-95 border border-[#1677A8] text-white font-medium text-xs transition-all flex items-center gap-1.5">
                  <Sliders className="w-3.5 h-3.5 text-[#38BDF8]" />
                  <span>Configure Gangs</span>
                </button>

                {/* Dark Navy Surface */}
                <button className="px-4 py-2 rounded-lg bg-[#0D202D] hover:bg-[#1677A8]/30 active:scale-95 border border-[#1677A8]/40 text-[#F4F6F3] font-medium text-xs transition-all flex items-center gap-1.5">
                  <Eye className="w-3.5 h-3.5 text-[#A8B3BA]" />
                  <span>View Bathymetry</span>
                </button>

                {/* Ghost Subtle */}
                <button className="px-3 py-2 rounded-lg hover:bg-[#07141F] text-[#A8B3BA] hover:text-white text-xs transition-colors">
                  Cancel Action
                </button>
              </div>
            </div>

          </div>
        </div>

        {/* 2. TEXT LINKS & INTERACTIVE HOVERS */}
        <div className="p-6 rounded-xl bg-[#0D202D] border border-[#1677A8]/40 space-y-4">
          <div className="border-b border-[#1677A8]/20 pb-3">
            <h4 className="font-heading font-bold text-white text-base">Text Links & Hyperlinks</h4>
            <p className="text-xs text-[#A8B3BA]">Clear interactive signals with underlines, arrow vectors, and color shifts.</p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 text-xs">
            <div className="p-3.5 rounded-lg bg-[#07141F] border border-[#1677A8]/20 space-y-1">
              <span className="text-[10px] font-mono text-[#A8B3BA]">STANDARD INLINE LINK</span>
              <div>
                Read the full <a href="#vts" className="text-[#38BDF8] hover:underline font-medium">IMO FAL guidelines</a> for digital documentation.
              </div>
            </div>

            <div className="p-3.5 rounded-lg bg-[#07141F] border border-[#1677A8]/20 space-y-1">
              <span className="text-[10px] font-mono text-[#A8B3BA]">EXTERNAL LINK WITH ICON</span>
              <div>
                <a href="#edi" className="inline-flex items-center gap-1 text-[#54D68C] hover:underline font-medium">
                  <span>UN/CEFACT BAPLIE EDI Portal</span>
                  <ExternalLink className="w-3 h-3" />
                </a>
              </div>
            </div>

            <div className="p-3.5 rounded-lg bg-[#07141F] border border-[#1677A8]/20 space-y-1">
              <span className="text-[10px] font-mono text-[#A8B3BA]">ACTION CARROT LINK</span>
              <div>
                <a href="#berths" className="inline-flex items-center gap-1 text-white hover:text-[#54D68C] font-mono text-xs transition-colors">
                  <span>Inspect 5 Deepwater Quays</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </a>
              </div>
            </div>
          </div>
        </div>

        {/* 3. INPUTS & SELECTS (FORMS & VALIDATION) */}
        <div className="p-6 rounded-xl bg-[#0D202D] border border-[#1677A8]/40 space-y-6">
          <div className="border-b border-[#1677A8]/20 pb-3">
            <h4 className="font-heading font-bold text-white text-base">Inputs & Select Dropdowns</h4>
            <p className="text-xs text-[#A8B3BA]">Form primitives featuring prefix icons, unit suffixes, focus rings, and error states.</p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            
            {/* Input 1: Standard with Prefix Icon */}
            <div className="space-y-1.5">
              <label className="text-xs font-mono text-[#A8B3BA] flex justify-between">
                <span>VESSEL SEARCH QUERY</span>
                <span className="text-[#54D68C]">VALID</span>
              </label>
              <div className="relative">
                <Search className="w-4 h-4 text-[#1677A8] absolute left-3 top-2.5" />
                <input
                  type="text"
                  value={inputVal}
                  onChange={(e) => setInputVal(e.target.value)}
                  className="w-full bg-[#07141F] border border-[#1677A8]/50 focus:border-[#54D68C] focus:ring-1 focus:ring-[#54D68C] rounded-lg pl-9 pr-3 py-2 text-xs text-white transition-all outline-none"
                />
              </div>
              <span className="text-[10px] text-[#A8B3BA]">Searches active AIS name, MMSI, or callsign.</span>
            </div>

            {/* Input 2: Validation Error State */}
            <div className="space-y-1.5">
              <label className="text-xs font-mono text-rose-400 flex justify-between">
                <span>IMO NUMBER (ERROR DEMO)</span>
                <span>INVALID FORMAT</span>
              </label>
              <div className="relative">
                <input
                  type="text"
                  value={inputErrorVal}
                  onChange={(e) => setInputErrorVal(e.target.value)}
                  className="w-full bg-[#07141F] border border-rose-500 focus:border-rose-400 focus:ring-1 focus:ring-rose-500 rounded-lg px-3 py-2 text-xs text-rose-200 transition-all outline-none"
                />
                <AlertTriangle className="w-4 h-4 text-rose-400 absolute right-3 top-2.5" />
              </div>
              <span className="text-[10px] text-rose-400">IMO identifier must be exactly 7 numeric digits.</span>
            </div>

            {/* Custom Styled Select Dropdown */}
            <div className="space-y-1.5 relative">
              <label className="text-xs font-mono text-[#A8B3BA]">TARGET BERTH ALLOCATION</label>
              <button
                type="button"
                onClick={() => setIsSelectOpen(!isSelectOpen)}
                className="w-full bg-[#07141F] border border-[#1677A8]/50 rounded-lg px-3 py-2 text-xs text-white flex items-center justify-between text-left"
              >
                <span>{selectBerthVal} — Maasvlakte Deepwater Quay</span>
                <ChevronDown className="w-4 h-4 text-[#A8B3BA]" />
              </button>

              {isSelectOpen && (
                <div className="absolute top-16 left-0 right-0 z-30 bg-[#07141F] border border-[#1677A8] rounded-lg shadow-2xl py-1 text-xs">
                  {['M2-01 (Maasvlakte 2 - 20.0m Depth)', 'EM-02 (Euromax Terminal - 16.8m)', 'GL-01 (Gate LNG Quay - 14.5m)'].map((b) => (
                    <button
                      key={b}
                      onClick={() => {
                        setSelectBerthVal(b.split(' ')[0]);
                        setIsSelectOpen(false);
                      }}
                      className="w-full text-left px-3 py-2 hover:bg-[#1677A8]/30 text-[#F4F6F3] flex items-center justify-between"
                    >
                      <span>{b}</span>
                      {selectBerthVal === b.split(' ')[0] && <Check className="w-3.5 h-3.5 text-[#54D68C]" />}
                    </button>
                  ))}
                </div>
              )}
              <span className="text-[10px] text-[#A8B3BA]">Selects quay for draught clearance calculation.</span>
            </div>

          </div>
        </div>

        {/* 4. STATUS BADGES & TELEMETRY PILLS */}
        <div className="p-6 rounded-xl bg-[#0D202D] border border-[#1677A8]/40 space-y-4">
          <div className="border-b border-[#1677A8]/20 pb-3">
            <h4 className="font-heading font-bold text-white text-base">Status Badges & Telemetry Pills</h4>
            <p className="text-xs text-[#A8B3BA]">Consistent chromatic tokens for operational alerts, vessel states, and crane health.</p>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            {/* Signal Green (Operational / In Port) */}
            <div className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-md bg-[#54D68C]/20 border border-[#54D68C]/40 text-[#54D68C] text-xs font-mono">
              <span className="w-1.5 h-1.5 rounded-full bg-[#54D68C] animate-pulse"></span>
              <span>OPERATIONAL / LIVE</span>
            </div>

            {/* Ocean Blue (Underway / Scheduled) */}
            <div className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-md bg-[#1677A8]/20 border border-[#1677A8]/40 text-[#38BDF8] text-xs font-mono">
              <span className="w-1.5 h-1.5 rounded-full bg-[#38BDF8]"></span>
              <span>UNDERWAY (14.8 KTS)</span>
            </div>

            {/* Amber Warning (Tidal Delay / Congestion) */}
            <div className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-md bg-amber-500/20 border border-amber-500/40 text-amber-300 text-xs font-mono">
              <AlertTriangle className="w-3.5 h-3.5 text-amber-400" />
              <span>TIDAL WINDOW HOLD</span>
            </div>

            {/* Critical Rose (Emergency / Customs Hold) */}
            <div className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-md bg-rose-500/20 border border-rose-500/40 text-rose-300 text-xs font-mono">
              <AlertOctagon className="w-3.5 h-3.5 text-rose-400" />
              <span>CRITICAL DEFECT</span>
            </div>

            {/* Neutral Gray (Idle / Archived) */}
            <div className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-md bg-[#07141F] border border-[#1677A8]/30 text-[#A8B3BA] text-xs font-mono">
              <span>BERTH IDLE (VACANT)</span>
            </div>
          </div>
        </div>

        {/* 5. CARDS & ELEVATION SURFACES */}
        <div className="p-6 rounded-xl bg-[#0D202D] border border-[#1677A8]/40 space-y-6">
          <div className="border-b border-[#1677A8]/20 pb-3">
            <h4 className="font-heading font-bold text-white text-base">Cards & Elevation Containers</h4>
            <p className="text-xs text-[#A8B3BA]">Flat hierarchy with mathematical padding (16-24px), subtle dividers, and high-contrast numbers.</p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            
            {/* Metric Card */}
            <div className="p-5 rounded-xl bg-[#07141F] border border-[#1677A8]/30 space-y-2">
              <div className="flex items-center justify-between text-xs font-mono text-[#A8B3BA]">
                <span>CRANE GROSS MOVES</span>
                <Activity className="w-4 h-4 text-[#54D68C]" />
              </div>
              <div className="text-3xl font-bold font-heading text-white">
                38.4 <span className="text-sm font-sans font-normal text-[#A8B3BA]">MPH</span>
              </div>
              <div className="text-[11px] text-[#54D68C] flex items-center gap-1">
                <span>+18.2% vs. Legacy TOS Benchmark</span>
              </div>
            </div>

            {/* Interactive Telemetry Card */}
            <div className="p-5 rounded-xl bg-[#07141F] border border-[#1677A8]/30 space-y-2 hover:border-[#38BDF8] transition-colors">
              <div className="flex items-center justify-between text-xs font-mono text-[#A8B3BA]">
                <span>TIDAL BATHYMETRY</span>
                <Compass className="w-4 h-4 text-[#38BDF8]" />
              </div>
              <div className="text-3xl font-bold font-heading text-[#38BDF8]">
                +2.40<span className="text-sm font-sans font-normal text-[#A8B3BA]">m</span>
              </div>
              <div className="text-[11px] text-[#A8B3BA]">
                High Tide Surge Window: 14:15 – 17:45 UTC
              </div>
            </div>

            {/* Action Container Card */}
            <div className="p-5 rounded-xl bg-[#07141F] border border-[#54D68C]/40 space-y-3 flex flex-col justify-between">
              <div className="space-y-1">
                <span className="text-[10px] font-mono text-[#54D68C] uppercase">Carrier Dispatch Action</span>
                <h5 className="font-heading font-bold text-white text-sm">Pilot Dispatch Assigned</h5>
                <p className="text-[11px] text-[#A8B3BA]">Tugboat Fairplay 30 dispatched to Maas Approach Buoy 1.</p>
              </div>
              <button className="w-full py-1.5 rounded bg-[#54D68C]/20 border border-[#54D68C]/40 text-[#54D68C] text-xs font-mono font-bold hover:bg-[#54D68C] hover:text-black transition-colors">
                Confirm Pilotage
              </button>
            </div>

          </div>
        </div>

        {/* 6. NAVIGATION & BREADCRUMBS */}
        <div className="p-6 rounded-xl bg-[#0D202D] border border-[#1677A8]/40 space-y-6">
          <div className="border-b border-[#1677A8]/20 pb-3">
            <h4 className="font-heading font-bold text-white text-base">Navigation & Breadcrumb Patterns</h4>
            <p className="text-xs text-[#A8B3BA]">Structured hierarchical waypoints connecting global terminal hubs to individual crane bays.</p>
          </div>

          <div className="space-y-4">
            {/* Breadcrumbs */}
            <div className="p-3 rounded-lg bg-[#07141F] border border-[#1677A8]/30 flex items-center gap-2 text-xs font-mono overflow-x-auto">
              <span className="text-[#A8B3BA] hover:text-white cursor-pointer">PORT OF ROTTERDAM</span>
              <ChevronRight className="w-3.5 h-3.5 text-[#1677A8]" />
              <span className="text-[#A8B3BA] hover:text-white cursor-pointer">MAASVLAKTE 2 SECTOR</span>
              <ChevronRight className="w-3.5 h-3.5 text-[#1677A8]" />
              <span className="text-[#A8B3BA] hover:text-white cursor-pointer">QUAY M2-01</span>
              <ChevronRight className="w-3.5 h-3.5 text-[#54D68C]" />
              <span className="text-[#54D68C] font-bold">STS CRANE GANG 03</span>
            </div>

            {/* Segmented Pill Navigation */}
            <div className="flex items-center gap-1.5 p-1 bg-[#07141F] rounded-lg border border-[#1677A8]/30 max-w-md">
              <button 
                onClick={() => setActiveTabDemo('vts')}
                className={`flex-1 py-1.5 rounded text-xs font-medium transition-all ${
                  activeTabDemo === 'vts' ? 'bg-[#1677A8] text-white shadow' : 'text-[#A8B3BA] hover:text-white'
                }`}
              >
                VTS Radar
              </button>
              <button 
                onClick={() => setActiveTabDemo('berth')}
                className={`flex-1 py-1.5 rounded text-xs font-medium transition-all ${
                  activeTabDemo === 'berth' ? 'bg-[#1677A8] text-white shadow' : 'text-[#A8B3BA] hover:text-white'
                }`}
              >
                Berth Matrix
              </button>
              <button 
                onClick={() => setActiveTabDemo('yard')}
                className={`flex-1 py-1.5 rounded text-xs font-medium transition-all ${
                  activeTabDemo === 'yard' ? 'bg-[#1677A8] text-white shadow' : 'text-[#A8B3BA] hover:text-white'
                }`}
              >
                Yard Blocks
              </button>
            </div>
          </div>
        </div>

        {/* 7. TABS WITH BADGES */}
        <div className="p-6 rounded-xl bg-[#0D202D] border border-[#1677A8]/40 space-y-4">
          <div className="border-b border-[#1677A8]/20 pb-3">
            <h4 className="font-heading font-bold text-white text-base">Tabs: Underline & Segmented with Badges</h4>
            <p className="text-xs text-[#A8B3BA]">Underline tabs featuring active indicator lines and numerical count chips.</p>
          </div>

          <div className="flex items-center gap-6 border-b border-[#1677A8]/30 text-xs">
            <button
              onClick={() => setActiveUnderlineTab('realtime')}
              className={`pb-2.5 font-medium flex items-center gap-2 relative transition-colors ${
                activeUnderlineTab === 'realtime' ? 'text-white font-bold' : 'text-[#A8B3BA] hover:text-white'
              }`}
            >
              <span>Real-Time AIS Stream</span>
              <span className="px-1.5 py-0.2 rounded-full text-[10px] font-mono bg-[#54D68C]/20 text-[#54D68C] border border-[#54D68C]/30">
                12 Live
              </span>
              {activeUnderlineTab === 'realtime' && (
                <span className="absolute bottom-0 left-0 right-0 h-0.5 bg-[#54D68C]"></span>
              )}
            </button>

            <button
              onClick={() => setActiveUnderlineTab('historical')}
              className={`pb-2.5 font-medium flex items-center gap-2 relative transition-colors ${
                activeUnderlineTab === 'historical' ? 'text-white font-bold' : 'text-[#A8B3BA] hover:text-white'
              }`}
            >
              <span>Historical Port Calls</span>
              <span className="px-1.5 py-0.2 rounded-full text-[10px] font-mono bg-[#07141F] text-[#A8B3BA]">
                1,840
              </span>
              {activeUnderlineTab === 'historical' && (
                <span className="absolute bottom-0 left-0 right-0 h-0.5 bg-[#54D68C]"></span>
              )}
            </button>

            <button
              onClick={() => setActiveUnderlineTab('predictive')}
              className={`pb-2.5 font-medium flex items-center gap-2 relative transition-colors ${
                activeUnderlineTab === 'predictive' ? 'text-white font-bold' : 'text-[#A8B3BA] hover:text-white'
              }`}
            >
              <span>Predictive Congestion Radar</span>
              <span className="px-1.5 py-0.2 rounded-full text-[10px] font-mono bg-[#1677A8]/20 text-[#38BDF8]">
                72h AI
              </span>
              {activeUnderlineTab === 'predictive' && (
                <span className="absolute bottom-0 left-0 right-0 h-0.5 bg-[#54D68C]"></span>
              )}
            </button>
          </div>
        </div>

        {/* 8. TOOLTIPS & MICRO-TELEMETRY */}
        <div className="p-6 rounded-xl bg-[#0D202D] border border-[#1677A8]/40 space-y-4">
          <div className="border-b border-[#1677A8]/20 pb-3">
            <h4 className="font-heading font-bold text-white text-base">Tooltips & Micro-Telemetry Overlays</h4>
            <p className="text-xs text-[#A8B3BA]">Precision popovers revealing high-density AIS data without taking the user out of the viewport.</p>
          </div>

          <div className="flex items-center gap-6 pt-2">
            <div className="relative inline-block">
              <button
                onMouseEnter={() => setShowTooltip(true)}
                onMouseLeave={() => setShowTooltip(false)}
                className="px-3.5 py-2 rounded-lg bg-[#07141F] border border-[#1677A8]/50 text-xs font-mono text-[#54D68C] hover:border-[#54D68C] transition-colors"
              >
                Hover Target: CMA CGM JACQUES SAADE
              </button>

              {showTooltip && (
                <div className="absolute left-0 bottom-full mb-2 w-64 p-3 rounded-lg bg-[#050E16] border border-[#1677A8] shadow-2xl text-xs space-y-1 z-40">
                  <div className="font-bold text-white flex justify-between font-heading">
                    <span>MMSI: 228386600</span>
                    <span className="text-[#54D68C] font-mono">14.8 KTS</span>
                  </div>
                  <div className="text-[11px] text-[#A8B3BA] font-mono">
                    Draught: 15.8m / Max 16.0m • ULCV Class
                  </div>
                  <div className="text-[10px] text-[#38BDF8] pt-1 border-t border-[#1677A8]/20">
                    Tidal Window High Tide Surge: Clearance +4.2m
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>

        {/* 9. ALERTS & SYSTEM NOTIFICATIONS */}
        <div className="p-6 rounded-xl bg-[#0D202D] border border-[#1677A8]/40 space-y-4">
          <div className="border-b border-[#1677A8]/20 pb-3">
            <h4 className="font-heading font-bold text-white text-base">Alerts: Success, Warning, Critical & Info</h4>
            <p className="text-xs text-[#A8B3BA]">High-contrast emergency banners with dismiss handles and operational CTA triggers.</p>
          </div>

          <div className="space-y-3">
            
            {/* Success Alert */}
            {!dismissedAlerts['success'] && (
              <div className="p-3.5 rounded-lg bg-[#54D68C]/10 border border-[#54D68C]/40 text-xs flex items-start justify-between gap-3">
                <div className="flex items-start gap-2.5">
                  <CheckCircle2 className="w-4 h-4 text-[#54D68C] shrink-0 mt-0.5" />
                  <div>
                    <span className="font-bold text-white block">TOS Sync Completed Successfully</span>
                    <p className="text-[#A8B3BA] text-[11px]">
                      Navis N4 stowage plan for BAPLIE message discharge received (2,410 container slots verified).
                    </p>
                  </div>
                </div>
                <button 
                  onClick={() => setDismissedAlerts(prev => ({ ...prev, success: true }))}
                  className="text-[#A8B3BA] hover:text-white"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>
            )}

            {/* Warning Alert */}
            {!dismissedAlerts['warning'] && (
              <div className="p-3.5 rounded-lg bg-amber-500/10 border border-amber-500/40 text-xs flex items-start justify-between gap-3">
                <div className="flex items-start gap-2.5">
                  <AlertTriangle className="w-4 h-4 text-amber-400 shrink-0 mt-0.5" />
                  <div>
                    <span className="font-bold text-white block">Approaching Tidal Window Boundary</span>
                    <p className="text-[#A8B3BA] text-[11px]">
                      Deep draught vessel EVER GIVEN requires pilot clearance within 42 minutes before ebb tide threshold.
                    </p>
                  </div>
                </div>
                <button 
                  onClick={() => setDismissedAlerts(prev => ({ ...prev, warning: true }))}
                  className="text-[#A8B3BA] hover:text-white"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>
            )}

            {/* Critical Alert */}
            {!dismissedAlerts['critical'] && (
              <div className="p-3.5 rounded-lg bg-rose-500/10 border border-rose-500/40 text-xs flex items-start justify-between gap-3">
                <div className="flex items-start gap-2.5">
                  <AlertOctagon className="w-4 h-4 text-rose-400 shrink-0 mt-0.5" />
                  <div>
                    <span className="font-bold text-white block">Quay Crane STS-05 Wind Cutoff Warning</span>
                    <p className="text-[#A8B3BA] text-[11px]">
                      Sustained gust speeds exceeding 42 knots. Spreader boom locking sequence auto-engaged.
                    </p>
                  </div>
                </div>
                <button 
                  onClick={() => setDismissedAlerts(prev => ({ ...prev, critical: true }))}
                  className="text-[#A8B3BA] hover:text-white"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>
            )}

            {/* Info Alert */}
            {!dismissedAlerts['info'] && (
              <div className="p-3.5 rounded-lg bg-[#1677A8]/10 border border-[#1677A8]/40 text-xs flex items-start justify-between gap-3">
                <div className="flex items-start gap-2.5">
                  <Info className="w-4 h-4 text-[#38BDF8] shrink-0 mt-0.5" />
                  <div>
                    <span className="font-bold text-white block">Betuweroute Intermodal Rail Freight Inbound</span>
                    <p className="text-[#A8B3BA] text-[11px]">
                      Train RT-901 departed Duisburg container terminal on schedule; expected at gate 16:40 UTC.
                    </p>
                  </div>
                </div>
                <button 
                  onClick={() => setDismissedAlerts(prev => ({ ...prev, info: true }))}
                  className="text-[#A8B3BA] hover:text-white"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>
            )}

          </div>
        </div>

      </section>

    </div>
  );
};
