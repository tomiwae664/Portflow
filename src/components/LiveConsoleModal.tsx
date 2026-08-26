import React, { useState } from 'react';
import { 
  Terminal, 
  X, 
  Maximize2, 
  Minimize2, 
  Radio, 
  Compass, 
  Ship, 
  Layers, 
  Grid3X3, 
  Activity, 
  Bell, 
  CheckCircle2, 
  AlertTriangle, 
  Wind, 
  Waves,
  Sparkles,
  Volume2,
  VolumeX,
  Play,
  RotateCcw
} from 'lucide-react';
import { Vessel, Berth, CraneStatus, PortFacility, OperationalAlert } from '../types';

interface LiveConsoleModalProps {
  isOpen: boolean;
  onClose: () => void;
  selectedPort: PortFacility;
  vessels: Vessel[];
  berths: Berth[];
  cranes: CraneStatus[];
  alerts: OperationalAlert[];
  onSelectVessel: (vessel: Vessel) => void;
}

export const LiveConsoleModal: React.FC<LiveConsoleModalProps> = ({
  isOpen,
  onClose,
  selectedPort,
  vessels,
  berths,
  cranes,
  alerts,
  onSelectVessel,
}) => {
  const [isFullscreen, setIsFullscreen] = useState(false);
  const [activeScenario, setActiveScenario] = useState<string | null>(null);
  const [soundEnabled, setSoundEnabled] = useState(true);
  const [simulatedLog, setSimulatedLog] = useState<string[]>([
    '14:24:02 UTC [VTS] AIS Target CMA CGM JACQUES SAADE entered Maas Channel Sector 3.',
    '14:24:08 UTC [TOS] STS-03 Crane gross moves registered: 41.2 MPH.',
    '14:24:14 UTC [BERTH] Quay M2-01 High-Tension Quick Release Bollards Armed.',
    '14:24:20 UTC [GATE] Betuweroute Rail Intermodal Train departed for Duisburg with 94 TEU.',
  ]);

  if (!isOpen) return null;

  const triggerScenario = (name: string, description: string) => {
    setActiveScenario(name);
    setSimulatedLog((prev) => [
      `14:25:00 UTC [ALERT SIMULATION] ${name}: ${description}`,
      ...prev.slice(0, 8),
    ]);
  };

  return (
    <div className="fixed inset-0 z-50 bg-[#050E16]/95 backdrop-blur-xl flex flex-col p-2 sm:p-4 text-[#F4F6F3] overflow-hidden">
      
      {/* Console Master Header */}
      <div className="flex items-center justify-between bg-[#07141F] border border-[#1677A8]/50 rounded-lg px-4 py-2.5 mb-2 shadow-2xl">
        <div className="flex items-center gap-3">
          <div className="flex items-center gap-2">
            <span className="relative flex h-3 w-3">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-[#54D68C] opacity-75"></span>
              <span className="relative inline-flex rounded-full h-3 w-3 bg-[#54D68C]"></span>
            </span>
            <span className="font-heading font-bold text-sm tracking-tight text-white">
              PORTFLOW <span className="text-[#54D68C]">PORT MASTER OS</span> — COMMAND CONSOLE
            </span>
          </div>

          <span className="hidden md:inline text-slate-600">|</span>

          <div className="hidden md:flex items-center gap-2 text-xs font-mono text-[#A8B3BA]">
            <span>TERMINAL:</span>
            <span className="text-white font-bold">{selectedPort.name.split('(')[0]} ({selectedPort.code})</span>
          </div>
        </div>

        {/* Console Controls */}
        <div className="flex items-center gap-2">
          {/* Quick Scenario Buttons */}
          <div className="hidden lg:flex items-center gap-1.5 mr-2">
            <button
              onClick={() => triggerScenario('ULCV Surge', 'Simulated 23,000 TEU megaship high-tide arrival.')}
              className="px-2 py-1 rounded bg-[#0D202D] hover:bg-[#1677A8]/30 border border-[#1677A8]/40 text-[10px] font-mono text-[#54D68C] transition-colors"
            >
              Simulate Megaship
            </button>
            <button
              onClick={() => triggerScenario('Crane Congestion', 'Simulated emergency maintenance on STS-05.')}
              className="px-2 py-1 rounded bg-[#0D202D] hover:bg-[#1677A8]/30 border border-[#1677A8]/40 text-[10px] font-mono text-amber-300 transition-colors"
            >
              Simulate Crane Alert
            </button>
          </div>

          <button
            onClick={() => setSoundEnabled(!soundEnabled)}
            className="p-1.5 rounded bg-[#0D202D] border border-[#1677A8]/40 text-[#A8B3BA] hover:text-white"
            title={soundEnabled ? 'Mute Maritime VHF Pings' : 'Unmute Pings'}
          >
            {soundEnabled ? <Volume2 className="w-4 h-4 text-[#54D68C]" /> : <VolumeX className="w-4 h-4 text-slate-500" />}
          </button>

          <button
            onClick={onClose}
            className="p-1.5 rounded bg-rose-950/40 hover:bg-rose-900 border border-rose-500/40 text-rose-300 transition-colors flex items-center gap-1 text-xs font-mono"
          >
            <X className="w-4 h-4" />
            <span className="hidden sm:inline">Exit Console</span>
          </button>
        </div>
      </div>

      {/* 4-Quadrant Tactical Grid */}
      <div className="flex-1 grid grid-cols-1 lg:grid-cols-12 gap-2.5 overflow-y-auto">
        
        {/* Quad 1 (Top Left, 7 Cols): Live VTS Fairway Radar Scope */}
        <div className="lg:col-span-7 rounded-lg bg-[#07141F] border border-[#1677A8]/40 p-3 flex flex-col justify-between relative overflow-hidden">
          <div className="flex items-center justify-between border-b border-[#1677A8]/30 pb-2 mb-2">
            <div className="flex items-center gap-2">
              <Radio className="w-4 h-4 text-[#54D68C] animate-pulse" />
              <span className="font-mono text-xs font-bold text-white uppercase">VTS AIS Approach Corridor (Sector 1 to 4)</span>
            </div>
            <span className="text-[10px] font-mono text-[#54D68C]">
              {vessels.filter(v => v.status === 'Underway').length} MOVING TARGETS
            </span>
          </div>

          {/* Radar Screen Area */}
          <div className="relative h-60 sm:h-72 w-full bg-[#050E16] rounded border border-[#1677A8]/30 overflow-hidden flex items-center justify-center">
            {/* Concentric rings */}
            <div className="absolute w-64 h-64 rounded-full border border-[#1677A8]/20"></div>
            <div className="absolute w-44 h-44 rounded-full border border-[#1677A8]/30"></div>
            <div className="absolute w-20 h-20 rounded-full border border-[#54D68C]/30"></div>

            {/* Sweep */}
            <div className="absolute inset-0 rounded-full animate-radar-sweep [background:conic-gradient(from_0deg,transparent_0deg,transparent_320deg,#54D68C20_360deg)] pointer-events-none"></div>

            {/* Vessel Blips */}
            {vessels.map((v) => (
              <button
                key={v.id}
                onClick={() => onSelectVessel(v)}
                className="absolute z-20 group cursor-pointer"
                style={{ left: `${v.coordinates.x}%`, top: `${v.coordinates.y}%` }}
              >
                <div className={`w-3.5 h-3.5 rounded flex items-center justify-center text-[8px] font-bold ${
                  v.status === 'Underway' ? 'bg-[#54D68C] text-black' :
                  v.status === 'Berthing' ? 'bg-amber-400 text-black' :
                  v.status === 'Moored' ? 'bg-[#1677A8] text-white' : 'bg-[#38BDF8] text-black'
                }`}>
                  ▲
                </div>
                <div className="hidden group-hover:block absolute left-4 top-0 whitespace-nowrap bg-[#0D202D] text-white text-[9px] font-mono p-1 rounded border border-[#1677A8] z-30">
                  {v.name} • {v.speedKnots} kts • Draft {v.draft}m
                </div>
              </button>
            ))}

            <div className="absolute bottom-2 left-2 text-[9px] font-mono text-[#A8B3BA]">
              BEARING: 068° • WIND: {selectedPort.weather.windKnots} KTS • SWELL: {selectedPort.weather.swellMeters}M
            </div>
          </div>
        </div>

        {/* Quad 2 (Top Right, 5 Cols): Berth Quays & Crane Telemetry */}
        <div className="lg:col-span-5 rounded-lg bg-[#07141F] border border-[#1677A8]/40 p-3 flex flex-col justify-between">
          <div className="flex items-center justify-between border-b border-[#1677A8]/30 pb-2 mb-2">
            <div className="flex items-center gap-2">
              <Layers className="w-4 h-4 text-[#38BDF8]" />
              <span className="font-mono text-xs font-bold text-white uppercase">Quay Allocation & Cranes</span>
            </div>
            <span className="text-[10px] font-mono text-[#38BDF8]">{berths.length} DEEPWATER BERTHS</span>
          </div>

          <div className="space-y-2 overflow-y-auto max-h-64 sm:max-h-72 text-xs">
            {berths.slice(0, 4).map((b) => (
              <div key={b.id} className="p-2.5 rounded bg-[#0D202D] border border-[#1677A8]/30 flex items-center justify-between">
                <div>
                  <div className="font-bold text-white text-xs">{b.name}</div>
                  <div className="text-[10px] text-[#A8B3BA] font-mono">
                    Depth: {b.depthMeters}m • {b.cranesCount} STS Cranes
                  </div>
                </div>
                <span className={`px-2 py-0.5 rounded text-[10px] font-mono ${
                  b.status === 'Occupied' ? 'bg-amber-500/20 text-amber-300' :
                  b.status === 'Reserved' ? 'bg-[#1677A8]/30 text-[#38BDF8]' :
                  'bg-[#54D68C]/20 text-[#54D68C]'
                }`}>
                  {b.status}
                </span>
              </div>
            ))}
          </div>
        </div>

        {/* Quad 3 (Bottom Left, 6 Cols): Container Yard & Reefer Cold Chain */}
        <div className="lg:col-span-6 rounded-lg bg-[#07141F] border border-[#1677A8]/40 p-3">
          <div className="flex items-center justify-between border-b border-[#1677A8]/30 pb-2 mb-2">
            <div className="flex items-center gap-2">
              <Grid3X3 className="w-4 h-4 text-[#54D68C]" />
              <span className="font-mono text-xs font-bold text-white uppercase">Yard Blocks & Intermodal Gates</span>
            </div>
            <span className="text-[10px] font-mono text-[#54D68C]">17,300 TEU CAPACITY</span>
          </div>

          <div className="grid grid-cols-2 gap-2 text-xs">
            <div className="p-2.5 rounded bg-[#0D202D] border border-[#1677A8]/30">
              <span className="text-[10px] text-[#A8B3BA] font-mono block">ZONE A (EXPORT HIGH-DENSITY)</span>
              <span className="font-bold text-white">4,120 / 4,800 TEU (86%)</span>
              <div className="w-full h-1 bg-[#07141F] rounded-full mt-1.5 overflow-hidden">
                <div className="h-full bg-[#54D68C] w-[86%]"></div>
              </div>
            </div>

            <div className="p-2.5 rounded bg-[#0D202D] border border-[#1677A8]/30">
              <span className="text-[10px] text-[#A8B3BA] font-mono block">ZONE B (TRANSSHIPMENT HUB)</span>
              <span className="font-bold text-white">5,580 / 6,200 TEU (90%)</span>
              <div className="w-full h-1 bg-[#07141F] rounded-full mt-1.5 overflow-hidden">
                <div className="h-full bg-amber-400 w-[90%]"></div>
              </div>
            </div>
          </div>
        </div>

        {/* Quad 4 (Bottom Right, 6 Cols): Live Telemetry Event Log Stream */}
        <div className="lg:col-span-6 rounded-lg bg-[#07141F] border border-[#1677A8]/40 p-3 flex flex-col justify-between">
          <div className="flex items-center justify-between border-b border-[#1677A8]/30 pb-2 mb-2">
            <div className="flex items-center gap-2">
              <Terminal className="w-4 h-4 text-[#38BDF8]" />
              <span className="font-mono text-xs font-bold text-white uppercase">Live Incident & AIS Event Log</span>
            </div>
            <span className="text-[10px] font-mono text-[#54D68C] animate-pulse">STREAMING</span>
          </div>

          <div className="bg-[#050E16] rounded border border-[#1677A8]/20 p-2.5 font-mono text-[11px] space-y-1 max-h-36 overflow-y-auto">
            {simulatedLog.map((log, index) => (
              <div key={index} className="text-[#A8B3BA] hover:text-white transition-colors">
                <span className="text-[#54D68C]">&gt;</span> {log}
              </div>
            ))}
          </div>
        </div>

      </div>

    </div>
  );
};
