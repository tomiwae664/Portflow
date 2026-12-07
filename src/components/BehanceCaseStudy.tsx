import React, { useState } from 'react';
import { 
  Eye, 
  Layers, 
  Type, 
  Palette, 
  Compass, 
  LayoutGrid, 
  Target, 
  CheckCircle2, 
  Sparkles, 
  ShieldCheck, 
  Users,
  Ship,
  Activity,
  ArrowRight,
  Code,
  Laptop,
  Smartphone,
  Tablet,
  Monitor,
  Radio,
  Boxes,
  Anchor,
  TrendingUp,
  AlertTriangle,
  Clock,
  Search,
  Filter,
  BarChart3,
  Sliders,
  Check,
  Zap,
  Grid,
  ExternalLink,
  ChevronRight,
  RefreshCw,
  Terminal,
  FileText,
  Workflow
} from 'lucide-react';
import { PortflowLogo } from './PortflowLogo';

interface BehanceCaseStudyProps {
  onNavigateToView?: (view: string) => void;
}

export const BehanceCaseStudy: React.FC<BehanceCaseStudyProps> = ({ onNavigateToView }) => {
  const [activeSection, setActiveSection] = useState<string>('all');
  const [activeWireframeTab, setActiveWireframeTab] = useState<'home' | 'vessel' | 'yard'>('home');
  const [activeDeviceMockup, setActiveDeviceMockup] = useState<'desktop' | 'laptop' | 'tablet' | 'mobile'>('desktop');
  const [activeDashboardTab, setActiveDashboardTab] = useState<'overview' | 'vessels' | 'cargo' | 'analytics' | 'alerts'>('overview');
  const [protoFilter, setProtoFilter] = useState<'all' | 'approaching' | 'docked'>('all');
  const [protoAlertAck, setProtoAlertAck] = useState<boolean>(false);
  const [protoBerthLocked, setProtoBerthLocked] = useState<boolean>(false);

  const colorTokens = [
    { name: 'Deep Navy', hex: '#07141F', role: 'Primary Background Canvas & Root Base', darkText: false },
    { name: 'Dark Navy Surface', hex: '#0D202D', role: 'Elevated Cards & Navigation Surfaces', darkText: false },
    { name: 'Ocean Blue', hex: '#1677A8', role: 'Fairway Lines, Water Depth, Structural Borders', darkText: false },
    { name: 'Sky Cyan', hex: '#38BDF8', role: 'Interactive Links, Telemetry Highlights, Berths', darkText: false },
    { name: 'Signal Green', hex: '#54D68C', role: 'Operational Success, Live AIS Active, Key CTAs', darkText: true },
    { name: 'Warning Amber', hex: '#F59E0B', role: 'Tidal Lockout, Weather Delays & Warnings', darkText: true },
    { name: 'Signal Rose', hex: '#F43F5E', role: 'Customs Holds & Critical Equipment Alarms', darkText: true },
    { name: 'Slate Gray', hex: '#A8B3BA', role: 'Secondary Telemetry, Captions & Neutral Text', darkText: true },
  ];

  const typographyScale = [
    { level: 'Display Header 1', font: 'Space Grotesk Bold', size: '48px / 3.0rem', weight: '700', tracking: '-0.03em', example: 'SMARTER PORTS. CONNECTED OPERATIONS.' },
    { level: 'Section Header 2', font: 'Space Grotesk Bold', size: '28px / 1.75rem', weight: '700', tracking: '-0.02em', example: 'Deepwater Berth Allocation Matrix & Quay Turnaround' },
    { level: 'Component Header 3', font: 'Space Grotesk SemiBold', size: '18px / 1.125rem', weight: '600', tracking: '-0.01em', example: 'Maasvlakte Deepwater Quay M2-01 [Berth Allocated]' },
    { level: 'Body Regular', font: 'Inter Regular', size: '15px / 0.9375rem', weight: '400', tracking: '0em', example: 'PORTFLOW coordinates vessel traffic management, deepwater berth scheduling, and automated crane telemetry across port zones.' },
    { level: 'Technical Telemetry', font: 'JetBrains Mono Medium', size: '12px / 0.75rem', weight: '500', tracking: '+0.02em', example: 'MMSI: 228386600 • LAT 51°58.5N LON 003°59.2E • SOG 14.8 KTS • DRAUGHT 16.4M' },
  ];

  const personas = [
    {
      role: 'Harbor Master & Chief VTS Officer',
      avatar: 'HM',
      location: 'Port Authority Control Center (24/7 Tower)',
      goal: 'Eliminate approach channel collisions, manage deep draught tidal entry windows, and coordinate pilot boarding dispatches with zero maritime gridlock.',
      painPoint: 'Fragmented VHF radio calls and static spreadsheets lead to anchorage congestion and tidal lockout risks.',
      solution: 'PORTFLOW AIS Radar provides real-time draught bathymetry matching and automated pilotage handoff alerts.',
      impact: 'Zero tidal groundings and 38% faster anchorage-to-berth transit times.',
    },
    {
      role: 'Terminal Operations Director',
      avatar: 'TO',
      location: 'Container Terminal Master Staging Office',
      goal: 'Maximize gross moves per hour (MPH) across Ship-to-Shore (STS) cranes and eliminate dwell spikes in stacking blocks.',
      painPoint: 'Unplanned crane downtime and uneven yard saturation cause truck queue spikes and steep demurrage penalties.',
      solution: 'Live crane health telemetry and automated block saturation heatmaps enable predictive gang re-allocation.',
      impact: '28% reduction in crane idle latency and 42% faster container turnaround.',
    },
    {
      role: 'Ocean Carrier Alliance Logistics Lead',
      avatar: 'LL',
      location: 'Global Liner Network Operations Desk',
      goal: 'Guarantee predictable vessel turnaround times (TAT) to maintain weekly liner rotations and cut bunker fuel burns.',
      painPoint: 'Unpredictable port delays force ultra-large container vessels (ULCVs) to idle at sea, wasting thousands of metric tons of bunker fuel.',
      solution: 'Real-time berth window reservations and transparent EDI 310/315 event streaming reduce demurrage fees by 18%.',
      impact: '18% reduction in demurrage costs and 1,200 MT fuel saved per voyage.',
    },
  ];

  const userJourneySteps = [
    {
      step: '01. Approach & AIS Ingestion',
      actor: 'Inbound Vessel & VTS',
      action: 'Vessel enters 12nm VTS radar zone. Automatic AIS telemetry matches draft with real-time tidal hydrography.',
      status: 'Live Synced'
    },
    {
      step: '02. Dynamic Berth Lock-In',
      actor: 'Harbor Master',
      action: 'PORTFLOW AI analyzes LOA, draught, crane geometry, and gang availability to lock optimal Quay Berth.',
      status: 'Auto Allocated'
    },
    {
      step: '03. Tug & Pilotage Sync',
      actor: 'Marine Services',
      action: 'ASD Tugs and pilot boarding stations receive automated ETA sync and fairway navigation coordinates.',
      status: 'Dispatched'
    },
    {
      step: '04. STS Crane & Yard Staging',
      actor: 'Terminal Ops',
      action: 'Autonomous straddle carriers and STS twin-lift cranes execute sequential bay discharge into Yard Blocks.',
      status: 'In Progress'
    },
    {
      step: '05. Gate-Out & Intermodal Rail',
      actor: 'Customs & Logistics',
      action: 'Automated OCR optical gates verify container release with zero dwell bottlenecks and full EDI dispatch.',
      status: 'Cleared'
    }
  ];

  const solutionAreas = [
    {
      title: 'Vessel Traffic Management (VTS)',
      desc: 'Real-time AIS vessel tracking, fairway channel routing, collision avoidance geofencing, and tidal entry window calculation.',
      stats: '1,420+ Live Vessels Monitored',
      icon: Ship,
      color: 'from-sky-500/20 to-sky-500/5',
      accent: '#38BDF8'
    },
    {
      title: 'Intelligent Berth Optimization',
      desc: 'Dynamic quay scheduling, ship-to-shore crane allocation, bollard pull matching, and tidal bathymetric draft alignment.',
      stats: '99.4% Berth Utilization Rate',
      icon: Anchor,
      color: 'from-emerald-500/20 to-emerald-500/5',
      accent: '#54D68C'
    },
    {
      title: 'Autonomous Yard & Staging Matrix',
      desc: 'Smart 3D container stacking, Reefer cold-chain monitoring, hazardous IMO segregation, and automated straddle routing.',
      stats: '4.2 Hrs Average Container Dwell',
      icon: Boxes,
      color: 'from-amber-500/20 to-amber-500/5',
      accent: '#F59E0B'
    },
    {
      title: 'Maritime Predictive Intelligence',
      desc: 'AI-driven weather routing, demurrage mitigation, turn-time forecasting, and customs clearance acceleration.',
      stats: '3.8x ROI within 90 Days',
      icon: TrendingUp,
      color: 'from-cyan-500/20 to-cyan-500/5',
      accent: '#06B6D4'
    }
  ];

  return (
    <div className="space-y-16 max-w-6xl mx-auto pb-24 font-sans selection:bg-[#54D68C]/30 selection:text-white">
      
      {/* ─────────────────────────────────────────────────────────────
          BEHANCE HEADER & PRESENTATION BADGES
      ───────────────────────────────────────────────────────────── */}
      <div className="text-center space-y-4 pt-4 border-b border-[#1677A8]/30 pb-8">
        <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-[#0D202D] border border-[#54D68C]/50 text-xs font-mono text-[#54D68C] shadow-lg">
          <Sparkles className="w-3.5 h-3.5" />
          <span>SELF-INITIATED CONCEPT PROJECT</span>
        </div>

        <h1 className="text-3xl sm:text-5xl lg:text-6xl font-bold font-heading text-white tracking-tight leading-tight">
          PORTFLOW — Smart Port Operations & Maritime Logistics Platform
        </h1>

        <p className="text-[#A8B3BA] text-sm sm:text-base max-w-3xl mx-auto leading-relaxed">
          A comprehensive UX/UI case study and design system exploring modern B2B maritime software, real-time telemetry dashboards, and mission-critical logistics UX.
        </p>

        {/* Presentation Jump Bar + Export PDF */}
        <div className="flex flex-wrap items-center justify-center gap-2 pt-4 text-xs font-mono">
          {[
            { id: 'all', label: 'All 15 Sections' },
            { id: 'overview', label: '01-03 Overview & Challenge' },
            { id: 'strategy', label: '04-06 UX & Wireframes' },
            { id: 'screens', label: '07-12 Interface Showcase' },
            { id: 'responsive', label: '13-15 Responsive & Showcase' },
          ].map((tab) => (
            <button
              key={tab.id}
              onClick={() => setActiveSection(tab.id)}
              className={`px-3.5 py-1.5 rounded-xl border transition-all cursor-pointer font-bold ${
                activeSection === tab.id
                  ? 'bg-[#54D68C] text-[#07141F] border-[#54D68C] shadow-md shadow-[#54D68C]/20'
                  : 'bg-[#0D202D] text-[#A8B3BA] border-[#1677A8]/40 hover:text-white hover:border-[#1677A8]'
              }`}
            >
              {tab.label}
            </button>
          ))}
          <button
            onClick={() => window.print()}
            className="px-3.5 py-1.5 rounded-xl border bg-[#050E16] text-[#38BDF8] border-[#1677A8]/50 hover:bg-[#1677A8]/20 hover:text-white transition-all cursor-pointer font-bold flex items-center gap-1.5"
            title="Print or Save Case Study as PDF"
          >
            <FileText className="w-3.5 h-3.5" />
            <span>Save / Print PDF</span>
          </button>
        </div>
      </div>

      {/* ─────────────────────────────────────────────────────────────
          SECTION 01: COVER
      ───────────────────────────────────────────────────────────── */}
      {(activeSection === 'all' || activeSection === 'overview') && (
        <section id="section-01" className="space-y-6">
          <div className="flex items-center justify-between border-b border-[#1677A8]/30 pb-3">
            <div className="flex items-center gap-2">
              <span className="px-2 py-0.5 rounded bg-[#1677A8]/30 text-[#38BDF8] text-xs font-mono font-bold">SECTION 01</span>
              <h2 className="text-xl sm:text-2xl font-bold font-heading text-white">Cover Presentation & Hero Showcase</h2>
            </div>
            <span className="text-xs font-mono text-[#54D68C]">High-Fidelity Visual</span>
          </div>

          <div className="rounded-2xl bg-gradient-to-b from-[#0D202D] to-[#07141F] border border-[#1677A8]/50 p-6 sm:p-10 shadow-2xl relative overflow-hidden">
            <div className="absolute top-0 right-0 w-96 h-96 bg-[#1677A8]/10 rounded-full blur-3xl pointer-events-none" />
            
            <div className="relative z-10 space-y-6">
              <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-4 border-b border-[#1677A8]/30 pb-6">
                <div>
                  <PortflowLogo size="lg" variant="full" />
                  <p className="text-xs font-mono text-[#54D68C] mt-2">NEXT-GEN MARITIME OPERATING SYSTEM</p>
                </div>
                <div className="flex items-center gap-3">
                  <span className="px-3 py-1 rounded-lg bg-[#050E16] border border-[#1677A8]/30 text-xs font-mono text-slate-300">
                    Version 2.4.0 • Enterprise Release
                  </span>
                  <div className="w-2.5 h-2.5 rounded-full bg-[#54D68C] animate-pulse" />
                </div>
              </div>

              {/* Cover Mockup Preview Box */}
              <div className="rounded-xl border border-[#1677A8]/40 bg-[#050E16] p-4 sm:p-6 shadow-inner space-y-4">
                <div className="flex items-center justify-between text-xs font-mono text-[#A8B3BA] border-b border-[#1677A8]/20 pb-3">
                  <span className="flex items-center gap-2">
                    <span className="w-2 h-2 rounded-full bg-rose-500" />
                    <span className="w-2 h-2 rounded-full bg-amber-500" />
                    <span className="w-2 h-2 rounded-full bg-emerald-500" />
                    <span className="ml-2 text-slate-400">portflow.maritime.os / master-console</span>
                  </span>
                  <span className="text-[#54D68C]">PORT OF ROTTERDAM [NLRTM] • LIVE 24H</span>
                </div>

                <div className="grid grid-cols-1 lg:grid-cols-3 gap-4 pt-2">
                  <div className="lg:col-span-2 space-y-3">
                    <h3 className="text-2xl sm:text-3xl font-black font-heading text-white leading-tight">
                      Orchestrate vessels, berths, and container yards from a single real-time intelligence layer.
                    </h3>
                    <p className="text-xs text-[#A8B3BA] leading-relaxed">
                      Unified deepwater berth scheduling, automated AIS vessel tracking, and AI-driven container stacking algorithms built for global maritime terminals.
                    </p>
                    <div className="flex flex-wrap gap-2 pt-2">
                      <span className="px-2.5 py-1 rounded bg-[#1677A8]/20 border border-[#1677A8]/40 text-[#38BDF8] text-[11px] font-mono font-bold">
                        ⚡ 32% Faster Turnaround
                      </span>
                      <span className="px-2.5 py-1 rounded bg-[#54D68C]/20 border border-[#54D68C]/40 text-[#54D68C] text-[11px] font-mono font-bold">
                        ⚓ 0 Demurrage Penalties
                      </span>
                      <span className="px-2.5 py-1 rounded bg-amber-500/20 border border-amber-500/40 text-amber-300 text-[11px] font-mono font-bold">
                        🛰️ Real-time AIS Stream
                      </span>
                    </div>
                  </div>

                  <div className="rounded-xl bg-[#07141F] border border-[#1677A8]/40 p-4 space-y-3 flex flex-col justify-between">
                    <div className="space-y-2">
                      <div className="text-[11px] font-mono text-[#54D68C] uppercase font-bold">Live Port Telemetry</div>
                      <div className="text-2xl font-bold font-mono text-white">42 Vessels Inbound</div>
                      <p className="text-[11px] text-[#A8B3BA]">Next deep draught tidal window opens in 01h 45m.</p>
                    </div>
                    {onNavigateToView && (
                      <button
                        onClick={() => onNavigateToView('dashboard')}
                        className="w-full py-2 rounded-lg bg-[#54D68C] text-[#07141F] font-bold text-xs flex items-center justify-center gap-1.5 hover:bg-[#48be7c] transition-colors"
                      >
                        <span>Launch Live Dashboard</span>
                        <ArrowRight className="w-3.5 h-3.5" />
                      </button>
                    )}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>
      )}

      {/* ─────────────────────────────────────────────────────────────
          SECTION 02 & 03: PROJECT OVERVIEW & THE CHALLENGE
      ───────────────────────────────────────────────────────────── */}
      {(activeSection === 'all' || activeSection === 'overview') && (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          
          {/* SECTION 02: OVERVIEW */}
          <section id="section-02" className="rounded-2xl bg-[#0D202D] border border-[#1677A8]/40 p-6 space-y-4">
            <div className="flex items-center gap-2 border-b border-[#1677A8]/30 pb-3">
              <span className="px-2 py-0.5 rounded bg-[#1677A8]/30 text-[#38BDF8] text-xs font-mono font-bold">SECTION 02</span>
              <h2 className="text-lg font-bold font-heading text-white">Project Overview</h2>
            </div>

            <div className="space-y-3 text-xs leading-relaxed text-[#A8B3BA]">
              <div>
                <strong className="text-white block font-mono text-[11px] uppercase text-[#54D68C] mb-1">What PORTFLOW Is:</strong>
                <p>
                  PORTFLOW is a high-performance B2B maritime software platform engineered for modern port authorities, container terminal operators, and international shipping alliances.
                </p>
              </div>

              <div>
                <strong className="text-white block font-mono text-[11px] uppercase text-[#38BDF8] mb-1">Who It Serves:</strong>
                <p>
                  Harbor Masters, Chief VTS Officers, Terminal Directors, Yard Staging Planners, and Liner Fleet Coordinators overseeing high-throughput commercial ports.
                </p>
              </div>

              <div>
                <strong className="text-white block font-mono text-[11px] uppercase text-amber-300 mb-1">What Problem It Solves:</strong>
                <p>
                  Replaces obsolete legacy spreadsheets and disjointed radio calls with an intelligent, synchronized maritime operating system that optimizes vessel routing, berth utilization, and crane allocation.
                </p>
              </div>
            </div>
          </section>

          {/* SECTION 03: THE CHALLENGE */}
          <section id="section-03" className="rounded-2xl bg-[#0D202D] border border-[#1677A8]/40 p-6 space-y-4">
            <div className="flex items-center gap-2 border-b border-[#1677A8]/30 pb-3">
              <span className="px-2 py-0.5 rounded bg-rose-500/20 text-rose-300 text-xs font-mono font-bold">SECTION 03</span>
              <h2 className="text-lg font-bold font-heading text-white">The Maritime Challenge</h2>
            </div>

            <div className="space-y-2.5 text-xs text-[#A8B3BA]">
              <div className="p-3 rounded-xl bg-[#050E16] border border-[#1677A8]/30 space-y-1">
                <div className="font-bold text-rose-300 flex items-center gap-1.5">
                  <AlertTriangle className="w-3.5 h-3.5" />
                  <span>1. Fragmented Legacy Systems</span>
                </div>
                <p className="text-[11px]">Siloed VHF logs, disparate AIS receivers, and disconnected TOS mainframes prevent cross-department coordination.</p>
              </div>

              <div className="p-3 rounded-xl bg-[#050E16] border border-[#1677A8]/30 space-y-1">
                <div className="font-bold text-amber-300 flex items-center gap-1.5">
                  <Eye className="w-3.5 h-3.5" />
                  <span>2. Limited Real-Time Visibility</span>
                </div>
                <p className="text-[11px]">Unforeseen weather shifts, tidal draft lockouts, and anchorage pileups cause cascading delays without live alerts.</p>
              </div>

              <div className="p-3 rounded-xl bg-[#050E16] border border-[#1677A8]/30 space-y-1">
                <div className="font-bold text-sky-300 flex items-center gap-1.5">
                  <Workflow className="w-3.5 h-3.5" />
                  <span>3. Complex Multi-Stakeholder Workflows</span>
                </div>
                <p className="text-[11px]">Pilots, tug masters, customs agents, and quay gangs must synchronize timing within minutes to avoid costly demurrage.</p>
              </div>

              <div className="p-3 rounded-xl bg-[#050E16] border border-[#1677A8]/30 space-y-1">
                <div className="font-bold text-slate-300 flex items-center gap-1.5">
                  <Clock className="w-3.5 h-3.5" />
                  <span>4. Operational Inefficiency & Fuel Burn</span>
                </div>
                <p className="text-[11px]">Idling vessels burn up to 40 MT of bunker fuel daily while waiting for unplanned berth vacancies.</p>
              </div>
            </div>
          </section>

        </div>
      )}

      {/* ─────────────────────────────────────────────────────────────
          SECTION 04: UX STRATEGY (Personas, Journeys, Information Architecture)
      ───────────────────────────────────────────────────────────── */}
      {(activeSection === 'all' || activeSection === 'strategy') && (
        <section id="section-04" className="space-y-6">
          <div className="flex items-center justify-between border-b border-[#1677A8]/30 pb-3">
            <div className="flex items-center gap-2">
              <span className="px-2 py-0.5 rounded bg-[#1677A8]/30 text-[#38BDF8] text-xs font-mono font-bold">SECTION 04</span>
              <h2 className="text-xl sm:text-2xl font-bold font-heading text-white">UX Strategy & Maritime Architecture</h2>
            </div>
            <span className="text-xs font-mono text-[#54D68C]">Personas & Journey Mapping</span>
          </div>

          {/* Persona Grid */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {personas.map((persona, idx) => (
              <div key={idx} className="p-5 rounded-2xl bg-[#0D202D] border border-[#1677A8]/40 space-y-4 flex flex-col justify-between shadow-xl">
                <div className="space-y-3">
                  <div className="flex items-center justify-between">
                    <span className="px-2 py-0.5 rounded bg-[#1677A8]/30 text-[#54D68C] text-[10px] font-mono font-bold">
                      PERSONA 0{idx + 1}
                    </span>
                    <span className="text-[10px] font-mono text-slate-400">{persona.avatar}</span>
                  </div>

                  <div>
                    <h3 className="font-bold font-heading text-white text-base leading-snug">{persona.role}</h3>
                    <p className="text-[11px] text-[#38BDF8] font-mono">{persona.location}</p>
                  </div>

                  <div className="space-y-2 text-xs">
                    <div>
                      <span className="font-bold text-white block text-[11px]">Primary Objective:</span>
                      <p className="text-[#A8B3BA] leading-tight">{persona.goal}</p>
                    </div>

                    <div>
                      <span className="font-bold text-rose-300 block text-[11px]">Bottleneck:</span>
                      <p className="text-[#A8B3BA] leading-tight">{persona.painPoint}</p>
                    </div>
                  </div>
                </div>

                <div className="p-3 rounded-xl bg-[#050E16] border border-[#1677A8]/30 text-xs space-y-1">
                  <span className="font-mono text-[#54D68C] font-bold block text-[10px]">PORTFLOW UX OUTCOME:</span>
                  <p className="text-slate-200 text-[11px]">{persona.solution}</p>
                  <div className="pt-1 text-[10px] font-mono text-[#38BDF8] font-bold">✓ {persona.impact}</div>
                </div>
              </div>
            ))}
          </div>

          {/* User Journey Roadmap */}
          <div className="rounded-2xl bg-[#0D202D] border border-[#1677A8]/40 p-6 space-y-4 shadow-xl">
            <h3 className="text-base font-bold font-heading text-white flex items-center gap-2">
              <Workflow className="w-4 h-4 text-[#54D68C]" />
              <span>End-to-End Maritime Operational User Journey</span>
            </h3>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-3">
              {userJourneySteps.map((step, idx) => (
                <div key={idx} className="p-3.5 rounded-xl bg-[#050E16] border border-[#1677A8]/30 text-xs space-y-2 flex flex-col justify-between">
                  <div className="space-y-1">
                    <div className="text-[#54D68C] font-mono font-bold text-[10px]">{step.step}</div>
                    <div className="text-white font-bold text-[11px]">{step.actor}</div>
                    <p className="text-[#A8B3BA] text-[11px] leading-tight">{step.action}</p>
                  </div>
                  <span className="inline-block px-2 py-0.5 rounded bg-[#1677A8]/20 text-[#38BDF8] text-[10px] font-mono font-bold self-start mt-2">
                    ● {step.status}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* ─────────────────────────────────────────────────────────────
          SECTION 05: DESIGN DIRECTION (Typography, Colors, Grid, Brand)
      ───────────────────────────────────────────────────────────── */}
      {(activeSection === 'all' || activeSection === 'strategy') && (
        <section id="section-05" className="space-y-6">
          <div className="flex items-center justify-between border-b border-[#1677A8]/30 pb-3">
            <div className="flex items-center gap-2">
              <span className="px-2 py-0.5 rounded bg-[#1677A8]/30 text-[#38BDF8] text-xs font-mono font-bold">SECTION 05</span>
              <h2 className="text-xl sm:text-2xl font-bold font-heading text-white">Design Direction & Design System</h2>
            </div>
            <span className="text-xs font-mono text-[#54D68C]">Tokens & Geometry</span>
          </div>

          {/* Color Tokens */}
          <div className="space-y-3">
            <h3 className="text-sm font-bold font-mono text-[#38BDF8] uppercase tracking-wider">1. Calibrated Maritime Palette</h3>
            <div className="grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-8 gap-3">
              {colorTokens.map((token) => (
                <div key={token.hex} className="rounded-xl border border-[#1677A8]/30 bg-[#0D202D] overflow-hidden shadow-md">
                  <div className="h-16 w-full flex items-end p-2 border-b border-black/20" style={{ backgroundColor: token.hex }}>
                    <span className={`text-[10px] font-mono font-bold px-1.5 py-0.5 rounded shadow ${
                      token.darkText ? 'bg-black/80 text-white' : 'bg-white/90 text-black'
                    }`}>
                      {token.hex}
                    </span>
                  </div>
                  <div className="p-2 space-y-0.5">
                    <div className="font-bold text-white text-[11px] truncate">{token.name}</div>
                    <p className="text-[10px] text-[#A8B3BA] leading-tight line-clamp-2">{token.role}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Typography Scale */}
          <div className="space-y-3 pt-2">
            <h3 className="text-sm font-bold font-mono text-[#54D68C] uppercase tracking-wider">2. Typographic Scale & Mathematical Ratio</h3>
            <div className="rounded-xl bg-[#0D202D] border border-[#1677A8]/30 divide-y divide-[#1677A8]/20 overflow-hidden">
              {typographyScale.map((t, idx) => (
                <div key={idx} className="p-3.5 flex flex-col md:flex-row md:items-center justify-between gap-3 text-xs">
                  <div className="md:w-1/3 space-y-0.5">
                    <div className="font-mono text-[#54D68C] font-bold text-[11px]">{t.level}</div>
                    <div className="text-[10px] text-[#A8B3BA]">{t.font} • {t.size}</div>
                  </div>
                  <div className="md:w-2/3">
                    <p className="text-white font-medium truncate text-xs sm:text-sm">{t.example}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* ─────────────────────────────────────────────────────────────
          SECTION 06: WIREFRAMES (Low-Fidelity Blueprints)
      ───────────────────────────────────────────────────────────── */}
      {(activeSection === 'all' || activeSection === 'strategy') && (
        <section id="section-06" className="space-y-6">
          <div className="flex items-center justify-between border-b border-[#1677A8]/30 pb-3">
            <div className="flex items-center gap-2">
              <span className="px-2 py-0.5 rounded bg-[#1677A8]/30 text-[#38BDF8] text-xs font-mono font-bold">SECTION 06</span>
              <h2 className="text-xl sm:text-2xl font-bold font-heading text-white">Wireframes & Structural Blueprints</h2>
            </div>
            <span className="text-xs font-mono text-slate-400">Low-Fidelity Architecture</span>
          </div>

          <div className="rounded-2xl bg-[#0D202D] border border-[#1677A8]/40 p-6 space-y-4 shadow-xl">
            {/* Wireframe Switcher */}
            <div className="flex items-center gap-2 border-b border-[#1677A8]/30 pb-3">
              {[
                { id: 'home', label: 'Landing Architecture' },
                { id: 'vessel', label: 'Vessel AIS Radar Blueprint' },
                { id: 'yard', label: 'Yard Staging Matrix Blueprint' },
              ].map((tab) => (
                <button
                  key={tab.id}
                  onClick={() => setActiveWireframeTab(tab.id as any)}
                  className={`px-3 py-1 rounded-lg text-xs font-mono font-bold transition-all cursor-pointer ${
                    activeWireframeTab === tab.id
                      ? 'bg-[#1677A8] text-white border border-[#38BDF8]'
                      : 'bg-[#050E16] text-[#A8B3BA] hover:text-white'
                  }`}
                >
                  {tab.label}
                </button>
              ))}
            </div>

            {/* Blueprint Wireframe Canvas */}
            <div className="p-6 rounded-xl bg-[#050E16] border border-[#1677A8]/30 font-mono text-xs text-slate-400 space-y-4 min-h-[300px] flex flex-col justify-center">
              {activeWireframeTab === 'home' && (
                <div className="space-y-3">
                  <div className="border border-dashed border-[#1677A8]/60 p-3 rounded text-center text-[#38BDF8]">
                    [ GLOBAL NAVIGATION BAR: Logo | Solutions | Platform | Vessels | ROI Calculator | Schedule Demo CTA ]
                  </div>
                  <div className="grid grid-cols-3 gap-3">
                    <div className="col-span-2 border border-dashed border-[#1677A8]/60 p-6 rounded space-y-2">
                      <div className="h-4 bg-[#1677A8]/30 w-3/4 rounded" />
                      <div className="h-3 bg-[#1677A8]/20 w-1/2 rounded" />
                      <div className="h-8 bg-[#54D68C]/20 w-1/3 rounded mt-4 border border-[#54D68C]/40 flex items-center justify-center text-[#54D68C] font-bold">
                        [ PRIMARY CONVERSION CTA ]
                      </div>
                    </div>
                    <div className="border border-dashed border-[#1677A8]/60 p-4 rounded text-center flex items-center justify-center text-slate-400">
                      [ REAL-TIME AIS RADAR PREVIEW WIDGET ]
                    </div>
                  </div>
                  <div className="grid grid-cols-4 gap-2">
                    {['Vessel Tracking', 'Berth Optimizer', 'Yard Staging', 'TOS Connector'].map((m) => (
                      <div key={m} className="border border-dashed border-[#1677A8]/40 p-3 rounded text-center text-[10px]">
                        [ {m} MODULE ]
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {activeWireframeTab === 'vessel' && (
                <div className="space-y-3">
                  <div className="border border-dashed border-[#1677A8]/60 p-3 rounded flex justify-between text-[#38BDF8]">
                    <span>[ AIS LIVE FEED: 1,420 Active Transponders ]</span>
                    <span>[ FILTERS: Status | Draught | ETA | Quay ]</span>
                  </div>
                  <div className="grid grid-cols-4 gap-3">
                    <div className="border border-dashed border-[#1677A8]/40 p-4 rounded text-center flex items-center justify-center">
                      [ VESSEL QUEUE & IMO DIRECTORY ]
                    </div>
                    <div className="col-span-3 border border-dashed border-[#54D68C]/50 p-8 rounded text-center flex flex-col items-center justify-center space-y-2">
                      <span className="text-[#54D68C] font-bold">[ BATHYMETRIC FAIRWAY CHANNEL SVG RADAR ]</span>
                      <span className="text-[10px] text-slate-500">Inbound Routes | Speed Vectors | Pilot Stations Alpha & Bravo</span>
                    </div>
                  </div>
                </div>
              )}

              {activeWireframeTab === 'yard' && (
                <div className="space-y-3">
                  <div className="border border-dashed border-[#1677A8]/60 p-3 rounded flex justify-between text-amber-300">
                    <span>[ 3D CONTAINER STACKING MATRIX ]</span>
                    <span>[ TEU SATURATION: 82.4% ]</span>
                  </div>
                  <div className="grid grid-cols-6 gap-2">
                    {['Bay 01 (Dry)', 'Bay 02 (Reefer)', 'Bay 03 (Hazmat)', 'Bay 04 (Empty)', 'Bay 05 (Export)', 'Bay 06 (Rail)'].map((b) => (
                      <div key={b} className="border border-dashed border-[#1677A8]/40 p-4 rounded text-center text-[10px] space-y-1">
                        <div>{b}</div>
                        <div className="h-8 bg-[#1677A8]/20 rounded" />
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </div>
          </div>
        </section>
      )}

      {/* ─────────────────────────────────────────────────────────────
          SECTION 07-12: HIGH-FIDELITY INTERFACE SUITE (Homepage, Solutions, Platform, Dashboard, Vessel, Cargo)
      ───────────────────────────────────────────────────────────── */}
      {(activeSection === 'all' || activeSection === 'screens') && (
        <section id="section-07" className="space-y-8">
          <div className="flex items-center justify-between border-b border-[#1677A8]/30 pb-3">
            <div className="flex items-center gap-2">
              <span className="px-2 py-0.5 rounded bg-[#54D68C] text-[#07141F] text-xs font-mono font-bold">SECTIONS 07 - 12</span>
              <h2 className="text-xl sm:text-2xl font-bold font-heading text-white">Product Interface & Screen Showcase</h2>
            </div>
            <span className="text-xs font-mono text-[#38BDF8]">Live Screen Explorer</span>
          </div>

          {/* Section 07: Homepage Design Showcase */}
          <div id="section-07-home" className="rounded-2xl bg-[#0D202D] border border-[#1677A8]/40 p-6 space-y-5 shadow-xl">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-[#1677A8]/30 pb-3">
              <div>
                <span className="text-[10px] font-mono text-[#54D68C] uppercase font-bold">SECTION 07: HOMEPAGE</span>
                <h3 className="text-xl font-bold font-heading text-white">Full B2B Website Design &amp; Conversion Funnel</h3>
              </div>
              {onNavigateToView && (
                <button
                  onClick={() => onNavigateToView('overview')}
                  className="px-3.5 py-1.5 rounded-lg bg-[#050E16] border border-[#1677A8]/50 text-[#38BDF8] hover:text-white text-xs font-mono font-bold flex items-center gap-1.5 cursor-pointer self-start"
                >
                  <span>Open Live Homepage</span>
                  <ExternalLink className="w-3.5 h-3.5" />
                </button>
              )}
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-4 rounded-xl bg-[#050E16] border border-[#1677A8]/30 p-5">
              <div className="lg:col-span-7 space-y-3">
                <span className="inline-block px-2 py-0.5 rounded bg-[#54D68C]/15 text-[#54D68C] text-[10px] font-mono font-bold">
                  ABOVE-THE-FOLD HERO + LIVE TELEMETRY PREVIEW
                </span>
                <h4 className="text-lg font-bold font-heading text-white">
                  Digital Operating System for Modern Ports &amp; Maritime Logistics
                </h4>
                <p className="text-xs text-[#A8B3BA] leading-relaxed">
                  Structured around enterprise buyer clarity: immediate value proposition, live operational KPIs, interactive radar &amp; container search widgets embedded right in the marketing flow, and dual conversion paths (Request Demo + Live Console).
                </p>
                <div className="grid grid-cols-3 gap-2 pt-1 text-[11px] font-mono">
                  <div className="p-2.5 rounded-lg bg-[#0D202D] border border-[#1677A8]/30">
                    <div className="text-[#54D68C] font-bold">25+ Ports</div>
                    <div className="text-[#A8B3BA] text-[10px]">Trusted Network</div>
                  </div>
                  <div className="p-2.5 rounded-lg bg-[#0D202D] border border-[#1677A8]/30">
                    <div className="text-[#38BDF8] font-bold">99.98% SLA</div>
                    <div className="text-[#A8B3BA] text-[10px]">AIS + EDI Sync</div>
                  </div>
                  <div className="p-2.5 rounded-lg bg-[#0D202D] border border-[#1677A8]/30">
                    <div className="text-white font-bold">3.8x ROI</div>
                    <div className="text-[#A8B3BA] text-[10px]">90-Day Payback</div>
                  </div>
                </div>
              </div>
              <div className="lg:col-span-5 rounded-xl bg-[#07141F] border border-[#1677A8]/40 p-4 space-y-2.5 text-xs font-mono">
                <div className="flex items-center justify-between text-[#A8B3BA] border-b border-[#1677A8]/20 pb-2">
                  <span>HOMEPAGE SECTION FLOW</span>
                  <span className="text-[#54D68C]">8 Modules</span>
                </div>
                {[
                  '01. Command Header & Port Switcher',
                  '02. Hero + Interactive Radar Preview',
                  '03. Enterprise Value Metrics Strip',
                  '04. Four Core Solution Pillars',
                  '05. Live Container Timeline Search',
                  '06. Conversion Demo Funnel & Footer',
                ].map((row) => (
                  <div key={row} className="px-2.5 py-1.5 rounded bg-[#050E16] border border-[#1677A8]/20 text-slate-200 text-[11px]">
                    {row}
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Section 08: Solution Areas Grid */}
          <div id="section-08" className="space-y-4">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                <span className="text-xs font-mono text-[#54D68C] font-bold">SECTION 08:</span>
                <h3 className="text-lg font-bold font-heading text-white">Four Core Enterprise Solution Pillars</h3>
              </div>
              {onNavigateToView && (
                <button
                  onClick={() => onNavigateToView('solutions')}
                  className="text-xs font-mono text-[#38BDF8] hover:underline font-bold cursor-pointer flex items-center gap-1"
                >
                  <span>Explore Solutions</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </button>
              )}
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {solutionAreas.map((sol, idx) => {
                const Icon = sol.icon;
                return (
                  <div key={idx} className={`p-5 rounded-2xl bg-gradient-to-br ${sol.color} border border-[#1677A8]/40 space-y-3`}>
                    <div className="flex items-center justify-between">
                      <div className="p-2 rounded-xl bg-[#07141F] border border-[#1677A8]/40 text-[#54D68C]">
                        <Icon className="w-5 h-5" style={{ color: sol.accent }} />
                      </div>
                      <span className="text-[11px] font-mono text-slate-300 font-bold px-2 py-0.5 rounded bg-[#07141F]">
                        {sol.stats}
                      </span>
                    </div>

                    <h4 className="text-base font-bold font-heading text-white">{sol.title}</h4>
                    <p className="text-xs text-[#A8B3BA] leading-relaxed">{sol.desc}</p>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Section 09: Platform Interface Showcase */}
          <div id="section-09" className="rounded-2xl bg-[#0D202D] border border-[#1677A8]/40 p-6 space-y-5 shadow-xl">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-[#1677A8]/30 pb-3">
              <div>
                <span className="text-[10px] font-mono text-[#38BDF8] uppercase font-bold">SECTION 09: PLATFORM</span>
                <h3 className="text-xl font-bold font-heading text-white">Unified Maritime Operating System Interface</h3>
              </div>
              {onNavigateToView && (
                <button
                  onClick={() => onNavigateToView('platform')}
                  className="px-3.5 py-1.5 rounded-lg bg-[#050E16] border border-[#1677A8]/50 text-[#38BDF8] hover:text-white text-xs font-mono font-bold flex items-center gap-1.5 cursor-pointer self-start"
                >
                  <span>Open Live Platform</span>
                  <ExternalLink className="w-3.5 h-3.5" />
                </button>
              )}
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-xs font-mono">
              <div className="p-4 rounded-xl bg-[#050E16] border border-[#1677A8]/30 space-y-2">
                <div className="text-[#38BDF8] font-bold">01. INGESTION LAYER</div>
                <div className="text-white font-bold font-heading text-sm">AIS, OCR Gates &amp; TOS Bridges</div>
                <p className="text-[11px] text-[#A8B3BA] font-sans">
                  Direct bidirectional adapters for Navis N4, EDIFACT 310/315 messages, VTS coastal radar, and reefer IoT telemetry.
                </p>
              </div>
              <div className="p-4 rounded-xl bg-[#050E16] border border-[#54D68C]/40 space-y-2">
                <div className="text-[#54D68C] font-bold">02. INTELLIGENCE KERNEL</div>
                <div className="text-white font-bold font-heading text-sm">Predictive Turnaround &amp; Berth Engine</div>
                <p className="text-[11px] text-[#A8B3BA] font-sans">
                  Matches vessel LOA and dynamic tidal bathymetry against STS crane availability to minimize anchorage burn.
                </p>
              </div>
              <div className="p-4 rounded-xl bg-[#050E16] border border-[#1677A8]/30 space-y-2">
                <div className="text-amber-300 font-bold">03. EXECUTION LAYER</div>
                <div className="text-white font-bold font-heading text-sm">Harbor Master &amp; Dispatch Cockpits</div>
                <p className="text-[11px] text-[#A8B3BA] font-sans">
                  Role-calibrated control rooms with keyboard shortcuts, live exception queues, and auditable dispatch logs.
                </p>
              </div>
            </div>
          </div>

          {/* Section 10: Interactive Dashboard Showcase (Overview, Vessels, Cargo, Analytics, Alerts) */}
          <div className="rounded-2xl bg-[#0D202D] border border-[#1677A8]/50 p-6 space-y-6 shadow-2xl">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-[#1677A8]/30 pb-4">
              <div>
                <span className="text-[10px] font-mono text-[#54D68C] uppercase font-bold">SECTION 10: ENTERPRISE DASHBOARD SUITE</span>
                <h3 className="text-xl font-bold font-heading text-white">Full Operations Center</h3>
              </div>

              {/* Tab Navigation */}
              <div className="flex flex-wrap gap-1.5 text-xs font-mono">
                {(['overview', 'vessels', 'cargo', 'analytics', 'alerts'] as const).map((tab) => (
                  <button
                    key={tab}
                    onClick={() => setActiveDashboardTab(tab)}
                    className={`px-3 py-1 rounded-lg uppercase font-bold transition-all cursor-pointer ${
                      activeDashboardTab === tab
                        ? 'bg-[#54D68C] text-[#07141F] shadow'
                        : 'bg-[#050E16] text-[#A8B3BA] hover:text-white border border-[#1677A8]/30'
                    }`}
                  >
                    {tab}
                  </button>
                ))}
              </div>
            </div>

            {/* Dynamic Dashboard View Preview */}
            <div className="p-4 sm:p-6 rounded-xl bg-[#050E16] border border-[#1677A8]/30 space-y-4">
              {activeDashboardTab === 'overview' && (
                <div className="space-y-4">
                  <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 text-xs font-mono">
                    <div className="p-3 rounded-lg bg-[#07141F] border border-[#1677A8]/30">
                      <span className="text-[#A8B3BA] block text-[10px]">ACTIVE INBOUND</span>
                      <span className="text-lg font-bold text-white">18 Vessels</span>
                    </div>
                    <div className="p-3 rounded-lg bg-[#07141F] border border-[#1677A8]/30">
                      <span className="text-[#A8B3BA] block text-[10px]">BERTH OCCUPANCY</span>
                      <span className="text-lg font-bold text-[#54D68C]">92.4%</span>
                    </div>
                    <div className="p-3 rounded-lg bg-[#07141F] border border-[#1677A8]/30">
                      <span className="text-[#A8B3BA] block text-[10px]">STS CRANE MOVES</span>
                      <span className="text-lg font-bold text-[#38BDF8]">34.8 / Hr</span>
                    </div>
                    <div className="p-3 rounded-lg bg-[#07141F] border border-[#1677A8]/30">
                      <span className="text-[#A8B3BA] block text-[10px]">TIDAL WINDOW</span>
                      <span className="text-lg font-bold text-amber-300">+2.4M (Open)</span>
                    </div>
                  </div>
                  <p className="text-xs text-[#A8B3BA]">
                    The Master Overview consolidates live radar tracking, berth occupation matrices, STS crane move rates, and automatic weather warnings in a unified, zero-clutter mission interface.
                  </p>
                </div>
              )}

              {activeDashboardTab === 'vessels' && (
                <div className="space-y-3 text-xs font-mono">
                  <div className="p-3 rounded-lg bg-[#07141F] border border-[#1677A8]/30 flex justify-between items-center">
                    <span className="text-white font-bold">CMA CGM JACQUES SAADÉ (IMO 9839179)</span>
                    <span className="text-[#54D68C]">APPROACHING • ETA 14:35 UTC</span>
                  </div>
                  <div className="p-3 rounded-lg bg-[#07141F] border border-[#1677A8]/30 flex justify-between items-center">
                    <span className="text-white font-bold">EVER GIVEN (IMO 9811000)</span>
                    <span className="text-amber-300">DELAYED (+45M) • PILOT AT SEA</span>
                  </div>
                  <div className="p-3 rounded-lg bg-[#07141F] border border-[#1677A8]/30 flex justify-between items-center">
                    <span className="text-white font-bold">MAERSK MC-KINNEY MOLLER (IMO 9619907)</span>
                    <span className="text-[#38BDF8]">DOCKED • BERTH M2-01</span>
                  </div>
                </div>
              )}

              {activeDashboardTab === 'cargo' && (
                <div className="space-y-3 text-xs font-mono">
                  <div className="p-3 rounded-lg bg-[#07141F] border border-[#1677A8]/30 flex justify-between items-center">
                    <span className="text-white">MSKU-847291-0 • 40ft High Cube Reefer</span>
                    <span className="text-rose-400">HOLD: CUSTOMS SCAN REQ</span>
                  </div>
                  <div className="p-3 rounded-lg bg-[#07141F] border border-[#1677A8]/30 flex justify-between items-center">
                    <span className="text-white">CMAU-293810-4 • 20ft Standard IMO Class 3</span>
                    <span className="text-[#54D68C]">STAGED: YARD BLOCK C-04</span>
                  </div>
                </div>
              )}

              {activeDashboardTab === 'analytics' && (
                <div className="p-4 rounded-lg bg-[#07141F] border border-[#1677A8]/30 text-xs space-y-2">
                  <div className="flex justify-between font-mono text-[#54D68C]">
                    <span>HISTORICAL THROUGHPUT EFFICIENCY</span>
                    <span>+32% YOY</span>
                  </div>
                  <div className="h-12 w-full bg-[#050E16] rounded flex items-end gap-1 p-1">
                    {[40, 55, 45, 60, 75, 80, 70, 85, 90, 95, 92, 100].map((h, i) => (
                      <div key={i} className="flex-1 bg-[#1677A8] hover:bg-[#54D68C] rounded-t transition-colors" style={{ height: `${h}%` }} />
                    ))}
                  </div>
                </div>
              )}

              {activeDashboardTab === 'alerts' && (
                <div className="space-y-2 text-xs font-mono">
                  <div className="p-2.5 rounded bg-amber-500/10 border border-amber-500/30 text-amber-300">
                    ⚠️ Gale Force 7 WNW gusts in Outer Sector 2 (+45m pilot delay for inbound ULCVs).
                  </div>
                  <div className="p-2.5 rounded bg-rose-500/10 border border-rose-500/30 text-rose-300">
                    🚨 Yard Block C reached 88.4% capacity threshold. Automated stacking router diverted 42 TEU.
                  </div>
                </div>
              )}
            </div>

            {/* Action Bar */}
            <div className="flex justify-end gap-3 pt-2">
              {onNavigateToView && (
                <button
                  onClick={() => onNavigateToView('operations')}
                  className="px-4 py-2 rounded-xl bg-[#54D68C] text-[#07141F] font-bold text-xs flex items-center gap-1.5 hover:bg-[#48be7c] transition-colors cursor-pointer"
                >
                  <span>Open Full Dashboard Application</span>
                  <ExternalLink className="w-3.5 h-3.5" />
                </button>
              )}
            </div>
          </div>

          {/* Section 11 & 12: Vessel Tracking & Cargo Tracking Showcases */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            {/* Section 11: Vessel Tracking */}
            <div id="section-11" className="rounded-2xl bg-[#0D202D] border border-[#1677A8]/40 p-6 space-y-4 shadow-xl flex flex-col justify-between">
              <div className="space-y-4">
                <div className="flex items-center justify-between border-b border-[#1677A8]/30 pb-3">
                  <div>
                    <span className="text-[10px] font-mono text-[#54D68C] uppercase font-bold">SECTION 11: VESSEL TRACKING</span>
                    <h3 className="text-lg font-bold font-heading text-white">Live AIS Radar &amp; Approach Control</h3>
                  </div>
                  <Ship className="w-5 h-5 text-[#38BDF8]" />
                </div>

                <div className="rounded-xl bg-[#050E16] border border-[#1677A8]/30 p-4 space-y-3 text-xs font-mono">
                  <div className="flex items-center justify-between text-[#54D68C]">
                    <span>SECTOR: MAAS FAIRWAY CHANNEL</span>
                    <span>DRAUGHT LIMIT: 16.5M</span>
                  </div>
                  <div className="space-y-2">
                    <div className="p-2.5 rounded-lg bg-[#07141F] border border-[#54D68C]/30 flex items-center justify-between">
                      <div>
                        <div className="text-white font-bold">CMA CGM JACQUES SAADÉ</div>
                        <div className="text-[10px] text-[#A8B3BA]">IMO 9839179 • 16.4 kts • Pilot Boarded</div>
                      </div>
                      <span className="px-2 py-0.5 rounded bg-[#54D68C]/15 text-[#54D68C] text-[10px] font-bold">BERTH 03</span>
                    </div>
                    <div className="p-2.5 rounded-lg bg-[#07141F] border border-amber-500/30 flex items-center justify-between">
                      <div>
                        <div className="text-white font-bold">EVER GIVEN</div>
                        <div className="text-[10px] text-[#A8B3BA]">IMO 9811000 • 11.8 kts • Tug Escort</div>
                      </div>
                      <span className="px-2 py-0.5 rounded bg-amber-500/15 text-amber-300 text-[10px] font-bold">+45M DELAY</span>
                    </div>
                  </div>
                </div>
              </div>

              {onNavigateToView && (
                <button
                  onClick={() => onNavigateToView('vessels')}
                  className="w-full py-2.5 rounded-xl bg-[#050E16] hover:bg-[#1677A8]/25 border border-[#1677A8]/50 text-[#38BDF8] font-bold text-xs flex items-center justify-center gap-1.5 transition-colors cursor-pointer"
                >
                  <span>Open Full Vessel Tracking Experience</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </button>
              )}
            </div>

            {/* Section 12: Cargo Tracking */}
            <div id="section-12" className="rounded-2xl bg-[#0D202D] border border-[#1677A8]/40 p-6 space-y-4 shadow-xl flex flex-col justify-between">
              <div className="space-y-4">
                <div className="flex items-center justify-between border-b border-[#1677A8]/30 pb-3">
                  <div>
                    <span className="text-[10px] font-mono text-[#38BDF8] uppercase font-bold">SECTION 12: CARGO TRACKING</span>
                    <h3 className="text-lg font-bold font-heading text-white">End-to-End Container &amp; Reefer Timeline</h3>
                  </div>
                  <Boxes className="w-5 h-5 text-[#54D68C]" />
                </div>

                <div className="rounded-xl bg-[#050E16] border border-[#1677A8]/30 p-4 space-y-3 text-xs font-mono">
                  <div className="flex items-center justify-between">
                    <span className="text-white font-bold">CONTAINER #PFL-48291</span>
                    <span className="text-[#54D68C] text-[10px]">TEMP: -18.2°C • SEAL INTACT</span>
                  </div>
                  <div className="grid grid-cols-3 sm:grid-cols-6 gap-1.5 text-center text-[10px]">
                    {[
                      { label: 'Picked Up', done: true },
                      { label: 'Port', done: true },
                      { label: 'Loaded', done: true },
                      { label: 'In Transit', active: true },
                      { label: 'Arriving', done: false },
                      { label: 'Delivered', done: false },
                    ].map((st) => (
                      <div
                        key={st.label}
                        className={`p-1.5 rounded border ${
                          st.active
                            ? 'bg-[#1677A8]/30 border-[#38BDF8] text-white font-bold'
                            : st.done
                            ? 'bg-[#54D68C]/15 border-[#54D68C]/40 text-[#54D68C]'
                            : 'bg-[#07141F] border-[#1677A8]/20 text-[#A8B3BA]'
                        }`}
                      >
                        {st.label}
                      </div>
                    ))}
                  </div>
                  <div className="p-2.5 rounded-lg bg-[#07141F] border border-[#1677A8]/20 text-[11px] text-[#A8B3BA]">
                    Live Milestone: Stowed on <strong className="text-white">MV Atlantic Star</strong> (Bay 14 • Row 02) • Pre-Cleared Customs.
                  </div>
                </div>
              </div>

              {onNavigateToView && (
                <button
                  onClick={() => onNavigateToView('cargo')}
                  className="w-full py-2.5 rounded-xl bg-[#050E16] hover:bg-[#1677A8]/25 border border-[#1677A8]/50 text-[#54D68C] font-bold text-xs flex items-center justify-center gap-1.5 transition-colors cursor-pointer"
                >
                  <span>Open Full Container Tracking Experience</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </button>
              )}
            </div>
          </div>
        </section>
      )}

      {/* ─────────────────────────────────────────────────────────────
          SECTION 13: RESPONSIVE DESIGN (Desktop, Tablet, Mobile)
      ───────────────────────────────────────────────────────────── */}
      {(activeSection === 'all' || activeSection === 'responsive') && (
        <section id="section-13" className="space-y-6">
          <div className="flex items-center justify-between border-b border-[#1677A8]/30 pb-3">
            <div className="flex items-center gap-2">
              <span className="px-2 py-0.5 rounded bg-[#1677A8]/30 text-[#38BDF8] text-xs font-mono font-bold">SECTION 13</span>
              <h2 className="text-xl sm:text-2xl font-bold font-heading text-white">Responsive Multi-Device Adaptation</h2>
            </div>
            <span className="text-xs font-mono text-[#54D68C]">Adaptive Breakpoints</span>
          </div>

          <div className="rounded-2xl bg-[#0D202D] border border-[#1677A8]/40 p-6 space-y-6 shadow-xl">
            {/* Device Switcher */}
            <div className="flex items-center justify-center gap-2 border-b border-[#1677A8]/30 pb-4">
              {[
                { id: 'desktop', label: 'Ultra-Wide Desktop (4K/1440p)', icon: Monitor },
                { id: 'laptop', label: 'MacBook Pro 16"', icon: Laptop },
                { id: 'tablet', label: 'iPad Pro 12.9"', icon: Tablet },
                { id: 'mobile', label: 'iPhone 16 Pro', icon: Smartphone },
              ].map((device) => {
                const Icon = device.icon;
                return (
                  <button
                    key={device.id}
                    onClick={() => setActiveDeviceMockup(device.id as any)}
                    className={`px-3.5 py-2 rounded-xl text-xs font-mono font-bold transition-all cursor-pointer flex items-center gap-2 ${
                      activeDeviceMockup === device.id
                        ? 'bg-[#54D68C] text-[#07141F] shadow-lg'
                        : 'bg-[#050E16] text-[#A8B3BA] hover:text-white border border-[#1677A8]/30'
                    }`}
                  >
                    <Icon className="w-4 h-4" />
                    <span className="hidden sm:inline">{device.label}</span>
                  </button>
                );
              })}
            </div>

            {/* Device Frame Render */}
            <div className="p-4 sm:p-8 rounded-xl bg-[#050E16] border border-[#1677A8]/30 flex flex-col items-center justify-center min-h-[350px]">
              {activeDeviceMockup === 'desktop' && (
                <div className="w-full max-w-4xl border-2 border-slate-700 rounded-xl bg-[#07141F] p-4 shadow-2xl space-y-3">
                  <div className="flex items-center justify-between text-[11px] font-mono text-[#A8B3BA] border-b border-[#1677A8]/30 pb-2">
                    <span>PORTFLOW MASTER DESKTOP — 3840 x 2160 (Multi-Monitor VTS Ready)</span>
                    <span className="text-[#54D68C]">● FULL 3-COLUMN RADAR LAYOUT</span>
                  </div>
                  <div className="grid grid-cols-12 gap-3 h-48">
                    <div className="col-span-2 bg-[#0D202D] rounded p-2 text-[10px] font-mono text-[#A8B3BA]">VTS Sidebar</div>
                    <div className="col-span-7 bg-[#050E16] rounded p-4 text-center flex items-center justify-center text-xs font-mono text-[#38BDF8] border border-[#1677A8]/40">
                      Interactive Bathymetric Radar Canvas
                    </div>
                    <div className="col-span-3 bg-[#0D202D] rounded p-2 text-[10px] font-mono text-[#A8B3BA]">Active Alerts & Telemetry</div>
                  </div>
                </div>
              )}

              {activeDeviceMockup === 'laptop' && (
                <div className="w-full max-w-2xl border-2 border-slate-700 rounded-xl bg-[#07141F] p-4 shadow-2xl space-y-3">
                  <div className="flex items-center justify-between text-[11px] font-mono text-[#A8B3BA] border-b border-[#1677A8]/30 pb-2">
                    <span>LAPTOP LAYOUT — 2560 x 1600 (Retina Display)</span>
                    <span className="text-[#38BDF8]">● COLLAPSIBLE DUAL PANEL</span>
                  </div>
                  <div className="grid grid-cols-8 gap-2 h-40">
                    <div className="col-span-2 bg-[#0D202D] rounded p-2 text-[10px] font-mono text-[#A8B3BA]">Nav Flyout</div>
                    <div className="col-span-6 bg-[#050E16] rounded p-3 text-center flex items-center justify-center text-xs font-mono text-[#54D68C] border border-[#1677A8]/40">
                      Condensed Map & Vessel Table
                    </div>
                  </div>
                </div>
              )}

              {activeDeviceMockup === 'tablet' && (
                <div className="w-full max-w-md border-2 border-slate-700 rounded-2xl bg-[#07141F] p-4 shadow-2xl space-y-3">
                  <div className="text-[11px] font-mono text-[#54D68C] text-center border-b border-[#1677A8]/30 pb-2">
                    TABLET / FIELD PILOT VIEW (Touch-Optimized 44px+ Hitboxes)
                  </div>
                  <div className="space-y-2 h-48 overflow-hidden">
                    <div className="bg-[#0D202D] p-2.5 rounded text-xs font-mono text-white flex justify-between">
                      <span>Pilot Dispatched: MV Ever Given</span>
                      <span className="text-[#54D68C]">Boarded</span>
                    </div>
                    <div className="bg-[#050E16] p-4 rounded text-center text-xs font-mono text-[#38BDF8] border border-[#1677A8]/30">
                      Touch Vessel Card Selector & Tug Drag Matrix
                    </div>
                  </div>
                </div>
              )}

              {activeDeviceMockup === 'mobile' && (
                <div className="w-64 border-4 border-slate-700 rounded-3xl bg-[#07141F] p-3 shadow-2xl space-y-2 text-center">
                  <div className="w-16 h-3 bg-black rounded-full mx-auto mb-2" />
                  <div className="text-[10px] font-mono text-[#54D68C] font-bold">PORTFLOW MOBILE DISPATCH</div>
                  <div className="p-3 rounded-xl bg-[#0D202D] border border-[#1677A8]/30 text-left space-y-1">
                    <div className="text-white font-bold text-[11px]">Gate Alert B-04</div>
                    <div className="text-amber-300 text-[10px] font-mono">Truck Queue: 4 mins</div>
                  </div>
                  <div className="p-3 rounded-xl bg-[#54D68C] text-[#07141F] font-bold text-[11px]">
                    Quick Release (NFC Ready)
                  </div>
                </div>
              )}
            </div>
          </div>
        </section>
      )}

      {/* ─────────────────────────────────────────────────────────────
          SECTION 14: PROTOTYPE INTERACTION EXAMPLES
      ───────────────────────────────────────────────────────────── */}
      {(activeSection === 'all' || activeSection === 'responsive') && (
        <section id="section-14" className="space-y-6">
          <div className="flex items-center justify-between border-b border-[#1677A8]/30 pb-3">
            <div className="flex items-center gap-2">
              <span className="px-2 py-0.5 rounded bg-[#1677A8]/30 text-[#38BDF8] text-xs font-mono font-bold">SECTION 14</span>
              <h2 className="text-xl sm:text-2xl font-bold font-heading text-white">Interactive Prototype &amp; Micro-Interactions</h2>
            </div>
            <span className="text-xs font-mono text-[#54D68C]">Functional Sandbox</span>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
            {/* Interaction 1: Filter Chips */}
            <div className="p-5 rounded-2xl bg-[#0D202D] border border-[#1677A8]/40 space-y-3">
              <div className="text-[10px] font-mono text-[#38BDF8] font-bold uppercase">01. Instant Roster Filtering</div>
              <h3 className="text-sm font-bold font-heading text-white">Single-Click Status Switcher</h3>
              <div className="flex gap-1.5 text-[11px] font-mono">
                {(['all', 'approaching', 'docked'] as const).map((f) => (
                  <button
                    key={f}
                    onClick={() => setProtoFilter(f)}
                    className={`px-2.5 py-1 rounded-md capitalize cursor-pointer transition-colors ${
                      protoFilter === f
                        ? 'bg-[#1677A8] text-white font-bold'
                        : 'bg-[#050E16] text-[#A8B3BA] hover:text-white'
                    }`}
                  >
                    {f}
                  </button>
                ))}
              </div>
              <div className="p-3 rounded-xl bg-[#050E16] border border-[#1677A8]/20 text-[11px] font-mono text-slate-300">
                {protoFilter === 'all' && 'Showing all 24 active harbor vessels.'}
                {protoFilter === 'approaching' && 'Filtering 8 inbound vessels in Sector 2.'}
                {protoFilter === 'docked' && 'Filtering 12 moored vessels under STS cranes.'}
              </div>
            </div>

            {/* Interaction 2: Alert Acknowledgment */}
            <div className="p-5 rounded-2xl bg-[#0D202D] border border-[#1677A8]/40 space-y-3">
              <div className="text-[10px] font-mono text-amber-300 font-bold uppercase">02. Alert Triage Feedback</div>
              <h3 className="text-sm font-bold font-heading text-white">One-Tap Exception Acknowledge</h3>
              <div className="p-3 rounded-xl bg-[#050E16] border border-amber-500/30 space-y-2 text-[11px] font-mono">
                <div className="flex justify-between">
                  <span className="text-amber-300 font-bold">Wind Gust Advisory</span>
                  <span className={protoAlertAck ? 'text-[#54D68C]' : 'text-amber-400'}>
                    {protoAlertAck ? 'ACKNOWLEDGED' : 'ACTIVE'}
                  </span>
                </div>
                <button
                  onClick={() => setProtoAlertAck(!protoAlertAck)}
                  className={`w-full py-1.5 rounded-lg font-bold transition-colors cursor-pointer ${
                    protoAlertAck
                      ? 'bg-[#54D68C]/20 text-[#54D68C] border border-[#54D68C]/40'
                      : 'bg-[#1677A8] text-white hover:bg-[#1677A8]/80'
                  }`}
                >
                  {protoAlertAck ? 'Acknowledged ✓ (Reset)' : 'Acknowledge Alert'}
                </button>
              </div>
            </div>

            {/* Interaction 3: Berth Priority Lock */}
            <div className="p-5 rounded-2xl bg-[#0D202D] border border-[#1677A8]/40 space-y-3">
              <div className="text-[10px] font-mono text-[#54D68C] font-bold uppercase">03. Dispatch Confirmation</div>
              <h3 className="text-sm font-bold font-heading text-white">Berth Priority Assignment</h3>
              <div className="p-3 rounded-xl bg-[#050E16] border border-[#1677A8]/30 space-y-2 text-[11px] font-mono">
                <div className="flex justify-between text-slate-300">
                  <span>Berth M2-01</span>
                  <span className="text-[#54D68C]">16.4m Depth</span>
                </div>
                <button
                  onClick={() => setProtoBerthLocked(!protoBerthLocked)}
                  className={`w-full py-1.5 rounded-lg font-bold transition-colors cursor-pointer ${
                    protoBerthLocked
                      ? 'bg-[#54D68C] text-[#07141F]'
                      : 'bg-[#0D202D] text-[#38BDF8] border border-[#1677A8]/50 hover:bg-[#1677A8]/20'
                  }`}
                >
                  {protoBerthLocked ? 'Berth Locked for ULCV ✓' : 'Lock Berth Priority'}
                </button>
              </div>
            </div>
          </div>
        </section>
      )}

      {/* ─────────────────────────────────────────────────────────────
          SECTION 15: FINAL SHOWCASE
      ───────────────────────────────────────────────────────────── */}
      {(activeSection === 'all' || activeSection === 'responsive') && (
        <section id="section-15" className="space-y-6">
          <div className="flex items-center justify-between border-b border-[#1677A8]/30 pb-3">
            <div className="flex items-center gap-2">
              <span className="px-2 py-0.5 rounded bg-[#54D68C] text-[#07141F] text-xs font-mono font-bold">SECTION 15</span>
              <h2 className="text-xl sm:text-2xl font-bold font-heading text-white">Final Showcase & Presentation Wrap-Up</h2>
            </div>
            <span className="text-xs font-mono text-[#54D68C]">B2B Technology Concept</span>
          </div>

          <div className="p-8 sm:p-12 rounded-2xl bg-gradient-to-b from-[#0D202D] via-[#091D2C] to-[#07141F] border border-[#54D68C]/50 text-center space-y-6 shadow-2xl relative overflow-hidden">
            <div className="max-w-3xl mx-auto space-y-4">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#050E16] border border-[#54D68C]/40 text-xs font-mono text-[#54D68C]">
                <span>FINAL MESSAGE</span>
              </div>

              <h2 className="text-3xl sm:text-5xl font-black font-heading text-white tracking-tight leading-tight">
                SMARTER PORTS.<br />CONNECTED OPERATIONS.
              </h2>

              <p className="text-sm sm:text-base text-[#A8B3BA] leading-relaxed">
                Thank you for reviewing the complete design system and UX strategy for <strong className="text-white">PORTFLOW</strong>.
              </p>

              {/* Critical Clarification Note */}
              <div className="p-4 rounded-xl bg-[#050E16] border border-[#1677A8]/40 text-xs text-slate-300 max-w-2xl mx-auto space-y-1">
                <p className="font-mono text-[#54D68C] font-bold">PROJECT ATTRIBUTION NOTICE:</p>
                <p className="leading-relaxed">
                  PORTFLOW is a self-initiated conceptual project created to explore modern B2B maritime technology, real-time IoT vessel tracking, and mission-critical logistics UX. It was not commissioned by a real company.
                </p>
              </div>

              <div className="flex flex-wrap items-center justify-center gap-3 pt-4">
                {onNavigateToView && (
                  <>
                    <button
                      onClick={() => onNavigateToView('overview')}
                      className="px-6 py-3 rounded-xl bg-[#0D202D] border border-[#1677A8]/50 text-white font-bold text-xs hover:border-[#38BDF8] transition-colors cursor-pointer"
                    >
                      Return to Website Homepage
                    </button>
                    <button
                      onClick={() => onNavigateToView('operations')}
                      className="px-6 py-3 rounded-xl bg-[#54D68C] text-[#07141F] font-bold text-xs hover:bg-[#48be7c] transition-colors shadow-lg shadow-[#54D68C]/20 cursor-pointer"
                    >
                      Launch Live Enterprise Dashboard
                    </button>
                    <button
                      onClick={() => onNavigateToView('demo')}
                      className="px-6 py-3 rounded-xl bg-[#1677A8] text-white font-bold text-xs hover:bg-[#1677A8]/85 transition-colors cursor-pointer"
                    >
                      Request a Live Demo
                    </button>
                  </>
                )}
              </div>
            </div>
          </div>
        </section>
      )}

    </div>
  );
};
