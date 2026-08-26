import React, { useState } from 'react';
import { 
  Grid3X3, 
  Cpu, 
  Thermometer, 
  Flame, 
  Truck, 
  Train, 
  CheckCircle2, 
  AlertTriangle, 
  Search, 
  Activity,
  Layers,
  ArrowUpRight,
  ShieldCheck,
  Zap
} from 'lucide-react';
import { YardBlock, CraneStatus } from '../types';
import { YARD_BLOCKS, CRANES_DATA } from '../data/mockMaritimeData';

export const YardOperations: React.FC = () => {
  const [yardBlocks, setYardBlocks] = useState<YardBlock[]>(YARD_BLOCKS);
  const [cranes, setCranes] = useState<CraneStatus[]>(CRANES_DATA);
  const [selectedBlock, setSelectedBlock] = useState<YardBlock>(YARD_BLOCKS[0]);
  const [containerSearch, setContainerSearch] = useState('');
  const [searchResult, setSearchResult] = useState<string | null>(null);

  const handleContainerLookup = (e: React.FormEvent) => {
    e.preventDefault();
    if (!containerSearch.trim()) return;

    setSearchResult(
      `Container [${containerSearch.toUpperCase()}]: Located in Block ${selectedBlock.id} • Bay 18, Row 04, Tier 03 • Status: Customs Cleared • Dwell: 2.1 Days • Target: Rail Intermodal Dispatch.`
    );
  };

  return (
    <div className="space-y-6">
      
      {/* Module Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-[#1677A8]/30 pb-4">
        <div>
          <div className="flex items-center gap-2">
            <h2 className="text-2xl font-bold font-heading text-white">
              Container Yard & STS Crane Telemetry
            </h2>
            <span className="font-mono text-xs px-2 py-0.5 rounded bg-[#1677A8]/20 text-[#38BDF8] border border-[#1677A8]/30">
              e-RTG & AGV Fleet Online
            </span>
          </div>
          <p className="text-xs sm:text-sm text-[#A8B3BA] mt-1">
            Real-time automated yard block saturation, cold-chain reefer telemetry, Ship-to-Shore crane productivity, and IMDG dangerous goods segregation.
          </p>
        </div>

        {/* Real-time Yard Health Metric */}
        <div className="flex items-center gap-3 bg-[#0D202D] px-3.5 py-2 rounded-lg border border-[#1677A8]/40 text-xs">
          <div>
            <span className="text-[#A8B3BA] text-[10px] block font-mono">TOTAL YARD CAPACITY</span>
            <span className="font-bold text-white text-sm">17,300 TEU</span>
          </div>
          <div className="h-6 w-[1px] bg-[#1677A8]/40"></div>
          <div>
            <span className="text-[#A8B3BA] text-[10px] block font-mono">AVG DWELL TIME</span>
            <span className="font-bold text-[#54D68C] text-sm">3.1 Days</span>
          </div>
        </div>
      </div>

      {/* Yard Blocks Saturation Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        {yardBlocks.map((block) => {
          const isSelected = selectedBlock.id === block.id;
          const occupancyPercent = Math.round((block.currentOccupancyTeu / block.totalCapacityTeu) * 100);
          const isHighCongestion = occupancyPercent > 85;

          return (
            <div
              key={block.id}
              onClick={() => setSelectedBlock(block)}
              className={`p-4 rounded-xl bg-[#0D202D] border cursor-pointer transition-all ${
                isSelected
                  ? 'border-[#54D68C] bg-[#0E2536] shadow-lg'
                  : 'border-[#1677A8]/30 hover:border-[#1677A8]/60'
              }`}
            >
              <div className="flex items-start justify-between">
                <div>
                  <span className="text-[10px] font-mono text-[#54D68C]">{block.id}</span>
                  <h3 className="font-heading font-bold text-sm text-white mt-0.5">{block.zone.split('-')[0]}</h3>
                  <div className="text-[11px] text-[#A8B3BA] truncate max-w-[170px]">{block.zone.split('-')[1]}</div>
                </div>

                <span
                  className={`text-[10px] font-mono px-2 py-0.5 rounded ${
                    isHighCongestion
                      ? 'bg-amber-500/20 text-amber-300 border border-amber-500/30'
                      : 'bg-[#54D68C]/20 text-[#54D68C] border border-[#54D68C]/30'
                  }`}
                >
                  {occupancyPercent}% Full
                </span>
              </div>

              {/* Saturation Bar */}
              <div className="mt-4 mb-3">
                <div className="flex justify-between text-[10px] font-mono text-[#A8B3BA] mb-1">
                  <span>{block.currentOccupancyTeu.toLocaleString()} TEU</span>
                  <span>Cap: {block.totalCapacityTeu.toLocaleString()}</span>
                </div>
                <div className="w-full h-2 bg-[#07141F] rounded-full overflow-hidden">
                  <div
                    className={`h-full ${
                      isHighCongestion ? 'bg-amber-400' : 'bg-[#54D68C]'
                    }`}
                    style={{ width: `${occupancyPercent}%` }}
                  />
                </div>
              </div>

              {/* Sub-metrics */}
              <div className="grid grid-cols-2 gap-2 text-[11px] font-mono pt-2 border-t border-[#1677A8]/20">
                <div className="flex items-center gap-1.5 text-[#38BDF8]">
                  <Thermometer className="w-3.5 h-3.5" />
                  <span>{block.reeferSlotsOccupied}/{block.reeferSlotsTotal} Reefers</span>
                </div>
                <div className="flex items-center gap-1.5 text-amber-400">
                  <Flame className="w-3.5 h-3.5" />
                  <span>{block.hazmatCount} Hazmat</span>
                </div>
              </div>
            </div>
          );
        })}
      </div>

      {/* Crane Productivity Speedometers & Health Metrics */}
      <div className="rounded-xl bg-[#0D202D] border border-[#1677A8]/40 p-5 space-y-4">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 border-b border-[#1677A8]/30 pb-3">
          <div>
            <span className="text-[10px] font-mono uppercase text-[#38BDF8]">Automated Ship-to-Shore Telemetry</span>
            <h3 className="text-lg font-bold font-heading text-white">Quay Crane Real-Time Telemetry & Productivity</h3>
          </div>
          <span className="text-xs font-mono text-[#54D68C] bg-[#07141F] px-2.5 py-1 rounded border border-[#54D68C]/30">
            FLEET AVERAGE: 37.1 MPH
          </span>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {cranes.map((crane) => (
            <div
              key={crane.id}
              className="p-3.5 rounded-lg bg-[#07141F] border border-[#1677A8]/30 space-y-2 text-xs"
            >
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <span className="font-bold text-white font-mono">{crane.id}</span>
                  <span className="text-[11px] text-[#A8B3BA] truncate max-w-[120px]">{crane.name.split(' ')[0]}</span>
                </div>
                <span
                  className={`px-1.5 py-0.5 rounded text-[10px] font-mono ${
                    crane.status === 'Operating'
                      ? 'bg-[#54D68C]/20 text-[#54D68C]'
                      : crane.status === 'Repositioning'
                      ? 'bg-amber-500/20 text-amber-300'
                      : 'bg-slate-700 text-slate-300'
                  }`}
                >
                  {crane.status}
                </span>
              </div>

              {/* Moves Per Hour */}
              <div className="flex items-center justify-between pt-1">
                <div>
                  <span className="text-[10px] font-mono text-[#A8B3BA] block">GROSS MOVES / HR</span>
                  <span className="text-lg font-bold font-mono text-[#54D68C]">
                    {crane.movesPerHour} <span className="text-[10px] text-[#A8B3BA]">MPH</span>
                  </span>
                </div>
                <div className="text-right">
                  <span className="text-[10px] font-mono text-[#A8B3BA] block">HEALTH SCORE</span>
                  <span className="text-sm font-bold font-mono text-white flex items-center gap-1 justify-end">
                    <ShieldCheck className="w-3.5 h-3.5 text-[#54D68C]" />
                    {crane.healthScore}%
                  </span>
                </div>
              </div>

              {/* Current Vessel Attached */}
              <div className="text-[11px] text-[#A8B3BA] pt-1 border-t border-[#1677A8]/20 flex items-center justify-between">
                <span>Working: <strong className="text-white">{crane.currentVessel ? crane.currentVessel.split(' ')[0] : 'Idle / Standby'}</strong></span>
                <span className="font-mono text-[#38BDF8]">{crane.liftCapacityTons}T Cap</span>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Container Lookup & Intermodal Gateway Status */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        
        {/* Left 6 Cols: Container Real-Time Yard Locator */}
        <div className="lg:col-span-6 p-5 rounded-xl bg-[#0D202D] border border-[#1677A8]/30 space-y-4">
          <div>
            <span className="text-[10px] font-mono uppercase text-[#54D68C]">TOS Container Telemetry</span>
            <h3 className="text-base font-bold font-heading text-white">Instant Container Bay & Slot Locator</h3>
          </div>

          <form onSubmit={handleContainerLookup} className="flex gap-2">
            <input
              type="text"
              placeholder="e.g. MSKU-892104, CMAU-491029..."
              value={containerSearch}
              onChange={(e) => setContainerSearch(e.target.value)}
              className="flex-1 px-3 py-2 bg-[#07141F] border border-[#1677A8]/40 rounded-lg text-xs text-white placeholder-[#A8B3BA] focus:outline-none focus:border-[#54D68C]"
            />
            <button
              type="submit"
              className="px-4 py-2 bg-[#1677A8] hover:bg-[#1677A8]/80 text-white font-medium text-xs rounded-lg transition-colors flex items-center gap-1.5"
            >
              <Search className="w-3.5 h-3.5" />
              <span>Locate</span>
            </button>
          </form>

          {searchResult ? (
            <div className="p-3 rounded-lg bg-[#07141F] border border-[#54D68C] text-xs space-y-1 animate-in fade-in">
              <div className="flex items-center gap-1.5 text-[#54D68C] font-mono font-bold">
                <CheckCircle2 className="w-4 h-4" />
                <span>CONTAINER TELEMETRY FOUND</span>
              </div>
              <p className="text-[#F4F6F3] font-mono text-[11px] leading-relaxed">{searchResult}</p>
            </div>
          ) : (
            <div className="p-3 rounded-lg bg-[#07141F] border border-[#1677A8]/20 text-[11px] text-[#A8B3BA] flex items-center gap-2">
              <Activity className="w-4 h-4 text-[#1677A8] shrink-0" />
              <span>Enter 4-letter owner prefix + 6-digit container serial number to query real-time stack coordinates.</span>
            </div>
          )}
        </div>

        {/* Right 6 Cols: Intermodal Rail & Automated Gate Queues */}
        <div className="lg:col-span-6 p-5 rounded-xl bg-[#0D202D] border border-[#1677A8]/30 space-y-4">
          <div>
            <span className="text-[10px] font-mono uppercase text-[#38BDF8]">Intermodal Logistics Hub</span>
            <h3 className="text-base font-bold font-heading text-white">Rail Intermodal & Optical Gate Throughput</h3>
          </div>

          <div className="space-y-3 text-xs">
            <div className="p-3 rounded-lg bg-[#07141F] border border-[#1677A8]/30 flex items-center justify-between">
              <div className="flex items-center gap-2.5">
                <Train className="w-5 h-5 text-[#54D68C]" />
                <div>
                  <div className="font-bold text-white">Betuweroute Rail Terminal</div>
                  <div className="text-[10px] text-[#A8B3BA]">Track 01: Train departing to Duisburg Hub (94 TEU)</div>
                </div>
              </div>
              <span className="font-mono text-[#54D68C] text-[11px] font-semibold">ON SCHEDULE</span>
            </div>

            <div className="p-3 rounded-lg bg-[#07141F] border border-[#1677A8]/30 flex items-center justify-between">
              <div className="flex items-center gap-2.5">
                <Truck className="w-5 h-5 text-[#38BDF8]" />
                <div>
                  <div className="font-bold text-white">OCR Smart Gate Inbound Lanes (12 Gates)</div>
                  <div className="text-[10px] text-[#A8B3BA]">Avg Turnaround: 24.2 mins per truck • No queue</div>
                </div>
              </div>
              <span className="font-mono text-[#38BDF8] text-[11px] font-semibold">99.4% OCR PASS</span>
            </div>
          </div>
        </div>

      </div>

    </div>
  );
};
