import React, { useState } from 'react';
import { 
  Layers, 
  Clock, 
  Anchor, 
  Ship, 
  Sparkles, 
  CheckCircle2, 
  AlertCircle, 
  Gauge, 
  ArrowRight, 
  Sliders, 
  Waves,
  Zap,
  RotateCw
} from 'lucide-react';
import { Berth, Vessel } from '../types';
import { BERTHS_DATA } from '../data/mockMaritimeData';

interface BerthOptimizerProps {
  vessels: Vessel[];
  onSelectVessel: (vessel: Vessel) => void;
}

export const BerthOptimizer: React.FC<BerthOptimizerProps> = ({
  vessels,
  onSelectVessel,
}) => {
  const [berths, setBerths] = useState<Berth[]>(BERTHS_DATA);
  const [selectedBerth, setSelectedBerth] = useState<Berth>(BERTHS_DATA[0]);
  const [craneAllocation, setCraneAllocation] = useState<Record<string, number>>({
    'M2-01': 5,
    'M2-02': 5,
    'EM-02': 6,
    'M2-03': 4,
    'LNG-02': 0,
    'BK-01': 2,
  });
  const [isOptimizing, setIsOptimizing] = useState(false);
  const [optimizationResult, setOptimizationResult] = useState<string | null>(null);

  const handleRunAiOptimization = () => {
    setIsOptimizing(true);
    setOptimizationResult(null);

    setTimeout(() => {
      setIsOptimizing(false);
      setOptimizationResult(
        'AI Turnaround Optimizer has re-sequenced Berth M2-03 and EM-02. Turnaround time reduced by 4.2 hours across the fleet, saving an estimated $142,000 in vessel demurrage.'
      );
      // Update one berth utilization to demonstrate live AI change
      setBerths((prev) =>
        prev.map((b) =>
          b.id === 'M2-03'
            ? { ...b, status: 'Reserved', turnaroundEstHours: 15.5, utilizationRate: 88.0 }
            : b
        )
      );
    }, 1500);
  };

  const handleCraneChange = (berthId: string, cranes: number) => {
    setCraneAllocation((prev) => ({
      ...prev,
      [berthId]: cranes,
    }));
  };

  return (
    <div className="space-y-6">
      
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-[#1677A8]/30 pb-4">
        <div>
          <div className="flex items-center gap-2">
            <h2 className="text-2xl font-bold font-heading text-white">
              Berth Allocation Matrix & Quay Turnaround Optimizer
            </h2>
            <span className="font-mono text-xs px-2 py-0.5 rounded bg-[#54D68C]/20 text-[#54D68C] border border-[#54D68C]/30">
              Tidal Sync Active
            </span>
          </div>
          <p className="text-xs sm:text-sm text-[#A8B3BA] mt-1">
            Dynamic deepwater quay assignment, tidal window matching, bollard stress monitoring, and automated crane gang distribution.
          </p>
        </div>

        {/* AI Re-sequence Button */}
        <button
          id="run-berth-optimizer-btn"
          onClick={handleRunAiOptimization}
          disabled={isOptimizing}
          className="flex items-center gap-2 px-4 py-2.5 rounded-lg bg-[#1677A8] hover:bg-[#1677A8]/80 text-white font-medium text-xs transition-all shadow-md active:scale-95 disabled:opacity-50"
        >
          {isOptimizing ? (
            <>
              <RotateCw className="w-4 h-4 animate-spin text-[#54D68C]" />
              <span>Optimizing Berth Windows...</span>
            </>
          ) : (
            <>
              <Sparkles className="w-4 h-4 text-[#54D68C]" />
              <span>Run AI Turnaround Re-sequencing</span>
            </>
          )}
        </button>
      </div>

      {/* Optimization Notice Banner */}
      {optimizationResult && (
        <div className="p-4 rounded-xl bg-[#0D202D] border border-[#54D68C] text-white text-xs flex items-start gap-3 shadow-xl animate-in fade-in">
          <CheckCircle2 className="w-5 h-5 text-[#54D68C] shrink-0 mt-0.5" />
          <div className="space-y-1">
            <div className="font-bold text-[#54D68C] font-mono uppercase">OPTIMIZATION COMPLETE</div>
            <p className="text-[#F4F6F3]">{optimizationResult}</p>
          </div>
        </div>
      )}

      {/* Berth Quays Visual Interactive Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {berths.map((berth) => {
          const isSelected = selectedBerth.id === berth.id;
          const assignedVessel = vessels.find((v) => v.id === berth.currentVesselId);
          const allocatedCranes = craneAllocation[berth.id] ?? berth.cranesCount;

          return (
            <div
              key={berth.id}
              onClick={() => setSelectedBerth(berth)}
              className={`p-4 rounded-xl bg-[#0D202D] border cursor-pointer transition-all ${
                isSelected
                  ? 'border-[#54D68C] shadow-lg bg-[#0E2536]'
                  : 'border-[#1677A8]/30 hover:border-[#1677A8]/60'
              }`}
            >
              {/* Berth Header */}
              <div className="flex items-start justify-between">
                <div>
                  <span className="text-[10px] font-mono text-[#A8B3BA] uppercase">{berth.terminal}</span>
                  <h3 className="font-heading font-bold text-base text-white">{berth.name}</h3>
                </div>

                <span
                  className={`text-[10px] font-mono px-2 py-0.5 rounded ${
                    berth.status === 'Occupied'
                      ? 'bg-amber-500/20 text-amber-300 border border-amber-500/30'
                      : berth.status === 'Reserved'
                      ? 'bg-[#1677A8]/30 text-[#38BDF8] border border-[#1677A8]/40'
                      : 'bg-[#54D68C]/20 text-[#54D68C] border border-[#54D68C]/30'
                  }`}
                >
                  {berth.status}
                </span>
              </div>

              {/* Physical Depth & Length Stats */}
              <div className="grid grid-cols-3 gap-2 my-3 py-2 border-y border-[#1677A8]/20 text-center">
                <div>
                  <span className="text-[9px] font-mono text-[#A8B3BA] block">WATER DEPTH</span>
                  <span className="text-xs font-bold text-[#54D68C] font-mono">{berth.depthMeters} m CD</span>
                </div>
                <div>
                  <span className="text-[9px] font-mono text-[#A8B3BA] block">MAX LOA</span>
                  <span className="text-xs font-bold text-white font-mono">{berth.maxLength} m</span>
                </div>
                <div>
                  <span className="text-[9px] font-mono text-[#A8B3BA] block">QUAY GANTRIES</span>
                  <span className="text-xs font-bold text-[#38BDF8] font-mono">{allocatedCranes} STS</span>
                </div>
              </div>

              {/* Current Vessel Along Quay */}
              <div className="space-y-1 text-xs">
                <span className="text-[10px] font-mono text-[#A8B3BA] uppercase">Moored / Scheduled Vessel:</span>
                {assignedVessel ? (
                  <div className="p-2 rounded bg-[#07141F] border border-[#1677A8]/30 flex items-center justify-between">
                    <div className="truncate pr-2">
                      <div className="font-bold text-white truncate">{assignedVessel.name}</div>
                      <div className="text-[10px] text-[#54D68C] font-mono">
                        {assignedVessel.currentTeu.toLocaleString()} TEU • {assignedVessel.draft}m Draft
                      </div>
                    </div>
                    <button
                      onClick={(e) => {
                        e.stopPropagation();
                        onSelectVessel(assignedVessel);
                      }}
                      className="p-1 rounded bg-[#1677A8]/40 hover:bg-[#54D68C] hover:text-[#07141F] text-white transition-colors"
                      title="Inspect Vessel"
                    >
                      <ArrowRight className="w-3.5 h-3.5" />
                    </button>
                  </div>
                ) : (
                  <div className="p-2 rounded bg-[#07141F] border border-[#1677A8]/20 text-[#A8B3BA] italic text-[11px]">
                    Quay clear. Ready for incoming arrival.
                  </div>
                )}
              </div>

              {/* Utilization Bar */}
              <div className="mt-3">
                <div className="flex items-center justify-between text-[10px] font-mono text-[#A8B3BA] mb-1">
                  <span>Occupancy Index</span>
                  <span className="text-white font-bold">{berth.utilizationRate}%</span>
                </div>
                <div className="w-full h-1.5 bg-[#07141F] rounded-full overflow-hidden">
                  <div
                    className={`h-full ${
                      berth.utilizationRate > 90 ? 'bg-amber-400' : 'bg-[#54D68C]'
                    }`}
                    style={{ width: `${berth.utilizationRate}%` }}
                  />
                </div>
              </div>
            </div>
          );
        })}
      </div>

      {/* Selected Quay Deep-Dive & Crane Gang Re-allocation Console */}
      <div className="p-5 rounded-xl bg-[#0D202D] border border-[#1677A8]/40 space-y-4">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 border-b border-[#1677A8]/30 pb-3">
          <div>
            <span className="text-[10px] font-mono uppercase text-[#54D68C]">Selected Quay Specification</span>
            <h3 className="text-lg font-bold font-heading text-white">{selectedBerth.name}</h3>
          </div>
          <div className="text-xs font-mono text-[#A8B3BA]">
            Bollard Moorings: <span className="text-white">{selectedBerth.bollards}</span>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
          
          {/* Left 6 Cols: Scheduled Arrivals Gantt Timeline */}
          <div className="lg:col-span-6 space-y-3">
            <span className="text-xs font-mono font-semibold uppercase text-[#A8B3BA] flex items-center gap-1.5">
              <Clock className="w-3.5 h-3.5 text-[#38BDF8]" />
              <span>48-Hour Berth Window Schedule</span>
            </span>

            <div className="space-y-2">
              {selectedBerth.scheduledArrivals.map((arrival, idx) => (
                <div
                  key={idx}
                  className="p-3 rounded-lg bg-[#07141F] border border-[#1677A8]/30 flex items-center justify-between text-xs"
                >
                  <div>
                    <div className="font-bold text-white">{arrival.vesselName}</div>
                    <div className="text-[11px] text-[#A8B3BA] font-mono">ETA Window: {arrival.eta}</div>
                  </div>
                  <div className="text-right">
                    <span className="text-[10px] font-mono text-[#54D68C] block">EST OPERATION</span>
                    <span className="font-bold text-white">{arrival.durationHours} Hours</span>
                  </div>
                </div>
              ))}
            </div>

            {/* Tidal Window Advisory */}
            <div className="p-3 rounded-lg bg-[#07141F] border border-[#1677A8]/20 flex items-center gap-3 text-xs">
              <Waves className="w-5 h-5 text-[#38BDF8] shrink-0" />
              <div>
                <span className="font-bold text-white font-mono">High Tide Window (+2.4m Surge)</span>
                <p className="text-[#A8B3BA] text-[11px]">
                  Optimum deep draught window (Draft &gt; 15.0m) open between 13:00 and 17:30 UTC.
                </p>
              </div>
            </div>
          </div>

          {/* Right 6 Cols: Dynamic Crane Gang Slider & Speedup Calculator */}
          <div className="lg:col-span-6 p-4 rounded-lg bg-[#07141F] border border-[#1677A8]/30 space-y-4">
            <div className="flex items-center justify-between">
              <span className="text-xs font-mono font-semibold uppercase text-[#A8B3BA] flex items-center gap-1.5">
                <Sliders className="w-3.5 h-3.5 text-[#54D68C]" />
                <span>STS Crane Gang Allocation</span>
              </span>
              <span className="text-xs font-bold text-[#54D68C] font-mono">
                {craneAllocation[selectedBerth.id] ?? selectedBerth.cranesCount} Cranes Active
              </span>
            </div>

            <div>
              <input
                type="range"
                min="1"
                max="7"
                value={craneAllocation[selectedBerth.id] ?? selectedBerth.cranesCount}
                onChange={(e) => handleCraneChange(selectedBerth.id, parseInt(e.target.value))}
                className="w-full h-2 bg-[#0D202D] rounded-lg appearance-none cursor-pointer accent-[#54D68C]"
              />
              <div className="flex justify-between text-[10px] font-mono text-[#A8B3BA] mt-1">
                <span>1 Crane (Min)</span>
                <span>4 Cranes (Standard)</span>
                <span>7 Cranes (Megaship Surge)</span>
              </div>
            </div>

            {/* Calculated Turnaround Metric */}
            <div className="p-3 rounded bg-[#0D202D] border border-[#1677A8]/30 grid grid-cols-2 gap-3 text-xs">
              <div>
                <span className="text-[10px] font-mono text-[#A8B3BA] block">PROJECTED TAT</span>
                <span className="text-base font-bold text-white font-mono">
                  {Math.max(
                    12,
                    Math.round(
                      (selectedBerth.turnaroundEstHours * 5) /
                        (craneAllocation[selectedBerth.id] ?? selectedBerth.cranesCount)
                    )
                  )}{' '}
                  Hours
                </span>
              </div>

              <div>
                <span className="text-[10px] font-mono text-[#A8B3BA] block">GROSS MOVES / HR</span>
                <span className="text-base font-bold text-[#54D68C] font-mono">
                  {(
                    (craneAllocation[selectedBerth.id] ?? selectedBerth.cranesCount) * 36.5
                  ).toFixed(0)}{' '}
                  Moves/hr
                </span>
              </div>
            </div>

            <p className="text-[11px] text-[#A8B3BA]">
              Allocating additional STS cranes increases vessel turnaround velocity, preventing tidal window lockouts and reducing carrier anchorage waiting queues.
            </p>
          </div>

        </div>

      </div>

    </div>
  );
};
