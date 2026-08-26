import React, { useState, useMemo } from 'react';
import {
  Ship,
  Layers,
  Grid3X3,
  BarChart3,
  Anchor,
  Compass,
  ArrowRight,
  Clock,
  Navigation,
  Radio,
  CheckCircle2,
  AlertTriangle,
  Flame,
  Thermometer,
  Boxes,
  Truck,
  Train,
  Cpu,
  Activity,
  ShieldCheck,
  TrendingUp,
  Filter,
  Maximize2,
  ExternalLink,
  ChevronRight,
  Search,
  RefreshCw,
  Sliders,
  Zap,
  DollarSign,
  Leaf,
  Calendar,
  Waves,
  Eye,
  FileText,
  Bell,
  Terminal,
  Play,
  Share2,
  Download,
  Info,
  ChevronDown,
  Lock,
  ArrowUpRight
} from 'lucide-react';
import { ViewTab, Vessel, PortFacility } from '../types';

interface PlatformPageProps {
  setCurrentTab: (tab: ViewTab) => void;
  selectedPort?: PortFacility;
  vessels?: Vessel[];
  onOpenConsole?: () => void;
  onRequestDemo?: () => void;
}

export const PlatformPage: React.FC<PlatformPageProps> = ({
  setCurrentTab,
  selectedPort,
  vessels = [],
  onOpenConsole,
  onRequestDemo,
}) => {
  // Navigation & Interactive Section Toggles
  const [activeSection, setActiveSection] = useState<'all' | 'vessel' | 'cargo' | 'port' | 'analytics'>('all');
  
  // Dashboard Hero State
  const [heroViewTab, setHeroViewTab] = useState<'map' | 'throughput' | 'berths' | 'yard'>('map');
  const [heroFilter, setHeroFilter] = useState<'all' | 'inbound' | 'working' | 'alerts'>('all');

  // Vessel Monitoring State
  const [vesselFilterStatus, setVesselFilterStatus] = useState<string>('all');
  const [vesselSearchQuery, setVesselSearchQuery] = useState<string>('');
  const [selectedVesselId, setSelectedVesselId] = useState<string>('VES-01');

  // Cargo Management State
  const [cargoTab, setCargoTab] = useState<'yard-map' | 'manifest' | 'reefer-iot'>('yard-map');
  const [selectedContainer, setSelectedContainer] = useState<string>('MSKU-982410-2');

  // Port Operations State
  const [selectedBerthTab, setSelectedBerthTab] = useState<'berth-matrix' | 'crane-gangs' | 'shore-power'>('berth-matrix');

  // Data & Analytics State
  const [analyticsRange, setAnalyticsRange] = useState<'24h' | '7d' | '30d' | '90d'>('7d');
  const [analyticsMetric, setAnalyticsMetric] = useState<'teu' | 'turnaround' | 'crane' | 'financial'>('teu');

  // Realistic Vessel Data
  const sampleVessels: Vessel[] = vessels.length > 0 ? vessels : [
    {
      id: 'VES-01',
      name: 'CMA CGM JACQUES SAADÉ',
      imo: 'IMO 9839179',
      mmsi: '228386600',
      callSign: 'FMRY',
      flag: 'France',
      flagCode: 'FR',
      type: 'Ultra Large Container (ULCV)',
      length: 400,
      beam: 61,
      draft: 15.8,
      maxDraft: 16.0,
      capacityTeu: 23112,
      currentTeu: 21840,
      speedKnots: 16.4,
      heading: 268,
      status: 'Underway',
      destination: 'Euromax Terminal (Berth 03)',
      eta: 'Today, 14:35 UTC',
      etd: 'Tomorrow, 22:00 UTC',
      assignedBerth: 'Berth 03',
      assignedCranes: 5,
      cargoDescription: 'Consumer electronics, automotive sub-assemblies',
      hazardousContainers: 34,
      reefers: 412,
      coordinates: { lat: 51.982, lng: 3.994, x: 28, y: 35 },
      routeProgress: 88,
      pilotOnBoard: true,
      tugAssistRequired: 3,
    },
    {
      id: 'VES-02',
      name: 'EVER GIVEN',
      imo: 'IMO 9811000',
      mmsi: '353136000',
      callSign: 'H3RC',
      flag: 'Panama',
      flagCode: 'PA',
      type: 'Ultra Large Container (ULCV)',
      length: 399,
      beam: 58,
      draft: 14.5,
      maxDraft: 16.0,
      capacityTeu: 20124,
      currentTeu: 19450,
      speedKnots: 12.1,
      heading: 275,
      status: 'Pilot Assigned',
      destination: 'Maasvlakte Deep Quay (Berth 01)',
      eta: 'Today, 16:15 UTC',
      etd: 'In 2 Days, 06:00 UTC',
      assignedBerth: 'Berth 01',
      assignedCranes: 6,
      cargoDescription: 'Industrial machinery, textile pallets, retail freight',
      hazardousContainers: 18,
      reefers: 280,
      coordinates: { lat: 51.968, lng: 3.962, x: 20, y: 48 },
      routeProgress: 94,
      pilotOnBoard: true,
      tugAssistRequired: 4,
    },
    {
      id: 'VES-03',
      name: 'MSC ISABELLA',
      imo: 'IMO 9839284',
      mmsi: '351478000',
      callSign: '3FDA4',
      flag: 'Panama',
      flagCode: 'PA',
      type: 'Ultra Large Container (ULCV)',
      length: 400,
      beam: 61,
      draft: 16.2,
      maxDraft: 16.5,
      capacityTeu: 23656,
      currentTeu: 22910,
      speedKnots: 0.0,
      heading: 90,
      status: 'Moored',
      destination: 'Hutchison Delta II (Berth 02)',
      eta: 'Arrived (09:12 UTC)',
      etd: 'Tomorrow, 18:30 UTC',
      assignedBerth: 'Berth 02',
      assignedCranes: 6,
      cargoDescription: 'Apparel, battery cells, refrigerated fruit',
      hazardousContainers: 52,
      reefers: 540,
      coordinates: { lat: 51.954, lng: 4.021, x: 62, y: 42 },
      routeProgress: 100,
      pilotOnBoard: false,
      tugAssistRequired: 0,
    },
    {
      id: 'VES-04',
      name: 'MAERSK MC-KINNEY MOLLER',
      imo: 'IMO 9619907',
      mmsi: '219018271',
      callSign: 'OWGR2',
      flag: 'Denmark',
      flagCode: 'DK',
      type: 'Ultra Large Container (ULCV)',
      length: 399,
      beam: 59,
      draft: 14.8,
      maxDraft: 16.0,
      capacityTeu: 18270,
      currentTeu: 17800,
      speedKnots: 14.2,
      heading: 260,
      status: 'Underway',
      destination: 'APM Terminal Pier West',
      eta: 'Tomorrow, 04:30 UTC',
      etd: 'In 3 Days, 12:00 UTC',
      assignedBerth: 'Berth 04',
      assignedCranes: 4,
      cargoDescription: 'Medical equipment, electronics, frozen seafood',
      hazardousContainers: 12,
      reefers: 390,
      coordinates: { lat: 51.995, lng: 3.89, x: 12, y: 22 },
      routeProgress: 72,
      pilotOnBoard: false,
      tugAssistRequired: 2,
    }
  ];

  // Active Focused Vessel
  const focusedVessel = sampleVessels.find(v => v.id === selectedVesselId) || sampleVessels[0];

  // Filtered vessel list
  const filteredVessels = useMemo(() => {
    return sampleVessels.filter((v) => {
      const matchesSearch =
        v.name.toLowerCase().includes(vesselSearchQuery.toLowerCase()) ||
        v.imo.toLowerCase().includes(vesselSearchQuery.toLowerCase()) ||
        v.destination.toLowerCase().includes(vesselSearchQuery.toLowerCase());
      const matchesStatus =
        vesselFilterStatus === 'all' || v.status.toLowerCase() === vesselFilterStatus.toLowerCase();
      return matchesSearch && matchesStatus;
    });
  }, [sampleVessels, vesselSearchQuery, vesselFilterStatus]);

  // Section Navigation Links
  const platformNavItems = [
    { id: 'all', label: 'All Modules' },
    { id: 'vessel', label: 'Vessel Monitoring', icon: Ship },
    { id: 'cargo', label: 'Cargo Management', icon: Boxes },
    { id: 'port', label: 'Port Operations', icon: Grid3X3 },
    { id: 'analytics', label: 'Data & Analytics', icon: BarChart3 },
  ];

  return (
    <div className="space-y-20 pb-24 text-[#F4F6F3]">
      
      {/* ─────────────────────────────────────────────────────────────
          HERO: ONE DIGITAL PLATFORM FOR YOUR ENTIRE PORT
          Primary Visual: Full Interactive Port Operations Dashboard
      ───────────────────────────────────────────────────────────── */}
      <section className="relative rounded-3xl overflow-hidden bg-gradient-to-b from-[#0D202D] via-[#07141F] to-[#050E16] border border-[#1677A8]/30 shadow-2xl p-6 sm:p-10 lg:p-12">
        
        {/* Background Grid & Ambient Glows */}
        <div className="absolute inset-0 bg-[radial-gradient(#1677A8_1px,transparent_1px)] [background-size:24px_24px] opacity-15 pointer-events-none" />
        <div className="absolute -top-40 -right-40 w-[500px] h-[500px] bg-[#1677A8]/20 rounded-full blur-3xl pointer-events-none" />
        <div className="absolute -bottom-40 -left-40 w-[500px] h-[500px] bg-[#54D68C]/10 rounded-full blur-3xl pointer-events-none" />

        <div className="relative z-10 space-y-10">
          
          {/* Header Typography */}
          <div className="text-center max-w-4xl mx-auto space-y-4">
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#1677A8]/20 border border-[#1677A8]/50 text-[#38BDF8] text-xs font-mono tracking-wider uppercase">
              <span className="w-2 h-2 rounded-full bg-[#54D68C] animate-pulse" />
              <span>THE UNIFIED MARITIME OPERATING SYSTEM</span>
            </div>

            <h1 className="text-3xl sm:text-5xl lg:text-6xl font-black font-heading text-white tracking-tight uppercase leading-[1.1]">
              ONE DIGITAL PLATFORM FOR YOUR ENTIRE PORT
            </h1>

            <p className="text-base sm:text-lg text-[#A8B3BA] max-w-2xl mx-auto leading-relaxed">
              Consolidate vessel traffic services, quayside crane allocation, container yard telemetry, and predictive intelligence into one continuous command cockpit.
            </p>

            {/* Quick Section Anchors */}
            <div className="pt-2 flex flex-wrap items-center justify-center gap-2">
              {platformNavItems.map((item) => {
                const Icon = item.icon;
                const isActive = activeSection === item.id;
                return (
                  <button
                    key={item.id}
                    id={`platform-anchor-${item.id}`}
                    onClick={() => {
                      setActiveSection(item.id as any);
                      if (item.id !== 'all') {
                        const target = document.getElementById(`section-${item.id}`);
                        if (target) target.scrollIntoView({ behavior: 'smooth' });
                      }
                    }}
                    className={`flex items-center gap-2 px-3.5 py-2 rounded-xl text-xs font-mono font-bold transition-all cursor-pointer ${
                      isActive
                        ? 'bg-[#54D68C] text-black shadow-lg shadow-[#54D68C]/20'
                        : 'bg-[#07141F] hover:bg-[#1677A8]/30 text-[#A8B3BA] hover:text-white border border-[#1677A8]/30'
                    }`}
                  >
                    {Icon && <Icon className="w-3.5 h-3.5" />}
                    <span>{item.label}</span>
                  </button>
                );
              })}
            </div>
          </div>

          {/* PRIMARY VISUAL: Real-time Operational Master Dashboard */}
          <div className="rounded-2xl bg-[#07141F] border border-[#1677A8]/50 shadow-2xl overflow-hidden">
            
            {/* Dashboard Application Top Bar */}
            <div className="bg-[#050E16] px-4 py-3 border-b border-[#1677A8]/30 flex flex-wrap items-center justify-between gap-3">
              <div className="flex items-center gap-3">
                <div className="flex items-center gap-1.5">
                  <span className="w-3 h-3 rounded-full bg-red-500/80 inline-block" />
                  <span className="w-3 h-3 rounded-full bg-yellow-500/80 inline-block" />
                  <span className="w-3 h-3 rounded-full bg-green-500/80 inline-block" />
                </div>
                <div className="h-4 w-[1px] bg-[#1677A8]/30" />
                <span className="text-xs font-mono font-bold text-white flex items-center gap-2">
                  <Cpu className="w-4 h-4 text-[#54D68C]" />
                  <span>PORTFLOW LIVE TERMINAL CONTROL // {selectedPort?.name.toUpperCase() || 'PORT OF ROTTERDAM'}</span>
                </span>
              </div>

              {/* Dashboard Sub-Tab Viewers */}
              <div className="flex items-center gap-2">
                <div className="flex rounded-lg bg-[#07141F] p-1 border border-[#1677A8]/40 text-xs">
                  <button
                    onClick={() => setHeroViewTab('map')}
                    className={`px-3 py-1 rounded-md text-[11px] font-mono transition-all ${
                      heroViewTab === 'map' ? 'bg-[#1677A8] text-white font-bold' : 'text-[#A8B3BA] hover:text-white'
                    }`}
                  >
                    VTS Fairway Radar
                  </button>
                  <button
                    onClick={() => setHeroViewTab('berths')}
                    className={`px-3 py-1 rounded-md text-[11px] font-mono transition-all ${
                      heroViewTab === 'berths' ? 'bg-[#1677A8] text-white font-bold' : 'text-[#A8B3BA] hover:text-white'
                    }`}
                  >
                    Berth Allocator
                  </button>
                  <button
                    onClick={() => setHeroViewTab('yard')}
                    className={`px-3 py-1 rounded-md text-[11px] font-mono transition-all ${
                      heroViewTab === 'yard' ? 'bg-[#1677A8] text-white font-bold' : 'text-[#A8B3BA] hover:text-white'
                    }`}
                  >
                    Yard 3D Matrix
                  </button>
                </div>

                <div className="hidden sm:flex items-center gap-1.5 px-2.5 py-1 rounded bg-emerald-500/10 border border-emerald-500/30 text-emerald-400 text-xs font-mono">
                  <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-ping" />
                  <span>SYSTEM NOMINAL (99.99%)</span>
                </div>
              </div>
            </div>

            {/* Dashboard 4 Master KPI Cards */}
            <div className="grid grid-cols-2 md:grid-cols-4 gap-px bg-[#1677A8]/20 border-b border-[#1677A8]/30">
              
              <div className="p-4 bg-[#07141F] space-y-1">
                <div className="flex items-center justify-between text-xs text-[#A8B3BA]">
                  <span className="font-mono uppercase text-[10px]">Active Vessels</span>
                  <Ship className="w-3.5 h-3.5 text-[#54D68C]" />
                </div>
                <div className="text-2xl font-mono font-bold text-white">24 Vessels</div>
                <div className="text-[10px] font-mono text-[#54D68C] flex items-center gap-1">
                  <TrendingUp className="w-3 h-3" />
                  <span>4 ULCVs in fairway approach</span>
                </div>
              </div>

              <div className="p-4 bg-[#07141F] space-y-1">
                <div className="flex items-center justify-between text-xs text-[#A8B3BA]">
                  <span className="font-mono uppercase text-[10px]">Quay Crane Moves</span>
                  <Activity className="w-3.5 h-3.5 text-[#38BDF8]" />
                </div>
                <div className="text-2xl font-mono font-bold text-white">34.2 GMPH</div>
                <div className="text-[10px] font-mono text-[#38BDF8]">
                  <span>+16.5% vs port baseline</span>
                </div>
              </div>

              <div className="p-4 bg-[#07141F] space-y-1">
                <div className="flex items-center justify-between text-xs text-[#A8B3BA]">
                  <span className="font-mono uppercase text-[10px]">Yard Saturation</span>
                  <Grid3X3 className="w-3.5 h-3.5 text-[#54D68C]" />
                </div>
                <div className="text-2xl font-mono font-bold text-white">74.6%</div>
                <div className="text-[10px] font-mono text-[#54D68C]">
                  <span>17,420 TEU / 23,350 Cap</span>
                </div>
              </div>

              <div className="p-4 bg-[#07141F] space-y-1">
                <div className="flex items-center justify-between text-xs text-[#A8B3BA]">
                  <span className="font-mono uppercase text-[10px]">Turnaround Time</span>
                  <Clock className="w-3.5 h-3.5 text-[#38BDF8]" />
                </div>
                <div className="text-2xl font-mono font-bold text-white">22.4 Hours</div>
                <div className="text-[10px] font-mono text-emerald-400">
                  <span>-7.4h dwell reduction</span>
                </div>
              </div>

            </div>

            {/* Main Interactive Visual Dashboard Body */}
            <div className="p-4 sm:p-6 grid grid-cols-1 lg:grid-cols-12 gap-6 bg-[#091B26]">
              
              {/* Left Column: Visual Map / Radar / Graphic (8 Cols) */}
              <div className="lg:col-span-8 space-y-4">
                
                {/* Visual Viewport Box */}
                <div className="relative h-80 sm:h-[400px] rounded-xl bg-[#050E16] border border-[#1677A8]/40 overflow-hidden p-4 flex flex-col justify-between">
                  
                  {/* Radar Background Rings & Chart Overlays */}
                  <div className="absolute inset-0 flex items-center justify-center pointer-events-none opacity-25">
                    <div className="w-56 h-56 rounded-full border border-[#38BDF8]" />
                    <div className="w-96 h-96 rounded-full border border-[#1677A8]" />
                    <div className="w-full h-full rounded-full border border-[#1677A8]/40" />
                    <div className="absolute w-full h-[1px] bg-[#1677A8]/30" />
                    <div className="absolute h-full w-[1px] bg-[#1677A8]/30" />
                  </div>

                  {/* Top Overlay Telemetry Ribbon */}
                  <div className="relative z-10 flex flex-wrap items-center justify-between gap-2 bg-[#07141F]/90 p-2.5 rounded-lg border border-[#1677A8]/30">
                    <div className="flex items-center gap-2 text-xs font-mono">
                      <Radio className="w-3.5 h-3.5 text-[#54D68C] animate-pulse" />
                      <span className="text-white font-bold">VTS FAIRWAY SECTOR 4</span>
                      <span className="text-[#A8B3BA]">| Channel Depth: 17.5m CD</span>
                    </div>

                    <div className="flex items-center gap-2 text-[11px] font-mono">
                      <span className="text-[#38BDF8]">Tide: +2.4m High</span>
                      <span className="text-[#54D68C]">Wind: 14 kts WSW</span>
                    </div>
                  </div>

                  {/* Interactive Dynamic Map SVG */}
                  <div className="relative z-10 inset-0 my-auto h-52">
                    <svg className="w-full h-full" viewBox="0 0 700 200">
                      {/* Shipping Channel */}
                      <path
                        d="M 20 120 Q 180 40 380 90 T 680 80"
                        fill="none"
                        stroke="#1677A8"
                        strokeWidth="28"
                        strokeOpacity="0.2"
                      />
                      <path
                        d="M 20 120 Q 180 40 380 90 T 680 80"
                        fill="none"
                        stroke="#38BDF8"
                        strokeWidth="2"
                        strokeDasharray="6,6"
                        strokeOpacity="0.7"
                      />

                      {/* Quayside Berths */}
                      <rect x="420" y="30" width="240" height="40" rx="4" fill="#0D202D" stroke="#54D68C" strokeWidth="1.5" />
                      <text x="430" y="54" fill="#54D68C" fontSize="11" fontWeight="bold" fontFamily="monospace">
                        MAASVLAKTE DEEP QUAY (BERTH 01-03)
                      </text>

                      {/* Cranes on Quayside */}
                      {[460, 510, 560, 610].map((cx, i) => (
                        <g key={cx}>
                          <rect x={cx} y="22" width="12" height="10" rx="2" fill="#54D68C" />
                          <line x1={cx + 6} y1="32" x2={cx + 6} y2="46" stroke="#54D68C" strokeWidth="2" />
                          <circle cx={cx + 6} cy="48" r="2" fill="#38BDF8" />
                        </g>
                      ))}

                      {/* Moored Vessel at Berth 02 */}
                      <rect x="490" y="48" width="130" height="22" rx="4" fill="#1677A8" stroke="#38BDF8" strokeWidth="1" />
                      <text x="500" y="63" fill="#FFFFFF" fontSize="9" fontWeight="bold" fontFamily="monospace">
                        MSC ISABELLA (MOORED)
                      </text>

                      {/* Moving Inbound Vessel 01 */}
                      <g transform="translate(240, 65)">
                        <circle cx="0" cy="0" r="16" fill="#54D68C" fillOpacity="0.15" />
                        <circle cx="0" cy="0" r="6" fill="#54D68C" />
                        <line x1="0" y1="0" x2="22" y2="6" stroke="#54D68C" strokeWidth="2" markerEnd="url(#arrow)" />
                        <text x="12" y="-8" fill="#FFFFFF" fontSize="10" fontWeight="bold" fontFamily="monospace">
                          CMA CGM SAADÉ (16.4 kts)
                        </text>
                      </g>

                      {/* Inbound Vessel 02 */}
                      <g transform="translate(100, 105)">
                        <circle cx="0" cy="0" r="6" fill="#38BDF8" />
                        <line x1="0" y1="0" x2="16" y2="-4" stroke="#38BDF8" strokeWidth="2" />
                        <text x="12" y="16" fill="#38BDF8" fontSize="9" fontFamily="monospace">
                          EVER GIVEN (12.1 kts)
                        </text>
                      </g>

                      {/* Anchorage Zone */}
                      <rect x="30" y="15" width="100" height="50" rx="6" fill="#1677A8" fillOpacity="0.15" stroke="#1677A8" strokeWidth="1" strokeDasharray="3,3" />
                      <text x="40" y="35" fill="#38BDF8" fontSize="9" fontFamily="monospace">
                        ANCHORAGE B
                      </text>
                      <text x="40" y="48" fill="#A8B3BA" fontSize="8" fontFamily="monospace">
                        2 Ships Waiting
                      </text>
                    </svg>
                  </div>

                  {/* Bottom Navigation & Zoom Bar */}
                  <div className="relative z-10 flex items-center justify-between bg-[#07141F]/90 p-2 rounded-lg border border-[#1677A8]/30 text-xs font-mono">
                    <span className="text-[#A8B3BA] flex items-center gap-1.5">
                      <Navigation className="w-3.5 h-3.5 text-[#54D68C]" />
                      <span>Fairway Ingress: Pilot Station Alpha &rarr; Berth 03 Gantry</span>
                    </span>
                    <span className="text-[#54D68C] font-bold">Sub-Second DGPS Lock</span>
                  </div>

                </div>

                {/* Dashboard Sub-Modules Ribbon */}
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                  <div className="p-3 rounded-lg bg-[#07141F] border border-[#1677A8]/30">
                    <div className="text-[10px] font-mono text-[#A8B3BA] uppercase">Approach Window</div>
                    <div className="text-sm font-bold text-white mt-1">14:35 UTC (Tide Peak)</div>
                    <div className="text-[10px] text-[#54D68C] font-mono mt-0.5">Optimal Draft Clearance</div>
                  </div>
                  <div className="p-3 rounded-lg bg-[#07141F] border border-[#1677A8]/30">
                    <div className="text-[10px] font-mono text-[#A8B3BA] uppercase">Active Cranes Assigned</div>
                    <div className="text-sm font-bold text-white mt-1">18 STS Super-Post-Panamax</div>
                    <div className="text-[10px] text-[#38BDF8] font-mono mt-0.5">100% Gantry Availability</div>
                  </div>
                  <div className="p-3 rounded-lg bg-[#07141F] border border-[#1677A8]/30">
                    <div className="text-[10px] font-mono text-[#A8B3BA] uppercase">Customs Pre-Clearance</div>
                    <div className="text-sm font-bold text-white mt-1">94.2% Automated</div>
                    <div className="text-[10px] text-emerald-400 font-mono mt-0.5">Zero Gate Dwell Bottlenecks</div>
                  </div>
                </div>

              </div>

              {/* Right Column: Live Operational Feeds & Active Priority Alerts (4 Cols) */}
              <div className="lg:col-span-4 space-y-4">
                
                {/* Live Terminal Event Stream Feed */}
                <div className="p-4 rounded-xl bg-[#07141F] border border-[#1677A8]/40 space-y-3">
                  <div className="flex items-center justify-between border-b border-[#1677A8]/30 pb-2">
                    <span className="text-xs font-mono font-bold text-white uppercase flex items-center gap-1.5">
                      <Activity className="w-3.5 h-3.5 text-[#54D68C]" />
                      <span>Live Terminal Activity Feed</span>
                    </span>
                    <span className="text-[10px] font-mono text-[#54D68C]">Live Stream</span>
                  </div>

                  <div className="space-y-2.5 max-h-56 overflow-y-auto pr-1">
                    {[
                      { time: '14:31', title: 'Pilot Boarded MV Atlantic Star', desc: 'North Sea Pilot Station #2 confirmed onboard.', type: 'info' },
                      { time: '14:26', title: 'Berth 03 STS Crane #04 Discharged', desc: 'MSKU-982410-2 loaded to AGV-12.', type: 'success' },
                      { time: '14:18', title: 'Automated Customs Greenlight', desc: 'Bill of Lading EDI-310 verified for 48 units.', type: 'success' },
                      { time: '14:05', title: 'Tug ASD 2810 Dispatched', desc: 'Stern assist engaged for CMA CGM SAADÉ.', type: 'info' },
                    ].map((feed, i) => (
                      <div key={i} className="p-2 rounded bg-[#050E16] border border-[#1677A8]/20 text-xs space-y-0.5">
                        <div className="flex items-center justify-between">
                          <span className="font-mono font-bold text-white text-[11px]">{feed.title}</span>
                          <span className="font-mono text-[10px] text-[#A8B3BA]">{feed.time} UTC</span>
                        </div>
                        <p className="text-[11px] text-[#A8B3BA] leading-tight">{feed.desc}</p>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Priority Operational Alerts Box */}
                <div className="p-4 rounded-xl bg-[#07141F] border border-amber-500/30 space-y-3">
                  <div className="flex items-center justify-between border-b border-amber-500/20 pb-2">
                    <span className="text-xs font-mono font-bold text-amber-400 uppercase flex items-center gap-1.5">
                      <AlertTriangle className="w-3.5 h-3.5 text-amber-400" />
                      <span>Priority Operational Alerts</span>
                    </span>
                    <span className="text-[10px] font-mono bg-amber-500/20 text-amber-300 px-1.5 py-0.5 rounded">
                      2 Active
                    </span>
                  </div>

                  <div className="space-y-2">
                    <div className="p-2.5 rounded bg-amber-500/10 border border-amber-500/30 text-xs space-y-1">
                      <div className="flex items-center justify-between font-mono text-amber-300 font-bold">
                        <span>Tidal Window Constraint</span>
                        <span className="text-[10px]">High Priority</span>
                      </div>
                      <p className="text-[11px] text-amber-100/90 leading-tight">
                        CMA CGM Jacques Saadé draught (15.8m) requires arrival window between 14:00 and 16:30 UTC for safe keel clearance.
                      </p>
                    </div>

                    <div className="p-2.5 rounded bg-blue-500/10 border border-blue-500/30 text-xs space-y-1">
                      <div className="flex items-center justify-between font-mono text-[#38BDF8] font-bold">
                        <span>Shore Power Cold-Ironing</span>
                        <span className="text-[10px]">Advisory</span>
                      </div>
                      <p className="text-[11px] text-slate-300 leading-tight">
                        Berth 02 shore connection cable staged for MSC Isabella 6.6kV emission-free hoteling.
                      </p>
                    </div>
                  </div>
                </div>

              </div>

            </div>

          </div>

        </div>
      </section>


      {/* ─────────────────────────────────────────────────────────────
          SECTION 01: VESSEL MONITORING
      ───────────────────────────────────────────────────────────── */}
      <section id="section-vessel" className="scroll-mt-24 space-y-8">
        
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 border-b border-[#1677A8]/30 pb-6">
          <div className="space-y-2">
            <div className="flex items-center gap-3">
              <span className="px-3 py-1 rounded-md bg-[#54D68C]/20 text-[#54D68C] border border-[#54D68C]/40 font-mono text-sm font-bold">
                01
              </span>
              <span className="text-xs font-mono font-bold tracking-widest text-[#38BDF8] uppercase">
                FAIRWAY NAVIGATION & VTS TELEMETRY
              </span>
            </div>
            <h2 className="text-2xl sm:text-4xl font-black font-heading text-white tracking-tight uppercase">
              VESSEL MONITORING
            </h2>
            <p className="text-sm text-[#A8B3BA] max-w-2xl leading-relaxed">
              Sub-second AIS position telemetry, deep draught bathymetry validation, automated fairway speed envelopes, and precision arrival/departure lineup scheduling.
            </p>
          </div>

          <div className="flex items-center gap-2">
            <button
              onClick={() => setCurrentTab('vessels')}
              className="px-4 py-2 rounded-lg bg-[#0D202D] hover:bg-[#1677A8]/30 border border-[#1677A8]/40 text-[#54D68C] text-xs font-mono font-bold flex items-center gap-1.5 transition-all cursor-pointer"
            >
              <span>Explore Vessel Module</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </button>
          </div>
        </div>

        {/* Realistic Product UI Container for Vessel Monitoring */}
        <div className="rounded-2xl bg-[#0D202D] border border-[#1677A8]/40 overflow-hidden shadow-2xl space-y-6 p-4 sm:p-6">
          
          {/* Top Filter & Search Control Toolbar */}
          <div className="flex flex-wrap items-center justify-between gap-3 bg-[#07141F] p-3 rounded-xl border border-[#1677A8]/30">
            <div className="flex items-center gap-2 flex-1 max-w-md">
              <Search className="w-4 h-4 text-[#38BDF8]" />
              <input
                type="text"
                placeholder="Search by Vessel Name, IMO, MMSI, or Destination..."
                value={vesselSearchQuery}
                onChange={(e) => setVesselSearchQuery(e.target.value)}
                className="w-full bg-[#050E16] text-white text-xs font-mono px-3 py-1.5 rounded-lg border border-[#1677A8]/30 focus:outline-none focus:border-[#54D68C]"
              />
            </div>

            <div className="flex items-center gap-2">
              <span className="text-[10px] font-mono text-[#A8B3BA]">Status Filter:</span>
              <div className="flex rounded-md bg-[#050E16] p-0.5 border border-[#1677A8]/30 text-xs">
                {['all', 'underway', 'moored', 'pilot assigned'].map((st) => (
                  <button
                    key={st}
                    onClick={() => setVesselFilterStatus(st)}
                    className={`px-2.5 py-1 rounded text-[11px] font-mono capitalize transition-colors ${
                      vesselFilterStatus === st ? 'bg-[#1677A8] text-white font-bold' : 'text-[#A8B3BA] hover:text-white'
                    }`}
                  >
                    {st}
                  </button>
                ))}
              </div>
            </div>
          </div>

          {/* 4 Vessel KPI Metric Badges */}
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
            <div className="p-3.5 rounded-xl bg-[#07141F] border border-[#1677A8]/30">
              <div className="text-[10px] font-mono text-[#A8B3BA] uppercase">Vessels Under Radar</div>
              <div className="text-xl font-bold font-mono text-white mt-1">24 Active</div>
              <div className="text-[10px] text-[#54D68C] font-mono mt-0.5">100% AIS Uptime</div>
            </div>
            <div className="p-3.5 rounded-xl bg-[#07141F] border border-[#1677A8]/30">
              <div className="text-[10px] font-mono text-[#A8B3BA] uppercase">Avg Approach Speed</div>
              <div className="text-xl font-bold font-mono text-white mt-1">13.8 Knots</div>
              <div className="text-[10px] text-[#38BDF8] font-mono mt-0.5">Speed Envelopes Nominal</div>
            </div>
            <div className="p-3.5 rounded-xl bg-[#07141F] border border-[#1677A8]/30">
              <div className="text-[10px] font-mono text-[#A8B3BA] uppercase">On-Time Lineup %</div>
              <div className="text-xl font-bold font-mono text-white mt-1">96.4%</div>
              <div className="text-[10px] text-[#54D68C] font-mono mt-0.5">±4 min ETA precision</div>
            </div>
            <div className="p-3.5 rounded-xl bg-[#07141F] border border-[#1677A8]/30">
              <div className="text-[10px] font-mono text-[#A8B3BA] uppercase">Collision Risk Index</div>
              <div className="text-xl font-bold font-mono text-white mt-1">0.00 (Zero)</div>
              <div className="text-[10px] text-emerald-400 font-mono mt-0.5">Autonomous Separation Lock</div>
            </div>
          </div>

          {/* Main Vessel Map + Table Grid */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
            
            {/* Left: Dynamic Radar Map (6 Cols) */}
            <div className="lg:col-span-6 space-y-4">
              <div className="relative h-72 sm:h-80 rounded-xl bg-[#050E16] border border-[#1677A8]/40 overflow-hidden p-3 flex flex-col justify-between">
                
                {/* Fairway Vector Radar */}
                <div className="absolute inset-0 flex items-center justify-center opacity-30 pointer-events-none">
                  <div className="w-48 h-48 rounded-full border border-[#1677A8]" />
                  <div className="w-80 h-80 rounded-full border border-[#1677A8]" />
                </div>

                <div className="relative z-10 flex items-center justify-between text-xs font-mono bg-[#07141F]/90 px-3 py-1.5 rounded border border-[#1677A8]/30">
                  <span className="text-[#54D68C] font-bold flex items-center gap-1.5">
                    <Compass className="w-3.5 h-3.5 text-[#38BDF8]" />
                    <span>FAIRWAY RADAR // ACTIVE SWEEP</span>
                  </span>
                  <span className="text-[#A8B3BA]">Scale: 1:25,000</span>
                </div>

                {/* Vessel Markers */}
                <div className="relative z-10 inset-0 pointer-events-none my-auto">
                  {sampleVessels.map((v) => {
                    const isSelected = v.id === selectedVesselId;
                    return (
                      <div
                        key={v.id}
                        style={{
                          position: 'absolute',
                          left: `${v.coordinates.x}%`,
                          top: `${v.coordinates.y}%`,
                          transform: 'translate(-50%, -50%)',
                        }}
                        className="pointer-events-auto cursor-pointer"
                        onClick={() => setSelectedVesselId(v.id)}
                      >
                        <div className="relative group">
                          {isSelected && (
                            <span className="absolute -inset-2 rounded-full bg-[#54D68C]/30 animate-ping" />
                          )}
                          <div className={`px-2 py-1 rounded text-[10px] font-mono font-bold flex items-center gap-1.5 border shadow-lg ${
                            isSelected
                              ? 'bg-[#54D68C] text-black border-white'
                              : 'bg-[#07141F] text-white border-[#1677A8]'
                          }`}>
                            <Navigation className="w-3 h-3 text-[#38BDF8]" style={{ transform: `rotate(${v.heading}deg)` }} />
                            <span>{v.name.split(' ')[0]}</span>
                          </div>
                        </div>
                      </div>
                    );
                  })}
                </div>

                {/* Bottom Active Vessel Summary */}
                <div className="relative z-10 bg-[#07141F]/90 p-2.5 rounded-lg border border-[#1677A8]/30 flex items-center justify-between text-xs font-mono">
                  <span className="text-white font-bold">{focusedVessel.name}</span>
                  <span className="text-[#54D68C]">{focusedVessel.speedKnots} kts • Draft {focusedVessel.draft}m • ETA {focusedVessel.eta}</span>
                </div>

              </div>

              {/* Vessel Speed Profile Chart */}
              <div className="p-4 rounded-xl bg-[#07141F] border border-[#1677A8]/30 space-y-2">
                <div className="flex items-center justify-between text-xs font-mono">
                  <span className="text-[#38BDF8] font-bold">Speed vs Approach Distance Profile</span>
                  <span className="text-[#A8B3BA]">Under-Keel Clearance: +2.8m</span>
                </div>
                {/* Visual Chart Bar representation */}
                <div className="h-16 flex items-end gap-1.5 pt-2">
                  {[18, 17.5, 16.8, 16.4, 15.0, 13.5, 12.0, 10.2, 7.5, 4.0, 1.5, 0.0].map((spd, i) => (
                    <div key={i} className="flex-1 flex flex-col items-center gap-1">
                      <div
                        className={`w-full rounded-t transition-all ${
                          i === 3 ? 'bg-[#54D68C]' : 'bg-[#1677A8]/60 hover:bg-[#38BDF8]'
                        }`}
                        style={{ height: `${(spd / 20) * 100}%` }}
                      />
                      <span className="text-[8px] font-mono text-[#A8B3BA]">{i * 2}nm</span>
                    </div>
                  ))}
                </div>
              </div>

            </div>

            {/* Right: Comprehensive Inbound Vessel Lineup Table (6 Cols) */}
            <div className="lg:col-span-6 space-y-4">
              <div className="rounded-xl bg-[#07141F] border border-[#1677A8]/40 overflow-hidden">
                <div className="p-3 bg-[#050E16] border-b border-[#1677A8]/30 flex items-center justify-between">
                  <span className="text-xs font-mono font-bold text-white uppercase flex items-center gap-1.5">
                    <Calendar className="w-3.5 h-3.5 text-[#54D68C]" />
                    <span>Inbound Fairway Queue & Lineup</span>
                  </span>
                  <span className="text-[10px] font-mono text-[#38BDF8]">{filteredVessels.length} Vessels</span>
                </div>

                <div className="overflow-x-auto">
                  <table className="w-full text-left text-xs font-mono">
                    <thead className="bg-[#091B26] text-[#A8B3BA] border-b border-[#1677A8]/20">
                      <tr>
                        <th className="p-2.5">Vessel Name</th>
                        <th className="p-2.5">ETA (UTC)</th>
                        <th className="p-2.5">Draft / TEU</th>
                        <th className="p-2.5">Status</th>
                        <th className="p-2.5 text-right">Berth</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-[#1677A8]/10 text-slate-200">
                      {filteredVessels.map((v) => {
                        const isSelected = v.id === selectedVesselId;
                        return (
                          <tr
                            key={v.id}
                            onClick={() => setSelectedVesselId(v.id)}
                            className={`hover:bg-[#1677A8]/20 transition-colors cursor-pointer ${
                              isSelected ? 'bg-[#1677A8]/30 text-white font-bold' : ''
                            }`}
                          >
                            <td className="p-2.5 flex items-center gap-2">
                              <Ship className={`w-3.5 h-3.5 ${isSelected ? 'text-[#54D68C]' : 'text-[#38BDF8]'}`} />
                              <div>
                                <div>{v.name}</div>
                                <div className="text-[10px] text-[#A8B3BA] font-normal">{v.imo}</div>
                              </div>
                            </td>
                            <td className="p-2.5 text-[#54D68C]">{v.eta}</td>
                            <td className="p-2.5">
                              <div>{v.draft}m</div>
                              <div className="text-[10px] text-[#A8B3BA] font-normal">{v.currentTeu.toLocaleString()} TEU</div>
                            </td>
                            <td className="p-2.5">
                              <span className={`px-2 py-0.5 rounded text-[10px] ${
                                v.status === 'Moored'
                                  ? 'bg-emerald-900/60 text-emerald-300'
                                  : 'bg-blue-900/60 text-blue-300'
                              }`}>
                                {v.status}
                              </span>
                            </td>
                            <td className="p-2.5 text-right font-bold text-white">
                              {v.assignedBerth || 'Anchorage B'}
                            </td>
                          </tr>
                        );
                      })}
                    </tbody>
                  </table>
                </div>

              </div>

              {/* Vessel Operational Activity Stream */}
              <div className="p-3.5 rounded-xl bg-[#07141F] border border-[#1677A8]/30 space-y-2">
                <div className="flex items-center justify-between text-xs font-mono border-b border-[#1677A8]/20 pb-1.5">
                  <span className="text-white font-bold flex items-center gap-1.5">
                    <Radio className="w-3.5 h-3.5 text-[#54D68C]" />
                    <span>VTS VHF Broadcast & Pilot Log</span>
                  </span>
                  <span className="text-[10px] text-[#54D68C]">CH 12 Live</span>
                </div>
                <div className="space-y-1.5 text-xs font-mono text-[#A8B3BA]">
                  <div className="flex justify-between">
                    <span>14:35 UTC • VTS Dispatch:</span>
                    <span className="text-slate-200">CMA CGM Jacques Saadé entering Sector 4 with tug escort.</span>
                  </div>
                  <div className="flex justify-between">
                    <span>14:15 UTC • Pilot Boat 02:</span>
                    <span className="text-slate-200">Pilot Boarding completed for Ever Given. Draft nominal.</span>
                  </div>
                </div>
              </div>

            </div>

          </div>

        </div>

      </section>


      {/* ─────────────────────────────────────────────────────────────
          SECTION 02: CARGO MANAGEMENT
      ───────────────────────────────────────────────────────────── */}
      <section id="section-cargo" className="scroll-mt-24 space-y-8">
        
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 border-b border-[#1677A8]/30 pb-6">
          <div className="space-y-2">
            <div className="flex items-center gap-3">
              <span className="px-3 py-1 rounded-md bg-[#38BDF8]/20 text-[#38BDF8] border border-[#38BDF8]/40 font-mono text-sm font-bold">
                02
              </span>
              <span className="text-xs font-mono font-bold tracking-widest text-[#54D68C] uppercase">
                INTERMODAL CONTAINER YARD & COLD-CHAIN
              </span>
            </div>
            <h2 className="text-2xl sm:text-4xl font-black font-heading text-white tracking-tight uppercase">
              CARGO MANAGEMENT
            </h2>
            <p className="text-sm text-[#A8B3BA] max-w-2xl leading-relaxed">
              Sub-meter 3D container stack positioning, cold-chain pharmaceutical reefer telemetry, dangerous goods IMDG isolation, and automated OCR gate queueing.
            </p>
          </div>

          <div className="flex items-center gap-2">
            <button
              onClick={() => setCurrentTab('yard')}
              className="px-4 py-2 rounded-lg bg-[#0D202D] hover:bg-[#1677A8]/30 border border-[#1677A8]/40 text-[#38BDF8] text-xs font-mono font-bold flex items-center gap-1.5 transition-all cursor-pointer"
            >
              <span>Explore Yard Module</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </button>
          </div>
        </div>

        {/* Realistic Product UI Container for Cargo Management */}
        <div className="rounded-2xl bg-[#0D202D] border border-[#1677A8]/40 overflow-hidden shadow-2xl space-y-6 p-4 sm:p-6">
          
          {/* Top Sub-Tab Selector for Cargo */}
          <div className="flex flex-wrap items-center justify-between gap-3 bg-[#07141F] p-3 rounded-xl border border-[#1677A8]/30">
            <div className="flex rounded-md bg-[#050E16] p-1 border border-[#1677A8]/30 text-xs">
              <button
                onClick={() => setCargoTab('yard-map')}
                className={`px-3 py-1.5 rounded text-xs font-mono transition-all ${
                  cargoTab === 'yard-map' ? 'bg-[#54D68C] text-black font-bold' : 'text-[#A8B3BA] hover:text-white'
                }`}
              >
                3D Yard Stacking Matrix
              </button>
              <button
                onClick={() => setCargoTab('manifest')}
                className={`px-3 py-1.5 rounded text-xs font-mono transition-all ${
                  cargoTab === 'manifest' ? 'bg-[#54D68C] text-black font-bold' : 'text-[#A8B3BA] hover:text-white'
                }`}
              >
                Manifest & Customs Status
              </button>
              <button
                onClick={() => setCargoTab('reefer-iot')}
                className={`px-3 py-1.5 rounded text-xs font-mono transition-all ${
                  cargoTab === 'reefer-iot' ? 'bg-[#54D68C] text-black font-bold' : 'text-[#A8B3BA] hover:text-white'
                }`}
              >
                Reefer IoT & Hazmat Pad
              </button>
            </div>

            <div className="flex items-center gap-3 text-xs font-mono">
              <span className="text-[#A8B3BA]">Ground Slots: <strong className="text-white">4,820</strong></span>
              <span className="text-[#54D68C]">Saturation: <strong>74.6%</strong></span>
            </div>
          </div>

          {/* 4 Cargo KPI Cards */}
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
            <div className="p-3.5 rounded-xl bg-[#07141F] border border-[#1677A8]/30">
              <div className="text-[10px] font-mono text-[#A8B3BA] uppercase">Active Ground TEU</div>
              <div className="text-xl font-bold font-mono text-white mt-1">17,420 TEU</div>
              <div className="text-[10px] text-[#54D68C] font-mono mt-0.5">DGPS Sub-Meter Tracked</div>
            </div>
            <div className="p-3.5 rounded-xl bg-[#07141F] border border-[#1677A8]/30">
              <div className="text-[10px] font-mono text-[#A8B3BA] uppercase">Avg Dwell Time</div>
              <div className="text-xl font-bold font-mono text-white mt-1">2.4 Days</div>
              <div className="text-[10px] text-[#38BDF8] font-mono mt-0.5">-34% Tariff Penalties</div>
            </div>
            <div className="p-3.5 rounded-xl bg-[#07141F] border border-[#1677A8]/30">
              <div className="text-[10px] font-mono text-[#A8B3BA] uppercase">Reefer Temp Excursions</div>
              <div className="text-xl font-bold font-mono text-emerald-400 mt-1">0 Excursions</div>
              <div className="text-[10px] text-emerald-400 font-mono mt-0.5">100% Pharma Cold-Chain</div>
            </div>
            <div className="p-3.5 rounded-xl bg-[#07141F] border border-[#1677A8]/30">
              <div className="text-[10px] font-mono text-[#A8B3BA] uppercase">Smart Gate Turnaround</div>
              <div className="text-xl font-bold font-mono text-white mt-1">18.2 Minutes</div>
              <div className="text-[10px] text-[#54D68C] font-mono mt-0.5">OCR Automated Ingate</div>
            </div>
          </div>

          {/* Main Cargo Visualization: Yard Map + Container Detail Dossier */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
            
            {/* Left: 3D Isometric Container Yard Grid & Heatmap (7 Cols) */}
            <div className="lg:col-span-7 space-y-4">
              <div className="p-4 rounded-xl bg-[#07141F] border border-[#1677A8]/40 space-y-4">
                
                <div className="flex items-center justify-between text-xs font-mono border-b border-[#1677A8]/30 pb-2">
                  <span className="text-white font-bold flex items-center gap-1.5">
                    <Grid3X3 className="w-3.5 h-3.5 text-[#54D68C]" />
                    <span>TERMINAL YARD BLOCK ALLOCATION (BLOCKS A - F)</span>
                  </span>
                  <span className="text-[#54D68C]">RTG Cranes: 12 Active</span>
                </div>

                {/* Yard Blocks Heatmap Grid */}
                <div className="grid grid-cols-3 gap-3">
                  {[
                    { block: 'Block A (Inbound Dry)', util: '82%', teu: '3,280 TEU', status: 'High', color: 'text-amber-400' },
                    { block: 'Block B (Reefer Cold Pad)', util: '68%', teu: '1,420 TEU', status: 'Nominal', color: 'text-[#54D68C]' },
                    { block: 'Block C (Export Staging)', util: '91%', teu: '4,100 TEU', status: 'Peak', color: 'text-red-400' },
                    { block: 'Block D (Hazmat Pad Class 9)', util: '42%', teu: '680 TEU', status: 'Nominal', color: 'text-[#38BDF8]' },
                    { block: 'Block E (Empty Reposition)', util: '55%', teu: '2,940 TEU', status: 'Nominal', color: 'text-[#54D68C]' },
                    { block: 'Block F (Intermodal Rail Railhead)', util: '74%', teu: '5,000 TEU', status: 'Active Dray', color: 'text-[#38BDF8]' },
                  ].map((blk) => (
                    <div key={blk.block} className="p-3 rounded-lg bg-[#050E16] border border-[#1677A8]/30 space-y-1.5 hover:border-[#54D68C] transition-colors cursor-pointer">
                      <div className="text-[11px] font-mono font-bold text-white truncate">{blk.block}</div>
                      <div className="flex items-center justify-between text-xs font-mono">
                        <span className="text-[#A8B3BA]">{blk.teu}</span>
                        <span className={`font-bold ${blk.color}`}>{blk.util}</span>
                      </div>
                      <div className="w-full h-1.5 bg-[#0D202D] rounded-full overflow-hidden">
                        <div
                          className="h-full bg-gradient-to-r from-[#1677A8] to-[#54D68C] rounded-full"
                          style={{ width: blk.util }}
                        />
                      </div>
                    </div>
                  ))}
                </div>

                {/* Interactive Container Unit Stack Simulation */}
                <div className="p-3.5 rounded-lg bg-[#050E16] border border-[#1677A8]/30 space-y-2">
                  <div className="flex items-center justify-between text-xs font-mono">
                    <span className="text-[#38BDF8] font-bold">Selected Ground Slot: Yard Block B-04 / Bay 12</span>
                    <span className="text-[#54D68C]">RTG Gantry Auto-Assigned</span>
                  </div>

                  {/* Visual 4-Tier Container Stack Graphic */}
                  <div className="grid grid-cols-4 gap-2 pt-1">
                    {[
                      { tier: 'Tier 4 (Top)', id: 'MSKU-982410-2', type: '40ft Reefer', color: 'bg-[#54D68C] text-black font-bold' },
                      { tier: 'Tier 3', id: 'CMAU-481902-8', type: '40ft Hazmat', color: 'bg-[#1677A8] text-white' },
                      { tier: 'Tier 2', id: 'HLXU-301982-1', type: '40ft Dry', color: 'bg-[#0D202D] text-[#A8B3BA] border border-[#1677A8]/40' },
                      { tier: 'Tier 1 (Base)', id: 'MSCU-109284-0', type: '40ft Dry', color: 'bg-[#0D202D] text-[#A8B3BA] border border-[#1677A8]/40' },
                    ].map((stk) => (
                      <div key={stk.tier} className={`p-2 rounded text-center text-[10px] font-mono ${stk.color}`}>
                        <div>{stk.tier}</div>
                        <div className="font-bold truncate mt-0.5">{stk.id}</div>
                      </div>
                    ))}
                  </div>
                </div>

              </div>

              {/* Cargo Delivery Milestones Step Tracker */}
              <div className="p-4 rounded-xl bg-[#07141F] border border-[#1677A8]/30 space-y-3">
                <span className="text-xs font-mono font-bold text-white uppercase flex items-center gap-1.5">
                  <CheckCircle2 className="w-3.5 h-3.5 text-[#54D68C]" />
                  <span>Cargo Lifecycle Milestones (MSKU-982410-2)</span>
                </span>

                <div className="grid grid-cols-2 sm:grid-cols-4 gap-2 text-xs font-mono">
                  <div className="p-2 rounded bg-[#050E16] border border-[#54D68C]/40 text-[#54D68C]">
                    <div className="text-[10px] text-[#A8B3BA]">1. Vessel Discharge</div>
                    <div className="font-bold mt-0.5">06:14 UTC Done</div>
                  </div>
                  <div className="p-2 rounded bg-[#050E16] border border-[#54D68C]/40 text-[#54D68C]">
                    <div className="text-[10px] text-[#A8B3BA]">2. Yard Reefer Plug</div>
                    <div className="font-bold mt-0.5">06:38 UTC Done</div>
                  </div>
                  <div className="p-2 rounded bg-[#050E16] border border-[#54D68C]/40 text-[#54D68C]">
                    <div className="text-[10px] text-[#A8B3BA]">3. Customs Cleared</div>
                    <div className="font-bold mt-0.5">09:15 UTC Done</div>
                  </div>
                  <div className="p-2 rounded bg-[#050E16] border border-[#38BDF8]/40 text-[#38BDF8]">
                    <div className="text-[10px] text-[#A8B3BA]">4. Intermodal Gate Out</div>
                    <div className="font-bold mt-0.5">Scheduled 16:00</div>
                  </div>
                </div>
              </div>

            </div>

            {/* Right: Container Live Manifest & IoT Telemetry (5 Cols) */}
            <div className="lg:col-span-5 space-y-4">
              
              {/* Active Container Dossier */}
              <div className="p-5 rounded-xl bg-[#07141F] border border-[#1677A8]/40 space-y-4">
                <div className="flex items-start justify-between border-b border-[#1677A8]/30 pb-3">
                  <div>
                    <span className="text-[10px] font-mono text-[#54D68C] uppercase">Maersk Line • 40ft High Cube Reefer</span>
                    <h3 className="text-lg font-bold font-mono text-white">MSKU-982410-2</h3>
                    <span className="text-xs font-mono text-[#A8B3BA]">Seal: EU-SEC-991824 • VGM: 28,450 kg</span>
                  </div>
                  <span className="px-2.5 py-1 rounded bg-[#54D68C]/20 text-[#54D68C] border border-[#54D68C]/40 text-xs font-mono font-bold">
                    Gate Out Ready
                  </span>
                </div>

                {/* Telemetry Metrics */}
                <div className="grid grid-cols-2 gap-3 text-xs font-mono">
                  <div className="p-2.5 rounded bg-[#050E16] border border-[#1677A8]/20">
                    <span className="text-[10px] text-[#A8B3BA] block">IoT REEFER TEMP</span>
                    <span className="text-sm font-bold text-white">-21.4°C</span>
                    <span className="text-[10px] text-[#54D68C] ml-1">(Target: -22.0°C)</span>
                  </div>

                  <div className="p-2.5 rounded bg-[#050E16] border border-[#1677A8]/20">
                    <span className="text-[10px] text-[#A8B3BA] block">YARD DWELL TIME</span>
                    <span className="text-sm font-bold text-white">14.2 Hours</span>
                    <span className="text-[10px] text-[#38BDF8] ml-1">(Cap: 48h)</span>
                  </div>
                </div>

                {/* Cargo Manifest Goods */}
                <div className="p-3 rounded-lg bg-[#050E16] border border-[#1677A8]/20 text-xs text-[#A8B3BA] space-y-1">
                  <span className="font-mono text-[10px] uppercase text-[#38BDF8]">Manifest Description:</span>
                  <p className="text-slate-300 leading-relaxed">
                    Pharmaceutical Biologics & Cold-Chain Vaccines. Priority Level 1. Direct Intermodal Rail Dispatch to Frankfurt Inland Port.
                  </p>
                </div>
              </div>

              {/* Automated Customs OCR Smart Gate Feed */}
              <div className="p-4 rounded-xl bg-[#07141F] border border-[#1677A8]/30 space-y-3">
                <div className="flex items-center justify-between">
                  <span className="text-xs font-mono font-bold text-white uppercase flex items-center gap-1.5">
                    <Truck className="w-3.5 h-3.5 text-[#38BDF8]" />
                    <span>OCR Smart Gate Queue (Lane 01 - 04)</span>
                  </span>
                  <span className="text-[10px] font-mono text-[#54D68C]">4 Lanes Open</span>
                </div>

                <div className="space-y-2">
                  {[
                    { truck: 'NL-88-KPL', container: 'MSKU-982410-2', lane: 'Lane 02 (Fast-Track)', status: 'OCR Pass • Gate Open' },
                    { truck: 'DE-49-XLM', container: 'CMAU-481902-8', lane: 'Lane 01 (Hazmat)', status: 'Weight Scale Verified' },
                    { truck: 'BE-12-TRK', container: 'HLXU-301982-1', lane: 'Lane 03 (Dry)', status: 'Driver QR Verified' },
                  ].map((gt, i) => (
                    <div key={i} className="p-2 rounded bg-[#050E16] border border-[#1677A8]/20 flex items-center justify-between text-xs font-mono">
                      <div>
                        <div className="text-white font-bold">{gt.truck}</div>
                        <div className="text-[10px] text-[#A8B3BA]">{gt.container}</div>
                      </div>
                      <div className="text-right">
                        <div className="text-[#54D68C] font-bold">{gt.status}</div>
                        <div className="text-[10px] text-[#38BDF8]">{gt.lane}</div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

            </div>

          </div>

        </div>

      </section>


      {/* ─────────────────────────────────────────────────────────────
          SECTION 03: PORT OPERATIONS
      ───────────────────────────────────────────────────────────── */}
      <section id="section-port" className="scroll-mt-24 space-y-8">
        
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 border-b border-[#1677A8]/30 pb-6">
          <div className="space-y-2">
            <div className="flex items-center gap-3">
              <span className="px-3 py-1 rounded-md bg-[#54D68C]/20 text-[#54D68C] border border-[#54D68C]/40 font-mono text-sm font-bold">
                03
              </span>
              <span className="text-xs font-mono font-bold tracking-widest text-[#38BDF8] uppercase">
                BERTH ALLOCATION & STS CRANE RESOURCE OPTIMIZATION
              </span>
            </div>
            <h2 className="text-2xl sm:text-4xl font-black font-heading text-white tracking-tight uppercase">
              PORT OPERATIONS
            </h2>
            <p className="text-sm text-[#A8B3BA] max-w-2xl leading-relaxed">
              Real-time deepwater quay scheduling, tidal window matching, STS crane gang re-allocation, quick-release bollard strain monitoring, and shore-power cold-ironing.
            </p>
          </div>

          <div className="flex items-center gap-2">
            <button
              onClick={() => setCurrentTab('berths')}
              className="px-4 py-2 rounded-lg bg-[#0D202D] hover:bg-[#1677A8]/30 border border-[#1677A8]/40 text-[#54D68C] text-xs font-mono font-bold flex items-center gap-1.5 transition-all cursor-pointer"
            >
              <span>Explore Berth Module</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </button>
          </div>
        </div>

        {/* Realistic Product UI Container for Port Operations */}
        <div className="rounded-2xl bg-[#0D202D] border border-[#1677A8]/40 overflow-hidden shadow-2xl space-y-6 p-4 sm:p-6">
          
          {/* Top Sub-Tab Selector */}
          <div className="flex flex-wrap items-center justify-between gap-3 bg-[#07141F] p-3 rounded-xl border border-[#1677A8]/30">
            <div className="flex rounded-md bg-[#050E16] p-1 border border-[#1677A8]/30 text-xs">
              <button
                onClick={() => setSelectedBerthTab('berth-matrix')}
                className={`px-3 py-1.5 rounded text-xs font-mono transition-all ${
                  selectedBerthTab === 'berth-matrix' ? 'bg-[#1677A8] text-white font-bold' : 'text-[#A8B3BA] hover:text-white'
                }`}
              >
                Deepwater Quay Matrix
              </button>
              <button
                onClick={() => setSelectedBerthTab('crane-gangs')}
                className={`px-3 py-1.5 rounded text-xs font-mono transition-all ${
                  selectedBerthTab === 'crane-gangs' ? 'bg-[#1677A8] text-white font-bold' : 'text-[#A8B3BA] hover:text-white'
                }`}
              >
                STS Crane Gang Dispatch
              </button>
              <button
                onClick={() => setSelectedBerthTab('shore-power')}
                className={`px-3 py-1.5 rounded text-xs font-mono transition-all ${
                  selectedBerthTab === 'shore-power' ? 'bg-[#1677A8] text-white font-bold' : 'text-[#A8B3BA] hover:text-white'
                }`}
              >
                Shore Power & Green Energy
              </button>
            </div>

            <div className="flex items-center gap-2 text-xs font-mono text-[#54D68C]">
              <Zap className="w-3.5 h-3.5 text-[#54D68C]" />
              <span>COLD-IRONING SHORE GRID: 6.6kV CONNECTED</span>
            </div>
          </div>

          {/* 4 Port Ops KPI Cards */}
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
            <div className="p-3.5 rounded-xl bg-[#07141F] border border-[#1677A8]/30">
              <div className="text-[10px] font-mono text-[#A8B3BA] uppercase">Active STS Cranes</div>
              <div className="text-xl font-bold font-mono text-white mt-1">18 Cranes</div>
              <div className="text-[10px] text-[#54D68C] font-mono mt-0.5">34.2 Gross Moves/Hour</div>
            </div>
            <div className="p-3.5 rounded-xl bg-[#07141F] border border-[#1677A8]/30">
              <div className="text-[10px] font-mono text-[#A8B3BA] uppercase">Deepwater Quay Capacity</div>
              <div className="text-xl font-bold font-mono text-white mt-1">5 Berths (74%)</div>
              <div className="text-[10px] text-[#38BDF8] font-mono mt-0.5">Max Draught: 17.5m CD</div>
            </div>
            <div className="p-3.5 rounded-xl bg-[#07141F] border border-[#1677A8]/30">
              <div className="text-[10px] font-mono text-[#A8B3BA] uppercase">Bollard Strain Sensor</div>
              <div className="text-xl font-bold font-mono text-emerald-400 mt-1">42.8 Tons</div>
              <div className="text-[10px] text-emerald-400 font-mono mt-0.5">Safe Working Load Limit 80T</div>
            </div>
            <div className="p-3.5 rounded-xl bg-[#07141F] border border-[#1677A8]/30">
              <div className="text-[10px] font-mono text-[#A8B3BA] uppercase">Shore Power Uptime</div>
              <div className="text-xl font-bold font-mono text-white mt-1">99.8%</div>
              <div className="text-[10px] text-[#54D68C] font-mono mt-0.5">-8.4 Tons CO2 Today</div>
            </div>
          </div>

          {/* Main Port Operations Dashboard Body */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
            
            {/* Left: 5-Quay Deepwater Matrix (7 Cols) */}
            <div className="lg:col-span-7 space-y-4">
              <div className="rounded-xl bg-[#07141F] border border-[#1677A8]/40 overflow-hidden">
                <div className="p-3 bg-[#050E16] border-b border-[#1677A8]/30 flex items-center justify-between">
                  <span className="text-xs font-mono font-bold text-white uppercase flex items-center gap-1.5">
                    <Layers className="w-3.5 h-3.5 text-[#54D68C]" />
                    <span>Deepwater Berth Allocation Matrix</span>
                  </span>
                  <span className="text-[10px] font-mono text-[#38BDF8]">Maasvlakte Basin</span>
                </div>

                <div className="divide-y divide-[#1677A8]/15">
                  {[
                    { berth: 'Berth 01 (Deep Quay)', length: '450m / 17.5m CD', vessel: 'EVER GIVEN (Inbound 16:15)', cranes: '6 STS Cranes', status: 'Reserved', color: 'text-[#38BDF8]' },
                    { berth: 'Berth 02 (Euromax Pier)', length: '420m / 16.5m CD', vessel: 'MSC ISABELLA (Working)', cranes: '6 STS Cranes', status: 'Moored & Working', color: 'text-[#54D68C]' },
                    { berth: 'Berth 03 (Delta Hub)', length: '440m / 16.8m CD', vessel: 'CMA CGM SAADÉ (ETA 14:35)', cranes: '5 STS Cranes', status: 'Approaching Gate', color: 'text-[#54D68C]' },
                    { berth: 'Berth 04 (APM West)', length: '380m / 15.0m CD', vessel: 'MAERSK MC-KINNEY (ETA Tmrw)', cranes: '4 STS Cranes', status: 'Scheduled', color: 'text-[#38BDF8]' },
                    { berth: 'Berth 05 (Feeder Quay)', length: '280m / 12.0m CD', vessel: 'Barmbek Feeder-04', cranes: '2 STS Cranes', status: 'Loading Exports', color: 'text-slate-300' },
                  ].map((b) => (
                    <div key={b.berth} className="p-3 bg-[#07141F] hover:bg-[#1677A8]/20 transition-colors flex flex-wrap items-center justify-between gap-2">
                      <div>
                        <div className="text-xs font-mono font-bold text-white">{b.berth}</div>
                        <div className="text-[10px] font-mono text-[#A8B3BA]">{b.length}</div>
                      </div>
                      <div className="text-xs font-mono">
                        <div className="text-white font-bold">{b.vessel}</div>
                        <div className="text-[10px] text-[#38BDF8]">{b.cranes}</div>
                      </div>
                      <span className={`px-2.5 py-0.5 rounded text-[10px] font-mono font-bold ${
                        b.status.includes('Working') || b.status.includes('Approaching')
                          ? 'bg-[#54D68C]/20 text-[#54D68C] border border-[#54D68C]/30'
                          : 'bg-[#1677A8]/20 text-[#38BDF8] border border-[#1677A8]/30'
                      }`}>
                        {b.status}
                      </span>
                    </div>
                  ))}
                </div>
              </div>

              {/* STS Crane Moves Timeline */}
              <div className="p-4 rounded-xl bg-[#07141F] border border-[#1677A8]/30 space-y-2">
                <div className="flex items-center justify-between text-xs font-mono">
                  <span className="text-[#54D68C] font-bold">Hourly Quay Crane Productivity (Moves / Hour)</span>
                  <span className="text-[#A8B3BA]">Terminal Target: &gt;30.0 GMPH</span>
                </div>
                <div className="h-16 flex items-end gap-1.5 pt-2">
                  {[28, 30, 32, 34, 35, 36, 34.2, 35, 33, 31, 34, 36].map((mp, i) => (
                    <div key={i} className="flex-1 flex flex-col items-center gap-1">
                      <div
                        className="w-full bg-[#54D68C] rounded-t hover:bg-white transition-all"
                        style={{ height: `${(mp / 40) * 100}%` }}
                      />
                      <span className="text-[8px] font-mono text-[#A8B3BA]">{i + 8}:00</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* Right: Gang Utilization & Shore Power Telemetry (5 Cols) */}
            <div className="lg:col-span-5 space-y-4">
              
              {/* Active Gang Roster */}
              <div className="p-4 rounded-xl bg-[#07141F] border border-[#1677A8]/40 space-y-3">
                <div className="flex items-center justify-between border-b border-[#1677A8]/30 pb-2">
                  <span className="text-xs font-mono font-bold text-white uppercase flex items-center gap-1.5">
                    <Activity className="w-3.5 h-3.5 text-[#38BDF8]" />
                    <span>STS Crane Gang Shift Allocation</span>
                  </span>
                  <span className="text-[10px] font-mono text-[#54D68C]">Shift Alpha Active</span>
                </div>

                <div className="space-y-2 text-xs font-mono">
                  <div className="p-2.5 rounded bg-[#050E16] border border-[#1677A8]/20 flex justify-between">
                    <div>
                      <div className="text-white font-bold">Gang 01 (Berth 02 - Cranes 1-3)</div>
                      <div className="text-[10px] text-[#A8B3BA]">Leader: M. Van Dijk (12 Operators)</div>
                    </div>
                    <div className="text-right text-[#54D68C] font-bold">36.2 GMPH</div>
                  </div>

                  <div className="p-2.5 rounded bg-[#050E16] border border-[#1677A8]/20 flex justify-between">
                    <div>
                      <div className="text-white font-bold">Gang 02 (Berth 02 - Cranes 4-6)</div>
                      <div className="text-[10px] text-[#A8B3BA]">Leader: K. Bakker (12 Operators)</div>
                    </div>
                    <div className="text-right text-[#54D68C] font-bold">33.8 GMPH</div>
                  </div>

                  <div className="p-2.5 rounded bg-[#050E16] border border-[#1677A8]/20 flex justify-between">
                    <div>
                      <div className="text-white font-bold">Gang 03 (Berth 03 - Standby Prep)</div>
                      <div className="text-[10px] text-[#A8B3BA]">Leader: L. Janssen (10 Operators)</div>
                    </div>
                    <div className="text-right text-[#38BDF8] font-bold">Staged 14:15</div>
                  </div>
                </div>
              </div>

              {/* Environmental Shore-Power Telemetry Box */}
              <div className="p-4 rounded-xl bg-gradient-to-br from-[#07141F] to-[#050E16] border border-emerald-500/40 space-y-3">
                <div className="flex items-center justify-between border-b border-emerald-500/20 pb-2">
                  <span className="text-xs font-mono font-bold text-emerald-400 uppercase flex items-center gap-1.5">
                    <Leaf className="w-3.5 h-3.5 text-emerald-400" />
                    <span>Green Shore-Power (Cold-Ironing)</span>
                  </span>
                  <span className="text-[10px] font-mono text-emerald-300">Active Coupling</span>
                </div>

                <div className="grid grid-cols-2 gap-2 text-xs font-mono">
                  <div className="p-2 rounded bg-[#07141F] border border-emerald-500/20">
                    <span className="text-[10px] text-[#A8B3BA] block">GRID POWER DRAW</span>
                    <span className="text-sm font-bold text-white">4.8 MW</span>
                  </div>
                  <div className="p-2 rounded bg-[#07141F] border border-emerald-500/20">
                    <span className="text-[10px] text-[#A8B3BA] block">CO2 ABATED TODAY</span>
                    <span className="text-sm font-bold text-emerald-400">8.4 Tons</span>
                  </div>
                </div>
                <p className="text-[11px] text-[#A8B3BA] leading-tight">
                  Auxiliary diesel engines shut down on MSC Isabella. Continuous 6.6kV 60Hz marine grid synchronization active.
                </p>
              </div>

            </div>

          </div>

        </div>

      </section>


      {/* ─────────────────────────────────────────────────────────────
          SECTION 04: DATA & ANALYTICS
      ───────────────────────────────────────────────────────────── */}
      <section id="section-analytics" className="scroll-mt-24 space-y-8">
        
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 border-b border-[#1677A8]/30 pb-6">
          <div className="space-y-2">
            <div className="flex items-center gap-3">
              <span className="px-3 py-1 rounded-md bg-[#38BDF8]/20 text-[#38BDF8] border border-[#38BDF8]/40 font-mono text-sm font-bold">
                04
              </span>
              <span className="text-xs font-mono font-bold tracking-widest text-[#54D68C] uppercase">
                EXECUTIVE BI & PREDICTIVE OPERATIONAL INTELLIGENCE
              </span>
            </div>
            <h2 className="text-2xl sm:text-4xl font-black font-heading text-white tracking-tight uppercase">
              DATA & ANALYTICS
            </h2>
            <p className="text-sm text-[#A8B3BA] max-w-2xl leading-relaxed">
              72-hour predictive congestion forecasting, vessel turnaround variance benchmarks, demurrage financial avoidance models, and carbon emissions auditing.
            </p>
          </div>

          <div className="flex items-center gap-2">
            <button
              onClick={() => setCurrentTab('analytics')}
              className="px-4 py-2 rounded-lg bg-[#0D202D] hover:bg-[#1677A8]/30 border border-[#1677A8]/40 text-[#38BDF8] text-xs font-mono font-bold flex items-center gap-1.5 transition-all cursor-pointer"
            >
              <span>Explore Analytics Module</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </button>
          </div>
        </div>

        {/* Realistic Product UI Container for Data & Analytics */}
        <div className="rounded-2xl bg-[#0D202D] border border-[#1677A8]/40 overflow-hidden shadow-2xl space-y-6 p-4 sm:p-6">
          
          {/* Analytics Control Ribbon */}
          <div className="flex flex-wrap items-center justify-between gap-3 bg-[#07141F] p-3 rounded-xl border border-[#1677A8]/30">
            <div className="flex rounded-md bg-[#050E16] p-1 border border-[#1677A8]/30 text-xs">
              <button
                onClick={() => setAnalyticsMetric('teu')}
                className={`px-3 py-1.5 rounded text-xs font-mono transition-all ${
                  analyticsMetric === 'teu' ? 'bg-[#54D68C] text-black font-bold' : 'text-[#A8B3BA] hover:text-white'
                }`}
              >
                TEU Throughput Velocity
              </button>
              <button
                onClick={() => setAnalyticsMetric('turnaround')}
                className={`px-3 py-1.5 rounded text-xs font-mono transition-all ${
                  analyticsMetric === 'turnaround' ? 'bg-[#54D68C] text-black font-bold' : 'text-[#A8B3BA] hover:text-white'
                }`}
              >
                Vessel Turnaround Benchmarks
              </button>
              <button
                onClick={() => setAnalyticsMetric('financial')}
                className={`px-3 py-1.5 rounded text-xs font-mono transition-all ${
                  analyticsMetric === 'financial' ? 'bg-[#54D68C] text-black font-bold' : 'text-[#A8B3BA] hover:text-white'
                }`}
              >
                Demurrage ROI Avoidance
              </button>
            </div>

            <div className="flex items-center gap-2">
              <span className="text-[10px] font-mono text-[#A8B3BA]">Time Window:</span>
              <div className="flex rounded-md bg-[#050E16] p-0.5 border border-[#1677A8]/30 text-xs">
                {(['24h', '7d', '30d', '90d'] as const).map((r) => (
                  <button
                    key={r}
                    onClick={() => setAnalyticsRange(r)}
                    className={`px-2.5 py-1 rounded text-[11px] font-mono uppercase transition-colors ${
                      analyticsRange === r ? 'bg-[#1677A8] text-white font-bold' : 'text-[#A8B3BA] hover:text-white'
                    }`}
                  >
                    {r}
                  </button>
                ))}
              </div>
            </div>
          </div>

          {/* 4 Analytics KPI Cards */}
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
            <div className="p-3.5 rounded-xl bg-[#07141F] border border-[#1677A8]/30">
              <div className="text-[10px] font-mono text-[#A8B3BA] uppercase">Annual TEU Run Rate</div>
              <div className="text-xl font-bold font-mono text-white mt-1">15.3M TEU</div>
              <div className="text-[10px] text-[#54D68C] font-mono mt-0.5">+14.2% YoY Throughput Gain</div>
            </div>
            <div className="p-3.5 rounded-xl bg-[#07141F] border border-[#1677A8]/30">
              <div className="text-[10px] font-mono text-[#A8B3BA] uppercase">Demurrage Saved</div>
              <div className="text-xl font-bold font-mono text-white mt-1">$2.42M / Yr</div>
              <div className="text-[10px] text-[#38BDF8] font-mono mt-0.5">Zero Berth Waiting Penalties</div>
            </div>
            <div className="p-3.5 rounded-xl bg-[#07141F] border border-[#1677A8]/30">
              <div className="text-[10px] font-mono text-[#A8B3BA] uppercase">Avg Berth Turnaround</div>
              <div className="text-xl font-bold font-mono text-white mt-1">22.4 Hours</div>
              <div className="text-[10px] text-[#54D68C] font-mono mt-0.5">-7.4h Dwell vs Baseline</div>
            </div>
            <div className="p-3.5 rounded-xl bg-[#07141F] border border-[#1677A8]/30">
              <div className="text-[10px] font-mono text-[#A8B3BA] uppercase">ESG CO2 Abated</div>
              <div className="text-xl font-bold font-mono text-emerald-400 mt-1">3,420 Tons</div>
              <div className="text-[10px] text-emerald-400 font-mono mt-0.5">Cold-Ironing & JIT Speed</div>
            </div>
          </div>

          {/* Main Analytics Dashboard: Large Chart + Carrier Performance Table */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
            
            {/* Left: Predictive Throughput vs Baseline Forecast Chart (7 Cols) */}
            <div className="lg:col-span-7 space-y-4">
              <div className="p-5 rounded-xl bg-[#07141F] border border-[#1677A8]/40 space-y-4">
                
                <div className="flex items-center justify-between border-b border-[#1677A8]/30 pb-3">
                  <div>
                    <span className="text-xs font-mono font-bold text-white flex items-center gap-2">
                      <BarChart3 className="w-4 h-4 text-[#54D68C]" />
                      <span>72-HOUR PREDICTIVE QUAY VOLUME FORECAST</span>
                    </span>
                    <span className="text-[11px] text-[#A8B3BA] font-mono">PORTFLOW AI-Optimized Scheduling vs Legacy Baseline</span>
                  </div>
                  <span className="text-xs font-mono text-[#54D68C] font-bold bg-[#050E16] px-2.5 py-1 rounded border border-[#54D68C]/30">
                    +14.2% Net Throughput
                  </span>
                </div>

                {/* Visual Comparative Chart Graph */}
                <div className="space-y-4 pt-2">
                  <div className="space-y-2">
                    <div className="flex justify-between text-xs font-mono">
                      <span className="text-white font-bold">PORTFLOW Algorithmic Flow</span>
                      <span className="text-[#54D68C] font-bold">48,200 Moves / Week</span>
                    </div>
                    <div className="w-full h-3 rounded-full bg-[#050E16] overflow-hidden border border-[#1677A8]/30">
                      <div className="h-full bg-gradient-to-r from-[#1677A8] to-[#54D68C] rounded-full w-[88%]" />
                    </div>
                  </div>

                  <div className="space-y-2">
                    <div className="flex justify-between text-xs font-mono">
                      <span className="text-[#A8B3BA]">Legacy Disconnected TOS Baseline</span>
                      <span className="text-[#A8B3BA]">41,400 Moves / Week</span>
                    </div>
                    <div className="w-full h-3 rounded-full bg-[#050E16] overflow-hidden border border-[#1677A8]/20">
                      <div className="h-full bg-slate-600 rounded-full w-[74%]" />
                    </div>
                  </div>

                  {/* Hourly Trajectory Breakdown */}
                  <div className="h-28 flex items-end gap-2 pt-4 border-t border-[#1677A8]/20">
                    {[
                      { day: 'Mon', portflow: 85, legacy: 70 },
                      { day: 'Tue', portflow: 92, legacy: 74 },
                      { day: 'Wed', portflow: 88, legacy: 72 },
                      { day: 'Thu', portflow: 95, legacy: 76 },
                      { day: 'Fri', portflow: 98, legacy: 80 },
                      { day: 'Sat', portflow: 90, legacy: 70 },
                      { day: 'Sun', portflow: 84, legacy: 68 },
                    ].map((d) => (
                      <div key={d.day} className="flex-1 flex flex-col items-center gap-1">
                        <div className="w-full flex items-end justify-center gap-1 h-20">
                          <div className="w-1/2 bg-[#54D68C] rounded-t" style={{ height: `${d.portflow}%` }} />
                          <div className="w-1/2 bg-slate-600 rounded-t" style={{ height: `${d.legacy}%` }} />
                        </div>
                        <span className="text-[9px] font-mono text-[#A8B3BA]">{d.day}</span>
                      </div>
                    ))}
                  </div>

                  <div className="flex items-center justify-between text-[11px] font-mono text-[#A8B3BA] pt-2">
                    <span className="flex items-center gap-1.5">
                      <span className="w-2.5 h-2.5 rounded bg-[#54D68C]" />
                      <span>PORTFLOW Optimized</span>
                    </span>
                    <span className="flex items-center gap-1.5">
                      <span className="w-2.5 h-2.5 rounded bg-slate-600" />
                      <span>Legacy Baseline</span>
                    </span>
                  </div>

                </div>

              </div>

              {/* Demurrage Reduction Summary Card */}
              <div className="p-4 rounded-xl bg-[#07141F] border border-[#1677A8]/30 space-y-2">
                <div className="flex items-center justify-between text-xs font-mono">
                  <span className="text-[#38BDF8] font-bold flex items-center gap-1.5">
                    <DollarSign className="w-3.5 h-3.5 text-[#54D68C]" />
                    <span>Demurrage Avoidance & Financial Return</span>
                  </span>
                  <span className="text-[#54D68C] font-bold">-$2,420,000 / Year</span>
                </div>
                <p className="text-xs text-[#A8B3BA] leading-relaxed">
                  Eliminating anchor waiting times and optimizing crane gang dispatch saves carrier lines an average of 4.2 vessel operating hours per port call, avoiding severe demurrage penalties.
                </p>
              </div>
            </div>

            {/* Right: Ocean Carrier Scorecard Table (5 Cols) */}
            <div className="lg:col-span-5 space-y-4">
              <div className="rounded-xl bg-[#07141F] border border-[#1677A8]/40 overflow-hidden">
                <div className="p-3 bg-[#050E16] border-b border-[#1677A8]/30 flex items-center justify-between">
                  <span className="text-xs font-mono font-bold text-white uppercase flex items-center gap-1.5">
                    <ShieldCheck className="w-3.5 h-3.5 text-[#54D68C]" />
                    <span>Ocean Carrier On-Time Performance</span>
                  </span>
                  <span className="text-[10px] font-mono text-[#38BDF8]">Q3 Benchmarks</span>
                </div>

                <div className="divide-y divide-[#1677A8]/15 text-xs font-mono">
                  {[
                    { carrier: 'CMA CGM', calls: '34 Calls', ontime: '97.2%', turn: '21.5h', badge: 'Top Tier' },
                    { carrier: 'Maersk Line', calls: '42 Calls', ontime: '96.8%', turn: '22.0h', badge: 'Top Tier' },
                    { carrier: 'MSC Mediterranean', calls: '38 Calls', ontime: '95.4%', turn: '23.4h', badge: 'Optimal' },
                    { carrier: 'Evergreen Marine', calls: '22 Calls', ontime: '94.8%', turn: '23.8h', badge: 'Optimal' },
                    { carrier: 'Hapag-Lloyd', calls: '26 Calls', ontime: '96.1%', turn: '22.6h', badge: 'Top Tier' },
                  ].map((cr) => (
                    <div key={cr.carrier} className="p-3 bg-[#07141F] hover:bg-[#1677A8]/20 transition-colors flex items-center justify-between">
                      <div>
                        <div className="text-white font-bold">{cr.carrier}</div>
                        <div className="text-[10px] text-[#A8B3BA]">{cr.calls}</div>
                      </div>
                      <div className="text-right">
                        <div className="text-[#54D68C] font-bold">{cr.ontime} On-Time</div>
                        <div className="text-[10px] text-[#38BDF8]">{cr.turn} Avg Turn</div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Automated BI Reports Export Box */}
              <div className="p-4 rounded-xl bg-[#07141F] border border-[#1677A8]/30 space-y-3">
                <div className="flex items-center justify-between">
                  <span className="text-xs font-mono font-bold text-white uppercase flex items-center gap-1.5">
                    <FileText className="w-3.5 h-3.5 text-[#38BDF8]" />
                    <span>Automated Executive BI Reports</span>
                  </span>
                  <span className="text-[10px] font-mono text-[#54D68C]">Ready</span>
                </div>

                <div className="space-y-2">
                  <div className="p-2 rounded bg-[#050E16] border border-[#1677A8]/20 flex items-center justify-between text-xs font-mono">
                    <span className="text-slate-200">Weekly Quay Velocity Audit.pdf</span>
                    <button className="text-[#54D68C] hover:underline flex items-center gap-1">
                      <Download className="w-3 h-3" />
                      <span>Export</span>
                    </button>
                  </div>
                  <div className="p-2 rounded bg-[#050E16] border border-[#1677A8]/20 flex items-center justify-between text-xs font-mono">
                    <span className="text-slate-200">Carrier Turnaround Scorecard.csv</span>
                    <button className="text-[#38BDF8] hover:underline flex items-center gap-1">
                      <Download className="w-3 h-3" />
                      <span>Export</span>
                    </button>
                  </div>
                </div>
              </div>

            </div>

          </div>

        </div>

      </section>


      {/* ─────────────────────────────────────────────────────────────
          FINAL SECTION: SEE PORTFLOW IN ACTION / REQUEST A DEMO
      ───────────────────────────────────────────────────────────── */}
      <section className="relative rounded-3xl overflow-hidden bg-gradient-to-br from-[#0D202D] via-[#0E2536] to-[#07141F] border-2 border-[#54D68C]/50 shadow-2xl p-8 sm:p-12 lg:p-16 text-center space-y-8">
        
        {/* Glow Effects */}
        <div className="absolute -top-32 -left-32 w-80 h-80 bg-[#54D68C]/20 rounded-full blur-3xl pointer-events-none" />
        <div className="absolute -bottom-32 -right-32 w-80 h-80 bg-[#38BDF8]/20 rounded-full blur-3xl pointer-events-none" />

        <div className="relative z-10 max-w-3xl mx-auto space-y-6">
          
          <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-[#54D68C]/20 border border-[#54D68C]/50 text-[#54D68C] text-xs font-mono font-bold uppercase tracking-wider">
            <span className="w-2 h-2 rounded-full bg-[#54D68C] animate-ping" />
            <span>ENTERPRISE DEMO & PILOT SANDBOX</span>
          </div>

          <h2 className="text-3xl sm:text-5xl font-black font-heading text-white tracking-tight uppercase leading-tight">
            SEE PORTFLOW IN ACTION.
          </h2>

          <p className="text-base sm:text-lg text-[#A8B3BA] leading-relaxed">
            Experience how our intelligent digital operating system eliminates maritime bottlenecks, reduces demurrage penalties, and unifies port operations into a single pane of glass.
          </p>

          {/* Action CTAs */}
          <div className="pt-4 flex flex-wrap items-center justify-center gap-4">
            {onRequestDemo && (
              <button
                id="platform-footer-request-demo-btn"
                onClick={onRequestDemo}
                className="px-8 py-4 rounded-xl bg-[#54D68C] hover:bg-[#48be7c] text-black font-bold font-heading text-base shadow-xl hover:shadow-[#54D68C]/30 transition-all flex items-center gap-2 cursor-pointer active:scale-95"
              >
                <span>Request a Demo</span>
                <ArrowRight className="w-5 h-5" />
              </button>
            )}

            {onOpenConsole && (
              <button
                id="platform-footer-open-console-btn"
                onClick={onOpenConsole}
                className="px-8 py-4 rounded-xl bg-[#0D202D] hover:bg-[#1677A8]/30 border border-[#1677A8]/60 text-white font-semibold text-base transition-all flex items-center gap-2 cursor-pointer active:scale-95"
              >
                <Terminal className="w-5 h-5 text-[#54D68C]" />
                <span>Open Port Master Console</span>
              </button>
            )}
          </div>

          {/* Verification Credentials */}
          <div className="pt-6 flex flex-wrap items-center justify-center gap-6 text-xs font-mono text-[#A8B3BA]">
            <span className="flex items-center gap-1.5">
              <CheckCircle2 className="w-4 h-4 text-[#54D68C]" />
              <span>Full Custom Terminal Simulation</span>
            </span>
            <span className="flex items-center gap-1.5">
              <CheckCircle2 className="w-4 h-4 text-[#54D68C]" />
              <span>Zero Risk 30-Day Pilot Sandbox</span>
            </span>
            <span className="flex items-center gap-1.5">
              <CheckCircle2 className="w-4 h-4 text-[#54D68C]" />
              <span>Enterprise SLA & ISO 27001 Certified</span>
            </span>
          </div>

        </div>
      </section>

    </div>
  );
};
