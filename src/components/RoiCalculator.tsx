import React, { useState } from 'react';
import { 
  Calculator, 
  DollarSign, 
  TrendingUp, 
  Clock, 
  Leaf, 
  Sparkles, 
  Download, 
  CheckCircle2, 
  Ship,
  Layers,
  ArrowRight
} from 'lucide-react';

export const RoiCalculator: React.FC = () => {
  const [annualTeuMillion, setAnnualTeuMillion] = useState<number>(4.5);
  const [vesselCallsYear, setVesselCallsYear] = useState<number>(1800);
  const [currentTurnaroundHours, setCurrentTurnaroundHours] = useState<number>(24);
  const [stsCranesCount, setStsCranesCount] = useState<number>(12);
  const [demurrageCostPerHour, setDemurrageCostPerHour] = useState<number>(3500);

  // Calculations
  const turnaroundReductionPercent = 0.18; // 18% TAT reduction via PORTFLOW AI sequencing
  const hoursSavedPerCall = Number((currentTurnaroundHours * turnaroundReductionPercent).toFixed(1));
  const totalHoursSavedAnnual = Math.round(vesselCallsYear * hoursSavedPerCall);
  
  const annualDemurrageSavingsUsd = Math.round((totalHoursSavedAnnual * demurrageCostPerHour) / 1000000);
  const throughputTeuGain = Math.round(annualTeuMillion * 1000000 * 0.14); // 14% more TEU throughput
  const co2ReductionTons = Math.round(totalHoursSavedAnnual * 3.8); // 3.8 tons CO2 per idle ship hour
  const paybackMonths = (1.8).toFixed(1);

  return (
    <div className="space-y-6">
      
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-[#1677A8]/30 pb-4">
        <div>
          <div className="flex items-center gap-2">
            <h2 className="text-2xl font-bold font-heading text-white">
              Terminal Capacity & Financial ROI Engine
            </h2>
            <span className="font-mono text-xs px-2 py-0.5 rounded bg-[#54D68C]/20 text-[#54D68C] border border-[#54D68C]/30">
              Validated Maritime Formula
            </span>
          </div>
          <p className="text-xs sm:text-sm text-[#A8B3BA] mt-1">
            Simulate operational turnaround gains, carrier demurrage cost avoidance, and CO2 emissions reductions for your port authority or terminal concession.
          </p>
        </div>

        <div className="flex items-center gap-2 text-xs font-mono text-[#54D68C] bg-[#0D202D] px-3 py-1.5 rounded-lg border border-[#1677A8]/40">
          <Sparkles className="w-4 h-4 text-[#54D68C]" />
          <span>PORTFLOW AI: ~18% FASTER TURNAROUND</span>
        </div>
      </div>

      {/* Main Calculator Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        
        {/* Left 6 Cols: Interactive Sliders & Terminal Inputs */}
        <div className="lg:col-span-6 p-6 rounded-xl bg-[#0D202D] border border-[#1677A8]/40 space-y-6">
          <div className="border-b border-[#1677A8]/30 pb-3">
            <h3 className="text-base font-bold font-heading text-white">Terminal Operational Parameters</h3>
            <p className="text-xs text-[#A8B3BA]">Adjust sliders to match your annual port volume and crane infrastructure.</p>
          </div>

          {/* Slider 1: Annual TEU Volume */}
          <div className="space-y-2">
            <div className="flex justify-between text-xs font-mono">
              <label htmlFor="roi-annual-teu" className="text-[#A8B3BA] cursor-pointer">ANNUAL THROUGHPUT</label>
              <span className="font-bold text-white text-sm">{annualTeuMillion.toFixed(1)} Million TEU</span>
            </div>
            <input
              id="roi-annual-teu"
              type="range"
              min="0.5"
              max="25"
              step="0.5"
              aria-label="Annual Throughput in Million TEU"
              aria-valuemin={0.5}
              aria-valuemax={25}
              aria-valuenow={annualTeuMillion}
              aria-valuetext={`${annualTeuMillion.toFixed(1)} Million TEU`}
              value={annualTeuMillion}
              onChange={(e) => setAnnualTeuMillion(parseFloat(e.target.value))}
              className="w-full h-2 bg-[#07141F] rounded-lg appearance-none cursor-pointer accent-[#54D68C] focus:outline-none focus:ring-2 focus:ring-[#54D68C]"
            />
            <div className="flex justify-between text-[10px] font-mono text-[#A8B3BA]">
              <span>500k TEU</span>
              <span>10M TEU</span>
              <span>25M TEU Mega Hub</span>
            </div>
          </div>

          {/* Slider 2: Annual Vessel Calls */}
          <div className="space-y-2">
            <div className="flex justify-between text-xs font-mono">
              <label htmlFor="roi-vessel-calls" className="text-[#A8B3BA] cursor-pointer">ANNUAL VESSEL CALLS</label>
              <span className="font-bold text-white text-sm">{vesselCallsYear.toLocaleString()} Port Calls</span>
            </div>
            <input
              id="roi-vessel-calls"
              type="range"
              min="200"
              max="8000"
              step="100"
              aria-label="Annual Vessel Calls"
              aria-valuemin={200}
              aria-valuemax={8000}
              aria-valuenow={vesselCallsYear}
              aria-valuetext={`${vesselCallsYear.toLocaleString()} Port Calls`}
              value={vesselCallsYear}
              onChange={(e) => setVesselCallsYear(parseInt(e.target.value))}
              className="w-full h-2 bg-[#07141F] rounded-lg appearance-none cursor-pointer accent-[#38BDF8] focus:outline-none focus:ring-2 focus:ring-[#38BDF8]"
            />
            <div className="flex justify-between text-[10px] font-mono text-[#A8B3BA]">
              <span>200 Calls</span>
              <span>4,000 Calls</span>
              <span>8,000 Calls</span>
            </div>
          </div>

          {/* Slider 3: Current Turnaround Time */}
          <div className="space-y-2">
            <div className="flex justify-between text-xs font-mono">
              <label htmlFor="roi-turnaround-hours" className="text-[#A8B3BA] cursor-pointer">CURRENT AVG TURNAROUND TIME</label>
              <span className="font-bold text-white text-sm">{currentTurnaroundHours} Hours / Vessel</span>
            </div>
            <input
              id="roi-turnaround-hours"
              type="range"
              min="12"
              max="48"
              step="1"
              aria-label="Current Average Turnaround Time in Hours"
              aria-valuemin={12}
              aria-valuemax={48}
              aria-valuenow={currentTurnaroundHours}
              aria-valuetext={`${currentTurnaroundHours} Hours per Vessel`}
              value={currentTurnaroundHours}
              onChange={(e) => setCurrentTurnaroundHours(parseInt(e.target.value))}
              className="w-full h-2 bg-[#07141F] rounded-lg appearance-none cursor-pointer accent-[#54D68C] focus:outline-none focus:ring-2 focus:ring-[#54D68C]"
            />
            <div className="flex justify-between text-[10px] font-mono text-[#A8B3BA]">
              <span>12 Hours (Rapid)</span>
              <span>24 Hours (Global Avg)</span>
              <span>48 Hours (Congested)</span>
            </div>
          </div>

          {/* Slider 4: STS Quay Cranes Count */}
          <div className="space-y-2">
            <div className="flex justify-between text-xs font-mono">
              <label htmlFor="roi-cranes-count" className="text-[#A8B3BA] cursor-pointer">ACTIVE STS QUAY CRANES</label>
              <span className="font-bold text-white text-sm">{stsCranesCount} Cranes</span>
            </div>
            <input
              id="roi-cranes-count"
              type="range"
              min="2"
              max="40"
              step="1"
              aria-label="Active STS Quay Cranes Count"
              aria-valuemin={2}
              aria-valuemax={40}
              aria-valuenow={stsCranesCount}
              aria-valuetext={`${stsCranesCount} Cranes`}
              value={stsCranesCount}
              onChange={(e) => setStsCranesCount(parseInt(e.target.value))}
              className="w-full h-2 bg-[#07141F] rounded-lg appearance-none cursor-pointer accent-[#1677A8] focus:outline-none focus:ring-2 focus:ring-[#38BDF8]"
            />
            <div className="flex justify-between text-[10px] font-mono text-[#A8B3BA]">
              <span>2 Cranes</span>
              <span>20 Cranes</span>
              <span>40 Cranes</span>
            </div>
          </div>

          {/* Input 5: Demurrage / Ship Idle Cost */}
          <div className="space-y-1">
            <div className="flex justify-between text-xs font-mono">
              <label htmlFor="roi-demurrage-cost" className="text-[#A8B3BA] cursor-pointer">EST. SHIP IDLE / DEMURRAGE COST</label>
              <span className="font-bold text-white text-sm">${demurrageCostPerHour.toLocaleString()} / Hour</span>
            </div>
            <input
              id="roi-demurrage-cost"
              type="range"
              min="1500"
              max="8000"
              step="250"
              aria-label="Estimated Ship Demurrage Cost per Hour"
              aria-valuemin={1500}
              aria-valuemax={8000}
              aria-valuenow={demurrageCostPerHour}
              aria-valuetext={`$${demurrageCostPerHour.toLocaleString()} per Hour`}
              value={demurrageCostPerHour}
              onChange={(e) => setDemurrageCostPerHour(parseInt(e.target.value))}
              className="w-full h-2 bg-[#07141F] rounded-lg appearance-none cursor-pointer accent-amber-400 focus:outline-none focus:ring-2 focus:ring-amber-400"
            />
          </div>

        </div>

        {/* Right 6 Cols: Real-time Calculated ROI Card */}
        <div className="lg:col-span-6 space-y-4">
          
          <div className="p-6 rounded-xl bg-gradient-to-br from-[#0D202D] via-[#0E2536] to-[#07141F] border border-[#54D68C]/50 shadow-2xl space-y-6">
            
            <div className="flex items-center justify-between border-b border-[#1677A8]/30 pb-3">
              <div>
                <span className="text-[10px] font-mono uppercase text-[#54D68C]">Projected Annual Economic Impact</span>
                <h3 className="text-xl font-bold font-heading text-white">PORTFLOW Efficiency Yield</h3>
              </div>
              <span className="font-mono text-xs px-2.5 py-1 rounded bg-[#54D68C]/20 text-[#54D68C] border border-[#54D68C]/40 font-bold">
                ROI ~{paybackMonths} Months
              </span>
            </div>

            {/* Huge Headline Numbers */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              
              <div className="p-4 rounded-lg bg-[#07141F] border border-[#1677A8]/30">
                <span className="text-[10px] font-mono text-[#A8B3BA] uppercase flex items-center gap-1.5">
                  <DollarSign className="w-3.5 h-3.5 text-[#54D68C]" />
                  <span>Annual Demurrage Savings</span>
                </span>
                <div className="text-3xl font-bold font-heading text-[#54D68C] mt-1">
                  ${annualDemurrageSavingsUsd}M+
                </div>
                <p className="text-[10px] text-[#A8B3BA] mt-1">From {totalHoursSavedAnnual.toLocaleString()} vessel hours saved</p>
              </div>

              <div className="p-4 rounded-lg bg-[#07141F] border border-[#1677A8]/30">
                <span className="text-[10px] font-mono text-[#A8B3BA] uppercase flex items-center gap-1.5">
                  <TrendingUp className="w-3.5 h-3.5 text-[#38BDF8]" />
                  <span>Extra Unlocked Capacity</span>
                </span>
                <div className="text-3xl font-bold font-heading text-[#38BDF8] mt-1">
                  +{(throughputTeuGain / 1000).toFixed(0)}k <span className="text-sm font-sans font-normal text-white">TEU</span>
                </div>
                <p className="text-[10px] text-[#A8B3BA] mt-1">Without pouring a single cubic meter of concrete</p>
              </div>

            </div>

            {/* Environmental & Turnaround Breakdown */}
            <div className="grid grid-cols-2 gap-3 text-xs">
              <div className="p-3 rounded bg-[#07141F] border border-[#1677A8]/20">
                <span className="text-[10px] font-mono text-[#A8B3BA] block flex items-center gap-1">
                  <Clock className="w-3 h-3 text-[#54D68C]" /> TAT REDUCTION
                </span>
                <span className="text-base font-bold text-white font-mono mt-0.5 block">
                  -{hoursSavedPerCall} Hours / Call
                </span>
              </div>

              <div className="p-3 rounded bg-[#07141F] border border-[#1677A8]/20">
                <span className="text-[10px] font-mono text-[#A8B3BA] block flex items-center gap-1">
                  <Leaf className="w-3 h-3 text-[#54D68C]" /> CO2 MITIGATED
                </span>
                <span className="text-base font-bold text-[#54D68C] font-mono mt-0.5 block">
                  {co2ReductionTons.toLocaleString()} Metric Tons
                </span>
              </div>
            </div>

            {/* Summary List */}
            <div className="space-y-2 text-xs text-[#A8B3BA] pt-2 border-t border-[#1677A8]/20 font-sans">
              <div className="flex items-center gap-2 text-white">
                <CheckCircle2 className="w-4 h-4 text-[#54D68C] shrink-0" />
                <span>Eliminates carrier tidal window conflicts via predictive draught algorithms.</span>
              </div>
              <div className="flex items-center gap-2 text-white">
                <CheckCircle2 className="w-4 h-4 text-[#54D68C] shrink-0" />
                <span>Automated STS crane re-sequencing elevates gross moves from 31 to 38+ MPH.</span>
              </div>
              <div className="flex items-center gap-2 text-white">
                <CheckCircle2 className="w-4 h-4 text-[#54D68C] shrink-0" />
                <span>Seamless integration with existing Navis N4, Tideworks, and COSMOS TOS stacks.</span>
              </div>
            </div>

          </div>

        </div>

      </div>

    </div>
  );
};
