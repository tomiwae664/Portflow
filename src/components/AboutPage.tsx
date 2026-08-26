import React, { useState } from 'react';
import {
  Globe,
  Anchor,
  Activity,
  Cpu,
  Layers,
  Ship,
  Boxes,
  Zap,
  ShieldCheck,
  ArrowRight,
  Sparkles,
  Compass,
  CheckCircle2,
  TrendingUp,
  Radio,
  BarChart3,
  Users,
  Building2,
  Lock,
  Workflow,
  Network,
  Clock,
  Navigation,
  Eye,
  SlidersHorizontal,
  Server,
  FileSpreadsheet,
  Award
} from 'lucide-react';
import { ViewTab } from '../types';

interface AboutPageProps {
  setCurrentTab: (tab: ViewTab) => void;
  onOpenDemo: () => void;
}

interface PortNode {
  id: string;
  name: string;
  country: string;
  lat: number;
  lng: number;
  x: number; // SVG coordinate 0-1000
  y: number; // SVG coordinate 0-500
  annualTeu: string;
  berths: number;
  status: 'Active Node' | 'Expanding' | 'Partner Hub';
  region: 'Europe' | 'Asia-Pacific' | 'Americas' | 'Middle East';
}

interface ShippingRoute {
  id: string;
  name: string;
  from: string;
  to: string;
  path: string;
  transitDays: string;
  weeklyVessels: number;
  tradeLane: 'Asia-Europe' | 'Trans-Pacific' | 'Trans-Atlantic' | 'Middle East Loop' | 'Latin America Feeder';
}

export const AboutPage: React.FC<AboutPageProps> = ({ setCurrentTab, onOpenDemo }) => {
  const [selectedRouteFilter, setSelectedRouteFilter] = useState<string>('All Lanes');
  const [activePortNode, setActivePortNode] = useState<PortNode | null>(null);
  const [hoveredRoute, setHoveredRoute] = useState<ShippingRoute | null>(null);

  // Global Maritime Port Hubs (Coordinates mapped to SVG 1000x500 Mercator-like projection)
  const portNodes: PortNode[] = [
    {
      id: 'RTM',
      name: 'Port of Rotterdam',
      country: 'Netherlands',
      lat: 51.92,
      lng: 4.47,
      x: 485,
      y: 145,
      annualTeu: '14.5M TEU',
      berths: 32,
      status: 'Active Node',
      region: 'Europe',
    },
    {
      id: 'HAM',
      name: 'Port of Hamburg',
      country: 'Germany',
      lat: 53.55,
      lng: 9.99,
      x: 505,
      y: 138,
      annualTeu: '8.7M TEU',
      berths: 24,
      status: 'Active Node',
      region: 'Europe',
    },
    {
      id: 'ANR',
      name: 'Port of Antwerp-Bruges',
      country: 'Belgium',
      lat: 51.22,
      lng: 4.40,
      x: 482,
      y: 152,
      annualTeu: '13.5M TEU',
      berths: 28,
      status: 'Active Node',
      region: 'Europe',
    },
    {
      id: 'SIN',
      name: 'Port of Singapore',
      country: 'Singapore',
      lat: 1.29,
      lng: 103.85,
      x: 775,
      y: 300,
      annualTeu: '39.0M TEU',
      berths: 67,
      status: 'Active Node',
      region: 'Asia-Pacific',
    },
    {
      id: 'SHA',
      name: 'Port of Shanghai',
      country: 'China',
      lat: 31.23,
      lng: 121.47,
      x: 825,
      y: 215,
      annualTeu: '47.3M TEU',
      berths: 82,
      status: 'Active Node',
      region: 'Asia-Pacific',
    },
    {
      id: 'PUS',
      name: 'Port of Busan',
      country: 'South Korea',
      lat: 35.10,
      lng: 129.04,
      x: 848,
      y: 198,
      annualTeu: '22.7M TEU',
      berths: 40,
      status: 'Active Node',
      region: 'Asia-Pacific',
    },
    {
      id: 'TYO',
      name: 'Port of Tokyo / Yokohama',
      country: 'Japan',
      lat: 35.44,
      lng: 139.64,
      x: 885,
      y: 202,
      annualTeu: '8.2M TEU',
      berths: 26,
      status: 'Partner Hub',
      region: 'Asia-Pacific',
    },
    {
      id: 'LAX',
      name: 'Port of Los Angeles / Long Beach',
      country: 'United States',
      lat: 33.74,
      lng: -118.27,
      x: 185,
      y: 205,
      annualTeu: '19.0M TEU',
      berths: 44,
      status: 'Active Node',
      region: 'Americas',
    },
    {
      id: 'NYNJ',
      name: 'Port of New York & New Jersey',
      country: 'United States',
      lat: 40.71,
      lng: -74.00,
      x: 295,
      y: 180,
      annualTeu: '9.5M TEU',
      berths: 22,
      status: 'Active Node',
      region: 'Americas',
    },
    {
      id: 'PAN',
      name: 'Panama Canal Gateway (Balboa / Colon)',
      country: 'Panama',
      lat: 8.98,
      lng: -79.52,
      x: 285,
      y: 275,
      annualTeu: '8.4M TEU',
      berths: 16,
      status: 'Active Node',
      region: 'Americas',
    },
    {
      id: 'SSZ',
      name: 'Port of Santos',
      country: 'Brazil',
      lat: -23.96,
      lng: -46.33,
      x: 370,
      y: 380,
      annualTeu: '5.2M TEU',
      berths: 18,
      status: 'Expanding',
      region: 'Americas',
    },
    {
      id: 'DXB',
      name: 'Port of Jebel Ali (Dubai)',
      country: 'United Arab Emirates',
      lat: 25.01,
      lng: 55.06,
      x: 640,
      y: 232,
      annualTeu: '14.0M TEU',
      berths: 30,
      status: 'Active Node',
      region: 'Middle East',
    },
    {
      id: 'SUZ',
      name: 'Suez Canal Transit (Port Said)',
      country: 'Egypt',
      lat: 31.26,
      lng: 32.30,
      x: 572,
      y: 210,
      annualTeu: '12.0M TEU',
      berths: 20,
      status: 'Active Node',
      region: 'Middle East',
    },
  ];

  // Interconnected Shipping Lanes (Curved Bézier paths)
  const shippingRoutes: ShippingRoute[] = [
    {
      id: 'RTE-AE1',
      name: 'Asia-Europe Silk Highway (Shanghai → Singapore → Suez → Rotterdam)',
      from: 'Port of Shanghai',
      to: 'Port of Rotterdam',
      path: 'M 825,215 Q 800,265 775,300 Q 700,270 640,232 Q 600,220 572,210 Q 520,180 485,145',
      transitDays: '22 Days',
      weeklyVessels: 48,
      tradeLane: 'Asia-Europe',
    },
    {
      id: 'RTE-AE2',
      name: 'North Europe Feed Loop (Rotterdam → Antwerp → Hamburg)',
      from: 'Port of Rotterdam',
      to: 'Port of Hamburg',
      path: 'M 485,145 Q 482,150 482,152 Q 495,145 505,138',
      transitDays: '2 Days',
      weeklyVessels: 84,
      tradeLane: 'Asia-Europe',
    },
    {
      id: 'RTE-TP1',
      name: 'Trans-Pacific Express (Shanghai → Busan → Los Angeles)',
      from: 'Port of Shanghai',
      to: 'Port of Los Angeles / Long Beach',
      path: 'M 825,215 Q 838,206 848,198 Q 940,160 990,175 M 10,175 Q 80,185 185,205',
      transitDays: '14 Days',
      weeklyVessels: 36,
      tradeLane: 'Trans-Pacific',
    },
    {
      id: 'RTE-TP2',
      name: 'Pacific Eastbound (Tokyo → Los Angeles)',
      from: 'Port of Tokyo',
      to: 'Port of Los Angeles / Long Beach',
      path: 'M 885,202 Q 950,170 990,180 M 10,180 Q 90,190 185,205',
      transitDays: '11 Days',
      weeklyVessels: 28,
      tradeLane: 'Trans-Pacific',
    },
    {
      id: 'RTE-TA1',
      name: 'Trans-Atlantic Gateway (Rotterdam → New York/New Jersey)',
      from: 'Port of Rotterdam',
      to: 'Port of New York & New Jersey',
      path: 'M 485,145 Q 390,140 295,180',
      transitDays: '8 Days',
      weeklyVessels: 22,
      tradeLane: 'Trans-Atlantic',
    },
    {
      id: 'RTE-PAN1',
      name: 'Panama All-Water Route (Los Angeles → Panama Canal → New York)',
      from: 'Port of Los Angeles',
      to: 'Port of New York & New Jersey',
      path: 'M 185,205 Q 230,240 285,275 Q 300,225 295,180',
      transitDays: '12 Days',
      weeklyVessels: 18,
      tradeLane: 'Latin America Feeder',
    },
    {
      id: 'RTE-SA1',
      name: 'South America Atlantic Corridor (Santos → Panama → New York)',
      from: 'Port of Santos',
      to: 'Panama Canal Gateway',
      path: 'M 370,380 Q 330,320 285,275',
      transitDays: '9 Days',
      weeklyVessels: 14,
      tradeLane: 'Latin America Feeder',
    },
    {
      id: 'RTE-ME1',
      name: 'Gulf & Indian Ocean Loop (Jebel Ali → Singapore)',
      from: 'Port of Jebel Ali (Dubai)',
      to: 'Port of Singapore',
      path: 'M 640,232 Q 700,270 775,300',
      transitDays: '7 Days',
      weeklyVessels: 32,
      tradeLane: 'Middle East Loop',
    },
  ];

  const filteredRoutes = shippingRoutes.filter((r) => {
    if (selectedRouteFilter === 'All Lanes') return true;
    return r.tradeLane === selectedRouteFilter;
  });

  return (
    <div className="space-y-16 text-[#F4F6F3] font-sans antialiased" id="portflow-about-page">
      
      {/* ─────────────────────────────────────────────────────────────
          1. HERO SECTION
          HERO TITLE: BUILDING THE DIGITAL INFRASTRUCTURE FOR THE FUTURE OF PORTS
          SUPPORTING TEXT: PORTFLOW connects maritime operations, logistics intelligence and real-time visibility to help modern ports operate more efficiently.
      ───────────────────────────────────────────────────────────── */}
      <section className="relative overflow-hidden rounded-3xl bg-gradient-to-b from-[#07141F] via-[#050E16] to-[#07141F] border border-[#1677A8]/40 p-8 sm:p-12 lg:p-16 shadow-2xl">
        
        {/* Background Grid & Radar Gradients */}
        <div className="absolute inset-0 bg-[radial-gradient(#1677A8_1px,transparent_1px)] [background-size:24px_24px] opacity-15 pointer-events-none" />
        <div className="absolute -top-32 -right-32 w-96 h-96 bg-[#1677A8]/20 rounded-full blur-3xl pointer-events-none" />
        <div className="absolute -bottom-32 -left-32 w-96 h-96 bg-[#54D68C]/15 rounded-full blur-3xl pointer-events-none" />

        <div className="relative z-10 max-w-4xl mx-auto text-center space-y-6">
          
          {/* Eyebrow Pill */}
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#1677A8]/15 border border-[#1677A8]/40 text-[#38BDF8] text-xs font-mono font-bold tracking-wide">
            <span className="w-2 h-2 rounded-full bg-[#54D68C] animate-pulse" />
            ABOUT PORTFLOW • MARITIME OPERATING SYSTEM
          </div>

          {/* Hero Heading (Exact User Prompt) */}
          <h1 className="text-3xl sm:text-5xl lg:text-6xl font-black font-heading tracking-tight text-white uppercase leading-[1.1]">
            BUILDING THE DIGITAL INFRASTRUCTURE FOR THE FUTURE OF PORTS
          </h1>

          {/* Supporting Text (Exact User Prompt) */}
          <p className="text-base sm:text-xl text-[#A8B3BA] leading-relaxed max-w-3xl mx-auto font-normal">
            PORTFLOW connects maritime operations, logistics intelligence and real-time visibility to help modern ports operate more efficiently.
          </p>

          {/* Action CTAs */}
          <div className="flex flex-wrap items-center justify-center gap-3 pt-4 font-mono text-xs">
            <button
              onClick={onOpenDemo}
              className="px-6 py-3.5 rounded-xl bg-[#54D68C] hover:bg-[#43c479] text-[#07141F] font-bold transition-all shadow-lg shadow-[#54D68C]/20 flex items-center gap-2 cursor-pointer active:scale-95"
            >
              <span>Request a Demo</span>
              <ArrowRight className="w-4 h-4" />
            </button>

            <button
              onClick={() => setCurrentTab('operations')}
              className="px-6 py-3.5 rounded-xl bg-[#0D202D] hover:bg-[#1677A8]/30 border border-[#1677A8]/40 text-white font-bold transition-all flex items-center gap-2 cursor-pointer"
            >
              <Activity className="w-4 h-4 text-[#38BDF8]" />
              <span>Explore Live Terminal OS</span>
            </button>
          </div>

        </div>
      </section>

      {/* ─────────────────────────────────────────────────────────────
          2. STATISTICS SECTION
          Statistics (Exact User Prompt):
          - 25+ Ports Connected
          - 50K+ Containers Monitored
          - 99.9% Platform Availability
      ───────────────────────────────────────────────────────────── */}
      <section className="grid grid-cols-1 md:grid-cols-3 gap-5">
        
        {/* Stat 1: 25+ Ports Connected */}
        <div className="p-8 rounded-2xl bg-[#07141F] border border-[#1677A8]/40 shadow-xl relative overflow-hidden group hover:border-[#38BDF8] transition-all">
          <div className="absolute top-0 right-0 p-6 opacity-10 text-white group-hover:opacity-20 transition-opacity">
            <Building2 className="w-20 h-20" />
          </div>
          <div className="space-y-2">
            <div className="inline-flex items-center gap-2 px-2.5 py-0.5 rounded text-[11px] font-mono text-[#38BDF8] bg-[#1677A8]/20 border border-[#1677A8]/30">
              GLOBAL HUBS
            </div>
            <div className="text-4xl sm:text-5xl font-black font-heading text-white tracking-tight">
              25+
            </div>
            <h3 className="text-sm font-bold uppercase tracking-wider text-slate-200">
              Ports Connected
            </h3>
            <p className="text-xs text-[#A8B3BA] leading-relaxed pt-1">
              Active deepwater terminals, container complexes, and inland intermodal dry ports operating on PORTFLOW telemetry.
            </p>
          </div>
        </div>

        {/* Stat 2: 50K+ Containers Monitored */}
        <div className="p-8 rounded-2xl bg-[#07141F] border border-[#1677A8]/40 shadow-xl relative overflow-hidden group hover:border-[#54D68C] transition-all">
          <div className="absolute top-0 right-0 p-6 opacity-10 text-white group-hover:opacity-20 transition-opacity">
            <Boxes className="w-20 h-20" />
          </div>
          <div className="space-y-2">
            <div className="inline-flex items-center gap-2 px-2.5 py-0.5 rounded text-[11px] font-mono text-[#54D68C] bg-[#54D68C]/15 border border-[#54D68C]/30">
              IOT TELEMETRY
            </div>
            <div className="text-4xl sm:text-5xl font-black font-heading text-[#54D68C] tracking-tight">
              50K+
            </div>
            <h3 className="text-sm font-bold uppercase tracking-wider text-slate-200">
              Containers Monitored
            </h3>
            <p className="text-xs text-[#A8B3BA] leading-relaxed pt-1">
              Continuous live tracking of dry cargo, smart reefer cold-chains, hazmat staging bays, and gate OCR transactions.
            </p>
          </div>
        </div>

        {/* Stat 3: 99.9% Platform Availability */}
        <div className="p-8 rounded-2xl bg-[#07141F] border border-[#1677A8]/40 shadow-xl relative overflow-hidden group hover:border-[#A855F7] transition-all">
          <div className="absolute top-0 right-0 p-6 opacity-10 text-white group-hover:opacity-20 transition-opacity">
            <ShieldCheck className="w-20 h-20" />
          </div>
          <div className="space-y-2">
            <div className="inline-flex items-center gap-2 px-2.5 py-0.5 rounded text-[11px] font-mono text-[#A855F7] bg-[#A855F7]/15 border border-[#A855F7]/30">
              MISSION CRITICAL SLA
            </div>
            <div className="text-4xl sm:text-5xl font-black font-heading text-white tracking-tight">
              99.9%
            </div>
            <h3 className="text-sm font-bold uppercase tracking-wider text-slate-200">
              Platform Availability
            </h3>
            <p className="text-xs text-[#A8B3BA] leading-relaxed pt-1">
              High-availability edge architecture with sub-second failover, continuous AIS radar buffering, and offline resilience.
            </p>
          </div>
        </div>

      </section>

      {/* ─────────────────────────────────────────────────────────────
          3. GLOBAL MARITIME MAP WITH CONNECTED ROUTES
          Interactive World Map with connected shipping lanes, live port nodes,
          transit telemetry, and trade lane filters.
      ───────────────────────────────────────────────────────────── */}
      <section className="p-6 sm:p-8 rounded-3xl bg-[#07141F] border border-[#1677A8]/40 shadow-2xl space-y-6">
        
        {/* Map Header & Filter Tabs */}
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4 border-b border-[#1677A8]/30 pb-5">
          <div className="space-y-1">
            <div className="flex items-center gap-2">
              <Globe className="w-5 h-5 text-[#38BDF8]" />
              <h2 className="text-lg sm:text-xl font-bold font-heading text-white uppercase tracking-tight">
                Global Maritime Network & Connected Shipping Routes
              </h2>
            </div>
            <p className="text-xs text-[#A8B3BA] font-mono">
              Live topology of PORTFLOW-connected global container hubs and great-circle maritime trade arteries.
            </p>
          </div>

          {/* Trade Lane Filters */}
          <div className="flex items-center gap-1.5 overflow-x-auto pb-1 lg:pb-0 scrollbar-none font-mono text-xs">
            {['All Lanes', 'Asia-Europe', 'Trans-Pacific', 'Trans-Atlantic', 'Middle East Loop', 'Latin America Feeder'].map((lane) => (
              <button
                key={lane}
                onClick={() => setSelectedRouteFilter(lane)}
                className={`px-3 py-1.5 rounded-xl transition-all cursor-pointer whitespace-nowrap ${
                  selectedRouteFilter === lane
                    ? 'bg-[#1677A8] text-white font-bold shadow-md'
                    : 'bg-[#050E16] text-[#A8B3BA] hover:text-white border border-[#1677A8]/30'
                }`}
              >
                {lane}
              </button>
            ))}
          </div>
        </div>

        {/* The Interactive SVG Map Container */}
        <div className="relative w-full aspect-[2/1] min-h-[360px] max-h-[520px] bg-[#050E16] rounded-2xl border border-[#1677A8]/30 overflow-hidden select-none">
          
          {/* Subtle Map Coordinate Grid Lines */}
          <svg className="absolute inset-0 w-full h-full pointer-events-none opacity-20" xmlns="http://www.w3.org/2000/svg">
            <defs>
              <pattern id="gridPattern" width="50" height="50" patternUnits="userSpaceOnUse">
                <path d="M 50 0 L 0 0 0 50" fill="none" stroke="#1677A8" strokeWidth="0.5" />
              </pattern>
            </defs>
            <rect width="100%" height="100%" fill="url(#gridPattern)" />
          </svg>

          {/* World Continents Stylized Outlines (Vectorized lightweight landmasses) */}
          <svg
            viewBox="0 0 1000 500"
            className="w-full h-full"
            preserveAspectRatio="xMidYMid meet"
          >
            <defs>
              {/* Route Glow Gradients */}
              <linearGradient id="routeGradientAE" x1="0%" y1="0%" x2="100%" y2="0%">
                <stop offset="0%" stopColor="#38BDF8" stopOpacity="0.8" />
                <stop offset="50%" stopColor="#54D68C" stopOpacity="0.9" />
                <stop offset="100%" stopColor="#38BDF8" stopOpacity="0.8" />
              </linearGradient>

              <linearGradient id="routeGradientTP" x1="0%" y1="0%" x2="100%" y2="0%">
                <stop offset="0%" stopColor="#F59E0B" stopOpacity="0.8" />
                <stop offset="100%" stopColor="#38BDF8" stopOpacity="0.8" />
              </linearGradient>

              {/* Node Pulse Animation */}
              <filter id="nodeGlow" x="-20%" y="-20%" width="140%" height="140%">
                <feGaussianBlur stdDeviation="3" result="blur" />
                <feComposite in="SourceGraphic" in2="blur" operator="over" />
              </filter>
            </defs>

            {/* Stylized Simplified Continents Shapes */}
            <g fill="#0D202D" stroke="#1677A8" strokeWidth="0.75" opacity="0.7">
              {/* North America */}
              <path d="M 120,80 Q 200,60 280,110 Q 310,160 280,210 Q 240,240 280,280 Q 240,270 200,240 Q 140,220 120,150 Z" />
              {/* South America */}
              <path d="M 280,285 Q 340,310 380,360 Q 360,450 310,470 Q 280,420 270,350 Z" />
              {/* Europe */}
              <path d="M 460,110 Q 530,90 560,130 Q 540,180 470,170 Q 450,140 460,110 Z" />
              {/* Africa */}
              <path d="M 470,180 Q 560,180 580,250 Q 560,370 510,410 Q 460,320 450,230 Z" />
              {/* Asia */}
              <path d="M 570,100 Q 750,70 890,130 Q 920,240 820,260 Q 750,290 680,240 Q 600,220 570,100 Z" />
              {/* Australia */}
              <path d="M 780,360 Q 860,340 890,390 Q 850,450 790,430 Z" />
            </g>

            {/* Connected Shipping Routes (Animated Paths) */}
            <g>
              {filteredRoutes.map((route) => {
                const isHovered = hoveredRoute?.id === route.id;
                return (
                  <g
                    key={route.id}
                    onMouseEnter={() => setHoveredRoute(route)}
                    onMouseLeave={() => setHoveredRoute(null)}
                    className="cursor-pointer"
                  >
                    {/* Background Thick Glow Path */}
                    <path
                      d={route.path}
                      fill="none"
                      stroke={isHovered ? '#54D68C' : '#38BDF8'}
                      strokeWidth={isHovered ? 4 : 2}
                      strokeOpacity={isHovered ? 0.9 : 0.4}
                      className="transition-all duration-300"
                    />

                    {/* Animated Dashed Flow Line */}
                    <path
                      d={route.path}
                      fill="none"
                      stroke="#54D68C"
                      strokeWidth="2"
                      strokeDasharray="6 8"
                      strokeOpacity="0.85"
                      className="animate-[dash_20s_linear_infinite]"
                    >
                      <animate
                        attributeName="stroke-dashoffset"
                        from="200"
                        to="0"
                        dur="6s"
                        repeatCount="indefinite"
                      />
                    </path>
                  </g>
                );
              })}
            </g>

            {/* Global Port Nodes (Interactive Interactive Pins) */}
            <g>
              {portNodes.map((node) => {
                const isSelected = activePortNode?.id === node.id;
                return (
                  <g
                    key={node.id}
                    transform={`translate(${node.x}, ${node.y})`}
                    onClick={() => setActivePortNode(node)}
                    className="cursor-pointer group"
                  >
                    {/* Radar Pulse Ring */}
                    <circle
                      r="10"
                      fill="#38BDF8"
                      opacity="0.2"
                      className="animate-ping"
                    />

                    {/* Outer Ring */}
                    <circle
                      r={isSelected ? 7 : 5}
                      fill="#07141F"
                      stroke={isSelected ? '#54D68C' : '#38BDF8'}
                      strokeWidth="2"
                    />

                    {/* Center Core */}
                    <circle
                      r="2.5"
                      fill={isSelected ? '#54D68C' : '#FFFFFF'}
                    />

                    {/* Node Code Label */}
                    <text
                      y="-10"
                      textAnchor="middle"
                      className="font-mono text-[9px] font-bold fill-white group-hover:fill-[#54D68C] transition-colors pointer-events-none"
                    >
                      {node.id}
                    </text>
                  </g>
                );
              })}
            </g>

          </svg>

          {/* Active Hover / Selection Overlay Tooltip */}
          {(activePortNode || hoveredRoute) && (
            <div className="absolute bottom-4 left-4 right-4 sm:right-auto sm:max-w-md p-4 rounded-xl bg-[#07141F]/95 backdrop-blur-md border border-[#1677A8] shadow-2xl text-xs font-mono animate-in fade-in slide-in-from-bottom-2">
              {activePortNode ? (
                <div className="space-y-2">
                  <div className="flex items-center justify-between">
                    <span className="font-bold text-white text-sm">{activePortNode.name}</span>
                    <span className="px-2 py-0.5 rounded text-[10px] bg-[#54D68C]/15 text-[#54D68C] border border-[#54D68C]/30">
                      {activePortNode.status}
                    </span>
                  </div>
                  <div className="grid grid-cols-2 gap-2 text-[11px] text-[#A8B3BA] pt-1 border-t border-[#1677A8]/30">
                    <div>Throughput: <strong className="text-white">{activePortNode.annualTeu}</strong></div>
                    <div>Berths: <strong className="text-white">{activePortNode.berths} Deepwater</strong></div>
                    <div>Jurisdiction: <strong className="text-white">{activePortNode.country}</strong></div>
                    <div>Region: <strong className="text-sky-300">{activePortNode.region}</strong></div>
                  </div>
                  <button
                    onClick={() => setActivePortNode(null)}
                    className="text-[10px] text-[#38BDF8] hover:underline pt-1 block"
                  >
                    Close Node View
                  </button>
                </div>
              ) : hoveredRoute ? (
                <div className="space-y-1">
                  <div className="flex items-center justify-between">
                    <span className="font-bold text-white">{hoveredRoute.tradeLane}</span>
                    <span className="text-[#54D68C]">{hoveredRoute.transitDays} avg</span>
                  </div>
                  <p className="text-[11px] text-[#A8B3BA]">{hoveredRoute.name}</p>
                  <div className="text-[10px] text-sky-300 pt-1">
                    {hoveredRoute.weeklyVessels} Weekly Container Services Monitored
                  </div>
                </div>
              ) : null}
            </div>
          )}

          {/* Map Legend */}
          <div className="absolute top-3 right-3 p-2.5 rounded-xl bg-[#07141F]/80 backdrop-blur-sm border border-[#1677A8]/30 text-[10px] font-mono text-[#A8B3BA] space-y-1 hidden sm:block">
            <div className="flex items-center gap-2 text-white font-bold">
              <span className="w-2 h-2 rounded-full bg-[#54D68C]" />
              <span>PORTFLOW Operational Node</span>
            </div>
            <div className="flex items-center gap-2">
              <span className="w-4 h-0.5 bg-[#38BDF8]" />
              <span>Great-Circle Trade Corridor</span>
            </div>
          </div>

        </div>

        {/* Global Hubs Quick Badges */}
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-2.5 font-mono text-xs">
          {[
            { hub: 'Rotterdam (RTM)', role: 'North Europe Gateway', teu: '14.5M TEU' },
            { hub: 'Singapore (SIN)', role: 'Southeast Asia Hub', teu: '39.0M TEU' },
            { hub: 'Shanghai (SHA)', role: 'East Asia Superport', teu: '47.3M TEU' },
            { hub: 'Los Angeles (LAX)', role: 'Pacific Gateway', teu: '19.0M TEU' },
            { hub: 'Jebel Ali (DXB)', role: 'Middle East Crossroads', teu: '14.0M TEU' },
            { hub: 'Panama (PAN)', role: 'Interoceanic Canal', teu: '8.4M TEU' },
          ].map((item) => (
            <div key={item.hub} className="p-2.5 rounded-xl bg-[#050E16] border border-[#1677A8]/20 space-y-0.5">
              <div className="font-bold text-white text-[11px] truncate">{item.hub}</div>
              <div className="text-[10px] text-[#A8B3BA] truncate">{item.role}</div>
              <div className="text-[10px] text-[#54D68C]">{item.teu}</div>
            </div>
          ))}
        </div>

      </section>

      {/* ─────────────────────────────────────────────────────────────
          4. OUR MISSION SECTION
      ───────────────────────────────────────────────────────────── */}
      <section className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center p-8 sm:p-12 rounded-3xl bg-[#07141F] border border-[#1677A8]/40 shadow-2xl relative overflow-hidden">
        
        <div className="lg:col-span-5 space-y-4">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#1677A8]/20 border border-[#1677A8]/40 text-[#38BDF8] text-xs font-mono font-bold">
            <Compass className="w-3.5 h-3.5" />
            <span>OUR PURPOSE</span>
          </div>

          <h2 className="text-2xl sm:text-4xl font-black font-heading text-white uppercase tracking-tight leading-tight">
            OUR MISSION
          </h2>

          <p className="text-sm sm:text-base text-[#A8B3BA] leading-relaxed">
            To eliminate maritime operational friction by building a universally connected, intelligent digital ecosystem that accelerates port throughput, empowers terminal workers, and drives decarbonization across global supply chains.
          </p>

          <div className="pt-2">
            <button
              onClick={() => setCurrentTab('strategy')}
              className="text-xs font-mono font-bold text-[#54D68C] hover:underline flex items-center gap-1.5 cursor-pointer"
            >
              <span>Explore UX Strategy & Stakeholder Personas</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        </div>

        {/* Mission Pillars Grid */}
        <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-4">
          
          <div className="p-5 rounded-2xl bg-[#050E16] border border-[#1677A8]/30 space-y-2.5">
            <div className="w-9 h-9 rounded-xl bg-[#1677A8]/20 border border-[#1677A8]/40 flex items-center justify-center text-[#38BDF8]">
              <Workflow className="w-4 h-4" />
            </div>
            <h3 className="text-sm font-bold text-white">Unify Fragmented Silos</h3>
            <p className="text-xs text-[#A8B3BA] leading-relaxed">
              Connect Harbor Masters, Terminal Operators, Stevedores, Customs, and Shipping Alliances onto a single synchronous data plane.
            </p>
          </div>

          <div className="p-5 rounded-2xl bg-[#050E16] border border-[#1677A8]/30 space-y-2.5">
            <div className="w-9 h-9 rounded-xl bg-[#54D68C]/20 border border-[#54D68C]/40 flex items-center justify-center text-[#54D68C]">
              <Clock className="w-4 h-4" />
            </div>
            <h3 className="text-sm font-bold text-white">Compress Turnaround Times</h3>
            <p className="text-xs text-[#A8B3BA] leading-relaxed">
              Reduce vessel anchorage dwell times by 28% through predictive berth scheduling, tidal window optimization, and synchronized pilotage.
            </p>
          </div>

          <div className="p-5 rounded-2xl bg-[#050E16] border border-[#1677A8]/30 space-y-2.5">
            <div className="w-9 h-9 rounded-xl bg-[#F59E0B]/20 border border-[#F59E0B]/40 flex items-center justify-center text-[#F59E0B]">
              <ShieldCheck className="w-4 h-4" />
            </div>
            <h3 className="text-sm font-bold text-white">Zero-Incident Quayside Safety</h3>
            <p className="text-xs text-[#A8B3BA] leading-relaxed">
              Automate collision risk detection, metocean surge alerts, dangerous goods IMDG staging separation, and crane wind-cutoff thresholds.
            </p>
          </div>

          <div className="p-5 rounded-2xl bg-[#050E16] border border-[#1677A8]/30 space-y-2.5">
            <div className="w-9 h-9 rounded-xl bg-[#A855F7]/20 border border-[#A855F7]/40 flex items-center justify-center text-[#A855F7]">
              <Zap className="w-4 h-4" />
            </div>
            <h3 className="text-sm font-bold text-white">Accelerate Maritime Net-Zero</h3>
            <p className="text-xs text-[#A8B3BA] leading-relaxed">
              Cut auxiliary engine idling emissions with smart Cold Ironing shore-power scheduling and optimized RTG/AGV routing.
            </p>
          </div>

        </div>

      </section>

      {/* ─────────────────────────────────────────────────────────────
          5. OUR APPROACH SECTION
      ───────────────────────────────────────────────────────────── */}
      <section className="space-y-8">
        
        <div className="text-center max-w-2xl mx-auto space-y-2">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#54D68C]/15 border border-[#54D68C]/30 text-[#54D68C] text-xs font-mono font-bold">
            <Layers className="w-3.5 h-3.5" />
            <span>METHODOLOGY</span>
          </div>
          <h2 className="text-2xl sm:text-4xl font-black font-heading text-white uppercase tracking-tight">
            OUR APPROACH
          </h2>
          <p className="text-xs sm:text-sm text-[#A8B3BA] font-mono">
            How PORTFLOW transforms raw port telemetry into high-velocity operational decisions.
          </p>
        </div>

        {/* 4-Stage Operational Architecture Pipeline */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 font-mono text-xs">
          
          {/* Stage 1: Sense */}
          <div className="p-6 rounded-2xl bg-[#07141F] border border-[#1677A8]/40 space-y-3 relative group hover:border-[#38BDF8] transition-all">
            <div className="flex items-center justify-between">
              <span className="text-xs font-bold text-[#38BDF8] bg-[#1677A8]/20 px-2 py-0.5 rounded">
                STAGE 01
              </span>
              <Radio className="w-4 h-4 text-[#38BDF8]" />
            </div>
            <h3 className="text-base font-bold font-heading text-white">
              SENSE
            </h3>
            <p className="text-[#A8B3BA] leading-relaxed text-xs">
              Ingest high-frequency Class-A AIS radar, Optical Character Recognition (OCR) gate scanners, STS crane load cells, and IoT container sensors.
            </p>
            <div className="pt-2 border-t border-[#1677A8]/20 text-[11px] text-slate-300">
              Output: High-Velocity Raw Stream
            </div>
          </div>

          {/* Stage 2: Synthesize */}
          <div className="p-6 rounded-2xl bg-[#07141F] border border-[#1677A8]/40 space-y-3 relative group hover:border-[#54D68C] transition-all">
            <div className="flex items-center justify-between">
              <span className="text-xs font-bold text-[#54D68C] bg-[#54D68C]/20 px-2 py-0.5 rounded">
                STAGE 02
              </span>
              <Cpu className="w-4 h-4 text-[#54D68C]" />
            </div>
            <h3 className="text-base font-bold font-heading text-white">
              SYNTHESIZE
            </h3>
            <p className="text-[#A8B3BA] leading-relaxed text-xs">
              Construct a real-time Digital Twin of the entire port complex. Reconcile vessel drafts, tidal windows, crane gang availability, and yard block density.
            </p>
            <div className="pt-2 border-t border-[#1677A8]/20 text-[11px] text-slate-300">
              Output: Unified Maritime Digital Twin
            </div>
          </div>

          {/* Stage 3: Synchronize */}
          <div className="p-6 rounded-2xl bg-[#07141F] border border-[#1677A8]/40 space-y-3 relative group hover:border-[#F59E0B] transition-all">
            <div className="flex items-center justify-between">
              <span className="text-xs font-bold text-[#F59E0B] bg-[#F59E0B]/20 px-2 py-0.5 rounded">
                STAGE 03
              </span>
              <Workflow className="w-4 h-4 text-[#F59E0B]" />
            </div>
            <h3 className="text-base font-bold font-heading text-white">
              SYNCHRONIZE
            </h3>
            <p className="text-[#A8B3BA] leading-relaxed text-xs">
              Dispatch synchronized operational directives to tug pilots, line handlers, crane operators, and drayage trucks through role-tailored SaaS cockpits.
            </p>
            <div className="pt-2 border-t border-[#1677A8]/20 text-[11px] text-slate-300">
              Output: Multi-Role Real-Time Action
            </div>
          </div>

          {/* Stage 4: Optimize */}
          <div className="p-6 rounded-2xl bg-[#07141F] border border-[#1677A8]/40 space-y-3 relative group hover:border-[#A855F7] transition-all">
            <div className="flex items-center justify-between">
              <span className="text-xs font-bold text-[#A855F7] bg-[#A855F7]/20 px-2 py-0.5 rounded">
                STAGE 04
              </span>
              <TrendingUp className="w-4 h-4 text-[#A855F7]" />
            </div>
            <h3 className="text-base font-bold font-heading text-white">
              OPTIMIZE
            </h3>
            <p className="text-[#A8B3BA] leading-relaxed text-xs">
              Continuous machine learning feedback loops benchmark Gross Crane Moves per Hour (GMPH), carrier dwell SLAs, and yard reshuffle ratios.
            </p>
            <div className="pt-2 border-t border-[#1677A8]/20 text-[11px] text-slate-300">
              Output: Autonomous System Evolution
            </div>
          </div>

        </div>

      </section>

      {/* ─────────────────────────────────────────────────────────────
          6. OUR TECHNOLOGY SECTION
          Technology Pillars (Exact User Prompt):
          1. Real-Time Data
          2. Operational Intelligence
          3. Connected Workflows
      ───────────────────────────────────────────────────────────── */}
      <section className="p-8 sm:p-12 rounded-3xl bg-[#07141F] border border-[#1677A8]/40 shadow-2xl space-y-8">
        
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 border-b border-[#1677A8]/30 pb-6">
          <div className="space-y-2">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#38BDF8]/15 border border-[#38BDF8]/30 text-[#38BDF8] text-xs font-mono font-bold">
              <Cpu className="w-3.5 h-3.5" />
              <span>CORE ARCHITECTURE</span>
            </div>
            <h2 className="text-2xl sm:text-4xl font-black font-heading text-white uppercase tracking-tight">
              OUR TECHNOLOGY
            </h2>
            <p className="text-xs sm:text-sm text-[#A8B3BA] font-mono">
              Enterprise software stack engineered for the high-concurrency demands of global marine terminals.
            </p>
          </div>

          <button
            onClick={() => setCurrentTab('architecture')}
            className="px-4 py-2 rounded-xl bg-[#050E16] hover:bg-[#1677A8]/30 border border-[#1677A8]/40 text-xs font-mono text-[#38BDF8] hover:text-white flex items-center gap-2 transition-colors cursor-pointer shrink-0"
          >
            <span>View Full API & TOS Tech Specs</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </button>
        </div>

        {/* The 3 Required Technology Pillars */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          
          {/* Pillar 1: Real-Time Data */}
          <div className="p-6 rounded-2xl bg-[#050E16] border border-[#1677A8]/30 hover:border-[#38BDF8] transition-all space-y-4 flex flex-col justify-between group">
            <div className="space-y-3">
              <div className="w-12 h-12 rounded-2xl bg-[#1677A8]/20 border border-[#1677A8]/40 flex items-center justify-center text-[#38BDF8] group-hover:scale-105 transition-transform">
                <Radio className="w-6 h-6" />
              </div>

              <div>
                <span className="text-[10px] font-mono text-[#38BDF8] uppercase font-bold tracking-wider">Pillar 01</span>
                <h3 className="text-lg font-bold font-heading text-white">
                  Real-Time Data
                </h3>
              </div>

              <p className="text-xs text-[#A8B3BA] leading-relaxed">
                Continuous high-velocity telemetry ingestion engine processing live maritime sensor streams with sub-second latency:
              </p>

              <ul className="space-y-2 text-xs font-mono text-slate-300 pt-2 border-t border-[#1677A8]/20">
                <li className="flex items-start gap-2">
                  <CheckCircle2 className="w-3.5 h-3.5 text-[#54D68C] shrink-0 mt-0.5" />
                  <span>Dual AIS Class-A/B & VTS coastal radar gateway</span>
                </li>
                <li className="flex items-start gap-2">
                  <CheckCircle2 className="w-3.5 h-3.5 text-[#54D68C] shrink-0 mt-0.5" />
                  <span>Optical Character Recognition (OCR) gate scanner integration</span>
                </li>
                <li className="flex items-start gap-2">
                  <CheckCircle2 className="w-3.5 h-3.5 text-[#54D68C] shrink-0 mt-0.5" />
                  <span>Smart reefer IoT temperature & humidity telemetry</span>
                </li>
                <li className="flex items-start gap-2">
                  <CheckCircle2 className="w-3.5 h-3.5 text-[#54D68C] shrink-0 mt-0.5" />
                  <span>STS crane spreader sensors & weight displacement logs</span>
                </li>
              </ul>
            </div>

            <div className="pt-3 border-t border-[#1677A8]/10 flex items-center justify-between text-[11px] font-mono text-[#A8B3BA]">
              <span>Ingestion Latency</span>
              <span className="text-[#54D68C] font-bold">&lt; 250ms</span>
            </div>
          </div>

          {/* Pillar 2: Operational Intelligence */}
          <div className="p-6 rounded-2xl bg-[#050E16] border border-[#1677A8]/30 hover:border-[#54D68C] transition-all space-y-4 flex flex-col justify-between group">
            <div className="space-y-3">
              <div className="w-12 h-12 rounded-2xl bg-[#54D68C]/20 border border-[#54D68C]/40 flex items-center justify-center text-[#54D68C] group-hover:scale-105 transition-transform">
                <BarChart3 className="w-6 h-6" />
              </div>

              <div>
                <span className="text-[10px] font-mono text-[#54D68C] uppercase font-bold tracking-wider">Pillar 02</span>
                <h3 className="text-lg font-bold font-heading text-white">
                  Operational Intelligence
                </h3>
              </div>

              <p className="text-xs text-[#A8B3BA] leading-relaxed">
                Heuristic decision engines and predictive models turning massive port datasets into proactive operational clarity:
              </p>

              <ul className="space-y-2 text-xs font-mono text-slate-300 pt-2 border-t border-[#1677A8]/20">
                <li className="flex items-start gap-2">
                  <CheckCircle2 className="w-3.5 h-3.5 text-[#54D68C] shrink-0 mt-0.5" />
                  <span>Dynamic deepwater berth assignment & bollard strain solver</span>
                </li>
                <li className="flex items-start gap-2">
                  <CheckCircle2 className="w-3.5 h-3.5 text-[#54D68C] shrink-0 mt-0.5" />
                  <span>Predictive vessel ETA forecasting factoring sea state & tides</span>
                </li>
                <li className="flex items-start gap-2">
                  <CheckCircle2 className="w-3.5 h-3.5 text-[#54D68C] shrink-0 mt-0.5" />
                  <span>Container yard stack density optimization & reshuffle minimizing</span>
                </li>
                <li className="flex items-start gap-2">
                  <CheckCircle2 className="w-3.5 h-3.5 text-[#54D68C] shrink-0 mt-0.5" />
                  <span>Automated demurrage & detention risk scoring algorithms</span>
                </li>
              </ul>
            </div>

            <div className="pt-3 border-t border-[#1677A8]/10 flex items-center justify-between text-[11px] font-mono text-[#A8B3BA]">
              <span>ETA Accuracy</span>
              <span className="text-[#54D68C] font-bold">98.4% Confidence</span>
            </div>
          </div>

          {/* Pillar 3: Connected Workflows */}
          <div className="p-6 rounded-2xl bg-[#050E16] border border-[#1677A8]/30 hover:border-[#A855F7] transition-all space-y-4 flex flex-col justify-between group">
            <div className="space-y-3">
              <div className="w-12 h-12 rounded-2xl bg-[#A855F7]/20 border border-[#A855F7]/40 flex items-center justify-center text-[#A855F7] group-hover:scale-105 transition-transform">
                <Network className="w-6 h-6" />
              </div>

              <div>
                <span className="text-[10px] font-mono text-[#A855F7] uppercase font-bold tracking-wider">Pillar 03</span>
                <h3 className="text-lg font-bold font-heading text-white">
                  Connected Workflows
                </h3>
              </div>

              <p className="text-xs text-[#A8B3BA] leading-relaxed">
                Bi-directional integration layer connecting enterprise systems, legacy TOS platforms, and field operators:
              </p>

              <ul className="space-y-2 text-xs font-mono text-slate-300 pt-2 border-t border-[#1677A8]/20">
                <li className="flex items-start gap-2">
                  <CheckCircle2 className="w-3.5 h-3.5 text-[#54D68C] shrink-0 mt-0.5" />
                  <span>Native connectors for Navis N4, Tideworks, and Cosmos TOS</span>
                </li>
                <li className="flex items-start gap-2">
                  <CheckCircle2 className="w-3.5 h-3.5 text-[#54D68C] shrink-0 mt-0.5" />
                  <span>Automated UN/EDIFACT EDI 310, 301, and 214 messaging</span>
                </li>
                <li className="flex items-start gap-2">
                  <CheckCircle2 className="w-3.5 h-3.5 text-[#54D68C] shrink-0 mt-0.5" />
                  <span>Multi-persona role dashboards for Harbor, Quay, & Gate staff</span>
                </li>
                <li className="flex items-start gap-2">
                  <CheckCircle2 className="w-3.5 h-3.5 text-[#54D68C] shrink-0 mt-0.5" />
                  <span>Real-time webhook events & REST/GraphQL developer APIs</span>
                </li>
              </ul>
            </div>

            <div className="pt-3 border-t border-[#1677A8]/10 flex items-center justify-between text-[11px] font-mono text-[#A8B3BA]">
              <span>EDIFACT Support</span>
              <span className="text-[#54D68C] font-bold">100% Compliant</span>
            </div>
          </div>

        </div>

      </section>

      {/* ─────────────────────────────────────────────────────────────
          7. OUR VISION SECTION
      ───────────────────────────────────────────────────────────── */}
      <section className="relative overflow-hidden rounded-3xl bg-[#07141F] border border-[#1677A8]/40 p-8 sm:p-12 shadow-2xl">
        
        <div className="max-w-4xl space-y-6">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#54D68C]/15 border border-[#54D68C]/30 text-[#54D68C] text-xs font-mono font-bold">
            <Eye className="w-3.5 h-3.5" />
            <span>LOOKING FORWARD</span>
          </div>

          <h2 className="text-2xl sm:text-4xl font-black font-heading text-white uppercase tracking-tight">
            OUR VISION: THE AUTONOMOUS, ZERO-EMISSION PORT OF 2030
          </h2>

          <p className="text-sm sm:text-base text-[#A8B3BA] leading-relaxed">
            We envision a maritime future where port operations operate with the synchronization of high-frequency digital networks. Where deepwater vessels glide into pre-assigned berths without anchoring delays, where electric autonomous straddle carriers coordinate with zero idle emissions, and where global trade flows seamlessly through unified digital corridors.
          </p>

          {/* Vision Capabilities */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 pt-4 font-mono text-xs">
            
            <div className="p-4 rounded-xl bg-[#050E16] border border-[#1677A8]/20 space-y-1.5">
              <div className="text-white font-bold flex items-center gap-1.5">
                <Zap className="w-3.5 h-3.5 text-[#54D68C]" />
                <span>Zero-Emission Quays</span>
              </div>
              <p className="text-[11px] text-[#A8B3BA] leading-relaxed">
                Smart shore-power allocation that completely eliminates auxiliary diesel generator emissions in port basins.
              </p>
            </div>

            <div className="p-4 rounded-xl bg-[#050E16] border border-[#1677A8]/20 space-y-1.5">
              <div className="text-white font-bold flex items-center gap-1.5">
                <Navigation className="w-3.5 h-3.5 text-[#38BDF8]" />
                <span>Predictive Green Corridors</span>
              </div>
              <p className="text-[11px] text-[#A8B3BA] leading-relaxed">
                Dynamic speed-to-gate optimization ensuring vessels sail at peak fuel efficiency to match exact crane readiness.
              </p>
            </div>

            <div className="p-4 rounded-xl bg-[#050E16] border border-[#1677A8]/20 space-y-1.5">
              <div className="text-white font-bold flex items-center gap-1.5">
                <ShieldCheck className="w-3.5 h-3.5 text-[#A855F7]" />
                <span>Resilient Supply Corridors</span>
              </div>
              <p className="text-[11px] text-[#A8B3BA] leading-relaxed">
                Self-healing intermodal rerouting between deep sea, rail, and inland barges during extreme weather or bottlenecks.
              </p>
            </div>

          </div>
        </div>

      </section>

      {/* ─────────────────────────────────────────────────────────────
          8. FINAL CTA SECTION
          FINAL CTA (Exact User Prompt):
          LET'S BUILD A SMARTER PORT.
          Request a Demo
      ───────────────────────────────────────────────────────────── */}
      <section className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-[#0A2E44] via-[#07141F] to-[#050E16] border-2 border-[#1677A8] p-8 sm:p-12 lg:p-16 shadow-2xl text-center">
        
        {/* Glow Accents */}
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[300px] bg-[#54D68C]/10 rounded-full blur-3xl pointer-events-none" />

        <div className="relative z-10 max-w-3xl mx-auto space-y-6">
          
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#54D68C]/15 border border-[#54D68C]/40 text-[#54D68C] text-xs font-mono font-bold">
            <Sparkles className="w-3.5 h-3.5" />
            <span>COLLABORATE WITH PORTFLOW</span>
          </div>

          {/* Final CTA Heading (Exact User Prompt) */}
          <h2 className="text-3xl sm:text-5xl font-black font-heading text-white uppercase tracking-tight leading-tight">
            LET'S BUILD A SMARTER PORT.
          </h2>

          <p className="text-sm sm:text-base text-[#A8B3BA] leading-relaxed max-w-2xl mx-auto">
            Partner with PORTFLOW to transform your terminal operations with real-time AIS radar tracking, predictive berth scheduling, and automated TOS synchronization.
          </p>

          {/* Final Action Button (Exact User Prompt) */}
          <div className="pt-4 flex flex-wrap items-center justify-center gap-3.5 font-mono text-xs">
            <button
              id="about-request-demo-cta"
              onClick={onOpenDemo}
              className="px-8 py-4 rounded-xl bg-[#54D68C] hover:bg-[#43c479] text-[#07141F] font-bold text-sm transition-all shadow-xl shadow-[#54D68C]/30 flex items-center gap-2.5 cursor-pointer active:scale-95"
            >
              <span>Request a Demo</span>
              <ArrowRight className="w-4 h-4 stroke-[2.5]" />
            </button>

            <button
              onClick={() => setCurrentTab('calculator')}
              className="px-6 py-4 rounded-xl bg-[#0D202D] hover:bg-[#1677A8]/30 border border-[#1677A8]/50 text-white font-bold transition-all flex items-center gap-2 cursor-pointer"
            >
              <BarChart3 className="w-4 h-4 text-[#38BDF8]" />
              <span>Calculate Terminal ROI</span>
            </button>
          </div>

          <div className="pt-4 flex items-center justify-center gap-6 text-[11px] font-mono text-[#A8B3BA]">
            <span className="flex items-center gap-1.5">
              <CheckCircle2 className="w-3.5 h-3.5 text-[#54D68C]" />
              No Hardware Replacement Required
            </span>
            <span className="hidden sm:inline text-slate-600">•</span>
            <span className="flex items-center gap-1.5">
              <CheckCircle2 className="w-3.5 h-3.5 text-[#54D68C]" />
              60-Day Pilot Deployment
            </span>
          </div>

        </div>
      </section>

    </div>
  );
};
