import React, { useState } from 'react';
import { 
  Ship, 
  Layers, 
  Activity, 
  ArrowRight, 
  Radio, 
  Compass, 
  Wind, 
  Waves, 
  Sparkles,
  Play,
  Gauge,
  Cpu,
  CheckCircle2,
  FileText,
  Anchor,
  Grid3X3,
  BarChart3,
  Bell,
  Search,
  Check,
  Clock,
  ShieldCheck,
  Zap,
  TrendingUp,
  Globe,
  Building2,
  Truck,
  ArrowUpRight,
  Maximize2,
  Eye,
  Sliders,
  AlertTriangle,
  Send,
  Workflow,
  Thermometer,
  Boxes,
  Lock,
  ChevronRight,
  Info,
  Terminal
} from 'lucide-react';
import { PortFacility, Vessel, ViewTab } from '../types';
import { PortflowLogo } from './PortflowLogo';

interface HomePageProps {
  selectedPort: PortFacility;
  vessels: Vessel[];
  setCurrentTab: (tab: ViewTab) => void;
  onOpenConsole: () => void;
  onSelectVessel: (vessel: Vessel) => void;
  onRequestDemo: () => void;
}

export const HomePage: React.FC<HomePageProps> = ({
  selectedPort,
  vessels,
  setCurrentTab,
  onOpenConsole,
  onSelectVessel,
  onRequestDemo,
}) => {
  // Container timeline search and state
  const [searchedContainerId, setSearchedContainerId] = useState('MSCU-7829104');
  const [activeContainerTab, setActiveContainerTab] = useState<'timeline' | 'telemetry' | 'manifest'>('timeline');
  const [activeSolutionView, setActiveSolutionView] = useState<'vessel' | 'cargo' | 'port' | 'analytics'>('vessel');
  const [radarZoomLevel, setRadarZoomLevel] = useState<'fairway' | 'basin' | 'berth'>('fairway');
  const [selectedDashboardTab, setSelectedDashboardTab] = useState<'map' | 'operations' | 'alerts' | 'analytics'>('map');

  // Container Tracking Data
  const containerShipments: Record<string, {
    containerId: string;
    isoCode: string;
    type: string;
    carrier: string;
    vessel: string;
    origin: string;
    destination: string;
    status: string;
    temperature: string;
    humidity: string;
    customsStatus: string;
    sealNumber: string;
    weightKg: string;
    dwellRemaining: string;
    steps: {
      title: string;
      location: string;
      timestamp: string;
      status: 'completed' | 'in-progress' | 'pending';
      details: string;
    }[];
  }> = {
    'MSCU-7829104': {
      containerId: 'MSCU-7829104',
      isoCode: '45R1 (High Cube Reefer)',
      type: 'Cold-Chain Pharmaceutical',
      carrier: 'Mediterranean Shipping Co.',
      vessel: 'MV Atlantic Star',
      origin: 'Port of Hamburg (DEHAM)',
      destination: 'Rotterdam Maasvlakte Quay 02 -> Duisburg Rail Dry Port',
      status: 'In Transit - Approaching Berth',
      temperature: '-20.4°C (Stable)',
      humidity: '42% RH',
      customsStatus: 'Pre-Cleared (EUR-1 / IMDG Class 9 Compliant)',
      sealNumber: 'EU-ROTT-984210',
      weightKg: '28,450 kg (SOLAS VGM Verified)',
      dwellRemaining: '18h 40m before free time expires',
      steps: [
        {
          title: 'Origin Booking & SOLAS VGM Verified',
          location: 'Hamburg CTA Terminal (Gate 4)',
          timestamp: 'Aug 22 • 09:15 UTC',
          status: 'completed',
          details: 'Certified Gross Mass 28,450 kg verified via calibrated weighbridge.'
        },
        {
          title: 'Vessel Stowed & AIS Voyage Underway',
          location: 'MV Atlantic Star (Bay 14, Row 06, Tier 04)',
          timestamp: 'Aug 23 • 14:00 UTC',
          status: 'completed',
          details: 'Continuous 440V reefer monitoring active. Speed 18.4 kts.'
        },
        {
          title: 'Vessel Approaching Maas Channel Fairway',
          location: 'Maas Approach Sector 2 (Pilot Boarding)',
          timestamp: 'Today • 14:35 UTC (ETA)',
          status: 'in-progress',
          details: 'Just-in-Time berth handshake assigned to Deep Quay 02.'
        },
        {
          title: 'Berth Discharge by STS Crane 03',
          location: 'Maasvlakte 2 Quay 02 (STS-03)',
          timestamp: 'Today • 15:20 UTC (Scheduled)',
          status: 'pending',
          details: 'Automated twin-lift spreader assigned. Optical barcode sync armed.'
        },
        {
          title: 'Yard Stack Block B-04 Positioning',
          location: 'Automated Stacking Block B-04 (ASC-07)',
          timestamp: 'Today • 16:10 UTC (Scheduled)',
          status: 'pending',
          details: 'Ground power plug-in confirmed for deep freeze pharmaceuticals.'
        },
        {
          title: 'Optical OCR Gate & Betuweroute Rail Departure',
          location: 'Intermodal Rail Gate 3 -> Duisburg',
          timestamp: 'Tomorrow • 04:30 UTC (Booked)',
          status: 'pending',
          details: 'Fast-track digital gate pass issued. Train consist slot #18 reserved.'
        }
      ]
    },
    'CMAU-9102834': {
      containerId: 'CMAU-9102834',
      isoCode: '42G1 (Standard Dry Box)',
      type: 'High-Tech Automotive Electronics',
      carrier: 'CMA CGM',
      vessel: 'CMA CGM JACQUES SAADÉ',
      origin: 'Port of Shanghai (CNSHA)',
      destination: 'Rotterdam Euromax Pier 2',
      status: 'Discharged - Stack Block A-02',
      temperature: 'Ambient (18.2°C)',
      humidity: '55% RH',
      customsStatus: 'Cleared (Green Lane)',
      sealNumber: 'SHA-772910',
      weightKg: '24,120 kg',
      dwellRemaining: '36h 15m remaining',
      steps: [
        {
          title: 'Origin Booking & Export Customs',
          location: 'Shanghai Yangshan Port Gate',
          timestamp: 'Aug 10 • 03:20 UTC',
          status: 'completed',
          details: 'Export manifest sealed and uploaded to blockchain bill of lading.'
        },
        {
          title: 'Ocean Voyage via Suez Corridor',
          location: 'CMA CGM JACQUES SAADÉ',
          timestamp: 'Aug 14 • 12:00 UTC',
          status: 'completed',
          details: 'ULCV ocean transit logged with zero vibration threshold spikes.'
        },
        {
          title: 'Berth Moored & Discharged',
          location: 'Rotterdam Euromax Berth 01',
          timestamp: 'Today • 08:30 UTC',
          status: 'completed',
          details: 'Discharged by STS-01 at 41.2 Gross Moves Per Hour.'
        },
        {
          title: 'Yard Stacking Block A-02 Positioned',
          location: 'Euromax Automated Block A-02',
          timestamp: 'Today • 09:15 UTC',
          status: 'in-progress',
          details: 'Ready for electric drayage truck call-up.'
        }
      ]
    }
  };

  const currentShipment = containerShipments[searchedContainerId] || containerShipments['MSCU-7829104'];

  return (
    <div className="space-y-20 pb-24 text-white overflow-hidden">

      {/* =========================================================================
          1. HERO SECTION
          - Small label: MARITIME TECHNOLOGY / PORT OPERATIONS
          - Headline: THE DIGITAL OPERATING SYSTEM FOR MODERN PORTS
          - Description: Connect vessels, cargo, logistics and port operations through one intelligent digital platform.
          - Buttons: Request a Demo | Explore Platform
          - Cinematic maritime hero visual with sophisticated PORTFLOW interface overlay
          ========================================================================= */}
      <section className="relative pt-6 sm:pt-10 pb-16 px-4 sm:px-6 lg:px-8 border-b border-[#1677A8]/30 overflow-hidden bg-gradient-to-b from-[#07141F] via-[#0A1D2B] to-[#07141F]">
        {/* Subtle Maritime Radar Web & Bathymetric Grid */}
        <div className="absolute inset-0 bg-[linear-gradient(to_right,#1677a812_1px,transparent_1px),linear-gradient(to_bottom,#1677a812_1px,transparent_1px)] bg-[size:4rem_4rem] [mask-image:radial-gradient(ellipse_70%_60%_at_50%_20%,#000_70%,transparent_100%)] pointer-events-none" />
        <div className="absolute top-1/4 right-10 w-96 h-96 bg-[#54D68C]/5 rounded-full blur-3xl pointer-events-none" />
        <div className="absolute top-1/3 left-10 w-96 h-96 bg-[#38BDF8]/5 rounded-full blur-3xl pointer-events-none" />

        <div className="max-w-7xl mx-auto relative z-10 space-y-12">
          
          {/* Top Pill / Breadcrumb */}
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-[#0D202D] border border-[#1677A8]/50 shadow-sm text-xs">
              <span className="flex h-2 w-2 rounded-full bg-[#54D68C] animate-pulse"></span>
              <span className="text-[#A8B3BA] font-mono uppercase tracking-widest text-[11px] font-bold">
                MARITIME TECHNOLOGY / PORT OPERATIONS
              </span>
            </div>

            <div className="flex items-center gap-2 text-xs font-mono text-[#A8B3BA] bg-[#07141F]/90 px-3 py-1.5 rounded-lg border border-[#1677A8]/30">
              <span className="text-[#38BDF8]">Live Telemetry Feed:</span>
              <span className="text-white font-bold">{selectedPort.name.split('(')[0]}</span>
              <span className="text-[#54D68C]">● ONLINE</span>
            </div>
          </div>

          {/* Hero Typography & Core Value Prop */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            
            <div className="lg:col-span-6 space-y-6">
              <h1 className="text-4xl sm:text-5xl lg:text-6xl font-black font-heading tracking-tight leading-[1.08] text-white">
                THE DIGITAL OPERATING SYSTEM FOR <br />
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#54D68C] via-[#38BDF8] to-[#1677A8]">
                  MODERN PORTS
                </span>
              </h1>

              <p className="text-lg sm:text-xl text-[#A8B3BA] leading-relaxed max-w-xl font-normal">
                Connect vessels, cargo, logistics and port operations through one intelligent digital platform.
              </p>

              {/* Action Buttons */}
              <div className="flex flex-wrap items-center gap-4 pt-2">
                <button
                  onClick={onRequestDemo}
                  className="px-8 py-4 rounded-xl bg-[#54D68C] hover:bg-[#48be7c] text-black font-heading font-bold text-base flex items-center gap-2 shadow-xl shadow-[#54D68C]/20 hover:shadow-2xl hover:shadow-[#54D68C]/30 hover:-translate-y-0.5 transition-all cursor-pointer"
                >
                  <Send className="w-4 h-4" />
                  <span>Request a Demo</span>
                </button>

                <button
                  onClick={() => setCurrentTab('vessels')}
                  className="px-8 py-4 rounded-xl bg-[#0D202D] hover:bg-[#1677A8]/30 border border-[#1677A8]/60 text-white font-heading font-semibold text-base flex items-center gap-2 hover:border-[#38BDF8] transition-all cursor-pointer"
                >
                  <span>Explore Platform</span>
                  <ArrowRight className="w-4 h-4 text-[#38BDF8]" />
                </button>
              </div>

              {/* Sub-Trust Features */}
              <div className="grid grid-cols-3 gap-4 pt-4 border-t border-[#1677A8]/30 text-xs font-mono">
                <div>
                  <span className="text-[#54D68C] font-bold block">Sub-50ms</span>
                  <span className="text-[#A8B3BA] text-[11px]">Telemetry Stream</span>
                </div>
                <div>
                  <span className="text-[#38BDF8] font-bold block">99.99%</span>
                  <span className="text-[#A8B3BA] text-[11px]">Mission-Critical SLA</span>
                </div>
                <div>
                  <span className="text-white font-bold block">Zero Disruption</span>
                  <span className="text-[#A8B3BA] text-[11px]">Legacy TOS Sync</span>
                </div>
              </div>
            </div>

            {/* Cinematic Maritime Interface Hero Overlay */}
            <div className="lg:col-span-6 relative">
              <div className="relative rounded-2xl bg-[#07141F] border-2 border-[#1677A8]/60 shadow-2xl shadow-[#1677A8]/20 overflow-hidden">
                
                {/* Interface Window Header */}
                <div className="px-4 py-3 bg-[#0D202D] border-b border-[#1677A8]/40 flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <span className="w-3 h-3 rounded-full bg-red-500/80 inline-block" />
                    <span className="w-3 h-3 rounded-full bg-yellow-500/80 inline-block" />
                    <span className="w-3 h-3 rounded-full bg-[#54D68C] inline-block animate-pulse" />
                    <span className="text-[11px] font-mono text-[#A8B3BA] ml-2">
                      PORTFLOW VTS // FAIRWAY RADAR MONITOR
                    </span>
                  </div>
                  <div className="flex items-center gap-2">
                    <span className="text-[10px] font-mono text-[#54D68C] bg-[#54D68C]/10 px-2 py-0.5 rounded border border-[#54D68C]/30">
                      LIVE AIS 24Hz
                    </span>
                  </div>
                </div>

                {/* Simulated High-Tech Radar Canvas */}
                <div className="relative h-80 sm:h-96 bg-[#040C13] p-4 flex flex-col justify-between overflow-hidden">
                  
                  {/* Radar Circles & Coordinate Axes */}
                  <div className="absolute inset-0 flex items-center justify-center pointer-events-none opacity-20">
                    <div className="w-32 h-32 rounded-full border border-[#1677A8]" />
                    <div className="w-64 h-64 rounded-full border border-[#1677A8] absolute" />
                    <div className="w-96 h-96 rounded-full border border-[#1677A8] absolute" />
                    <div className="w-full h-[1px] bg-[#1677A8] absolute" />
                    <div className="h-full w-[1px] bg-[#1677A8] absolute" />
                  </div>

                  {/* Rotating Radar Sweep Line */}
                  <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
                    <div className="w-48 sm:w-64 h-48 sm:h-64 rounded-full bg-gradient-to-tr from-transparent via-[#54D68C]/10 to-transparent animate-spin [animation-duration:6s]" />
                  </div>

                  {/* Telemetry Strip Overlay */}
                  <div className="relative z-10 flex items-center justify-between text-xs font-mono">
                    <div className="px-2.5 py-1 rounded bg-[#07141F]/90 border border-[#1677A8]/40">
                      <span className="text-[#A8B3BA]">LAT/LNG: </span>
                      <span className="text-white font-bold">51° 58' 54" N, 4° 02' 18" E</span>
                    </div>
                    <div className="px-2.5 py-1 rounded bg-[#07141F]/90 border border-[#54D68C]/40 text-[#54D68C]">
                      TIDE: +2.4m FLOOD
                    </div>
                  </div>

                  {/* Interactive Vessel Overlay Cards on Radar */}
                  <div className="relative z-10 space-y-2">
                    
                    {/* Vessel 1 Spotlight: MV Atlantic Star */}
                    <div 
                      onClick={() => setCurrentTab('vessels')}
                      className="p-3 rounded-xl bg-[#0D202D]/95 border border-[#54D68C] shadow-lg max-w-xs ml-auto cursor-pointer hover:scale-105 transition-transform"
                    >
                      <div className="flex items-center justify-between">
                        <div className="flex items-center gap-1.5">
                          <Ship className="w-4 h-4 text-[#54D68C]" />
                          <span className="font-bold text-white text-xs">MV Atlantic Star</span>
                        </div>
                        <span className="text-[10px] font-mono px-1.5 py-0.5 rounded bg-[#54D68C]/20 text-[#54D68C] font-bold">
                          Approaching Port
                        </span>
                      </div>
                      <div className="grid grid-cols-3 gap-2 mt-2 pt-2 border-t border-[#1677A8]/30 text-[10px] font-mono">
                        <div>
                          <span className="text-[#A8B3BA] block">ETA:</span>
                          <span className="text-white font-bold">14:35 UTC</span>
                        </div>
                        <div>
                          <span className="text-[#A8B3BA] block">SPEED:</span>
                          <span className="text-[#54D68C] font-bold">18.4 kts</span>
                        </div>
                        <div>
                          <span className="text-[#A8B3BA] block">CARGO:</span>
                          <span className="text-white font-bold">1,248 TEU</span>
                        </div>
                      </div>
                    </div>

                    {/* Vessel 2 Spotlight: CMA CGM JACQUES SAADÉ */}
                    <div className="p-2.5 rounded-lg bg-[#07141F]/90 border border-[#1677A8]/40 max-w-[240px] text-[10px] font-mono">
                      <div className="flex items-center justify-between text-white">
                        <span className="font-bold truncate">CMA CGM JACQUES SAADÉ</span>
                        <span className="text-[#38BDF8]">14.8 kts</span>
                      </div>
                      <span className="text-[#A8B3BA] block text-[9px]">Berth M2-01 Assigned • Pilot On Board</span>
                    </div>

                  </div>

                  {/* Bottom Control Bar on Hero Overlay */}
                  <div className="relative z-10 flex items-center justify-between text-[11px] font-mono pt-2 border-t border-[#1677A8]/30">
                    <button
                      onClick={onOpenConsole}
                      className="px-3 py-1 rounded bg-[#1677A8]/30 hover:bg-[#1677A8]/60 text-[#38BDF8] flex items-center gap-1.5 transition-colors"
                    >
                      <Terminal className="w-3.5 h-3.5" />
                      <span>Open Live VTS Console</span>
                    </button>
                    <span className="text-[#A8B3BA]">MAAS CHANNEL SECTOR 3</span>
                  </div>

                </div>

              </div>
            </div>

          </div>

          {/* =========================================================================
              2. STATISTICS SECTION
              - 24+ Active Vessels
              - 186 Containers Tracked
              - 12 Arrivals Today
              - 74% Port Capacity
              ========================================================================= */}
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6 pt-8">
            
            <div className="p-6 rounded-2xl bg-[#0D202D] border border-[#1677A8]/50 shadow-lg relative overflow-hidden group hover:border-[#54D68C] transition-all">
              <div className="absolute top-0 right-0 p-3 opacity-10 group-hover:opacity-20 transition-opacity">
                <Ship className="w-16 h-16 text-[#54D68C]" />
              </div>
              <span className="text-3xl sm:text-4xl lg:text-5xl font-black font-heading text-white block tracking-tight">
                24+
              </span>
              <span className="text-sm font-bold text-[#54D68C] font-mono mt-1 block">
                Active Vessels
              </span>
              <p className="text-xs text-[#A8B3BA] mt-2">
                Underway in fairway, maneuvering with tugs, or moored at deep quays.
              </p>
            </div>

            <div className="p-6 rounded-2xl bg-[#0D202D] border border-[#1677A8]/50 shadow-lg relative overflow-hidden group hover:border-[#38BDF8] transition-all">
              <div className="absolute top-0 right-0 p-3 opacity-10 group-hover:opacity-20 transition-opacity">
                <Grid3X3 className="w-16 h-16 text-[#38BDF8]" />
              </div>
              <span className="text-3xl sm:text-4xl lg:text-5xl font-black font-heading text-white block tracking-tight">
                186
              </span>
              <span className="text-sm font-bold text-[#38BDF8] font-mono mt-1 block">
                Containers Tracked
              </span>
              <p className="text-xs text-[#A8B3BA] mt-2">
                High-cube reefers, IMDG hazardous units, and automated intermodal box moves.
              </p>
            </div>

            <div className="p-6 rounded-2xl bg-[#0D202D] border border-[#1677A8]/50 shadow-lg relative overflow-hidden group hover:border-amber-400 transition-all">
              <div className="absolute top-0 right-0 p-3 opacity-10 group-hover:opacity-20 transition-opacity">
                <Anchor className="w-16 h-16 text-amber-400" />
              </div>
              <span className="text-3xl sm:text-4xl lg:text-5xl font-black font-heading text-white block tracking-tight">
                12
              </span>
              <span className="text-sm font-bold text-amber-400 font-mono mt-1 block">
                Arrivals Today
              </span>
              <p className="text-xs text-[#A8B3BA] mt-2">
                Just-in-Time pilotage slots scheduled with zero outer anchorage wait time.
              </p>
            </div>

            <div className="p-6 rounded-2xl bg-[#0D202D] border border-[#1677A8]/50 shadow-lg relative overflow-hidden group hover:border-[#54D68C] transition-all">
              <div className="absolute top-0 right-0 p-3 opacity-10 group-hover:opacity-20 transition-opacity">
                <Activity className="w-16 h-16 text-[#54D68C]" />
              </div>
              <span className="text-3xl sm:text-4xl lg:text-5xl font-black font-heading text-white block tracking-tight">
                74%
              </span>
              <span className="text-sm font-bold text-[#54D68C] font-mono mt-1 block">
                Port Capacity
              </span>
              <p className="text-xs text-[#A8B3BA] mt-2">
                Optimized yard saturation & 18 active ship-to-shore gantry cranes.
              </p>
            </div>

          </div>

        </div>
      </section>


      {/* =========================================================================
          3. SECTION: ONE PLATFORM. COMPLETE PORT VISIBILITY.
          - Introduce the four core solutions:
            1. Vessel Operations
            2. Cargo & Container Tracking
            3. Port Operations
            4. Analytics & Intelligence
          - Create large visual sections instead of simple cards.
          ========================================================================= */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
        
        <div className="text-center space-y-3 max-w-3xl mx-auto">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#0D202D] border border-[#1677A8]/40 text-xs font-mono text-[#54D68C]">
            <Layers className="w-3.5 h-3.5" />
            <span>UNIFIED MARITIME ECOSYSTEM</span>
          </div>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-black font-heading text-white tracking-tight">
            ONE PLATFORM. <br />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#54D68C] via-[#38BDF8] to-[#1677A8]">
              COMPLETE PORT VISIBILITY.
            </span>
          </h2>
          <p className="text-base text-[#A8B3BA]">
            Eliminate silos between vessel traffic services, stevedores, container yards, and corporate logistics with four interconnected solution workbenches.
          </p>
        </div>

        {/* Large Visual Section 1: Vessel Operations */}
        <div className="p-8 sm:p-12 rounded-3xl bg-gradient-to-br from-[#0D202D] via-[#0A1B28] to-[#07141F] border-2 border-[#1677A8]/50 shadow-2xl space-y-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            
            <div className="lg:col-span-5 space-y-6">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#1677A8]/20 text-[#38BDF8] text-xs font-mono font-bold">
                <Ship className="w-3.5 h-3.5" /> SOLUTION 01: VESSEL OPERATIONS
              </div>
              <h3 className="text-2xl sm:text-3xl font-bold font-heading text-white">
                Real-Time Vessel Traffic & Just-in-Time Speed Optimization
              </h3>
              <p className="text-sm text-[#A8B3BA] leading-relaxed">
                Empower fleet managers and harbor masters with real-time AIS radar, predictive approach corridors, and automated pilotage handshakes to eliminate outer anchorage idle time and slash bunker fuel burn.
              </p>

              <div className="space-y-2.5">
                {[
                  'Automated JIT Speed Throttling (Saves ~28 Tons Bunker Fuel/Voyage)',
                  'Dynamic Pilot & Tug Dispatch Coordination',
                  'Electronic IMO FAL 1-7 Port Clearance Manifest Automation',
                  'Collision Warning Boundaries & Fairway Speed Envelopes'
                ].map((feat, idx) => (
                  <div key={idx} className="flex items-center gap-2.5 text-xs text-slate-200">
                    <CheckCircle2 className="w-4 h-4 text-[#54D68C] shrink-0" />
                    <span>{feat}</span>
                  </div>
                ))}
              </div>

              <div className="pt-2">
                <button
                  onClick={() => setCurrentTab('vessels')}
                  className="px-6 py-3 rounded-xl bg-[#54D68C] hover:bg-[#48be7c] text-black font-semibold text-xs flex items-center gap-2 transition-all shadow-md"
                >
                  <span>Launch Live Vessel Tracking Engine</span>
                  <ArrowRight className="w-4 h-4" />
                </button>
              </div>
            </div>

            <div className="lg:col-span-7">
              <div className="p-6 rounded-2xl bg-[#07141F] border border-[#1677A8]/40 space-y-4">
                <div className="flex items-center justify-between text-xs font-mono border-b border-[#1677A8]/30 pb-3">
                  <span className="text-[#54D68C] font-bold flex items-center gap-2">
                    <Radio className="w-4 h-4 animate-pulse" />
                    ACTIVE FAIRWAY APPROACH CORRIDOR
                  </span>
                  <span className="text-[#A8B3BA]">SECTOR MAAS-NORTH</span>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 text-xs font-mono">
                  <div className="p-3 rounded-xl bg-[#0D202D] border border-[#1677A8]/30">
                    <span className="text-[10px] text-[#A8B3BA] block">TARGET VESSEL</span>
                    <span className="text-white font-bold text-sm">MV Atlantic Star</span>
                    <span className="text-[#54D68C] text-[10px] block mt-1">18.4 kts • ETA 14:35</span>
                  </div>
                  <div className="p-3 rounded-xl bg-[#0D202D] border border-[#1677A8]/30">
                    <span className="text-[10px] text-[#A8B3BA] block">JIT ADVISORY</span>
                    <span className="text-[#38BDF8] font-bold text-sm">-1.8 kts Slow Steam</span>
                    <span className="text-[#A8B3BA] text-[10px] block mt-1">Saves $18,200 Fuel</span>
                  </div>
                  <div className="p-3 rounded-xl bg-[#0D202D] border border-[#1677A8]/30">
                    <span className="text-[10px] text-[#A8B3BA] block">ASSIGNED BERTH</span>
                    <span className="text-white font-bold text-sm">Deep Quay 02</span>
                    <span className="text-[#54D68C] text-[10px] block mt-1">Gang Ready @ 14:50</span>
                  </div>
                </div>

                {/* Telemetry Progress Bar */}
                <div className="p-4 rounded-xl bg-[#0D202D] border border-[#1677A8]/30 space-y-2">
                  <div className="flex justify-between text-xs font-mono">
                    <span className="text-[#A8B3BA]">Voyage Corridor Progress to Pilot Boarding Station</span>
                    <span className="text-[#54D68C] font-bold">88.4% Completed</span>
                  </div>
                  <div className="w-full h-2.5 rounded-full bg-[#07141F] overflow-hidden">
                    <div className="h-full bg-gradient-to-r from-[#1677A8] via-[#38BDF8] to-[#54D68C] w-[88%]" />
                  </div>
                </div>
              </div>
            </div>

          </div>
        </div>

        {/* Large Visual Section 2: Cargo & Container Tracking */}
        <div className="p-8 sm:p-12 rounded-3xl bg-gradient-to-br from-[#0D202D] via-[#0A1B28] to-[#07141F] border-2 border-[#54D68C]/40 shadow-2xl space-y-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            
            <div className="lg:col-span-7 order-2 lg:order-1">
              <div className="p-6 rounded-2xl bg-[#07141F] border border-[#54D68C]/30 space-y-4">
                <div className="flex items-center justify-between text-xs font-mono border-b border-[#1677A8]/30 pb-3">
                  <span className="text-[#38BDF8] font-bold flex items-center gap-2">
                    <Grid3X3 className="w-4 h-4" />
                    3D YARD STACK VISUALIZER & DWELL MATRIX
                  </span>
                  <span className="text-[#54D68C]">BLOCK B-04 (REEFER DOCKS)</span>
                </div>

                {/* Visual Stack Graphic */}
                <div className="grid grid-cols-4 sm:grid-cols-6 gap-2 text-center text-[10px] font-mono">
                  {[
                    { id: 'B4-01', type: 'Reefer -20°C', color: 'bg-cyan-950/80 border-cyan-400 text-cyan-200' },
                    { id: 'B4-02', type: 'IMDG Class 3', color: 'bg-rose-950/80 border-rose-400 text-rose-200' },
                    { id: 'B4-03', type: 'Dry Box 40ft', color: 'bg-[#0D202D] border-[#1677A8] text-slate-200' },
                    { id: 'B4-04', type: 'Reefer -20°C', color: 'bg-cyan-950/80 border-cyan-400 text-cyan-200' },
                    { id: 'B4-05', type: 'Dry Box 20ft', color: 'bg-[#0D202D] border-[#1677A8] text-slate-200' },
                    { id: 'B4-06', type: 'Dry Box 40ft', color: 'bg-[#0D202D] border-[#1677A8] text-slate-200' }
                  ].map((cell, cIdx) => (
                    <div key={cIdx} className={`p-3 rounded-lg border ${cell.color}`}>
                      <span className="font-bold block">{cell.id}</span>
                      <span className="text-[9px] opacity-80 block truncate">{cell.type}</span>
                    </div>
                  ))}
                </div>

                <div className="grid grid-cols-3 gap-3 text-xs font-mono pt-2">
                  <div className="p-2.5 rounded-lg bg-[#0D202D] border border-[#1677A8]/30">
                    <span className="text-[#A8B3BA] text-[10px] block">AVG YARD DWELL</span>
                    <span className="text-white font-bold">2.3 Days</span>
                  </div>
                  <div className="p-2.5 rounded-lg bg-[#0D202D] border border-[#1677A8]/30">
                    <span className="text-[#A8B3BA] text-[10px] block">GATE TURNAROUND</span>
                    <span className="text-[#54D68C] font-bold">18 Mins</span>
                  </div>
                  <div className="p-2.5 rounded-lg bg-[#0D202D] border border-[#1677A8]/30">
                    <span className="text-[#A8B3BA] text-[10px] block">OCR ACCURACY</span>
                    <span className="text-[#38BDF8] font-bold">99.98%</span>
                  </div>
                </div>
              </div>
            </div>

            <div className="lg:col-span-5 space-y-6 order-1 lg:order-2">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#54D68C]/20 text-[#54D68C] text-xs font-mono font-bold">
                <Grid3X3 className="w-3.5 h-3.5" /> SOLUTION 02: CARGO & CONTAINERS
              </div>
              <h3 className="text-2xl sm:text-3xl font-bold font-heading text-white">
                Container Yard Stacking, Reefer IoT & Fast-Track Gate Logistics
              </h3>
              <p className="text-sm text-[#A8B3BA] leading-relaxed">
                Track every container from ship hold to intermodal rail drayage. Minimize non-productive crane reshuffling moves with 3D isometric stack planning, SOLAS VGM verification, and optical gate OCR turnstiles.
              </p>

              <div className="space-y-2.5">
                {[
                  '3D Isometric Container Block Occupancy Heatmaps',
                  'Live 24/7 Cold-Chain Reefer Temperature Alarms',
                  'SOLAS VGM Verified Weight Pre-Clearance Validation',
                  'Automated Optical Gate OCR with 18-Minute Turnaround'
                ].map((feat, idx) => (
                  <div key={idx} className="flex items-center gap-2.5 text-xs text-slate-200">
                    <CheckCircle2 className="w-4 h-4 text-[#54D68C] shrink-0" />
                    <span>{feat}</span>
                  </div>
                ))}
              </div>

              <div className="pt-2">
                <button
                  onClick={() => setCurrentTab('yard')}
                  className="px-6 py-3 rounded-xl bg-[#54D68C] hover:bg-[#48be7c] text-black font-semibold text-xs flex items-center gap-2 transition-all shadow-md"
                >
                  <span>Explore 3D Yard Manager</span>
                  <ArrowRight className="w-4 h-4" />
                </button>
              </div>
            </div>

          </div>
        </div>

        {/* Large Visual Section 3: Port Operations */}
        <div className="p-8 sm:p-12 rounded-3xl bg-gradient-to-br from-[#0D202D] via-[#0A1B28] to-[#07141F] border-2 border-[#38BDF8]/40 shadow-2xl space-y-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            
            <div className="lg:col-span-5 space-y-6">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#38BDF8]/20 text-[#38BDF8] text-xs font-mono font-bold">
                <Anchor className="w-3.5 h-3.5" /> SOLUTION 03: PORT OPERATIONS
              </div>
              <h3 className="text-2xl sm:text-3xl font-bold font-heading text-white">
                Conflict-Free Berth Scheduling & Quay Crane Optimization
              </h3>
              <p className="text-sm text-[#A8B3BA] leading-relaxed">
                Algorithmic berth planning dynamically matches vessel LOA, draught, and gang availability to available quays while factoring in live bathymetric tidal windows and cold-ironing shore power connections.
              </p>

              <div className="space-y-2.5">
                {[
                  'Algorithmic Conflict-Free Deepwater Berth Solver',
                  'Live Bathymetric Draught Envelope & Tidal Curve Calculations',
                  'Ship-to-Shore (STS) Crane Gang Productivity Allocations',
                  'Green Shore-Power Cold Ironing Connection Telemetry'
                ].map((feat, idx) => (
                  <div key={idx} className="flex items-center gap-2.5 text-xs text-slate-200">
                    <CheckCircle2 className="w-4 h-4 text-[#54D68C] shrink-0" />
                    <span>{feat}</span>
                  </div>
                ))}
              </div>

              <div className="pt-2">
                <button
                  onClick={() => setCurrentTab('berths')}
                  className="px-6 py-3 rounded-xl bg-[#38BDF8] hover:bg-[#20a4df] text-black font-semibold text-xs flex items-center gap-2 transition-all shadow-md"
                >
                  <span>Open Berth Scheduling Gantt</span>
                  <ArrowRight className="w-4 h-4" />
                </button>
              </div>
            </div>

            <div className="lg:col-span-7">
              <div className="p-6 rounded-2xl bg-[#07141F] border border-[#38BDF8]/30 space-y-4">
                <div className="flex items-center justify-between text-xs font-mono border-b border-[#1677A8]/30 pb-3">
                  <span className="text-[#38BDF8] font-bold">DEEPWATER QUAY GANTT OCCUPANCY</span>
                  <span className="text-[#54D68C]">5 QUAYS MONITORED</span>
                </div>

                <div className="space-y-2 text-xs font-mono">
                  {[
                    { quay: 'Quay M2-01', vessel: 'CMA CGM JACQUES SAADÉ (ULCV)', time: '08:00 - 22:00', status: 'Active (5 Cranes)', color: 'border-[#54D68C] bg-[#54D68C]/10 text-[#54D68C]' },
                    { quay: 'Quay M2-02', vessel: 'MV Atlantic Star (Approaching)', time: '14:35 - Tomorrow 06:00', status: 'Reserved (3 Cranes)', color: 'border-[#38BDF8] bg-[#38BDF8]/10 text-[#38BDF8]' },
                    { quay: 'Quay M2-03', vessel: 'EVER GIVEN (At Anchorage)', time: '18:00 - Aug 26', status: 'Tidal Window Lock', color: 'border-amber-400 bg-amber-400/10 text-amber-300' }
                  ].map((row, rIdx) => (
                    <div key={rIdx} className={`p-3 rounded-xl border flex items-center justify-between ${row.color}`}>
                      <div>
                        <span className="font-bold block text-white">{row.quay}: {row.vessel}</span>
                        <span className="text-[10px] opacity-75">{row.time}</span>
                      </div>
                      <span className="text-[10px] font-bold px-2 py-1 rounded bg-[#07141F]">
                        {row.status}
                      </span>
                    </div>
                  ))}
                </div>

                <div className="flex justify-between items-center text-xs font-mono pt-2 text-[#A8B3BA]">
                  <span>Under-Keel Clearance Margin: <strong className="text-white">+1.8m Safe</strong></span>
                  <span>Cold Ironing: <strong className="text-[#54D68C]">100% Active</strong></span>
                </div>
              </div>
            </div>

          </div>
        </div>

        {/* Large Visual Section 4: Analytics & Intelligence */}
        <div className="p-8 sm:p-12 rounded-3xl bg-gradient-to-br from-[#0D202D] via-[#0A1B28] to-[#07141F] border-2 border-[#1677A8]/50 shadow-2xl space-y-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            
            <div className="lg:col-span-7 order-2 lg:order-1">
              <div className="p-6 rounded-2xl bg-[#07141F] border border-[#1677A8]/40 space-y-4">
                <div className="flex items-center justify-between text-xs font-mono border-b border-[#1677A8]/30 pb-3">
                  <span className="text-[#54D68C] font-bold flex items-center gap-2">
                    <BarChart3 className="w-4 h-4" />
                    EXECUTIVE KPI ROLLUP & DECARBONIZATION
                  </span>
                  <span className="text-[#38BDF8]">ANNUAL AUDIT READY</span>
                </div>

                <div className="grid grid-cols-2 sm:grid-cols-3 gap-3 text-xs font-mono">
                  <div className="p-3 rounded-xl bg-[#0D202D] border border-[#1677A8]/30">
                    <span className="text-[10px] text-[#A8B3BA] block">GROSS CRANE MPH</span>
                    <span className="text-2xl font-bold text-white">36.4</span>
                    <span className="text-[#54D68C] text-[10px] block mt-1">+14.2% vs Benchmark</span>
                  </div>
                  <div className="p-3 rounded-xl bg-[#0D202D] border border-[#1677A8]/30">
                    <span className="text-[10px] text-[#A8B3BA] block">DEMURRAGE SAVINGS</span>
                    <span className="text-2xl font-bold text-white">$2.4M</span>
                    <span className="text-[#54D68C] text-[10px] block mt-1">Zero Dispute Penalties</span>
                  </div>
                  <div className="p-3 rounded-xl bg-[#0D202D] border border-[#1677A8]/30 sm:col-span-1 col-span-2">
                    <span className="text-[10px] text-[#A8B3BA] block">CO2 REDUCTION</span>
                    <span className="text-2xl font-bold text-[#54D68C]">4,200 t</span>
                    <span className="text-[#38BDF8] text-[10px] block mt-1">Scope 1 & 2 Decarb</span>
                  </div>
                </div>

                <div className="p-3 rounded-xl bg-[#0D202D] border border-[#1677A8]/30 flex items-center justify-between text-xs font-mono">
                  <span className="text-[#A8B3BA]">72-Hour Metocean Storm Early Warning Risk:</span>
                  <span className="text-[#54D68C] font-bold">LOW RISK (Winds &lt;16 kts)</span>
                </div>
              </div>
            </div>

            <div className="lg:col-span-5 space-y-6 order-1 lg:order-2">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#1677A8]/20 text-[#38BDF8] text-xs font-mono font-bold">
                <BarChart3 className="w-3.5 h-3.5" /> SOLUTION 04: ANALYTICS & INTELLIGENCE
              </div>
              <h3 className="text-2xl sm:text-3xl font-bold font-heading text-white">
                Predictive Throughput Intelligence & Environmental Compliance
              </h3>
              <p className="text-sm text-[#A8B3BA] leading-relaxed">
                Provide terminal directors and executive boards with unified visibility into TEU growth trends, demurrage liability dispute audits, and Net-Zero ESG sustainability metrics.
              </p>

              <div className="space-y-2.5">
                {[
                  'Live Gross Crane Productivity (GMPH) Benchmarking',
                  'Predictive Vessel Turnaround & Dwell Curve Models',
                  'Automated Demurrage & Detention Dispute Resolution Logs',
                  'Shore-Power Electrification & Fuel Burn Analytics'
                ].map((feat, idx) => (
                  <div key={idx} className="flex items-center gap-2.5 text-xs text-slate-200">
                    <CheckCircle2 className="w-4 h-4 text-[#54D68C] shrink-0" />
                    <span>{feat}</span>
                  </div>
                ))}
              </div>

              <div className="pt-2">
                <button
                  onClick={() => setCurrentTab('analytics')}
                  className="px-6 py-3 rounded-xl bg-[#54D68C] hover:bg-[#48be7c] text-black font-semibold text-xs flex items-center gap-2 transition-all shadow-md"
                >
                  <span>Open Executive Analytics & BI</span>
                  <ArrowRight className="w-4 h-4" />
                </button>
              </div>
            </div>

          </div>
        </div>

      </section>


      {/* =========================================================================
          4. SECTION: SEE YOUR PORT. UNDERSTAND YOUR OPERATIONS.
          - Show a large dashboard preview containing:
            * Port map
            * Vessel markers
            * Operational data
            * Alerts
            * Analytics
          ========================================================================= */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
        
        <div className="text-center space-y-3 max-w-3xl mx-auto">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#0D202D] border border-[#1677A8]/40 text-xs font-mono text-[#38BDF8]">
            <Eye className="w-3.5 h-3.5" />
            <span>MISSION-CRITICAL PORT COMMAND CENTER</span>
          </div>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-black font-heading text-white tracking-tight">
            SEE YOUR PORT. <br />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#54D68C] via-[#38BDF8] to-[#1677A8]">
              UNDERSTAND YOUR OPERATIONS.
            </span>
          </h2>
          <p className="text-base text-[#A8B3BA]">
            Experience a full-scale dashboard preview combining geographic AIS tracks, crane telemetry, live alert feeds, and operational throughput metrics.
          </p>
        </div>

        {/* Master Large Dashboard Preview */}
        <div className="p-6 sm:p-8 rounded-3xl bg-[#07141F] border-2 border-[#1677A8]/60 shadow-2xl space-y-6">
          
          {/* Dashboard Control & Sub-Navigation Header */}
          <div className="flex flex-wrap items-center justify-between gap-4 border-b border-[#1677A8]/30 pb-4">
            <div className="flex items-center gap-3">
              <PortflowLogo variant="monogram" size="sm" />
              <div>
                <span className="text-xs font-mono text-[#54D68C] font-bold block">
                  TERMINAL COMMAND INTERFACE // LIVE WORKSPACE
                </span>
                <span className="text-sm font-bold text-white font-heading">
                  Port of Rotterdam • Maasvlakte 2 Deepwater Complex
                </span>
              </div>
            </div>

            {/* Dashboard Sub-Tabs */}
            <div className="flex items-center gap-1.5 p-1 rounded-lg bg-[#0D202D] border border-[#1677A8]/40 text-xs font-mono">
              {[
                { id: 'map', label: '1. Port Map & Vessels', icon: Globe },
                { id: 'operations', label: '2. Operational Data', icon: Layers },
                { id: 'alerts', label: '3. Alerts Feed', icon: Bell },
                { id: 'analytics', label: '4. Analytics & GMPH', icon: BarChart3 }
              ].map((tab) => {
                const Icon = tab.icon;
                const isActive = selectedDashboardTab === tab.id;
                return (
                  <button
                    key={tab.id}
                    onClick={() => setSelectedDashboardTab(tab.id as any)}
                    className={`flex items-center gap-1.5 px-3 py-1.5 rounded transition-all ${
                      isActive
                        ? 'bg-[#1677A8] text-white font-bold shadow'
                        : 'text-[#A8B3BA] hover:text-white'
                    }`}
                  >
                    <Icon className="w-3.5 h-3.5" />
                    <span>{tab.label}</span>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Operational Top Metric Strip */}
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 text-xs font-mono">
            <div className="p-3.5 rounded-xl bg-[#0D202D] border border-[#1677A8]/30">
              <span className="text-[#A8B3BA] block text-[10px]">BERTH OCCUPANCY</span>
              <span className="text-lg font-bold text-white">74.0%</span>
              <span className="text-[#54D68C] text-[10px] block mt-0.5">5 of 6 Quays Active</span>
            </div>
            <div className="p-3.5 rounded-xl bg-[#0D202D] border border-[#1677A8]/30">
              <span className="text-[#A8B3BA] block text-[10px]">ACTIVE SHIP CRANES</span>
              <span className="text-lg font-bold text-[#54D68C]">18 / 22 STS</span>
              <span className="text-[#A8B3BA] text-[10px] block mt-0.5">38.4 Moves / Hour</span>
            </div>
            <div className="p-3.5 rounded-xl bg-[#0D202D] border border-[#1677A8]/30">
              <span className="text-[#A8B3BA] block text-[10px]">FAIRWAY WIND & TIDE</span>
              <span className="text-lg font-bold text-[#38BDF8]">14 kts WNW</span>
              <span className="text-white text-[10px] block mt-0.5">+2.4m High Tide Flood</span>
            </div>
            <div className="p-3.5 rounded-xl bg-[#0D202D] border border-[#1677A8]/30">
              <span className="text-[#A8B3BA] block text-[10px]">GATE OCR QUEUE</span>
              <span className="text-lg font-bold text-white">4 Trucks</span>
              <span className="text-[#54D68C] text-[10px] block mt-0.5">&lt;14 Min Turnaround</span>
            </div>
          </div>

          {/* Large Interactive Visual Dashboard Body */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
            
            {/* Main Interactive Map & Vessel Canvas (8 cols) */}
            <div className="lg:col-span-8 p-5 rounded-2xl bg-[#040C13] border border-[#1677A8]/40 space-y-4 relative min-h-[380px] flex flex-col justify-between">
              
              {/* Map Controls */}
              <div className="flex items-center justify-between text-xs font-mono z-10">
                <div className="flex items-center gap-2">
                  <span className="w-2.5 h-2.5 rounded-full bg-[#54D68C] animate-pulse" />
                  <span className="font-bold text-white">MAASVLAKTE FAIRWAY // AIS RADAR</span>
                </div>
                <div className="flex items-center gap-2">
                  <span className="text-[10px] text-[#A8B3BA]">ZOOM:</span>
                  <button 
                    onClick={() => setRadarZoomLevel('fairway')}
                    className={`px-2 py-0.5 rounded text-[10px] ${radarZoomLevel === 'fairway' ? 'bg-[#1677A8] text-white' : 'bg-[#0D202D] text-[#A8B3BA]'}`}
                  >
                    10NM Fairway
                  </button>
                  <button 
                    onClick={() => setRadarZoomLevel('basin')}
                    className={`px-2 py-0.5 rounded text-[10px] ${radarZoomLevel === 'basin' ? 'bg-[#1677A8] text-white' : 'bg-[#0D202D] text-[#A8B3BA]'}`}
                  >
                    Turning Basin
                  </button>
                </div>
              </div>

              {/* Simulated Map Visual Elements */}
              <div className="relative my-auto py-8">
                
                {/* Fairway Channel Grid */}
                <div className="border-t-2 border-b-2 border-dashed border-[#1677A8]/30 py-12 relative flex items-center justify-around">
                  <span className="absolute left-2 top-2 text-[9px] font-mono text-[#1677A8]">MAAS APPROACH CORRIDOR (DEPTH 19.5M)</span>
                  
                  {/* Vessel Marker 1: MV Atlantic Star */}
                  <div 
                    onClick={() => setCurrentTab('vessels')}
                    className="p-3 rounded-xl bg-[#0D202D] border-2 border-[#54D68C] shadow-lg cursor-pointer hover:scale-110 transition-transform animate-pulse"
                  >
                    <div className="flex items-center gap-1.5 text-xs font-bold text-white">
                      <Ship className="w-4 h-4 text-[#54D68C]" />
                      <span>MV Atlantic Star</span>
                    </div>
                    <span className="text-[10px] font-mono text-[#54D68C] block">18.4 kts • ETA 14:35</span>
                  </div>

                  {/* Vessel Marker 2: CMA CGM JACQUES SAADE */}
                  <div 
                    onClick={() => setCurrentTab('vessels')}
                    className="p-2.5 rounded-xl bg-[#0D202D] border border-[#38BDF8] shadow-md cursor-pointer hover:scale-105 transition-transform"
                  >
                    <div className="flex items-center gap-1 text-[11px] font-bold text-white">
                      <Ship className="w-3.5 h-3.5 text-[#38BDF8]" />
                      <span>CMA CGM JACQUES SAADÉ</span>
                    </div>
                    <span className="text-[9px] font-mono text-[#38BDF8] block">Moored @ Quay M2-01</span>
                  </div>

                  {/* Vessel Marker 3: EVER GIVEN */}
                  <div 
                    onClick={() => setCurrentTab('vessels')}
                    className="p-2.5 rounded-xl bg-[#0D202D] border border-amber-400/60 shadow-md cursor-pointer hover:scale-105 transition-transform"
                  >
                    <div className="flex items-center gap-1 text-[11px] font-bold text-white">
                      <Ship className="w-3.5 h-3.5 text-amber-400" />
                      <span>EVER GIVEN</span>
                    </div>
                    <span className="text-[9px] font-mono text-amber-300 block">At Outer Anchorage</span>
                  </div>

                </div>

              </div>

              {/* Map Footer Bar */}
              <div className="flex flex-wrap items-center justify-between text-[11px] font-mono text-[#A8B3BA] pt-2 border-t border-[#1677A8]/30">
                <span className="flex items-center gap-1.5">
                  <span className="w-2 h-2 rounded-full bg-[#54D68C]" />
                  <span>3 Navigational Buoys Calibrated (Buoy Alpha, Bravo, Charlie)</span>
                </span>
                <button
                  onClick={() => setCurrentTab('vessels')}
                  className="text-[#38BDF8] hover:underline flex items-center gap-1 font-bold"
                >
                  <span>Launch Full Screen Interactive Radar</span>
                  <ArrowRight className="w-3 h-3" />
                </button>
              </div>

            </div>

            {/* Sidebar: Alerts & Live Analytics (4 cols) */}
            <div className="lg:col-span-4 space-y-4">
              
              {/* Live Alerts Box */}
              <div className="p-4 rounded-2xl bg-[#0D202D] border border-[#1677A8]/40 space-y-3">
                <div className="flex items-center justify-between border-b border-[#1677A8]/30 pb-2">
                  <div className="flex items-center gap-2">
                    <Bell className="w-4 h-4 text-amber-400" />
                    <span className="text-xs font-mono font-bold text-white">OPERATIONAL ALERTS</span>
                  </div>
                  <span className="text-[10px] font-mono px-1.5 py-0.2 rounded bg-amber-400/20 text-amber-300">
                    3 ACTIVE
                  </span>
                </div>

                <div className="space-y-2 text-xs font-mono">
                  <div className="p-2.5 rounded-lg bg-[#07141F] border border-amber-400/40 space-y-1">
                    <div className="flex items-center justify-between text-amber-300 font-bold text-[11px]">
                      <span>TIDAL DRAUGHT ADVISORY</span>
                      <span className="text-[9px] text-[#A8B3BA]">14:20 UTC</span>
                    </div>
                    <p className="text-[11px] text-slate-300 font-sans leading-tight">
                      High tide window approaching peak (+2.4m). Maximum draught clearance authorized for ULCVs.
                    </p>
                  </div>

                  <div className="p-2.5 rounded-lg bg-[#07141F] border border-[#54D68C]/40 space-y-1">
                    <div className="flex items-center justify-between text-[#54D68C] font-bold text-[11px]">
                      <span>PILOT ON BOARD CONFIRMED</span>
                      <span className="text-[9px] text-[#A8B3BA]">14:15 UTC</span>
                    </div>
                    <p className="text-[11px] text-slate-300 font-sans leading-tight">
                      Capt. Vance boarded MV Atlantic Star. Tug assistance standing by at Station Charlie.
                    </p>
                  </div>
                </div>

                <button
                  onClick={() => setCurrentTab('alerts')}
                  className="w-full py-2 rounded-lg bg-[#07141F] hover:bg-[#1677A8]/30 border border-[#1677A8]/40 text-[#38BDF8] text-xs font-mono flex items-center justify-center gap-1.5 transition-colors"
                >
                  <span>View All 14 Incident Logs</span>
                  <ChevronRight className="w-3.5 h-3.5" />
                </button>
              </div>

              {/* Live Analytics Mini Gauge */}
              <div className="p-4 rounded-2xl bg-[#0D202D] border border-[#1677A8]/40 space-y-3">
                <div className="flex items-center justify-between border-b border-[#1677A8]/30 pb-2">
                  <div className="flex items-center gap-2">
                    <BarChart3 className="w-4 h-4 text-[#54D68C]" />
                    <span className="text-xs font-mono font-bold text-white">LIVE THROUGHPUT</span>
                  </div>
                  <span className="text-[10px] font-mono text-[#54D68C]">HOURLY METRICS</span>
                </div>

                <div className="space-y-2 text-xs font-mono">
                  <div className="flex justify-between text-[#A8B3BA]">
                    <span>Crane Moves / Hour:</span>
                    <span className="text-white font-bold">38.4 GMPH</span>
                  </div>
                  <div className="flex justify-between text-[#A8B3BA]">
                    <span>Drayage Gate Speed:</span>
                    <span className="text-[#54D68C] font-bold">18 Mins</span>
                  </div>
                  <div className="flex justify-between text-[#A8B3BA]">
                    <span>Demurrage Exposure:</span>
                    <span className="text-[#38BDF8] font-bold">$0.00 (Protected)</span>
                  </div>
                </div>
              </div>

            </div>

          </div>

        </div>

      </section>


      {/* =========================================================================
          5. SECTION: REAL-TIME VESSEL VISIBILITY
          - Show:
            * MV Atlantic Star
            * Approaching Port
            * ETA 14:35
            * 18.4 knots
            * 1,248 TEU
          ========================================================================= */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
        
        <div className="text-center space-y-3 max-w-3xl mx-auto">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#0D202D] border border-[#54D68C]/40 text-xs font-mono text-[#54D68C]">
            <Ship className="w-3.5 h-3.5" />
            <span>LIVE AIS TARGET DOSSIER</span>
          </div>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-black font-heading text-white tracking-tight">
            REAL-TIME VESSEL VISIBILITY
          </h2>
          <p className="text-base text-[#A8B3BA]">
            Inspect live approaching tonnage with sub-second satellite telemetry, speed advisories, and direct berth handshakes.
          </p>
        </div>

        {/* MV Atlantic Star Featured Spotlight Card */}
        <div className="p-8 sm:p-12 rounded-3xl bg-gradient-to-br from-[#0D202D] via-[#0E2536] to-[#07141F] border-2 border-[#54D68C] shadow-2xl space-y-8">
          
          {/* Header Row */}
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-6 border-b border-[#1677A8]/30 pb-6">
            <div className="flex items-center gap-4">
              <div className="w-16 h-16 rounded-2xl bg-[#07141F] border-2 border-[#54D68C] flex items-center justify-center text-[#54D68C] shadow-lg">
                <Ship className="w-8 h-8" />
              </div>
              <div>
                <div className="flex items-center gap-3">
                  <h3 className="text-3xl font-black font-heading text-white">MV Atlantic Star</h3>
                  <span className="px-3 py-1 rounded-full bg-[#54D68C]/20 border border-[#54D68C] text-[#54D68C] text-xs font-mono font-bold animate-pulse">
                    Approaching Port
                  </span>
                </div>
                <span className="text-xs font-mono text-[#A8B3BA] mt-1 block">
                  IMO 9781204 • MMSI 211849000 • Call Sign WDB4812 • Flag: Liberia (LR)
                </span>
              </div>
            </div>

            <div className="flex items-center gap-3">
              <button
                onClick={() => setCurrentTab('vessels')}
                className="px-6 py-3 rounded-xl bg-[#54D68C] hover:bg-[#48be7c] text-black font-heading font-bold text-xs flex items-center gap-2 transition-all cursor-pointer shadow-lg shadow-[#54D68C]/20"
              >
                <span>Track on Live Radar</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          </div>

          {/* Core Telemetry Grid (Exact Requirements Displayed) */}
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
            
            <div className="p-4 rounded-xl bg-[#07141F] border border-[#1677A8]/40 space-y-1">
              <span className="text-[10px] font-mono text-[#A8B3BA] uppercase block">CURRENT STATUS</span>
              <span className="text-xl font-bold font-mono text-[#54D68C] block">Approaching Port</span>
              <span className="text-[10px] text-[#A8B3BA]">Sector Maas North</span>
            </div>

            <div className="p-4 rounded-xl bg-[#07141F] border border-[#1677A8]/40 space-y-1">
              <span className="text-[10px] font-mono text-[#A8B3BA] uppercase block">ESTIMATED ARRIVAL (ETA)</span>
              <span className="text-xl font-bold font-mono text-white block">14:35 UTC</span>
              <span className="text-[10px] text-[#54D68C]">On-Time JIT Window</span>
            </div>

            <div className="p-4 rounded-xl bg-[#07141F] border border-[#1677A8]/40 space-y-1">
              <span className="text-[10px] font-mono text-[#A8B3BA] uppercase block">CURRENT SPEED</span>
              <span className="text-xl font-bold font-mono text-[#38BDF8] block">18.4 knots</span>
              <span className="text-[10px] text-[#A8B3BA]">Heading 068° ENE</span>
            </div>

            <div className="p-4 rounded-xl bg-[#07141F] border border-[#1677A8]/40 space-y-1">
              <span className="text-[10px] font-mono text-[#A8B3BA] uppercase block">CARGO ON BOARD</span>
              <span className="text-xl font-bold font-mono text-amber-300 block">1,248 TEU</span>
              <span className="text-[10px] text-[#A8B3BA]">82 Reefers • 14 IMO Units</span>
            </div>

          </div>

          {/* Deep Vessel Operational Manifest & JIT Advisory */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-xs font-mono">
            
            <div className="p-4 rounded-xl bg-[#07141F] border border-[#1677A8]/30 space-y-2">
              <span className="text-[#38BDF8] font-bold block">BERTH & CRANE ASSIGNMENT</span>
              <div className="flex justify-between text-[#A8B3BA]">
                <span>Target Quay:</span>
                <span className="text-white font-bold">Maasvlakte Deep Quay 02</span>
              </div>
              <div className="flex justify-between text-[#A8B3BA]">
                <span>STS Gangs:</span>
                <span className="text-white font-bold">3 Cranes (STS-03, 04, 05)</span>
              </div>
              <div className="flex justify-between text-[#A8B3BA]">
                <span>Tidal Window:</span>
                <span className="text-[#54D68C] font-bold">+2.4m Safe Water</span>
              </div>
            </div>

            <div className="p-4 rounded-xl bg-[#07141F] border border-[#1677A8]/30 space-y-2">
              <span className="text-[#54D68C] font-bold block">PILOT & TUG TELEMETRY</span>
              <div className="flex justify-between text-[#A8B3BA]">
                <span>Pilot Status:</span>
                <span className="text-[#54D68C] font-bold">On Board (Capt. Vance)</span>
              </div>
              <div className="flex justify-between text-[#A8B3BA]">
                <span>Tug Escort:</span>
                <span className="text-white font-bold">2 Tugs (Fairplay-30, VB Rotterdam)</span>
              </div>
              <div className="flex justify-between text-[#A8B3BA]">
                <span>Bollard Pull:</span>
                <span className="text-white font-bold">85 Tonnes Ready</span>
              </div>
            </div>

            <div className="p-4 rounded-xl bg-[#07141F] border border-[#1677A8]/30 space-y-2">
              <span className="text-amber-300 font-bold block">VESSEL PARTICULARS</span>
              <div className="flex justify-between text-[#A8B3BA]">
                <span>Length / Beam:</span>
                <span className="text-white font-bold">294.0m / 32.2m</span>
              </div>
              <div className="flex justify-between text-[#A8B3BA]">
                <span>Current Draught:</span>
                <span className="text-white font-bold">11.8m (Max 13.5m)</span>
              </div>
              <div className="flex justify-between text-[#A8B3BA]">
                <span>Cold Ironing:</span>
                <span className="text-[#54D68C] font-bold">Ready for Shore Power</span>
              </div>
            </div>

          </div>

        </div>

      </section>


      {/* =========================================================================
          6. SECTION: FOLLOW EVERY CONTAINER.
          - Show a shipment tracking timeline.
          ========================================================================= */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
        
        <div className="text-center space-y-3 max-w-3xl mx-auto">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#0D202D] border border-[#38BDF8]/40 text-xs font-mono text-[#38BDF8]">
            <Boxes className="w-3.5 h-3.5" />
            <span>END-TO-END INTERMODAL CONTAINER TRACEABILITY</span>
          </div>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-black font-heading text-white tracking-tight">
            FOLLOW EVERY CONTAINER.
          </h2>
          <p className="text-base text-[#A8B3BA]">
            Real-time tracking timeline from factory booking to ship stowage, automated yard handling, and intermodal rail departure.
          </p>
        </div>

        {/* Container Search & Interactive Timeline Hub */}
        <div className="p-8 sm:p-12 rounded-3xl bg-[#07141F] border-2 border-[#1677A8]/60 shadow-2xl space-y-8">
          
          {/* Search Header Bar */}
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-[#1677A8]/30 pb-6">
            <div className="space-y-1">
              <span className="text-xs font-mono text-[#54D68C] font-bold block">
                INTERACTIVE SHIPMENT INSPECTOR
              </span>
              <div className="flex items-center gap-3">
                <h3 className="text-2xl font-bold font-heading text-white">{currentShipment.containerId}</h3>
                <span className="px-2.5 py-0.5 rounded bg-[#38BDF8]/20 border border-[#38BDF8]/40 text-[#38BDF8] text-xs font-mono">
                  {currentShipment.isoCode}
                </span>
              </div>
            </div>

            {/* Container Selector Pills */}
            <div className="flex items-center gap-2">
              <button
                onClick={() => setSearchedContainerId('MSCU-7829104')}
                className={`px-3 py-1.5 rounded-lg text-xs font-mono transition-all ${
                  searchedContainerId === 'MSCU-7829104'
                    ? 'bg-[#54D68C] text-black font-bold'
                    : 'bg-[#0D202D] text-[#A8B3BA] hover:text-white border border-[#1677A8]/30'
                }`}
              >
                MSCU-7829104 (Reefer)
              </button>
              <button
                onClick={() => setSearchedContainerId('CMAU-9102834')}
                className={`px-3 py-1.5 rounded-lg text-xs font-mono transition-all ${
                  searchedContainerId === 'CMAU-9102834'
                    ? 'bg-[#54D68C] text-black font-bold'
                    : 'bg-[#0D202D] text-[#A8B3BA] hover:text-white border border-[#1677A8]/30'
                }`}
              >
                CMAU-9102834 (Dry Box)
              </button>
            </div>
          </div>

          {/* Container Metadata Strip */}
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 text-xs font-mono">
            <div className="p-3.5 rounded-xl bg-[#0D202D] border border-[#1677A8]/30">
              <span className="text-[#A8B3BA] text-[10px] block">TYPE / COMMODITY</span>
              <span className="text-white font-bold block truncate">{currentShipment.type}</span>
              <span className="text-[#38BDF8] text-[10px] block mt-0.5">{currentShipment.carrier}</span>
            </div>
            <div className="p-3.5 rounded-xl bg-[#0D202D] border border-[#1677A8]/30">
              <span className="text-[#A8B3BA] text-[10px] block">REEFER TELEMETRY</span>
              <span className="text-[#54D68C] font-bold block">{currentShipment.temperature}</span>
              <span className="text-[#A8B3BA] text-[10px] block mt-0.5">{currentShipment.humidity}</span>
            </div>
            <div className="p-3.5 rounded-xl bg-[#0D202D] border border-[#1677A8]/30">
              <span className="text-[#A8B3BA] text-[10px] block">CUSTOMS & VGM</span>
              <span className="text-white font-bold block">{currentShipment.weightKg.split('(')[0]}</span>
              <span className="text-[#54D68C] text-[10px] block mt-0.5">{currentShipment.customsStatus.split('(')[0]}</span>
            </div>
            <div className="p-3.5 rounded-xl bg-[#0D202D] border border-[#1677A8]/30">
              <span className="text-[#A8B3BA] text-[10px] block">ONBOARD VESSEL</span>
              <span className="text-[#38BDF8] font-bold block">{currentShipment.vessel}</span>
              <span className="text-amber-300 text-[10px] block mt-0.5">{currentShipment.dwellRemaining}</span>
            </div>
          </div>

          {/* Step-by-Step Shipment Timeline */}
          <div className="space-y-6 pt-4">
            <h4 className="text-xs font-mono font-bold uppercase tracking-wider text-[#A8B3BA]">
              LIFECYCLE MILESTONE VERIFICATION TIMELINE
            </h4>

            <div className="relative border-l-2 border-[#1677A8]/40 ml-4 sm:ml-6 pl-6 sm:pl-8 space-y-8">
              {currentShipment.steps.map((step, idx) => {
                const isDone = step.status === 'completed';
                const isCurrent = step.status === 'in-progress';
                return (
                  <div key={idx} className="relative group">
                    
                    {/* Timeline Node Dot */}
                    <div className={`absolute -left-[35px] sm:-left-[43px] top-1 w-6 h-6 rounded-full flex items-center justify-center ${
                      isDone
                        ? 'bg-[#54D68C] text-black shadow-md shadow-[#54D68C]/30'
                        : isCurrent
                        ? 'bg-[#38BDF8] text-black ring-4 ring-[#38BDF8]/20 animate-pulse'
                        : 'bg-[#0D202D] border-2 border-[#1677A8] text-[#A8B3BA]'
                    }`}>
                      {isDone ? (
                        <Check className="w-3.5 h-3.5 stroke-[3]" />
                      ) : isCurrent ? (
                        <Radio className="w-3.5 h-3.5" />
                      ) : (
                        <span className="text-[10px] font-mono font-bold">{idx + 1}</span>
                      )}
                    </div>

                    {/* Timeline Step Content Card */}
                    <div className={`p-4 rounded-xl border transition-all ${
                      isCurrent
                        ? 'bg-[#0D202D] border-[#38BDF8] shadow-lg'
                        : isDone
                        ? 'bg-[#0D202D]/60 border-[#1677A8]/40'
                        : 'bg-[#0A1B28]/30 border-[#1677A8]/20 opacity-60'
                    }`}>
                      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-1 mb-1">
                        <span className={`font-bold text-sm ${isCurrent ? 'text-[#38BDF8]' : isDone ? 'text-white' : 'text-[#A8B3BA]'}`}>
                          {step.title}
                        </span>
                        <span className="text-[11px] font-mono text-[#A8B3BA]">{step.timestamp}</span>
                      </div>
                      <div className="flex items-center gap-2 text-xs font-mono text-[#54D68C] mb-1">
                        <span>{step.location}</span>
                      </div>
                      <p className="text-xs text-[#A8B3BA] leading-relaxed">
                        {step.details}
                      </p>
                    </div>

                  </div>
                );
              })}
            </div>
          </div>

        </div>

      </section>


      {/* =========================================================================
          7. SECTION: BUILT FOR COMPLEX MARITIME OPERATIONS.
          - Show:
            * Port Operators
            * Shipping Companies
            * Logistics Providers
            * Marine Technology Companies
          ========================================================================= */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
        
        <div className="text-center space-y-3 max-w-3xl mx-auto">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#0D202D] border border-[#1677A8]/40 text-xs font-mono text-[#54D68C]">
            <Building2 className="w-3.5 h-3.5" />
            <span>STAKEHOLDER ARCHITECTURE</span>
          </div>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-black font-heading text-white tracking-tight">
            BUILT FOR COMPLEX MARITIME OPERATIONS.
          </h2>
          <p className="text-base text-[#A8B3BA]">
            Designed to meet the stringent security, latency, and operational coordination demands of every maritime stakeholder.
          </p>
        </div>

        {/* 4 Deep Stakeholder Operational Blocks */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          
          {/* 1. Port Operators */}
          <div className="p-8 rounded-2xl bg-[#0D202D] border-2 border-[#1677A8]/50 hover:border-[#54D68C] transition-all space-y-6 flex flex-col justify-between group">
            <div className="space-y-4">
              <div className="w-12 h-12 rounded-xl bg-[#07141F] border border-[#1677A8]/40 flex items-center justify-center text-[#54D68C] group-hover:scale-110 transition-transform">
                <Anchor className="w-6 h-6" />
              </div>
              <div className="space-y-1">
                <span className="text-[10px] font-mono text-[#54D68C] font-bold block uppercase tracking-wider">
                  PORT AUTHORITIES & TERMINAL OPERATORS
                </span>
                <h3 className="text-2xl font-bold font-heading text-white">
                  Port Operators
                </h3>
              </div>
              <p className="text-xs sm:text-sm text-[#A8B3BA] leading-relaxed">
                Maximize deepwater quay utilization, eradicate outer anchorage backlogs, and ensure tidal draught safety with algorithmic conflict-free berth optimization and crane gang scheduling.
              </p>

              <div className="space-y-2 text-xs text-slate-300 pt-2 border-t border-[#1677A8]/30">
                <div className="flex items-center gap-2">
                  <CheckCircle2 className="w-4 h-4 text-[#54D68C] shrink-0" />
                  <span>+14% Annual Berth Capacity Throughput</span>
                </div>
                <div className="flex items-center gap-2">
                  <CheckCircle2 className="w-4 h-4 text-[#54D68C] shrink-0" />
                  <span>Zero Under-Keel Tidal Collision Risks</span>
                </div>
                <div className="flex items-center gap-2">
                  <CheckCircle2 className="w-4 h-4 text-[#54D68C] shrink-0" />
                  <span>Shore-Power Cold Ironing Electrification Sync</span>
                </div>
              </div>
            </div>

            <button
              onClick={() => setCurrentTab('berths')}
              className="pt-4 border-t border-[#1677A8]/30 flex items-center justify-between text-xs font-mono text-[#54D68C] hover:underline"
            >
              <span>Explore Port Operator Solutions</span>
              <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
            </button>
          </div>

          {/* 2. Shipping Companies */}
          <div className="p-8 rounded-2xl bg-[#0D202D] border-2 border-[#1677A8]/50 hover:border-[#38BDF8] transition-all space-y-6 flex flex-col justify-between group">
            <div className="space-y-4">
              <div className="w-12 h-12 rounded-xl bg-[#07141F] border border-[#1677A8]/40 flex items-center justify-center text-[#38BDF8] group-hover:scale-110 transition-transform">
                <Ship className="w-6 h-6" />
              </div>
              <div className="space-y-1">
                <span className="text-[10px] font-mono text-[#38BDF8] font-bold block uppercase tracking-wider">
                  OCEAN CARRIERS & FLEET MANAGERS
                </span>
                <h3 className="text-2xl font-bold font-heading text-white">
                  Shipping Companies
                </h3>
              </div>
              <p className="text-xs sm:text-sm text-[#A8B3BA] leading-relaxed">
                Execute Just-in-Time (JIT) arrival speeds to save bunker fuel, ensure 99.2% schedule reliability, and streamline electronic port clearance with automated IMO FAL 1-7 digital workflows.
              </p>

              <div className="space-y-2 text-xs text-slate-300 pt-2 border-t border-[#1677A8]/30">
                <div className="flex items-center gap-2">
                  <CheckCircle2 className="w-4 h-4 text-[#38BDF8] shrink-0" />
                  <span>~28 Tonnes Bunker Fuel Saved Per Port Call</span>
                </div>
                <div className="flex items-center gap-2">
                  <CheckCircle2 className="w-4 h-4 text-[#38BDF8] shrink-0" />
                  <span>38% Outer Anchorage Waiting Time Reduction</span>
                </div>
                <div className="flex items-center gap-2">
                  <CheckCircle2 className="w-4 h-4 text-[#38BDF8] shrink-0" />
                  <span>Sub-Second Live Satellite & Coastal AIS Radar</span>
                </div>
              </div>
            </div>

            <button
              onClick={() => setCurrentTab('vessels')}
              className="pt-4 border-t border-[#1677A8]/30 flex items-center justify-between text-xs font-mono text-[#38BDF8] hover:underline"
            >
              <span>Explore Fleet Manager Solutions</span>
              <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
            </button>
          </div>

          {/* 3. Logistics Providers */}
          <div className="p-8 rounded-2xl bg-[#0D202D] border-2 border-[#1677A8]/50 hover:border-amber-400 transition-all space-y-6 flex flex-col justify-between group">
            <div className="space-y-4">
              <div className="w-12 h-12 rounded-xl bg-[#07141F] border border-[#1677A8]/40 flex items-center justify-center text-amber-400 group-hover:scale-110 transition-transform">
                <Truck className="w-6 h-6" />
              </div>
              <div className="space-y-1">
                <span className="text-[10px] font-mono text-amber-400 font-bold block uppercase tracking-wider">
                  INTERMODAL RAIL, DRAYAGE & 3PL WAREHOUSING
                </span>
                <h3 className="text-2xl font-bold font-heading text-white">
                  Logistics Providers
                </h3>
              </div>
              <p className="text-xs sm:text-sm text-[#A8B3BA] leading-relaxed">
                Slash container yard dwell times, accelerate drayage truck turnarounds to under 18 minutes, and automate intermodal rail freight connections with fast-track optical OCR gates.
              </p>

              <div className="space-y-2 text-xs text-slate-300 pt-2 border-t border-[#1677A8]/30">
                <div className="flex items-center gap-2">
                  <CheckCircle2 className="w-4 h-4 text-amber-400] shrink-0" />
                  <span>3D Isometric Yard Block Stacking & Dwell Heatmaps</span>
                </div>
                <div className="flex items-center gap-2">
                  <CheckCircle2 className="w-4 h-4 text-amber-400 shrink-0" />
                  <span>Continuous 24/7 Cold-Chain Reefer IoT Protection</span>
                </div>
                <div className="flex items-center gap-2">
                  <CheckCircle2 className="w-4 h-4 text-amber-400 shrink-0" />
                  <span>Zero Demurrage Exposure Dispute Protection</span>
                </div>
              </div>
            </div>

            <button
              onClick={() => setCurrentTab('yard')}
              className="pt-4 border-t border-[#1677A8]/30 flex items-center justify-between text-xs font-mono text-amber-400 hover:underline"
            >
              <span>Explore Logistics Solutions</span>
              <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
            </button>
          </div>

          {/* 4. Marine Technology Companies */}
          <div className="p-8 rounded-2xl bg-[#0D202D] border-2 border-[#1677A8]/50 hover:border-[#54D68C] transition-all space-y-6 flex flex-col justify-between group">
            <div className="space-y-4">
              <div className="w-12 h-12 rounded-xl bg-[#07141F] border border-[#1677A8]/40 flex items-center justify-center text-[#54D68C] group-hover:scale-110 transition-transform">
                <Zap className="w-6 h-6" />
              </div>
              <div className="space-y-1">
                <span className="text-[10px] font-mono text-[#54D68C] font-bold block uppercase tracking-wider">
                  OEM SENSORS, TOS VENDORS & INTEGRATORS
                </span>
                <h3 className="text-2xl font-bold font-heading text-white">
                  Marine Technology Companies
                </h3>
              </div>
              <p className="text-xs sm:text-sm text-[#A8B3BA] leading-relaxed">
                Connect your hardware sensors, bathymetric buoys, weather stations, and TOS platforms directly to PORTFLOW's open NMEA 0183/2000 data bus and real-time REST/WebSocket APIs.
              </p>

              <div className="space-y-2 text-xs text-slate-300 pt-2 border-t border-[#1677A8]/30">
                <div className="flex items-center gap-2">
                  <CheckCircle2 className="w-4 h-4 text-[#54D68C] shrink-0" />
                  <span>Open NMEA 0183 / 2000 Telemetry Bus</span>
                </div>
                <div className="flex items-center gap-2">
                  <CheckCircle2 className="w-4 h-4 text-[#54D68C] shrink-0" />
                  <span>EDIFACT / BAPLIE Legacy TOS Integration Bridges</span>
                </div>
                <div className="flex items-center gap-2">
                  <CheckCircle2 className="w-4 h-4 text-[#54D68C] shrink-0" />
                  <span>Sub-50ms Reactive Event Streaming Engine</span>
                </div>
              </div>
            </div>

            <button
              onClick={() => setCurrentTab('architecture')}
              className="pt-4 border-t border-[#1677A8]/30 flex items-center justify-between text-xs font-mono text-[#54D68C] hover:underline"
            >
              <span>Inspect Technical Architecture</span>
              <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
            </button>
          </div>

        </div>

      </section>


      {/* =========================================================================
          8. FINAL CTA SECTION
          - Headline: READY TO CONNECT YOUR PORT OPERATIONS?
          - Button: Request a Demo
          ========================================================================= */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="p-8 sm:p-14 rounded-3xl bg-gradient-to-br from-[#0D202D] via-[#0E2536] to-[#07141F] border-2 border-[#54D68C] shadow-2xl text-center space-y-8 relative overflow-hidden">
          
          <div className="absolute top-0 right-0 p-8 opacity-5 pointer-events-none">
            <Anchor className="w-64 h-64 text-[#54D68C]" />
          </div>

          <div className="relative z-10 max-w-3xl mx-auto space-y-4">
            <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-[#07141F] border border-[#54D68C]/40 text-xs font-mono text-[#54D68C]">
              <Sparkles className="w-3.5 h-3.5" />
              <span>ENTERPRISE MARITIME TRANSFORMATION</span>
            </div>

            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-black font-heading text-white tracking-tight leading-tight">
              READY TO CONNECT YOUR PORT OPERATIONS?
            </h2>

            <p className="text-base sm:text-lg text-[#A8B3BA] leading-relaxed max-w-2xl mx-auto">
              Join leading global port authorities, ocean carrier alliances, and terminal operators transforming maritime logistics with PORTFLOW's unified digital operating system.
            </p>

            <div className="flex flex-wrap items-center justify-center gap-4 pt-4">
              <button
                onClick={onRequestDemo}
                className="px-8 py-4 rounded-xl bg-[#54D68C] hover:bg-[#48be7c] text-black font-heading font-bold text-base flex items-center gap-2 shadow-xl shadow-[#54D68C]/20 hover:shadow-2xl hover:shadow-[#54D68C]/30 hover:-translate-y-0.5 transition-all cursor-pointer"
              >
                <Send className="w-4 h-4" />
                <span>Request a Demo</span>
              </button>

              <button
                onClick={onOpenConsole}
                className="px-8 py-4 rounded-xl bg-[#07141F] hover:bg-[#1677A8]/30 border border-[#1677A8]/60 text-white font-heading font-semibold text-base flex items-center gap-2 transition-all cursor-pointer"
              >
                <Terminal className="w-4 h-4 text-[#38BDF8]" />
                <span>Open Live VTS Console</span>
              </button>
            </div>

            {/* Enterprise Guarantees */}
            <div className="flex flex-wrap items-center justify-center gap-6 pt-6 text-xs font-mono text-[#A8B3BA] border-t border-[#1677A8]/30">
              <span className="flex items-center gap-1.5">
                <ShieldCheck className="w-4 h-4 text-[#54D68C]" />
                <span>ISO 27001 & SOC 2 Certified</span>
              </span>
              <span>•</span>
              <span className="flex items-center gap-1.5">
                <Zap className="w-4 h-4 text-[#38BDF8]" />
                <span>Sub-50ms Telemetry Pipeline</span>
              </span>
              <span>•</span>
              <span className="flex items-center gap-1.5">
                <Globe className="w-4 h-4 text-amber-300" />
                <span>24/7 Global Port NOC SLA</span>
              </span>
            </div>

          </div>

        </div>
      </section>

    </div>
  );
};
