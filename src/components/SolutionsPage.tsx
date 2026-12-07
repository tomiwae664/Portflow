import React, { useState } from 'react';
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
  FileText
} from 'lucide-react';
import { ViewTab, Vessel, PortFacility } from '../types';

interface SolutionsPageProps {
  setCurrentTab: (tab: ViewTab) => void;
  selectedPort?: PortFacility;
  vessels?: Vessel[];
  onOpenConsole?: () => void;
  onRequestDemo?: () => void;
}

export const SolutionsPage: React.FC<SolutionsPageProps> = ({
  setCurrentTab,
  selectedPort,
  vessels = [],
  onOpenConsole,
  onRequestDemo,
}) => {
  const [activeSolutionTab, setActiveSolutionTab] = useState<'all' | 'vessels' | 'cargo' | 'port' | 'analytics'>('all');
  
  // Section 01 Interactive State (Vessel Operations)
  const [selectedVesselIndex, setSelectedVesselIndex] = useState<number>(0);
  const [vesselViewMode, setVesselViewMode] = useState<'radar' | 'schedule' | 'telemetry'>('radar');

  // Section 02 Interactive State (Cargo & Container)
  const [selectedContainerId, setSelectedContainerId] = useState<string>('MSKU-982410-2');
  const [cargoFilter, setCargoFilter] = useState<'all' | 'reefer' | 'hazmat' | 'customs'>('all');

  // Section 03 Interactive State (Port Operations)
  const [selectedQuay, setSelectedQuay] = useState<string>('Quay 03');
  const [activeShift, setActiveShift] = useState<'Day 01' | 'Night 02'>('Day 01');

  // Section 04 Interactive State (Analytics)
  const [analyticsTimeframe, setAnalyticsTimeframe] = useState<'24h' | '7d' | '30d' | 'ytd'>('7d');
  const [analyticsMetric, setAnalyticsMetric] = useState<'throughput' | 'turnaround' | 'emissions' | 'demurrage'>('throughput');
  const [exportPrepared, setExportPrepared] = useState<boolean>(false);

  const handleExportExecutiveReport = () => {
    const summaryContent = [
      'PORTFLOW EXECUTIVE MARITIME INTELLIGENCE SUMMARY',
      `Port Complex: ${selectedPort?.name || 'Port of Rotterdam'} (${selectedPort?.code || 'NLRTM'})`,
      `Generated: ${new Date().toUTCString()}`,
      '',
      'KEY VERIFIED METRICS:',
      '- Demurrage Elimination: $2.42M Saved',
      '- Crane Move Productivity: +16.5% GMPH',
      '- Fuel & Bunker Reductions: -18.2% Metric Tons',
      '- Compliance: IMO FAL & MARPOL Compliant',
    ].join('\n');

    const blob = new Blob([summaryContent], { type: 'text/plain;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = `portflow-executive-summary-${(selectedPort?.code || 'NLRTM').toLowerCase()}.txt`;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(url);

    setExportPrepared(true);
    setTimeout(() => setExportPrepared(false), 3000);
  };

  const sampleVessels = vessels.length > 0 ? vessels : [
    {
      id: 'VES-01',
      name: 'CMA CGM JACQUES SAADÉ',
      imo: 'IMO 9839179',
      mmsi: '228386600',
      callSign: 'FMRY',
      flag: 'France',
      flagCode: 'FR',
      type: 'Ultra Large Container (ULCV)' as const,
      length: 400,
      beam: 61,
      draft: 15.8,
      maxDraft: 16.0,
      capacityTeu: 23112,
      currentTeu: 21840,
      speedKnots: 16.4,
      heading: 268,
      status: 'Underway' as const,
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
      type: 'Ultra Large Container (ULCV)' as const,
      length: 399,
      beam: 58,
      draft: 14.5,
      maxDraft: 16.0,
      capacityTeu: 20124,
      currentTeu: 19450,
      speedKnots: 12.1,
      heading: 275,
      status: 'Pilot Assigned' as const,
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
      type: 'Ultra Large Container (ULCV)' as const,
      length: 400,
      beam: 61,
      draft: 16.2,
      maxDraft: 16.5,
      capacityTeu: 23656,
      currentTeu: 22910,
      speedKnots: 0.0,
      heading: 90,
      status: 'Moored' as const,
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
      type: 'Ultra Large Container (ULCV)' as const,
      length: 399,
      beam: 59,
      draft: 14.8,
      maxDraft: 16.0,
      capacityTeu: 18270,
      currentTeu: 17800,
      speedKnots: 14.2,
      heading: 260,
      status: 'Underway' as const,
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

  const currentVessel = sampleVessels[selectedVesselIndex] || sampleVessels[0];

  const containersData = [
    {
      id: 'MSKU-982410-2',
      iso: '45R1 (40ft High Cube Reefer)',
      carrier: 'Maersk Line',
      status: 'Customs Cleared / Gate Ready',
      temp: '-21.4°C (Target: -22.0°C)',
      tempStatus: 'Normal',
      seal: 'EU-SEC-991824',
      vgm: '28,450 kg',
      contents: 'Pharmaceutical Vaccines & Biologics',
      location: 'Yard Block B-04 / Bay 12 / Row 03 / Tier 2',
      dischargedAt: 'Berth 03 (STS Crane #02) @ 06:14 UTC',
      dwellHours: 14.2,
      urgency: 'High Value / Dwell Cap: 48h',
      milestones: [
        { label: 'Manifest Pre-Lodged (EDI 310)', done: true, time: '24 Aug 02:00 UTC' },
        { label: 'Vessel Berthed & Unlashed', done: true, time: '24 Aug 05:40 UTC' },
        { label: 'STS Crane Gantry Discharge', done: true, time: '24 Aug 06:14 UTC' },
        { label: 'Yard In-Gantry & Reefer Plugged', done: true, time: '24 Aug 06:38 UTC' },
        { label: 'Automated Customs & IMDG Greenlight', done: true, time: '24 Aug 09:15 UTC' },
        { label: 'Intermodal Rail Drayage Dispatch', done: false, time: 'Scheduled 16:00 UTC' },
      ],
      alerts: []
    },
    {
      id: 'CMAU-481902-8',
      iso: '42G1 (40ft General Dry)',
      carrier: 'CMA CGM',
      status: 'Yard Staged (Transshipment)',
      temp: 'Ambient',
      tempStatus: 'N/A',
      seal: 'CMA-SL-771829',
      vgm: '30,120 kg',
      contents: 'Lithium-Ion EV Battery Modules (Class 9)',
      location: 'Yard Block D-02 (Hazmat Pad) / Bay 08 / Tier 1',
      dischargedAt: 'Berth 01 (STS Crane #05) @ 08:30 UTC',
      dwellHours: 28.5,
      urgency: 'IMDG Segregation Class 9',
      milestones: [
        { label: 'IMDG Declaration Verified', done: true, time: '23 Aug 18:00 UTC' },
        { label: 'Fire Safety Isolation Plan Staged', done: true, time: '24 Aug 04:00 UTC' },
        { label: 'STS Crane Heavy Lift Discharge', done: true, time: '24 Aug 08:30 UTC' },
        { label: 'Fire-Resistant Bay Buffer Locked', done: true, time: '24 Aug 09:05 UTC' },
        { label: 'Feeder Vessel Feeder-04 Load Out', done: false, time: 'Scheduled Tomorrow' },
      ],
      alerts: ['Class 9 Thermal Sensor Telemetry Active']
    },
    {
      id: 'TCLU-591024-3',
      iso: '22G1 (20ft Standard)',
      carrier: 'MSC Mediterranean',
      status: 'Customs Physical Inspection Hold',
      temp: 'Ambient',
      tempStatus: 'N/A',
      seal: 'MSC-CHK-10294',
      vgm: '19,800 kg',
      contents: 'Specialty Optical Glassware',
      location: 'Yard Block C-01 (Inspection Canopy)',
      dischargedAt: 'Berth 02 (STS Crane #03) @ Yesterday',
      dwellHours: 38.0,
      urgency: 'Action Required (Customs Gate Scan)',
      milestones: [
        { label: 'Manifest Scanned', done: true, time: '23 Aug 10:00 UTC' },
        { label: 'Customs Risk Algorithm Flagged', done: true, time: '23 Aug 14:00 UTC' },
        { label: 'Diverted to X-Ray Mobile Scanner', done: true, time: '24 Aug 07:15 UTC' },
        { label: 'Physical Seal Release Sign-off', done: false, time: 'Pending Officer Approval' },
      ],
      alerts: ['Inspection Hold Flag: Dwell time approaching 48h tariff']
    }
  ];

  const currentContainer = containersData.find(c => c.id === selectedContainerId) || containersData[0];

  const solutionNavButtons = [
    { id: 'all', label: 'All Solutions (Overview)', icon: Layers },
    { id: 'vessels', label: '01. Vessel Operations', icon: Ship },
    { id: 'cargo', label: '02. Cargo & Container', icon: Boxes },
    { id: 'port', label: '03. Port Operations', icon: Grid3X3 },
    { id: 'analytics', label: '04. Analytics & Intelligence', icon: BarChart3 },
  ];

  return (
    <div className="space-y-16 pb-20 text-[#F4F6F3]">
      
      {/* ─────────────────────────────────────────────────────────────
          HERO SECTION
      ───────────────────────────────────────────────────────────── */}
      <section className="relative rounded-3xl overflow-hidden bg-gradient-to-b from-[#0D202D] via-[#07141F] to-[#050E16] border border-[#1677A8]/30 shadow-2xl p-6 sm:p-10 lg:p-14">
        
        {/* Radar Background Visual Grid */}
        <div className="absolute inset-0 bg-[radial-gradient(#1677A8_1px,transparent_1px)] [background-size:28px_28px] opacity-15 pointer-events-none" />
        <div className="absolute -top-32 -right-32 w-96 h-96 bg-[#1677A8]/20 rounded-full blur-3xl pointer-events-none" />
        <div className="absolute -bottom-32 -left-32 w-96 h-96 bg-[#54D68C]/15 rounded-full blur-3xl pointer-events-none" />

        <div className="relative z-10 max-w-5xl mx-auto space-y-8 text-center">
          
          {/* Eyebrow badge */}
          <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-[#1677A8]/20 border border-[#1677A8]/50 text-[#38BDF8] text-xs font-mono tracking-wider uppercase">
            <span className="w-2 h-2 rounded-full bg-[#54D68C] animate-pulse" />
            <span>UNIFIED MARITIME ECOSYSTEM • 4 ENTERPRISE HUBS</span>
          </div>

          {/* Main Hero Title */}
          <h1 className="text-3xl sm:text-5xl lg:text-6xl font-black font-heading tracking-tight text-white uppercase leading-[1.1]">
            CONNECTED SOLUTIONS FOR COMPLEX PORT OPERATIONS
          </h1>

          {/* Supporting text */}
          <p className="text-base sm:text-xl text-[#A8B3BA] max-w-3xl mx-auto leading-relaxed font-sans">
            PORTFLOW connects critical maritime workflows through one intelligent digital ecosystem.
          </p>

          {/* Solution Quick Selector Tabs */}
          <div className="pt-2 flex flex-wrap items-center justify-center gap-2 sm:gap-3">
            {solutionNavButtons.map((btn) => {
              const Icon = btn.icon;
              const isActive = activeSolutionTab === btn.id;
              return (
                <button
                  key={btn.id}
                  id={`solution-tab-${btn.id}`}
                  onClick={() => {
                    setActiveSolutionTab(btn.id as any);
                    if (btn.id !== 'all') {
                      const el = document.getElementById(`section-${btn.id}`);
                      if (el) el.scrollIntoView({ behavior: 'smooth' });
                    }
                  }}
                  className={`flex items-center gap-2 px-4 py-2.5 rounded-xl text-xs sm:text-sm font-semibold transition-all cursor-pointer ${
                    isActive
                      ? 'bg-[#1677A8] text-white shadow-lg border border-[#38BDF8]/50'
                      : 'bg-[#0D202D]/80 hover:bg-[#1677A8]/20 text-[#A8B3BA] hover:text-white border border-[#1677A8]/30'
                  }`}
                >
                  <Icon className={`w-4 h-4 ${isActive ? 'text-[#54D68C]' : 'text-[#38BDF8]'}`} />
                  <span>{btn.label}</span>
                </button>
              );
            })}
          </div>

          {/* Key Metrics Quick Ribbon */}
          <div className="pt-6 grid grid-cols-2 sm:grid-cols-4 gap-3 max-w-4xl mx-auto">
            <div className="p-3.5 rounded-xl bg-[#07141F]/80 border border-[#1677A8]/30 text-center">
              <div className="text-xl sm:text-2xl font-black font-mono text-[#54D68C]">+14.2%</div>
              <div className="text-[11px] text-[#A8B3BA] uppercase tracking-wider font-mono">Quay Throughput</div>
            </div>
            <div className="p-3.5 rounded-xl bg-[#07141F]/80 border border-[#1677A8]/30 text-center">
              <div className="text-xl sm:text-2xl font-black font-mono text-[#38BDF8]">-28%</div>
              <div className="text-[11px] text-[#A8B3BA] uppercase tracking-wider font-mono">Berth Idle Turnaround</div>
            </div>
            <div className="p-3.5 rounded-xl bg-[#07141F]/80 border border-[#1677A8]/30 text-center">
              <div className="text-xl sm:text-2xl font-black font-mono text-[#54D68C]">Sub-Second</div>
              <div className="text-[11px] text-[#A8B3BA] uppercase tracking-wider font-mono">AIS & IoT Telemetry</div>
            </div>
            <div className="p-3.5 rounded-xl bg-[#07141F]/80 border border-[#1677A8]/30 text-center">
              <div className="text-xl sm:text-2xl font-black font-mono text-[#38BDF8]">100% Zero-Loss</div>
              <div className="text-[11px] text-[#A8B3BA] uppercase tracking-wider font-mono">EDI & TOS Bridging</div>
            </div>
          </div>

          {/* Hero CTAs */}
          <div className="pt-4 flex flex-wrap items-center justify-center gap-4">
            {onRequestDemo && (
              <button
                id="solutions-hero-request-demo"
                onClick={onRequestDemo}
                className="px-6 py-3 rounded-xl bg-[#54D68C] hover:bg-[#48be7c] text-black font-bold font-heading text-sm shadow-xl hover:shadow-[#54D68C]/20 transition-all flex items-center gap-2 cursor-pointer active:scale-95"
              >
                <span>Request Enterprise Demo</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            )}

            {onOpenConsole && (
              <button
                id="solutions-hero-open-console"
                onClick={onOpenConsole}
                className="px-6 py-3 rounded-xl bg-[#0D202D] hover:bg-[#1677A8]/30 border border-[#1677A8]/60 text-white font-medium text-sm transition-all flex items-center gap-2 cursor-pointer active:scale-95"
              >
                <Radio className="w-4 h-4 text-[#54D68C]" />
                <span>Launch Live Terminal Console</span>
              </button>
            )}
          </div>

        </div>
      </section>

      {/* ─────────────────────────────────────────────────────────────
          01. VESSEL OPERATIONS
      ───────────────────────────────────────────────────────────── */}
      <section id="section-vessels" className="scroll-mt-24 space-y-8">
        
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 border-b border-[#1677A8]/30 pb-6">
          <div className="space-y-2">
            <div className="flex items-center gap-3">
              <span className="px-3 py-1 rounded-md bg-[#54D68C]/20 text-[#54D68C] border border-[#54D68C]/40 font-mono text-sm font-bold">
                01
              </span>
              <span className="text-xs font-mono font-bold tracking-widest text-[#38BDF8] uppercase">
                FAIRWAY NAVIGATION & VTS SYNCHRONIZATION
              </span>
            </div>
            <h2 className="text-2xl sm:text-4xl font-black font-heading text-white tracking-tight uppercase">
              VESSEL OPERATIONS
            </h2>
            <p className="text-sm text-[#A8B3BA] max-w-2xl leading-relaxed">
              Complete situational intelligence across vessel tracking, precision ETA calculation, route fairway monitoring, arrival/departure schedules, and live vessel status.
            </p>
          </div>

          <div className="flex items-center gap-2 shrink-0">
            <button
              onClick={() => setCurrentTab('vessels')}
              className="px-4 py-2 rounded-lg bg-[#0D202D] hover:bg-[#1677A8]/30 border border-[#1677A8]/40 text-[#54D68C] text-xs font-mono font-bold flex items-center gap-1.5 transition-all cursor-pointer"
            >
              <span>Launch Live Vessel Radar</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </button>
          </div>
        </div>

        {/* Large Product UI Visual for 01: Vessel Operations */}
        <div className="rounded-2xl bg-[#0D202D] border border-[#1677A8]/40 overflow-hidden shadow-2xl">
          
          {/* Visual Header Bar */}
          <div className="bg-[#07141F] px-4 py-3 border-b border-[#1677A8]/30 flex flex-wrap items-center justify-between gap-3">
            <div className="flex items-center gap-3">
              <div className="flex items-center gap-1.5">
                <span className="w-2.5 h-2.5 rounded-full bg-red-500/80 inline-block" />
                <span className="w-2.5 h-2.5 rounded-full bg-yellow-500/80 inline-block" />
                <span className="w-2.5 h-2.5 rounded-full bg-green-500/80 inline-block" />
              </div>
              <span className="text-xs font-mono text-[#A8B3BA] font-bold">
                PORTFLOW VTS MODULE // AIS RADAR & VESSEL LINEUP
              </span>
            </div>

            <div className="flex items-center gap-2">
              <span className="text-[11px] font-mono text-[#54D68C] bg-[#050E16] px-2.5 py-1 rounded border border-[#54D68C]/30 flex items-center gap-1.5">
                <span className="w-1.5 h-1.5 rounded-full bg-[#54D68C] animate-ping" />
                <span>ACTIVE RADAR FEED (24 VESSELS)</span>
              </span>

              {/* View mode toggle */}
              <div className="flex rounded-md bg-[#050E16] p-0.5 border border-[#1677A8]/30 text-xs">
                {(['radar', 'schedule', 'telemetry'] as const).map((m) => (
                  <button
                    key={m}
                    onClick={() => setVesselViewMode(m)}
                    className={`px-2.5 py-1 rounded text-[11px] font-mono capitalize transition-colors ${
                      vesselViewMode === m ? 'bg-[#1677A8] text-white' : 'text-[#A8B3BA] hover:text-white'
                    }`}
                  >
                    {m}
                  </button>
                ))}
              </div>
            </div>
          </div>

          {/* Interactive Vessel Selector Ribbon */}
          <div className="bg-[#091B26] p-3 border-b border-[#1677A8]/20 flex items-center gap-2 overflow-x-auto">
            <span className="text-[10px] uppercase font-mono text-[#A8B3BA] px-2 shrink-0">Focus Vessel:</span>
            {sampleVessels.map((v, idx) => (
              <button
                key={v.id}
                onClick={() => setSelectedVesselIndex(idx)}
                className={`px-3 py-1.5 rounded-lg text-xs font-mono flex items-center gap-2 shrink-0 transition-all cursor-pointer ${
                  selectedVesselIndex === idx
                    ? 'bg-[#1677A8] text-white border border-[#38BDF8]/60 shadow'
                    : 'bg-[#07141F] text-[#A8B3BA] hover:bg-[#1677A8]/20 border border-[#1677A8]/20'
                }`}
              >
                <Ship className="w-3.5 h-3.5 text-[#54D68C]" />
                <span className="font-bold">{v.name}</span>
                <span className={`text-[10px] px-1.5 py-0.2 rounded font-sans ${
                  v.status === 'Moored' ? 'bg-emerald-900/60 text-emerald-300' : 'bg-blue-900/60 text-blue-300'
                }`}>
                  {v.status}
                </span>
              </button>
            ))}
          </div>

          {/* Main Vessel Operations Dashboard UI */}
          <div className="p-4 sm:p-6 grid grid-cols-1 lg:grid-cols-12 gap-6">
            
            {/* Left: Large Radar & Fairway Progression Map (7 Cols) */}
            <div className="lg:col-span-7 space-y-4">
              <div className="relative h-80 sm:h-96 rounded-xl bg-[#050E16] border border-[#1677A8]/40 overflow-hidden flex flex-col justify-between p-4">
                
                {/* Radar Grid & Range Rings */}
                <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
                  <div className="w-48 h-48 sm:w-64 sm:h-64 rounded-full border border-[#1677A8]/20" />
                  <div className="w-72 h-72 sm:w-96 sm:h-96 rounded-full border border-[#1677A8]/15" />
                  <div className="w-full h-full rounded-full border border-[#1677A8]/10" />
                  <div className="absolute w-full h-[1px] bg-[#1677A8]/20" />
                  <div className="absolute h-full w-[1px] bg-[#1677A8]/20" />
                  {/* Radar Sweep Line */}
                  <div className="absolute w-1/2 h-0.5 bg-gradient-to-r from-transparent to-[#54D68C]/50 origin-left animate-spin [animation-duration:8s]" />
                </div>

                {/* Fairway Channel Outlines */}
                <div className="absolute inset-0 pointer-events-none">
                  {/* Approach Channel Boundary */}
                  <svg className="w-full h-full opacity-40">
                    <path d="M 40 50 Q 200 180 500 240 L 700 280" fill="none" stroke="#38BDF8" strokeWidth="2" strokeDasharray="4,4" />
                    <path d="M 40 100 Q 220 220 520 290 L 720 330" fill="none" stroke="#38BDF8" strokeWidth="2" strokeDasharray="4,4" />
                    {/* Deepwater Anchorage Zone */}
                    <rect x="30" y="200" width="120" height="70" rx="8" fill="#1677A8" fillOpacity="0.1" stroke="#1677A8" strokeWidth="1" />
                    <text x="40" y="220" fill="#38BDF8" fontSize="9" fontFamily="monospace">ANCHORAGE ALPHA</text>
                    {/* Quayside */}
                    <rect x="580" y="180" width="180" height="140" fill="#0D202D" stroke="#54D68C" strokeWidth="1.5" />
                    <text x="600" y="210" fill="#54D68C" fontSize="10" fontWeight="bold" fontFamily="monospace">EUROMAX QUAY</text>
                  </svg>
                </div>

                {/* Top Radar Legend Overlay */}
                <div className="relative z-10 flex items-center justify-between">
                  <div className="flex items-center gap-2 bg-[#07141F]/90 px-3 py-1.5 rounded-md border border-[#1677A8]/30">
                    <Compass className="w-4 h-4 text-[#38BDF8]" />
                    <span className="text-xs font-mono text-white font-bold">VTS APPROACH FAIRWAY: CLEAR</span>
                  </div>

                  <div className="text-right text-[10px] font-mono text-[#A8B3BA] bg-[#07141F]/80 px-2.5 py-1 rounded">
                    <div>UNDER-KEEL DRAFT BUFFER: <span className="text-[#54D68C] font-bold">+2.4m (Tide Max)</span></div>
                    <div>SURFACE SPEED LIMIT: <span className="text-[#38BDF8]">14.0 KTS</span></div>
                  </div>
                </div>

                {/* Vessel Target Markers on Radar */}
                <div className="relative z-10 inset-0 pointer-events-none my-auto">
                  {sampleVessels.map((v, idx) => {
                    const isSelected = selectedVesselIndex === idx;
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
                        onClick={() => setSelectedVesselIndex(idx)}
                      >
                        <div className="relative group">
                          {/* Pulsing ring for selected */}
                          {isSelected && (
                            <span className="absolute -inset-2 rounded-full bg-[#54D68C]/30 animate-ping" />
                          )}
                          <div className={`w-6 h-6 rounded-full flex items-center justify-center border transition-transform group-hover:scale-125 ${
                            isSelected
                              ? 'bg-[#54D68C] border-white text-black font-bold shadow-lg'
                              : 'bg-[#1677A8] border-[#38BDF8] text-white'
                          }`}>
                            <Navigation 
                              className="w-3.5 h-3.5 transition-transform" 
                              style={{ transform: `rotate(${v.heading}deg)` }}
                            />
                          </div>

                          {/* Hover Tooltip */}
                          <div className="absolute left-7 top-0 bg-[#07141F] border border-[#1677A8] rounded-md px-2.5 py-1 text-[10px] font-mono whitespace-nowrap shadow-xl z-30 opacity-90 group-hover:opacity-100">
                            <div className="font-bold text-white">{v.name}</div>
                            <div className="text-[#54D68C]">{v.speedKnots} kts • Draft {v.draft}m</div>
                          </div>
                        </div>
                      </div>
                    );
                  })}
                </div>

                {/* Bottom Route Progress Track */}
                <div className="relative z-10 bg-[#07141F]/90 p-3 rounded-lg border border-[#1677A8]/30 space-y-1.5">
                  <div className="flex items-center justify-between text-xs font-mono">
                    <span className="text-[#A8B3BA] flex items-center gap-1.5">
                      <Radio className="w-3.5 h-3.5 text-[#54D68C]" />
                      <span>Route Corridor Progress ({currentVessel.name}):</span>
                    </span>
                    <span className="text-[#54D68C] font-bold">{currentVessel.routeProgress}% Complete</span>
                  </div>
                  <div className="w-full h-2 rounded-full bg-[#050E16] overflow-hidden border border-[#1677A8]/30">
                    <div 
                      className="h-full bg-gradient-to-r from-[#1677A8] via-[#38BDF8] to-[#54D68C] rounded-full transition-all duration-500" 
                      style={{ width: `${currentVessel.routeProgress}%` }}
                    />
                  </div>
                  <div className="flex justify-between text-[10px] font-mono text-[#A8B3BA]">
                    <span>Pilot Station (Outer Anchorage)</span>
                    <span className="text-[#38BDF8]">Fairway Gate 4</span>
                    <span className="text-[#54D68C] font-bold">Berth Quay Lock</span>
                  </div>
                </div>

              </div>

              {/* 4 Feature Highlights Grid for Vessel Ops */}
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
                <div className="p-3 rounded-xl bg-[#07141F] border border-[#1677A8]/30">
                  <div className="text-[10px] font-mono text-[#A8B3BA] uppercase">Vessel Tracking</div>
                  <div className="text-sm font-bold text-white mt-1">Dual AIS + Radar</div>
                  <div className="text-[10px] text-[#54D68C] font-mono mt-0.5">0.5s Latency</div>
                </div>
                <div className="p-3 rounded-xl bg-[#07141F] border border-[#1677A8]/30">
                  <div className="text-[10px] font-mono text-[#A8B3BA] uppercase">Precision ETA</div>
                  <div className="text-sm font-bold text-white mt-1">JIT Speed Control</div>
                  <div className="text-[10px] text-[#38BDF8] font-mono mt-0.5">±4 min Accuracy</div>
                </div>
                <div className="p-3 rounded-xl bg-[#07141F] border border-[#1677A8]/30">
                  <div className="text-[10px] font-mono text-[#A8B3BA] uppercase">Route Monitoring</div>
                  <div className="text-sm font-bold text-white mt-1">Bathymetry Safe</div>
                  <div className="text-[10px] text-[#54D68C] font-mono mt-0.5">Draft-to-Tide Lock</div>
                </div>
                <div className="p-3 rounded-xl bg-[#07141F] border border-[#1677A8]/30">
                  <div className="text-[10px] font-mono text-[#A8B3BA] uppercase">Schedule Synch</div>
                  <div className="text-sm font-bold text-white mt-1">Tug & Pilot Auto</div>
                  <div className="text-[10px] text-[#38BDF8] font-mono mt-0.5">Zero Congestion</div>
                </div>
              </div>
            </div>

            {/* Right: Selected Vessel Telemetry & Lineup Details (5 Cols) */}
            <div className="lg:col-span-5 space-y-4">
              
              {/* Vessel Telemetry Card */}
              <div className="p-5 rounded-xl bg-[#07141F] border border-[#1677A8]/40 space-y-4">
                
                <div className="flex items-start justify-between border-b border-[#1677A8]/30 pb-3">
                  <div>
                    <span className="text-[10px] font-mono text-[#54D68C] uppercase tracking-wider">
                      {currentVessel.type} • Flag: {currentVessel.flag}
                    </span>
                    <h3 className="text-lg font-bold font-heading text-white">{currentVessel.name}</h3>
                    <span className="text-xs font-mono text-[#A8B3BA]">{currentVessel.imo} • MMSI {currentVessel.mmsi}</span>
                  </div>
                  <span className="px-2.5 py-1 rounded bg-[#1677A8]/30 text-[#38BDF8] border border-[#1677A8]/50 text-xs font-mono font-bold">
                    {currentVessel.status}
                  </span>
                </div>

                {/* Vessel Primary Telemetry Grid */}
                <div className="grid grid-cols-2 gap-3 text-xs font-mono">
                  <div className="p-2.5 rounded-lg bg-[#0D202D] border border-[#1677A8]/20">
                    <span className="text-[#A8B3BA] block text-[10px]">CURRENT SPEED / HEADING</span>
                    <span className="text-sm font-bold text-white">{currentVessel.speedKnots} kts</span>
                    <span className="text-[10px] text-[#54D68C] ml-1">@ {currentVessel.heading}° True</span>
                  </div>

                  <div className="p-2.5 rounded-lg bg-[#0D202D] border border-[#1677A8]/20">
                    <span className="text-[#A8B3BA] block text-[10px]">CURRENT / MAX DRAFT</span>
                    <span className="text-sm font-bold text-white">{currentVessel.draft}m</span>
                    <span className="text-[10px] text-[#A8B3BA] ml-1">/ {currentVessel.maxDraft}m</span>
                  </div>

                  <div className="p-2.5 rounded-lg bg-[#0D202D] border border-[#1677A8]/20">
                    <span className="text-[#A8B3BA] block text-[10px]">PAYLOAD CAPACITY</span>
                    <span className="text-sm font-bold text-white">{currentVessel.currentTeu.toLocaleString()} TEU</span>
                    <span className="text-[10px] text-[#38BDF8] block">({Math.round((currentVessel.currentTeu / currentVessel.capacityTeu) * 100)}% Saturation)</span>
                  </div>

                  <div className="p-2.5 rounded-lg bg-[#0D202D] border border-[#1677A8]/20">
                    <span className="text-[#A8B3BA] block text-[10px]">ASSIGNED BERTH & CRANES</span>
                    <span className="text-sm font-bold text-[#54D68C]">{currentVessel.assignedBerth || 'TBD'}</span>
                    <span className="text-[10px] text-[#A8B3BA] block">{currentVessel.assignedCranes || 4} STS Cranes Assigned</span>
                  </div>
                </div>

                {/* ETA & ETD Window */}
                <div className="p-3 rounded-lg bg-[#050E16] border border-[#1677A8]/30 space-y-2">
                  <div className="flex items-center justify-between text-xs font-mono">
                    <span className="text-[#A8B3BA] flex items-center gap-1.5">
                      <Clock className="w-3.5 h-3.5 text-[#38BDF8]" />
                      <span>Estimated Arrival (ETA):</span>
                    </span>
                    <span className="text-white font-bold">{currentVessel.eta}</span>
                  </div>
                  <div className="flex items-center justify-between text-xs font-mono">
                    <span className="text-[#A8B3BA] flex items-center gap-1.5">
                      <Calendar className="w-3.5 h-3.5 text-[#54D68C]" />
                      <span>Scheduled Departure (ETD):</span>
                    </span>
                    <span className="text-white font-bold">{currentVessel.etd}</span>
                  </div>
                  <div className="flex items-center justify-between text-xs font-mono pt-1 border-t border-[#1677A8]/20">
                    <span className="text-[#A8B3BA]">Pilot & Tug Assist Status:</span>
                    <span className="text-[#54D68C] font-semibold">
                      {currentVessel.pilotOnBoard ? 'Pilot Onboard' : 'Pilot Dispatched'} • {currentVessel.tugAssistRequired} Tugs Required
                    </span>
                  </div>
                </div>

                {/* Cargo Description */}
                <div className="text-xs text-[#A8B3BA] space-y-1">
                  <span className="font-mono text-[10px] uppercase text-[#38BDF8]">Manifest Summary:</span>
                  <p className="leading-relaxed bg-[#0D202D]/60 p-2.5 rounded border border-[#1677A8]/20 text-slate-300">
                    {currentVessel.cargoDescription}. Includes <strong className="text-white">{currentVessel.reefers} active reefers</strong> and <strong className="text-amber-400">{currentVessel.hazardousContainers} IMDG dangerous goods units</strong>.
                  </p>
                </div>

              </div>

              {/* Arrival & Departure Lineup Schedule Table Snippet */}
              <div className="p-4 rounded-xl bg-[#07141F] border border-[#1677A8]/30 space-y-3">
                <div className="flex items-center justify-between">
                  <span className="text-xs font-mono font-bold text-white uppercase flex items-center gap-1.5">
                    <Calendar className="w-3.5 h-3.5 text-[#54D68C]" />
                    <span>Live 24-Hour Port Lineup Schedule</span>
                  </span>
                  <span className="text-[10px] font-mono text-[#38BDF8]">4 Ships in Window</span>
                </div>

                <div className="space-y-2">
                  {sampleVessels.slice(0, 3).map((v) => (
                    <div key={v.id} className="p-2 rounded-lg bg-[#0D202D] border border-[#1677A8]/20 flex items-center justify-between text-xs font-mono">
                      <div>
                        <div className="text-white font-bold">{v.name}</div>
                        <div className="text-[10px] text-[#A8B3BA]">{v.destination}</div>
                      </div>
                      <div className="text-right">
                        <div className="text-[#54D68C] font-bold">{v.eta}</div>
                        <div className="text-[10px] text-[#38BDF8]">{v.assignedBerth || 'Outer Anchorage'}</div>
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
          02. CARGO & CONTAINER MANAGEMENT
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
                INTERMODAL YARD & COLD-CHAIN INTEGRATION
              </span>
            </div>
            <h2 className="text-2xl sm:text-4xl font-black font-heading text-white tracking-tight uppercase">
              CARGO & CONTAINER MANAGEMENT
            </h2>
            <p className="text-sm text-[#A8B3BA] max-w-2xl leading-relaxed">
              Sub-meter 3D container tracking, automated cargo movement from quay to gate, live shipment status, progressive delivery milestones, and intelligent exception alerts.
            </p>
          </div>

          <div className="flex items-center gap-2 shrink-0">
            <button
              onClick={() => setCurrentTab('yard')}
              className="px-4 py-2 rounded-lg bg-[#0D202D] hover:bg-[#1677A8]/30 border border-[#1677A8]/40 text-[#38BDF8] text-xs font-mono font-bold flex items-center gap-1.5 transition-all cursor-pointer"
            >
              <span>Explore 3D Container Yard</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </button>
          </div>
        </div>

        {/* Large Product UI Visual for 02: Cargo & Container Management */}
        <div className="rounded-2xl bg-[#0D202D] border border-[#1677A8]/40 overflow-hidden shadow-2xl">
          
          {/* Visual Header Bar */}
          <div className="bg-[#07141F] px-4 py-3 border-b border-[#1677A8]/30 flex flex-wrap items-center justify-between gap-3">
            <div className="flex items-center gap-3">
              <Boxes className="w-4 h-4 text-[#54D68C]" />
              <span className="text-xs font-mono text-white font-bold">
                PORTFLOW CARGO INTELLIGENCE // REAL-TIME CONTAINER TRACER
              </span>
            </div>

            {/* Filter pills */}
            <div className="flex items-center gap-2">
              <span className="text-[10px] font-mono text-[#A8B3BA]">Filter Units:</span>
              <div className="flex rounded-md bg-[#050E16] p-0.5 border border-[#1677A8]/30 text-xs">
                {(['all', 'reefer', 'hazmat', 'customs'] as const).map((f) => (
                  <button
                    key={f}
                    onClick={() => setCargoFilter(f)}
                    className={`px-2.5 py-1 rounded text-[11px] font-mono capitalize transition-colors ${
                      cargoFilter === f ? 'bg-[#54D68C] text-black font-bold' : 'text-[#A8B3BA] hover:text-white'
                    }`}
                  >
                    {f}
                  </button>
                ))}
              </div>
            </div>
          </div>

          {/* Container Quick Lookup Bar */}
          <div className="bg-[#091B26] p-4 border-b border-[#1677A8]/20 flex flex-wrap items-center justify-between gap-3">
            <div className="flex items-center gap-2 overflow-x-auto">
              <span className="text-[10px] uppercase font-mono text-[#A8B3BA] shrink-0">Sample Units:</span>
              {containersData.map((c) => (
                <button
                  key={c.id}
                  onClick={() => setSelectedContainerId(c.id)}
                  className={`px-3 py-1.5 rounded-lg text-xs font-mono flex items-center gap-2 shrink-0 transition-all cursor-pointer ${
                    selectedContainerId === c.id
                      ? 'bg-[#54D68C] text-black font-bold shadow'
                      : 'bg-[#07141F] text-[#A8B3BA] hover:bg-[#1677A8]/20 border border-[#1677A8]/20'
                  }`}
                >
                  <Boxes className="w-3.5 h-3.5" />
                  <span>{c.id}</span>
                  <span className="text-[10px] opacity-75">({c.carrier})</span>
                </button>
              ))}
            </div>

            <div className="flex items-center gap-2 text-xs font-mono text-[#54D68C] bg-[#07141F] px-3 py-1 rounded border border-[#54D68C]/30">
              <CheckCircle2 className="w-3.5 h-3.5" />
              <span>DGPS RTK SUB-METER ACCURACY (±5cm)</span>
            </div>
          </div>

          {/* Main Dashboard Content for Cargo Management */}
          <div className="p-4 sm:p-6 grid grid-cols-1 lg:grid-cols-12 gap-6">
            
            {/* Left: Container Detail & 3D Location Map (7 Cols) */}
            <div className="lg:col-span-7 space-y-4">
              
              {/* Primary Container Dossier Card */}
              <div className="p-5 rounded-xl bg-[#07141F] border border-[#1677A8]/40 space-y-4">
                
                <div className="flex flex-wrap items-start justify-between gap-3 border-b border-[#1677A8]/30 pb-3">
                  <div>
                    <div className="flex items-center gap-2">
                      <h3 className="text-xl font-bold font-mono text-white">{currentContainer.id}</h3>
                      <span className="px-2 py-0.5 rounded bg-[#1677A8]/30 text-[#38BDF8] border border-[#1677A8]/50 text-[11px] font-mono">
                        {currentContainer.iso}
                      </span>
                    </div>
                    <span className="text-xs text-[#A8B3BA] font-mono">
                      Ocean Line: <strong className="text-white">{currentContainer.carrier}</strong> • Seal: {currentContainer.seal} • VGM: {currentContainer.vgm}
                    </span>
                  </div>

                  <span className="px-3 py-1 rounded-full bg-[#54D68C]/20 text-[#54D68C] border border-[#54D68C]/40 text-xs font-mono font-bold">
                    {currentContainer.status}
                  </span>
                </div>

                {/* Interactive 3D Yard Slot Visual Representation */}
                <div className="p-4 rounded-xl bg-[#050E16] border border-[#1677A8]/30 space-y-3">
                  <div className="flex items-center justify-between text-xs font-mono">
                    <span className="text-[#38BDF8] font-bold flex items-center gap-1.5">
                      <Grid3X3 className="w-4 h-4 text-[#54D68C]" />
                      <span>Current Precise Terminal Yard Location:</span>
                    </span>
                    <span className="text-[#54D68C] bg-[#0D202D] px-2 py-0.5 rounded border border-[#54D68C]/30">
                      {currentContainer.location}
                    </span>
                  </div>

                  {/* 3D Stack Visualization Block Grid */}
                  <div className="grid grid-cols-4 sm:grid-cols-6 gap-2 p-3 bg-[#07141F] rounded-lg border border-[#1677A8]/20">
                    {['Bay 10 (Tier 1)', 'Bay 10 (Tier 2)', 'Bay 11 (Tier 1)', 'Bay 11 (Tier 2)', 'Bay 12 (Tier 1)', 'Bay 12 (Target: Tier 2)'].map((slot, i) => (
                      <div
                        key={slot}
                        className={`p-2 rounded text-center text-[10px] font-mono transition-all ${
                          i === 5
                            ? 'bg-[#54D68C] text-black font-bold ring-2 ring-white shadow-lg animate-pulse'
                            : i === 4
                            ? 'bg-[#1677A8]/40 text-white border border-[#1677A8]/60'
                            : 'bg-[#0D202D] text-[#A8B3BA] border border-[#1677A8]/20'
                        }`}
                      >
                        <Boxes className="w-3.5 h-3.5 mx-auto mb-1" />
                        <div>{slot}</div>
                      </div>
                    ))}
                  </div>

                  {/* Telemetry Strip for Reefer/Dangerous Goods */}
                  <div className="grid grid-cols-2 sm:grid-cols-3 gap-2 text-xs font-mono">
                    <div className="p-2.5 rounded bg-[#0D202D] border border-[#1677A8]/20">
                      <span className="text-[10px] text-[#A8B3BA] block flex items-center gap-1">
                        <Thermometer className="w-3 h-3 text-[#38BDF8]" />
                        <span>IoT REEFER TEMP</span>
                      </span>
                      <span className="text-sm font-bold text-white">{currentContainer.temp}</span>
                    </div>

                    <div className="p-2.5 rounded bg-[#0D202D] border border-[#1677A8]/20">
                      <span className="text-[10px] text-[#A8B3BA] block flex items-center gap-1">
                        <Clock className="w-3 h-3 text-[#54D68C]" />
                        <span>YARD DWELL TIME</span>
                      </span>
                      <span className="text-sm font-bold text-white">{currentContainer.dwellHours} Hours</span>
                    </div>

                    <div className="p-2.5 rounded bg-[#0D202D] border border-[#1677A8]/20 col-span-2 sm:col-span-1">
                      <span className="text-[10px] text-[#A8B3BA] block flex items-center gap-1">
                        <ShieldCheck className="w-3 h-3 text-emerald-400" />
                        <span>CUSTOMS CLEARANCE</span>
                      </span>
                      <span className="text-sm font-bold text-[#54D68C]">Automated Release</span>
                    </div>
                  </div>

                </div>

                {/* Cargo Manifest Goods Description */}
                <div className="text-xs text-[#A8B3BA] space-y-1">
                  <span className="font-mono text-[10px] uppercase text-[#54D68C]">Cargo Contents & Classification:</span>
                  <p className="leading-relaxed bg-[#0D202D]/60 p-2.5 rounded border border-[#1677A8]/20 text-slate-300">
                    <strong className="text-white">{currentContainer.contents}</strong>. Discharged via {currentContainer.dischargedAt}. Priority classification: <span className="text-[#38BDF8]">{currentContainer.urgency}</span>.
                  </p>
                </div>

              </div>

              {/* Exception Alerts Box */}
              <div className="p-4 rounded-xl bg-[#07141F] border border-amber-500/30 space-y-2">
                <div className="flex items-center justify-between">
                  <span className="text-xs font-mono font-bold text-amber-400 uppercase flex items-center gap-1.5">
                    <AlertTriangle className="w-4 h-4 text-amber-400" />
                    <span>Active Exception Alerts & Warnings</span>
                  </span>
                  <span className="text-[10px] font-mono text-emerald-400">Zero Critical Failures</span>
                </div>

                {currentContainer.alerts.length > 0 ? (
                  <div className="space-y-1.5">
                    {currentContainer.alerts.map((al, idx) => (
                      <div key={idx} className="p-2 rounded bg-amber-500/10 border border-amber-500/30 text-xs font-mono text-amber-200 flex items-center gap-2">
                        <Flame className="w-3.5 h-3.5 text-amber-400 shrink-0" />
                        <span>{al}</span>
                      </div>
                    ))}
                  </div>
                ) : (
                  <div className="p-2.5 rounded bg-emerald-500/10 border border-emerald-500/30 text-xs font-mono text-emerald-300 flex items-center gap-2">
                    <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400 shrink-0" />
                    <span>Continuous IoT nominal telemetry. No temperature excursions or dwell time penalties detected.</span>
                  </div>
                )}
              </div>

            </div>

            {/* Right: End-to-End Delivery Milestones & Intermodal Routing (5 Cols) */}
            <div className="lg:col-span-5 space-y-4">
              
              {/* Delivery Milestones Timeline */}
              <div className="p-5 rounded-xl bg-[#07141F] border border-[#1677A8]/40 space-y-4">
                <div className="flex items-center justify-between border-b border-[#1677A8]/30 pb-3">
                  <span className="text-xs font-mono font-bold text-white uppercase flex items-center gap-1.5">
                    <Navigation className="w-4 h-4 text-[#54D68C]" />
                    <span>Progressive Delivery Milestones</span>
                  </span>
                  <span className="text-[10px] font-mono text-[#54D68C]">Stage 5 of 6</span>
                </div>

                {/* Vertical Timeline */}
                <div className="space-y-3.5 pl-2 relative before:absolute before:left-3.5 before:top-2 before:bottom-2 before:w-0.5 before:bg-[#1677A8]/40">
                  {currentContainer.milestones.map((step, idx) => (
                    <div key={idx} className="relative flex items-start gap-3 text-xs">
                      <div className={`w-4 h-4 rounded-full flex items-center justify-center shrink-0 mt-0.5 z-10 ${
                        step.done
                          ? 'bg-[#54D68C] text-black font-bold'
                          : 'bg-[#0D202D] border border-[#1677A8]/60 text-[#A8B3BA]'
                      }`}>
                        {step.done ? <CheckCircle2 className="w-3 h-3" /> : <div className="w-1.5 h-1.5 rounded-full bg-slate-500" />}
                      </div>

                      <div className="space-y-0.5">
                        <div className={`font-mono font-medium ${step.done ? 'text-white' : 'text-[#A8B3BA]'}`}>
                          {step.label}
                        </div>
                        <div className="text-[10px] font-mono text-[#38BDF8]">
                          {step.time}
                        </div>
                      </div>
                    </div>
                  ))}
                </div>

                {/* Intermodal Dispatch Triggers */}
                <div className="pt-3 border-t border-[#1677A8]/30 space-y-2">
                  <span className="text-[10px] font-mono uppercase text-[#A8B3BA]">Next Connected Carrier Mode:</span>
                  <div className="grid grid-cols-2 gap-2 text-xs font-mono">
                    <div className="p-2 rounded bg-[#0D202D] border border-[#1677A8]/30 flex items-center gap-2 text-white">
                      <Train className="w-4 h-4 text-[#54D68C]" />
                      <div>
                        <div className="font-bold">Intermodal Rail</div>
                        <div className="text-[10px] text-[#A8B3BA]">Track 04 / Train 881</div>
                      </div>
                    </div>

                    <div className="p-2 rounded bg-[#0D202D] border border-[#1677A8]/30 flex items-center gap-2 text-white">
                      <Truck className="w-4 h-4 text-[#38BDF8]" />
                      <div>
                        <div className="font-bold">Smart Gate OCR</div>
                        <div className="text-[10px] text-[#A8B3BA]">Gate Out Ready</div>
                      </div>
                    </div>
                  </div>
                </div>

              </div>

              {/* 5 Core Feature Highlights for Cargo */}
              <div className="grid grid-cols-2 gap-3">
                <div className="p-3 rounded-xl bg-[#07141F] border border-[#1677A8]/30">
                  <div className="text-[10px] font-mono text-[#A8B3BA] uppercase">Container Tracking</div>
                  <div className="text-sm font-bold text-white mt-1">3D Isometric Yard</div>
                  <div className="text-[10px] text-[#54D68C] font-mono mt-0.5">Sub-Meter Precision</div>
                </div>
                <div className="p-3 rounded-xl bg-[#07141F] border border-[#1677A8]/30">
                  <div className="text-[10px] font-mono text-[#A8B3BA] uppercase">Cargo Movement</div>
                  <div className="text-sm font-bold text-white mt-1">STS to AGV to Rail</div>
                  <div className="text-[10px] text-[#38BDF8] font-mono mt-0.5">Automated Hands-off</div>
                </div>
                <div className="p-3 rounded-xl bg-[#07141F] border border-[#1677A8]/30">
                  <div className="text-[10px] font-mono text-[#A8B3BA] uppercase">Shipment Status</div>
                  <div className="text-sm font-bold text-white mt-1">Single-Pane Trace</div>
                  <div className="text-[10px] text-[#54D68C] font-mono mt-0.5">Customs Auto-Pass</div>
                </div>
                <div className="p-3 rounded-xl bg-[#07141F] border border-[#1677A8]/30">
                  <div className="text-[10px] font-mono text-[#A8B3BA] uppercase">Exception Alerts</div>
                  <div className="text-sm font-bold text-white mt-1">Cold-chain IoT</div>
                  <div className="text-[10px] text-amber-400 font-mono mt-0.5">Instant SMS/Webhook</div>
                </div>
              </div>

            </div>

          </div>

        </div>

      </section>

      {/* ─────────────────────────────────────────────────────────────
          03. PORT OPERATIONS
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
                QUAY CRANES, BERTH ALLOCATION & RESOURCE OPTIMIZATION
              </span>
            </div>
            <h2 className="text-2xl sm:text-4xl font-black font-heading text-white tracking-tight uppercase">
              PORT OPERATIONS
            </h2>
            <p className="text-sm text-[#A8B3BA] max-w-2xl leading-relaxed">
              Real-time terminal activity orchestration, dynamic port berth & yard capacity allocation, STS crane resource utilization, and instant operational dispatch alerts.
            </p>
          </div>

          <div className="flex items-center gap-2 shrink-0">
            <button
              onClick={() => setCurrentTab('berths')}
              className="px-4 py-2 rounded-lg bg-[#0D202D] hover:bg-[#1677A8]/30 border border-[#1677A8]/40 text-[#54D68C] text-xs font-mono font-bold flex items-center gap-1.5 transition-all cursor-pointer"
            >
              <span>View Deepwater Berth Matrix</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </button>
          </div>
        </div>

        {/* Large Product UI Visual for 03: Port Operations */}
        <div className="rounded-2xl bg-[#0D202D] border border-[#1677A8]/40 overflow-hidden shadow-2xl">
          
          {/* Visual Header Bar */}
          <div className="bg-[#07141F] px-4 py-3 border-b border-[#1677A8]/30 flex flex-wrap items-center justify-between gap-3">
            <div className="flex items-center gap-3">
              <Layers className="w-4 h-4 text-[#38BDF8]" />
              <span className="text-xs font-mono text-white font-bold">
                PORTFLOW TERMINAL CONTROL SYSTEM // QUAY & CRANE GANG DISPATCH
              </span>
            </div>

            <div className="flex items-center gap-2">
              <span className="text-[10px] font-mono text-[#A8B3BA]">Operating Shift:</span>
              <div className="flex rounded-md bg-[#050E16] p-0.5 border border-[#1677A8]/30 text-xs">
                {(['Day 01', 'Night 02'] as const).map((s) => (
                  <button
                    key={s}
                    onClick={() => setActiveShift(s)}
                    className={`px-2.5 py-1 rounded text-[11px] font-mono transition-colors ${
                      activeShift === s ? 'bg-[#1677A8] text-white font-bold' : 'text-[#A8B3BA] hover:text-white'
                    }`}
                  >
                    {s}
                  </button>
                ))}
              </div>
            </div>
          </div>

          {/* Real-time Capacity Top Bar */}
          <div className="bg-[#091B26] p-4 border-b border-[#1677A8]/20 grid grid-cols-2 sm:grid-cols-4 gap-4 text-xs font-mono">
            <div className="p-3 rounded-lg bg-[#07141F] border border-[#1677A8]/30">
              <div className="text-[10px] text-[#A8B3BA] uppercase">Overall Berth Capacity</div>
              <div className="text-lg font-bold text-white mt-0.5">74.6% Utilized</div>
              <div className="w-full h-1.5 rounded-full bg-[#050E16] mt-1.5 overflow-hidden">
                <div className="h-full bg-[#54D68C] rounded-full" style={{ width: '74.6%' }} />
              </div>
            </div>

            <div className="p-3 rounded-lg bg-[#07141F] border border-[#1677A8]/30">
              <div className="text-[10px] text-[#A8B3BA] uppercase">Active STS Gantry Cranes</div>
              <div className="text-lg font-bold text-[#54D68C] mt-0.5">18 / 20 In Operation</div>
              <div className="text-[10px] text-[#38BDF8]">32.4 Moves/Hour Target</div>
            </div>

            <div className="p-3 rounded-lg bg-[#07141F] border border-[#1677A8]/30">
              <div className="text-[10px] text-[#A8B3BA] uppercase">Yard Ground Slots</div>
              <div className="text-lg font-bold text-white mt-0.5">17,420 TEU Active</div>
              <div className="text-[10px] text-[#54D68C]">88% Reefer Plugs Engaged</div>
            </div>

            <div className="p-3 rounded-lg bg-[#07141F] border border-[#1677A8]/30">
              <div className="text-[10px] text-[#A8B3BA] uppercase">Optical Gate Queue</div>
              <div className="text-lg font-bold text-[#38BDF8] mt-0.5">2.4 min Avg In-Gate</div>
              <div className="text-[10px] text-emerald-400">Zero Lane Bottleneck</div>
            </div>
          </div>

          {/* Main Port Operations Visual Layout */}
          <div className="p-4 sm:p-6 grid grid-cols-1 lg:grid-cols-12 gap-6">
            
            {/* Left: Interactive 5 Deepwater Quays Status (7 Cols) */}
            <div className="lg:col-span-7 space-y-4">
              <div className="space-y-3">
                <div className="flex items-center justify-between">
                  <span className="text-xs font-mono font-bold text-white uppercase flex items-center gap-1.5">
                    <Anchor className="w-4 h-4 text-[#54D68C]" />
                    <span>Deepwater Quays & Active STS Crane Allocations</span>
                  </span>
                  <span className="text-[10px] font-mono text-[#38BDF8]">5 Quays Monitored</span>
                </div>

                {/* 5 Quays Interactive Cards */}
                {[
                  {
                    id: 'Quay 01',
                    name: 'Maasvlakte Deep Quay 01',
                    depth: '20.0m Depth',
                    length: '1,200m Quay',
                    vessel: 'EVER GIVEN',
                    cranes: 6,
                    status: 'Discharging',
                    progress: 68,
                    gmph: '34.2 moves/hr'
                  },
                  {
                    id: 'Quay 02',
                    name: 'Hutchison Delta Quay 02',
                    depth: '18.5m Depth',
                    length: '950m Quay',
                    vessel: 'MSC ISABELLA',
                    cranes: 5,
                    status: 'Moored / Loading',
                    progress: 42,
                    gmph: '31.8 moves/hr'
                  },
                  {
                    id: 'Quay 03',
                    name: 'Euromax Mega Quay 03',
                    depth: '21.0m Depth',
                    length: '1,400m Quay',
                    vessel: 'CMA CGM JACQUES SAADÉ (Inbound)',
                    cranes: 5,
                    status: 'Reserved (Berthing 14:35 UTC)',
                    progress: 88,
                    gmph: '36.0 moves/hr target'
                  },
                  {
                    id: 'Quay 04',
                    name: 'APM Terminal Pier 04',
                    depth: '17.5m Depth',
                    length: '800m Quay',
                    vessel: 'Feeder Baltic Carrier',
                    cranes: 2,
                    status: 'Completed / Departing',
                    progress: 98,
                    gmph: '28.5 moves/hr'
                  }
                ].map((quay) => (
                  <div
                    key={quay.id}
                    onClick={() => setSelectedQuay(quay.id)}
                    className={`p-4 rounded-xl border transition-all cursor-pointer ${
                      selectedQuay === quay.id
                        ? 'bg-[#07141F] border-[#54D68C] shadow-lg ring-1 ring-[#54D68C]/50'
                        : 'bg-[#07141F]/60 border-[#1677A8]/30 hover:border-[#1677A8]/60'
                    }`}
                  >
                    <div className="flex flex-wrap items-start justify-between gap-2">
                      <div>
                        <div className="flex items-center gap-2">
                          <span className="text-xs font-mono font-bold text-white">{quay.id}: {quay.name}</span>
                          <span className="text-[10px] font-mono px-2 py-0.2 rounded bg-[#0D202D] text-[#38BDF8] border border-[#1677A8]/30">
                            {quay.depth} • {quay.length}
                          </span>
                        </div>
                        <div className="text-xs text-[#54D68C] font-mono font-semibold mt-1">
                          Vessel: {quay.vessel}
                        </div>
                      </div>

                      <div className="text-right text-xs font-mono">
                        <span className="px-2 py-0.5 rounded bg-[#1677A8]/20 text-[#38BDF8] border border-[#1677A8]/40 text-[10px]">
                          {quay.status}
                        </span>
                        <div className="text-[10px] text-[#A8B3BA] mt-1">{quay.cranes} Active Cranes • {quay.gmph}</div>
                      </div>
                    </div>

                    {/* Progress Bar */}
                    <div className="mt-3 space-y-1">
                      <div className="w-full h-1.5 rounded-full bg-[#050E16] overflow-hidden">
                        <div 
                          className="h-full bg-gradient-to-r from-[#1677A8] to-[#54D68C] rounded-full" 
                          style={{ width: `${quay.progress}%` }} 
                        />
                      </div>
                    </div>
                  </div>
                ))}
              </div>

              {/* 4 Feature Highlights for Port Ops */}
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
                <div className="p-3 rounded-xl bg-[#07141F] border border-[#1677A8]/30">
                  <div className="text-[10px] font-mono text-[#A8B3BA] uppercase">Terminal Activity</div>
                  <div className="text-sm font-bold text-white mt-1">Real-Time Quays</div>
                  <div className="text-[10px] text-[#54D68C] font-mono mt-0.5">34.2 GMPH Rate</div>
                </div>
                <div className="p-3 rounded-xl bg-[#07141F] border border-[#1677A8]/30">
                  <div className="text-[10px] font-mono text-[#A8B3BA] uppercase">Port Capacity</div>
                  <div className="text-sm font-bold text-white mt-1">Berth & Yard Balance</div>
                  <div className="text-[10px] text-[#38BDF8] font-mono mt-0.5">Zero Congestion</div>
                </div>
                <div className="p-3 rounded-xl bg-[#07141F] border border-[#1677A8]/30">
                  <div className="text-[10px] font-mono text-[#A8B3BA] uppercase">Resource Util</div>
                  <div className="text-sm font-bold text-white mt-1">Gang & Tug Auto</div>
                  <div className="text-[10px] text-[#54D68C] font-mono mt-0.5">92% Crane Uptime</div>
                </div>
                <div className="p-3 rounded-xl bg-[#07141F] border border-[#1677A8]/30">
                  <div className="text-[10px] font-mono text-[#A8B3BA] uppercase">Operational Alerts</div>
                  <div className="text-sm font-bold text-white mt-1">Tidal Window Guard</div>
                  <div className="text-[10px] text-[#38BDF8] font-mono mt-0.5">Proactive Warning</div>
                </div>
              </div>
            </div>

            {/* Right: Real-time Operational Alerts Stream (5 Cols) */}
            <div className="lg:col-span-5 space-y-4">
              
              <div className="p-5 rounded-xl bg-[#07141F] border border-[#1677A8]/40 space-y-4">
                <div className="flex items-center justify-between border-b border-[#1677A8]/30 pb-3">
                  <span className="text-xs font-mono font-bold text-white uppercase flex items-center gap-1.5">
                    <Activity className="w-4 h-4 text-amber-400" />
                    <span>Real-Time Operational Alerts Stream</span>
                  </span>
                  <span className="text-[10px] font-mono text-[#54D68C] bg-[#0D202D] px-2 py-0.5 rounded border border-[#54D68C]/30">
                    Live Dispatch
                  </span>
                </div>

                {/* Stream of Live Alarms */}
                <div className="space-y-3">
                  {[
                    {
                      severity: 'Critical',
                      title: 'Deep Draught Tidal Gate Window',
                      desc: 'CMA CGM JACQUES SAADÉ (15.8m draft) must clear Fairway Channel 2 within High Tide (+2.4m) window before 16:00 UTC.',
                      time: '12 min ago',
                      type: 'Hydrographic'
                    },
                    {
                      severity: 'Warning',
                      title: 'STS Crane #03 Gearbox Temp Warning',
                      desc: 'Telemetry detected 68°C hydraulic temperature on Quayside 02. Automatic load balancing redirected 4 moves/hr to Crane #04.',
                      time: '28 min ago',
                      type: 'Equipment IoT'
                    },
                    {
                      severity: 'Info',
                      title: 'Green Shore Power Cold-Ironing Active',
                      desc: 'MSC ISABELLA successfully coupled to 6.6kV high-voltage shore power grid. Auxiliary diesel engines shut down.',
                      time: '44 min ago',
                      type: 'Sustainability'
                    },
                    {
                      severity: 'Resolved',
                      title: 'Gate OCR Lane 04 Sensor Calibrated',
                      desc: 'Drayage truck turnstile lane re-opened with sub-second license plate and ISO container optical verification.',
                      time: '1h ago',
                      type: 'Intermodal'
                    }
                  ].map((alert, idx) => (
                    <div
                      key={idx}
                      className={`p-3 rounded-lg border text-xs font-mono space-y-1.5 ${
                        alert.severity === 'Critical'
                          ? 'bg-rose-950/20 border-rose-500/40 text-rose-200'
                          : alert.severity === 'Warning'
                          ? 'bg-amber-950/20 border-amber-500/40 text-amber-200'
                          : alert.severity === 'Info'
                          ? 'bg-blue-950/20 border-[#38BDF8]/40 text-blue-200'
                          : 'bg-emerald-950/20 border-emerald-500/40 text-emerald-200'
                      }`}
                    >
                      <div className="flex items-center justify-between">
                        <span className="font-bold flex items-center gap-1.5">
                          {alert.severity === 'Critical' && <AlertTriangle className="w-3.5 h-3.5 text-rose-400" />}
                          {alert.severity === 'Warning' && <AlertTriangle className="w-3.5 h-3.5 text-amber-400" />}
                          {alert.severity === 'Info' && <Zap className="w-3.5 h-3.5 text-[#38BDF8]" />}
                          {alert.severity === 'Resolved' && <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400" />}
                          <span>{alert.title}</span>
                        </span>
                        <span className="text-[10px] opacity-75">{alert.time}</span>
                      </div>
                      <p className="text-[11px] leading-relaxed text-[#A8B3BA]">
                        {alert.desc}
                      </p>
                    </div>
                  ))}
                </div>

                <div className="pt-2">
                  <button
                    onClick={() => setCurrentTab('alerts')}
                    className="w-full py-2 rounded-lg bg-[#0D202D] hover:bg-[#1677A8]/30 border border-[#1677A8]/40 text-center text-xs font-mono text-[#38BDF8] font-bold transition-all cursor-pointer"
                  >
                    Open Complete Incident Dispatch Center &rarr;
                  </button>
                </div>

              </div>

            </div>

          </div>

        </div>

      </section>

      {/* ─────────────────────────────────────────────────────────────
          04. ANALYTICS & INTELLIGENCE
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
              ANALYTICS & INTELLIGENCE
            </h2>
            <p className="text-sm text-[#A8B3BA] max-w-2xl leading-relaxed">
              Predictive models evaluating vessel performance benchmarks, historical and forecast cargo volume, dynamic port capacity, turnaround time optimization, and operational efficiency gains.
            </p>
          </div>

          <div className="flex items-center gap-2 shrink-0">
            <button
              onClick={() => setCurrentTab('analytics')}
              className="px-4 py-2 rounded-lg bg-[#0D202D] hover:bg-[#1677A8]/30 border border-[#1677A8]/40 text-[#38BDF8] text-xs font-mono font-bold flex items-center gap-1.5 transition-all cursor-pointer"
            >
              <span>Open Port Intelligence Dashboard</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </button>
          </div>
        </div>

        {/* Large Product UI Visual for 04: Analytics & Intelligence */}
        <div className="rounded-2xl bg-[#0D202D] border border-[#1677A8]/40 overflow-hidden shadow-2xl">
          
          {/* Visual Header Bar */}
          <div className="bg-[#07141F] px-4 py-3 border-b border-[#1677A8]/30 flex flex-wrap items-center justify-between gap-3">
            <div className="flex items-center gap-3">
              <BarChart3 className="w-4 h-4 text-[#54D68C]" />
              <span className="text-xs font-mono text-white font-bold">
                PORTFLOW PREDICTIVE BI ENGINE // 72-HOUR METOCEAN & THROUGHPUT FORECAST
              </span>
            </div>

            {/* Timeframe selector */}
            <div className="flex items-center gap-2">
              <span className="text-[10px] font-mono text-[#A8B3BA]">Time Horizon:</span>
              <div className="flex rounded-md bg-[#050E16] p-0.5 border border-[#1677A8]/30 text-xs">
                {(['24h', '7d', '30d', 'ytd'] as const).map((t) => (
                  <button
                    key={t}
                    onClick={() => setAnalyticsTimeframe(t)}
                    className={`px-2.5 py-1 rounded text-[11px] font-mono uppercase transition-colors ${
                      analyticsTimeframe === t ? 'bg-[#54D68C] text-black font-bold' : 'text-[#A8B3BA] hover:text-white'
                    }`}
                  >
                    {t}
                  </button>
                ))}
              </div>
            </div>
          </div>

          {/* Metric Selector Tabs */}
          <div className="bg-[#091B26] p-3 border-b border-[#1677A8]/20 flex flex-wrap items-center justify-between gap-2">
            <div className="flex items-center gap-2 overflow-x-auto">
              {[
                { id: 'throughput', label: 'Cargo Volume & Throughput', icon: Boxes },
                { id: 'turnaround', label: 'Vessel Turnaround Time', icon: Clock },
                { id: 'emissions', label: 'Green Shore Power & Fuel', icon: Leaf },
                { id: 'demurrage', label: 'Demurrage Cost Avoidance', icon: DollarSign },
              ].map((tab) => {
                const Icon = tab.icon;
                const isActive = analyticsMetric === tab.id;
                return (
                  <button
                    key={tab.id}
                    onClick={() => setAnalyticsMetric(tab.id as any)}
                    className={`px-3 py-1.5 rounded-lg text-xs font-mono flex items-center gap-2 shrink-0 transition-all cursor-pointer ${
                      isActive
                        ? 'bg-[#1677A8] text-white border border-[#38BDF8]/60 shadow'
                        : 'bg-[#07141F] text-[#A8B3BA] hover:bg-[#1677A8]/20 border border-[#1677A8]/20'
                    }`}
                  >
                    <Icon className="w-3.5 h-3.5 text-[#54D68C]" />
                    <span>{tab.label}</span>
                  </button>
                );
              })}
            </div>

            <div className="text-[11px] font-mono text-[#38BDF8]">
              AI CONFIDENCE SCORE: <strong>98.6% (14.2M Data Points)</strong>
            </div>
          </div>

          {/* Main Analytics Dashboard Content */}
          <div className="p-4 sm:p-6 grid grid-cols-1 lg:grid-cols-12 gap-6">
            
            {/* Left: Interactive Visual Chart & Predictive Forecast (8 Cols) */}
            <div className="lg:col-span-8 space-y-4">
              
              <div className="p-5 rounded-xl bg-[#07141F] border border-[#1677A8]/40 space-y-4">
                
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <div>
                    <h3 className="text-base font-bold font-mono text-white">
                      {analyticsMetric === 'throughput' && 'Throughput Trajectory & Predictive Volume (TEU)'}
                      {analyticsMetric === 'turnaround' && 'Gross Port Turnaround Benchmark (Hours per Call)'}
                      {analyticsMetric === 'emissions' && 'Scope 1 & 2 Decarbonization / Cold-Ironing Metrics'}
                      {analyticsMetric === 'demurrage' && 'Financial Demurrage Liability Mitigation ($USD)'}
                    </h3>
                    <span className="text-xs text-[#A8B3BA] font-mono">
                      Historical baseline compared against PORTFLOW algorithmic load balancing.
                    </span>
                  </div>

                  <span className="px-2.5 py-1 rounded bg-[#54D68C]/20 text-[#54D68C] border border-[#54D68C]/40 text-xs font-mono font-bold">
                    +18.4% Efficiency Gain
                  </span>
                </div>

                {/* Stylized Visual Chart */}
                <div className="h-64 sm:h-72 rounded-xl bg-[#050E16] border border-[#1677A8]/30 p-4 flex flex-col justify-between relative overflow-hidden">
                  
                  {/* Grid Lines */}
                  <div className="absolute inset-0 flex flex-col justify-between p-4 pointer-events-none opacity-20">
                    <div className="w-full h-[1px] bg-[#1677A8]" />
                    <div className="w-full h-[1px] bg-[#1677A8]" />
                    <div className="w-full h-[1px] bg-[#1677A8]" />
                    <div className="w-full h-[1px] bg-[#1677A8]" />
                  </div>

                  {/* Top Chart Stats */}
                  <div className="relative z-10 flex items-center justify-between text-xs font-mono">
                    <div className="flex items-center gap-4">
                      <div className="flex items-center gap-1.5 text-white">
                        <span className="w-2.5 h-2.5 rounded-sm bg-[#54D68C]" />
                        <span>PORTFLOW Optimized</span>
                      </div>
                      <div className="flex items-center gap-1.5 text-[#A8B3BA]">
                        <span className="w-2.5 h-2.5 rounded-sm bg-slate-600" />
                        <span>Legacy Baseline</span>
                      </div>
                    </div>

                    <span className="text-[#38BDF8]">Peak Utilization Target: 85% Max Saturation</span>
                  </div>

                  {/* Visual Bar / Curve Simulation */}
                  <div className="relative z-10 grid grid-cols-7 gap-2 sm:gap-4 items-end h-40 pt-6">
                    {[
                      { day: 'Mon', legacy: 62, optimized: 78, val: '2,420 TEU' },
                      { day: 'Tue', legacy: 68, optimized: 84, val: '2,890 TEU' },
                      { day: 'Wed', legacy: 75, optimized: 92, val: '3,150 TEU' },
                      { day: 'Thu', legacy: 82, optimized: 96, val: '3,480 TEU' },
                      { day: 'Fri', legacy: 78, optimized: 90, val: '3,020 TEU' },
                      { day: 'Sat', legacy: 64, optimized: 82, val: '2,640 TEU' },
                      { day: 'Sun (Forecast)', legacy: 58, optimized: 88, val: '2,950 TEU' },
                    ].map((bar, idx) => (
                      <div key={idx} className="flex flex-col items-center gap-1.5 h-full justify-end group">
                        <div className="text-[9px] font-mono text-[#54D68C] opacity-0 group-hover:opacity-100 transition-opacity">
                          {bar.val}
                        </div>
                        <div className="w-full flex items-end justify-center gap-1 h-32">
                          {/* Legacy bar */}
                          <div 
                            className="w-1/3 bg-slate-700 rounded-t transition-all" 
                            style={{ height: `${bar.legacy}%` }} 
                          />
                          {/* Optimized bar */}
                          <div 
                            className="w-1/2 bg-gradient-to-t from-[#1677A8] to-[#54D68C] rounded-t transition-all group-hover:brightness-125 shadow-lg" 
                            style={{ height: `${bar.optimized}%` }} 
                          />
                        </div>
                        <div className="text-[10px] font-mono text-[#A8B3BA]">{bar.day}</div>
                      </div>
                    ))}
                  </div>

                  {/* Chart Footer summary */}
                  <div className="relative z-10 flex items-center justify-between text-[11px] font-mono text-[#A8B3BA] pt-2 border-t border-[#1677A8]/20">
                    <span>Average Quay Dwell: <strong className="text-white">19.4 Hours</strong> (Down from 26.8h)</span>
                    <span className="text-[#54D68C] font-bold">Total Port Gain: +48,200 TEU / Month</span>
                  </div>

                </div>

                {/* 5 Core Feature Highlights for Analytics */}
                <div className="grid grid-cols-2 sm:grid-cols-5 gap-2 text-center text-xs font-mono">
                  <div className="p-2.5 rounded-lg bg-[#0D202D] border border-[#1677A8]/30">
                    <div className="text-[10px] text-[#A8B3BA]">VESSEL ON-TIME</div>
                    <div className="text-sm font-bold text-[#54D68C] mt-0.5">96.4%</div>
                  </div>
                  <div className="p-2.5 rounded-lg bg-[#0D202D] border border-[#1677A8]/30">
                    <div className="text-[10px] text-[#A8B3BA]">CARGO VOLUME</div>
                    <div className="text-sm font-bold text-white mt-0.5">+14.8M TEU</div>
                  </div>
                  <div className="p-2.5 rounded-lg bg-[#0D202D] border border-[#1677A8]/30">
                    <div className="text-[10px] text-[#A8B3BA]">PORT CAPACITY</div>
                    <div className="text-sm font-bold text-[#38BDF8] mt-0.5">84.6% Avg</div>
                  </div>
                  <div className="p-2.5 rounded-lg bg-[#0D202D] border border-[#1677A8]/30">
                    <div className="text-[10px] text-[#A8B3BA]">TURNAROUND</div>
                    <div className="text-sm font-bold text-[#54D68C] mt-0.5">-7.4 Hours</div>
                  </div>
                  <div className="p-2.5 rounded-lg bg-[#0D202D] border border-[#1677A8]/30 col-span-2 sm:col-span-1">
                    <div className="text-[10px] text-[#A8B3BA]">EFFICIENCY</div>
                    <div className="text-sm font-bold text-[#38BDF8] mt-0.5">+22.5% ROI</div>
                  </div>
                </div>

              </div>

            </div>

            {/* Right: Executive ROI & Efficiency Breakdown (4 Cols) */}
            <div className="lg:col-span-4 space-y-4">
              
              <div className="p-5 rounded-xl bg-[#07141F] border border-[#1677A8]/40 space-y-4">
                <div className="flex items-center justify-between border-b border-[#1677A8]/30 pb-3">
                  <span className="text-xs font-mono font-bold text-white uppercase flex items-center gap-1.5">
                    <DollarSign className="w-4 h-4 text-[#54D68C]" />
                    <span>Annual Terminal ROI Drivers</span>
                  </span>
                  <span className="text-[10px] font-mono text-[#54D68C]">Verified Metrics</span>
                </div>

                <div className="space-y-3 text-xs font-mono">
                  <div className="p-3 rounded-lg bg-[#0D202D] border border-[#1677A8]/20 space-y-1">
                    <div className="flex justify-between text-white font-bold">
                      <span>Demurrage Elimination:</span>
                      <span className="text-[#54D68C]">$2.42M Saved</span>
                    </div>
                    <p className="text-[10px] text-[#A8B3BA]">Zero queue congestion through dynamic tidal-draft algorithmic matching.</p>
                  </div>

                  <div className="p-3 rounded-lg bg-[#0D202D] border border-[#1677A8]/20 space-y-1">
                    <div className="flex justify-between text-white font-bold">
                      <span>Crane Move Productivity:</span>
                      <span className="text-[#38BDF8]">+16.5% GMPH</span>
                    </div>
                    <p className="text-[10px] text-[#A8B3BA]">Automated twin-lift sequencing and AGV dispatch synchronization.</p>
                  </div>

                  <div className="p-3 rounded-lg bg-[#0D202D] border border-[#1677A8]/20 space-y-1">
                    <div className="flex justify-between text-white font-bold">
                      <span>Fuel & Bunker Reductions:</span>
                      <span className="text-[#54D68C]">-18.2% Metric Tons</span>
                    </div>
                    <p className="text-[10px] text-[#A8B3BA]">Just-In-Time speed advisory prompts reduce outer anchorage idling.</p>
                  </div>
                </div>

                <div className="pt-2">
                  <button
                    onClick={() => setCurrentTab('calculator')}
                    className="w-full py-2.5 rounded-lg bg-[#54D68C] hover:bg-[#48be7c] text-black font-bold font-heading text-xs transition-all shadow-md cursor-pointer flex items-center justify-center gap-1.5"
                  >
                    <span>Simulate Your Terminal ROI</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </button>
                </div>

              </div>

              {/* PDF / Audit Export Card */}
              <div className="p-4 rounded-xl bg-[#07141F] border border-[#1677A8]/30 flex items-center justify-between text-xs font-mono">
                <div>
                  <div className="text-white font-bold flex items-center gap-1.5">
                    <FileText className="w-3.5 h-3.5 text-[#38BDF8]" />
                    <span>Executive Audit Export</span>
                  </div>
                  <div className="text-[10px] text-[#A8B3BA]">IMO & Marpol Compliant</div>
                </div>

                <button
                  onClick={handleExportExecutiveReport}
                  className={`px-3 py-1.5 rounded border text-xs font-bold transition-colors cursor-pointer ${
                    exportPrepared
                      ? 'bg-[#54D68C]/20 border-[#54D68C]/60 text-[#54D68C]'
                      : 'bg-[#0D202D] hover:bg-[#1677A8]/30 border-[#1677A8]/40 text-[#38BDF8]'
                  }`}
                >
                  {exportPrepared ? 'Summary Exported ✓' : 'Download Report'}
                </button>
              </div>

            </div>

          </div>

        </div>

      </section>

      {/* ─────────────────────────────────────────────────────────────
          CROSS-FUNCTIONAL SOLUTIONS ARCHITECTURE MATRIX
      ───────────────────────────────────────────────────────────── */}
      <section className="rounded-2xl bg-[#07141F] border border-[#1677A8]/30 p-6 sm:p-8 space-y-6">
        <div className="text-center max-w-3xl mx-auto space-y-2">
          <span className="text-xs font-mono font-bold uppercase text-[#54D68C] tracking-wider">
            OPERATIONAL DOMAIN COMPARISON
          </span>
          <h2 className="text-2xl sm:text-3xl font-bold font-heading text-white">
            Traditional Siloed Software vs. Unified PORTFLOW OS
          </h2>
          <p className="text-xs sm:text-sm text-[#A8B3BA]">
            How PORTFLOW replaces fragmented VHF logs, spreadsheet allocations, and disconnected TOS instances into one synchronized pane of glass.
          </p>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs font-mono border-collapse">
            <thead>
              <tr className="border-b border-[#1677A8]/40 bg-[#0D202D] text-[#A8B3BA]">
                <th className="p-3.5 font-bold uppercase">Operational Domain</th>
                <th className="p-3.5 font-bold uppercase text-rose-400">Legacy Friction / Disconnected</th>
                <th className="p-3.5 font-bold uppercase text-[#54D68C]">PORTFLOW Connected OS</th>
                <th className="p-3.5 font-bold uppercase text-[#38BDF8]">Direct Action</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#1677A8]/20">
              
              <tr className="hover:bg-[#0D202D]/40 transition-colors">
                <td className="p-3.5 font-bold text-white flex items-center gap-2">
                  <Ship className="w-4 h-4 text-[#54D68C]" />
                  <span>01. Vessel Operations</span>
                </td>
                <td className="p-3.5 text-[#A8B3BA]">Manual VHF call-ins, estimated ETAs fluctuating by hours, deep draught groundings risk.</td>
                <td className="p-3.5 text-[#54D68C] font-semibold">Sub-second AIS radar, bathymetric tide locks, automated JIT speed controls.</td>
                <td className="p-3.5">
                  <button onClick={() => setCurrentTab('vessels')} className="text-[#38BDF8] hover:underline font-bold">
                    Open Radar &rarr;
                  </button>
                </td>
              </tr>

              <tr className="hover:bg-[#0D202D]/40 transition-colors">
                <td className="p-3.5 font-bold text-white flex items-center gap-2">
                  <Boxes className="w-4 h-4 text-[#38BDF8]" />
                  <span>02. Cargo & Containers</span>
                </td>
                <td className="p-3.5 text-[#A8B3BA]">Lost reefer plugs, manual customs paper stamps, untracked dangerous goods co-location.</td>
                <td className="p-3.5 text-[#54D68C] font-semibold">3D DGPS yard slotting, continuous cold-chain IoT telemetry, optical smart gate OCR.</td>
                <td className="p-3.5">
                  <button onClick={() => setCurrentTab('yard')} className="text-[#38BDF8] hover:underline font-bold">
                    Open Yard &rarr;
                  </button>
                </td>
              </tr>

              <tr className="hover:bg-[#0D202D]/40 transition-colors">
                <td className="p-3.5 font-bold text-white flex items-center gap-2">
                  <Layers className="w-4 h-4 text-[#54D68C]" />
                  <span>03. Port Operations</span>
                </td>
                <td className="p-3.5 text-[#A8B3BA]">Static whiteboard quay boards, idle crane gangs, emergency bollard strain snaps.</td>
                <td className="p-3.5 text-[#54D68C] font-semibold">Dynamic deepwater quay Gantt, automated STS gang re-allocation, 24h lineup dispatch.</td>
                <td className="p-3.5">
                  <button onClick={() => setCurrentTab('berths')} className="text-[#38BDF8] hover:underline font-bold">
                    Open Berths &rarr;
                  </button>
                </td>
              </tr>

              <tr className="hover:bg-[#0D202D]/40 transition-colors">
                <td className="p-3.5 font-bold text-white flex items-center gap-2">
                  <BarChart3 className="w-4 h-4 text-[#38BDF8]" />
                  <span>04. Analytics & BI</span>
                </td>
                <td className="p-3.5 text-[#A8B3BA]">Lagging end-of-month spreadsheets, sudden demurrage claims, unmeasured carbon emissions.</td>
                <td className="p-3.5 text-[#54D68C] font-semibold">72-hour predictive metocean radar, real-time ROI tracking, automated ESG reports.</td>
                <td className="p-3.5">
                  <button onClick={() => setCurrentTab('analytics')} className="text-[#38BDF8] hover:underline font-bold">
                    Open BI &rarr;
                  </button>
                </td>
              </tr>

            </tbody>
          </table>
        </div>
      </section>

      {/* ─────────────────────────────────────────────────────────────
          BOTTOM CALL TO ACTION
      ───────────────────────────────────────────────────────────── */}
      <section className="relative rounded-2xl bg-gradient-to-r from-[#0D202D] via-[#0E2536] to-[#07141F] border border-[#54D68C]/50 p-8 sm:p-12 text-center space-y-6 shadow-2xl">
        <div className="max-w-3xl mx-auto space-y-4">
          <span className="text-xs font-mono font-bold uppercase text-[#54D68C] tracking-widest">
            READY TO UNIFY YOUR MARITIME INFRASTRUCTURE?
          </span>
          <h2 className="text-2xl sm:text-4xl font-black font-heading text-white tracking-tight uppercase">
            Transform Your Terminal Operations with PORTFLOW
          </h2>
          <p className="text-xs sm:text-base text-[#A8B3BA] leading-relaxed">
            Deploy PORTFLOW alongside your existing Navis N4, Tideworks, or custom TOS in under 30 days with zero quayside operational downtime.
          </p>

          <div className="pt-4 flex flex-wrap items-center justify-center gap-4">
            {onRequestDemo && (
              <button
                id="solutions-bottom-request-demo"
                onClick={onRequestDemo}
                className="px-8 py-3.5 rounded-xl bg-[#54D68C] hover:bg-[#48be7c] text-black font-bold font-heading text-sm shadow-xl transition-all flex items-center gap-2 cursor-pointer active:scale-95"
              >
                <span>Request Enterprise Demo</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            )}

            {onOpenConsole && (
              <button
                id="solutions-bottom-open-console"
                onClick={onOpenConsole}
                className="px-8 py-3.5 rounded-xl bg-[#07141F] hover:bg-[#1677A8]/30 border border-[#1677A8]/60 text-white font-medium text-sm transition-all flex items-center gap-2 cursor-pointer active:scale-95"
              >
                <Radio className="w-4 h-4 text-[#54D68C]" />
                <span>Launch Port Master Console</span>
              </button>
            )}
          </div>
        </div>
      </section>

    </div>
  );
};
