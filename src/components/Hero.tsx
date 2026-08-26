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
  CheckCircle,
  FileText
} from 'lucide-react';
import { PortFacility, Vessel, ViewTab } from '../types';

interface HeroProps {
  selectedPort: PortFacility;
  vessels: Vessel[];
  setCurrentTab: (tab: ViewTab) => void;
  onOpenConsole: () => void;
  onSelectVessel: (vessel: Vessel) => void;
}

export const Hero: React.FC<HeroProps> = ({
  selectedPort,
  vessels,
  setCurrentTab,
  onOpenConsole,
  onSelectVessel,
}) => {
  const [activeSimulation, setActiveSimulation] = useState<string | null>(null);

  const handleSimulate = (scenario: string) => {
    setActiveSimulation(scenario);
    setTimeout(() => {
      setActiveSimulation(null);
    }, 4000);
  };

  const activeVessels = vessels.filter(v => v.status === 'Underway' || v.status === 'Berthing' || v.status === 'Moored');

  return (
    <section className="relative overflow-hidden bg-gradient-to-b from-[#07141F] via-[#0A1B28] to-[#07141F] border-b border-[#1677A8]/30 pt-8 pb-16">
      {/* Subtle Maritime Grid Lines Overlay */}
      <div className="absolute inset-0 bg-[linear-gradient(to_right,#1677a810_1px,transparent_1px),linear-gradient(to_bottom,#1677a810_1px,transparent_1px)] bg-[size:4rem_4rem] [mask-image:radial-gradient(ellipse_60%_50%_at_50%_0%,#000_70%,transparent_100%)] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Positioning Pill & Behance Portfolio Notice */}
        <div className="flex flex-wrap items-center justify-between gap-3 mb-6">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#0D202D] border border-[#1677A8]/40 text-xs">
            <span className="flex h-2 w-2 rounded-full bg-[#54D68C]"></span>
            <span className="text-[#A8B3BA] font-mono uppercase tracking-wider text-[11px]">Maritime Enterprise OS</span>
            <span className="text-[#1677A8]">|</span>
            <button 
              onClick={() => setCurrentTab('strategy')}
              className="text-[#38BDF8] hover:text-[#54D68C] font-mono text-[11px] flex items-center gap-1 font-bold underline cursor-pointer"
            >
              <Compass className="w-3 h-3" />
              <span>UX Strategy & 5 Personas</span>
            </button>
          </div>

          <div className="inline-flex items-center gap-2 text-xs font-mono text-[#A8B3BA] bg-[#07141F]/80 px-3 py-1 rounded border border-[#0D202D]">
            <Sparkles className="w-3.5 h-3.5 text-[#54D68C]" />
            <button 
              onClick={() => setCurrentTab('brand')}
              className="text-[#54D68C] hover:underline ml-1 font-sans font-medium"
            >
              Brand Identity Board
            </button>
            <span className="text-slate-600">•</span>
            <button 
              onClick={() => setCurrentTab('casestudy')}
              className="text-[#38BDF8] hover:text-[#54D68C] underline font-sans font-medium"
            >
              Behance Case Study
            </button>
          </div>
        </div>

        {/* Hero Title & Value Proposition */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          
          <div className="lg:col-span-7 space-y-6">
            <div className="space-y-3">
              <h1 className="text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight font-heading text-white leading-tight">
                Smart Port Operations. <br />
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#54D68C] via-[#38BDF8] to-[#1677A8]">
                  Connected Intelligence.
                </span>
              </h1>
              <p className="text-base sm:text-lg text-[#A8B3BA] max-w-2xl leading-relaxed font-normal">
                PORTFLOW connects vessel traffic management, deepwater berth scheduling, automated crane telemetry, and predictive container yard logistics into a unified, high-availability maritime command engine.
              </p>
            </div>

            {/* CTAs */}
            <div className="flex flex-wrap items-center gap-3.5 pt-2">
              <button
                id="hero-launch-console-btn"
                onClick={onOpenConsole}
                className="flex items-center gap-2 px-5 py-3 rounded-lg bg-[#54D68C] hover:bg-[#43c479] text-[#07141F] font-semibold text-sm transition-all shadow-lg hover:shadow-[#54D68C]/20 active:scale-95 cursor-pointer"
              >
                <Play className="w-4 h-4 fill-current" />
                <span>Launch Port Master OS Console</span>
                <ArrowRight className="w-4 h-4 ml-1" />
              </button>

              <button
                id="hero-explore-vessels-btn"
                onClick={() => setCurrentTab('vessels')}
                className="flex items-center gap-2 px-4 py-3 rounded-lg bg-[#0D202D] hover:bg-[#1677A8]/30 border border-[#1677A8]/50 text-white font-medium text-sm transition-all"
              >
                <Radio className="w-4 h-4 text-[#38BDF8]" />
                <span>Live AIS Fleet Radar</span>
              </button>

              <button
                id="hero-explore-berths-btn"
                onClick={() => setCurrentTab('berths')}
                className="flex items-center gap-2 px-4 py-3 rounded-lg bg-[#0D202D] hover:bg-[#1677A8]/30 border border-[#1677A8]/50 text-white font-medium text-sm transition-all"
              >
                <Layers className="w-4 h-4 text-[#54D68C]" />
                <span>Berth Allocation Matrix</span>
              </button>
            </div>

            {/* Live Terminal Environmental Feed */}
            <div className="p-3.5 rounded-lg bg-[#0D202D]/80 border border-[#1677A8]/30 grid grid-cols-2 sm:grid-cols-4 gap-3 text-xs">
              <div className="flex items-center gap-2">
                <Wind className="w-4 h-4 text-[#38BDF8] shrink-0" />
                <div>
                  <div className="text-[10px] text-[#A8B3BA] font-mono">WIND VELOCITY</div>
                  <div className="font-semibold text-white">{selectedPort.weather.windKnots} kts NNE</div>
                </div>
              </div>

              <div className="flex items-center gap-2">
                <Waves className="w-4 h-4 text-[#1677A8] shrink-0" />
                <div>
                  <div className="text-[10px] text-[#A8B3BA] font-mono">CHANNEL SWELL</div>
                  <div className="font-semibold text-white">{selectedPort.weather.swellMeters}m ({selectedPort.weather.tideStatus})</div>
                </div>
              </div>

              <div className="flex items-center gap-2">
                <Compass className="w-4 h-4 text-[#54D68C] shrink-0" />
                <div>
                  <div className="text-[10px] text-[#A8B3BA] font-mono">VISIBILITY</div>
                  <div className="font-semibold text-white">{selectedPort.weather.visibilityNm} Nautical Miles</div>
                </div>
              </div>

              <div className="flex items-center gap-2">
                <Ship className="w-4 h-4 text-amber-400 shrink-0" />
                <div>
                  <div className="text-[10px] text-[#A8B3BA] font-mono">ANCHORAGE QUEUE</div>
                  <div className="font-semibold text-white">{selectedPort.anchorageQueue} Vessels Waiting</div>
                </div>
              </div>
            </div>

          </div>

          {/* Right Column: Live Interactive Maritime Radar & Quick Inspector */}
          <div className="lg:col-span-5">
            <div className="relative rounded-xl bg-[#0D202D] border border-[#1677A8]/50 shadow-2xl p-4 overflow-hidden">
              
              {/* Card Header */}
              <div className="flex items-center justify-between border-b border-[#1677A8]/30 pb-3 mb-3">
                <div className="flex items-center gap-2">
                  <div className="w-2.5 h-2.5 rounded-full bg-[#54D68C] animate-pulse"></div>
                  <span className="font-heading font-semibold text-sm text-white">VTS FAIRWAY APPROACH SECTOR</span>
                </div>
                <span className="font-mono text-[10px] text-[#54D68C] bg-[#07141F] px-2 py-0.5 rounded border border-[#54D68C]/30">
                  LIVE AIS FEED
                </span>
              </div>

              {/* Radar Simulation Scope */}
              <div className="relative h-64 w-full bg-[#050E16] rounded-lg border border-[#1677A8]/40 overflow-hidden flex items-center justify-center">
                
                {/* Concentric Radar Distance Rings */}
                <div className="absolute w-56 h-56 rounded-full border border-[#1677A8]/30"></div>
                <div className="absolute w-40 h-40 rounded-full border border-[#1677A8]/40"></div>
                <div className="absolute w-24 h-24 rounded-full border border-[#1677A8]/50"></div>
                <div className="absolute w-8 h-8 rounded-full border border-[#54D68C]/40"></div>

                {/* Crosshairs */}
                <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
                  <div className="w-full h-[1px] bg-[#1677A8]/30"></div>
                  <div className="h-full w-[1px] bg-[#1677A8]/30 absolute"></div>
                </div>

                {/* Rotating Radar Sweep Line */}
                <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
                  <div className="w-full h-full rounded-full animate-radar-sweep [background:conic-gradient(from_0deg,transparent_0deg,transparent_310deg,#54D68C30_360deg)]"></div>
                </div>

                {/* Fairway Channel Boundary Overlay */}
                <svg className="absolute inset-0 w-full h-full pointer-events-none opacity-40">
                  <path d="M 20 220 Q 150 140 380 90" fill="none" stroke="#1677A8" strokeWidth="2" strokeDasharray="4 4" />
                  <path d="M 40 250 Q 170 170 400 120" fill="none" stroke="#1677A8" strokeWidth="2" strokeDasharray="4 4" />
                  <circle cx="280" cy="115" r="4" fill="#54D68C" opacity="0.8" />
                  <text x="288" y="118" fill="#A8B3BA" fontSize="9" fontFamily="monospace">Maas Buoy #4</text>
                </svg>

                {/* Vessel Target Blips */}
                {vessels.slice(0, 5).map((vessel) => {
                  const isMoored = vessel.status === 'Moored';
                  const isUnderway = vessel.status === 'Underway';
                  const isBerthing = vessel.status === 'Berthing';

                  return (
                    <button
                      key={vessel.id}
                      onClick={() => {
                        onSelectVessel(vessel);
                        setCurrentTab('vessels');
                      }}
                      className="absolute group z-20 cursor-pointer transition-transform hover:scale-125 focus:outline-none"
                      style={{
                        left: `${vessel.coordinates.x}%`,
                        top: `${vessel.coordinates.y}%`,
                      }}
                      title={`${vessel.name} (${vessel.speedKnots} kts)`}
                    >
                      <div className="relative">
                        <div className={`w-3.5 h-3.5 rounded-full flex items-center justify-center ${
                          isUnderway ? 'bg-[#54D68C] text-[#07141F]' :
                          isBerthing ? 'bg-amber-400 text-[#07141F]' :
                          isMoored ? 'bg-[#1677A8] text-white' : 'bg-[#38BDF8] text-[#07141F]'
                        } shadow-md font-bold text-[8px]`}>
                          ▲
                        </div>
                        {/* Ping Ripple */}
                        {isUnderway && (
                          <div className="absolute -inset-1 rounded-full bg-[#54D68C] animate-ping opacity-40"></div>
                        )}
                        {/* Hover Tooltip */}
                        <div className="absolute left-4 top-0 hidden group-hover:block whitespace-nowrap bg-[#0D202D] border border-[#1677A8] text-white text-[10px] px-2 py-1 rounded shadow-xl z-30 font-mono">
                          <div className="font-bold text-[#54D68C]">{vessel.name}</div>
                          <div>{vessel.type} • {vessel.speedKnots} kts</div>
                          <div className="text-[9px] text-[#A8B3BA]">Dest: {vessel.assignedBerth || 'Anchorage'}</div>
                        </div>
                      </div>
                    </button>
                  );
                })}

                {/* Radar Scale Marker */}
                <div className="absolute bottom-2 left-2 text-[9px] font-mono text-[#A8B3BA] bg-[#07141F]/90 px-1.5 py-0.5 rounded border border-[#1677A8]/30">
                  RANGE: 12 NM | GAIN: AUTO
                </div>

                <div className="absolute top-2 right-2 text-[9px] font-mono text-[#54D68C] bg-[#07141F]/90 px-1.5 py-0.5 rounded border border-[#54D68C]/30">
                  TARGETS: {activeVessels.length} DETECTED
                </div>
              </div>

              {/* Quick Simulation Trigger Toolbar */}
              <div className="mt-3 pt-3 border-t border-[#1677A8]/30">
                <div className="text-[10px] uppercase font-mono text-[#A8B3BA] mb-2 flex items-center justify-between">
                  <span>Interactive Operational Scenarios</span>
                  {activeSimulation && (
                    <span className="text-[#54D68C] font-semibold animate-pulse">Running: {activeSimulation}</span>
                  )}
                </div>
                <div className="grid grid-cols-2 gap-2">
                  <button
                    onClick={() => handleSimulate('High-Tide Megaship Transit')}
                    className="px-2.5 py-1.5 rounded bg-[#07141F] hover:bg-[#1677A8]/20 border border-[#1677A8]/40 text-[11px] text-[#F4F6F3] text-left transition-colors flex items-center justify-between"
                  >
                    <span>High-Tide ULCV Inbound</span>
                    <Sparkles className="w-3 h-3 text-[#54D68C]" />
                  </button>

                  <button
                    onClick={() => handleSimulate('Tug & Pilot Auto-Dispatch')}
                    className="px-2.5 py-1.5 rounded bg-[#07141F] hover:bg-[#1677A8]/20 border border-[#1677A8]/40 text-[11px] text-[#F4F6F3] text-left transition-colors flex items-center justify-between"
                  >
                    <span>Tug Assist Optimization</span>
                    <Activity className="w-3 h-3 text-[#38BDF8]" />
                  </button>
                </div>
              </div>

            </div>
          </div>

        </div>

        {/* High-Impact Telemetry Metrics Ticker */}
        <div className="mt-12 grid grid-cols-2 md:grid-cols-4 gap-4">
          
          <div className="p-4 rounded-xl bg-[#0D202D] border border-[#1677A8]/30 shadow-md relative overflow-hidden group hover:border-[#54D68C]/50 transition-all">
            <div className="flex items-center justify-between text-xs text-[#A8B3BA] mb-1">
              <span className="font-mono uppercase tracking-wider text-[11px]">24H TEU THROUGHPUT</span>
              <Activity className="w-4 h-4 text-[#54D68C]" />
            </div>
            <div className="text-2xl sm:text-3xl font-bold font-heading text-white">
              34,850 <span className="text-xs font-normal font-sans text-[#54D68C]">+8.4%</span>
            </div>
            <p className="text-[11px] text-[#A8B3BA] mt-1">Across 14 automated quay cranes</p>
          </div>

          <div className="p-4 rounded-xl bg-[#0D202D] border border-[#1677A8]/30 shadow-md relative overflow-hidden group hover:border-[#38BDF8]/50 transition-all">
            <div className="flex items-center justify-between text-xs text-[#A8B3BA] mb-1">
              <span className="font-mono uppercase tracking-wider text-[11px]">ACTIVE BASIN VESSELS</span>
              <Ship className="w-4 h-4 text-[#38BDF8]" />
            </div>
            <div className="text-2xl sm:text-3xl font-bold font-heading text-white">
              {selectedPort.activeVesselsCount} <span className="text-xs font-normal font-sans text-[#A8B3BA]">vessels</span>
            </div>
            <p className="text-[11px] text-[#A8B3BA] mt-1">3 ULCV Megaships alongside</p>
          </div>

          <div className="p-4 rounded-xl bg-[#0D202D] border border-[#1677A8]/30 shadow-md relative overflow-hidden group hover:border-[#54D68C]/50 transition-all">
            <div className="flex items-center justify-between text-xs text-[#A8B3BA] mb-1">
              <span className="font-mono uppercase tracking-wider text-[11px]">AVG TURNAROUND TIME</span>
              <Gauge className="w-4 h-4 text-[#54D68C]" />
            </div>
            <div className="text-2xl sm:text-3xl font-bold font-heading text-white">
              {selectedPort.avgTurnaroundHours}h <span className="text-xs font-normal font-sans text-[#54D68C]">-3.2h reduction</span>
            </div>
            <p className="text-[11px] text-[#A8B3BA] mt-1">Industry benchmark: 24.5h</p>
          </div>

          <div className="p-4 rounded-xl bg-[#0D202D] border border-[#1677A8]/30 shadow-md relative overflow-hidden group hover:border-amber-400/50 transition-all">
            <div className="flex items-center justify-between text-xs text-[#A8B3BA] mb-1">
              <span className="font-mono uppercase tracking-wider text-[11px]">BERTH OCCUPANCY RATE</span>
              <Layers className="w-4 h-4 text-amber-400" />
            </div>
            <div className="text-2xl sm:text-3xl font-bold font-heading text-white">
              {selectedPort.berthOccupancyPercent}% <span className="text-xs font-normal font-sans text-[#38BDF8]">Optimized</span>
            </div>
            <p className="text-[11px] text-[#A8B3BA] mt-1">Zero tidal lockouts in 90 days</p>
          </div>

        </div>

      </div>
    </section>
  );
};
