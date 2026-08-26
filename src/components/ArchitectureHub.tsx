import React, { useState } from 'react';
import { 
  Cpu, 
  Layers, 
  Radio, 
  FileCode, 
  ShieldCheck, 
  Database, 
  ArrowRight, 
  Copy, 
  Check, 
  Server, 
  Network,
  Share2,
  Terminal
} from 'lucide-react';

export const ArchitectureHub: React.FC = () => {
  const [copiedIndex, setCopiedIndex] = useState<number | null>(null);
  const [activeProtocol, setActiveProtocol] = useState<'ais' | 'tos' | 'edi' | 'iot'>('ais');

  const copyCode = (code: string, index: number) => {
    navigator.clipboard.writeText(code);
    setCopiedIndex(index);
    setTimeout(() => setCopiedIndex(null), 2500);
  };

  const sampleNmea = `!AIVDM,1,1,,B,15N8>b001r0g<18E4dE=3?wp051E,0*2F
// Decoded PORTFLOW AIS Telemetry:
{
  "mmsi": 228386600,
  "vessel_name": "CMA CGM JACQUES SAADE",
  "callsign": "FMMD",
  "speed_knots": 14.8,
  "heading": 68.0,
  "draught_meters": 15.8,
  "destination": "NLRTM MAASVLAKTE 2",
  "eta_epoch": 1756045800,
  "nav_status": 0 // Underway using engine
}`;

  const sampleTosJson = `POST /api/v4/berths/M2-01/assign-vessel
Host: api.portflow.maritime.io
Authorization: Bearer portflow_sec_99a8x02k91
Content-Type: application/json

{
  "imo": "9839179",
  "berth_id": "M2-01",
  "sts_crane_ids": ["STS-01", "STS-02", "STS-03", "STS-04", "STS-05"],
  "target_tat_hours": 18.5,
  "bollard_start": "B-01",
  "bollard_end": "B-24",
  "tidal_window_high_tide": true
}`;

  const sampleEdi = `UNA:+.? '
UNB+UNOC:3+PORTFLOW_ROTT+MAERSK_CARRIER+260824:1420+009182'
UNH+0001+BAPLIE:D:95B:UN:SMDG20'
BGM+BAPLIE+M201_DISCHARGE_01+9'
DTM+137:202608241430:203'
LOC+11+NLRTM:139:6'
TDT+20+2408W+1++MAERSK:172:20+++OWDQ2:103::MC-KINNEY MOLLER'
LOC+147+EM-02:TER:ZZZ'
MEA+WT++KGM:30480'
EQD+CN+MSKU8921045+45R1:102:5++2+5'
UNT+12+0001'
UNZ+1+009182'`;

  return (
    <div className="space-y-6">
      
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-[#1677A8]/30 pb-4">
        <div>
          <div className="flex items-center gap-2">
            <h2 className="text-2xl font-bold font-heading text-white">
              Enterprise Maritime Architecture & API Gateway
            </h2>
            <span className="font-mono text-xs px-2 py-0.5 rounded bg-[#1677A8]/20 text-[#38BDF8] border border-[#1677A8]/30">
              EDIFACT & REST / WebSocket
            </span>
          </div>
          <p className="text-xs sm:text-sm text-[#A8B3BA] mt-1">
            Enterprise interconnectivity architecture bridging AIS satellite networks, Terminal Operating Systems (TOS), EDI 310/315 EDIFACT feeds, and Quay Crane IoT.
          </p>
        </div>

        <div className="flex items-center gap-2 text-xs font-mono text-white bg-[#0D202D] px-3.5 py-1.5 rounded-lg border border-[#1677A8]/40">
          <ShieldCheck className="w-4 h-4 text-[#54D68C]" />
          <span>IMO FAL & ISO 27001 COMPLIANT</span>
        </div>
      </div>

      {/* Protocol Selection Tabs */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
        <button
          onClick={() => setActiveProtocol('ais')}
          className={`p-3 rounded-lg border text-left transition-all ${
            activeProtocol === 'ais'
              ? 'bg-[#1677A8]/30 border-[#54D68C] text-white'
              : 'bg-[#0D202D] border-[#1677A8]/30 text-[#A8B3BA] hover:text-white'
          }`}
        >
          <div className="flex items-center gap-2">
            <Radio className="w-4 h-4 text-[#54D68C]" />
            <span className="font-mono font-bold text-xs">AIS / NMEA 0183</span>
          </div>
          <span className="text-[10px] text-[#A8B3BA] block mt-1">Sub-second AIS vessel feed</span>
        </button>

        <button
          onClick={() => setActiveProtocol('tos')}
          className={`p-3 rounded-lg border text-left transition-all ${
            activeProtocol === 'tos'
              ? 'bg-[#1677A8]/30 border-[#54D68C] text-white'
              : 'bg-[#0D202D] border-[#1677A8]/30 text-[#A8B3BA] hover:text-white'
          }`}
        >
          <div className="flex items-center gap-2">
            <Server className="w-4 h-4 text-[#38BDF8]" />
            <span className="font-mono font-bold text-xs">TOS REST & Webhook</span>
          </div>
          <span className="text-[10px] text-[#A8B3BA] block mt-1">Navis N4, Tideworks, Octopi</span>
        </button>

        <button
          onClick={() => setActiveProtocol('edi')}
          className={`p-3 rounded-lg border text-left transition-all ${
            activeProtocol === 'edi'
              ? 'bg-[#1677A8]/30 border-[#54D68C] text-white'
              : 'bg-[#0D202D] border-[#1677A8]/30 text-[#A8B3BA] hover:text-white'
          }`}
        >
          <div className="flex items-center gap-2">
            <FileCode className="w-4 h-4 text-amber-400" />
            <span className="font-mono font-bold text-xs">EDIFACT / ANSI X12</span>
          </div>
          <span className="text-[10px] text-[#A8B3BA] block mt-1">BAPLIE, CODECO, EDI 310/315</span>
        </button>

        <button
          onClick={() => setActiveProtocol('iot')}
          className={`p-3 rounded-lg border text-left transition-all ${
            activeProtocol === 'iot'
              ? 'bg-[#1677A8]/30 border-[#54D68C] text-white'
              : 'bg-[#0D202D] border-[#1677A8]/30 text-[#A8B3BA] hover:text-white'
          }`}
        >
          <div className="flex items-center gap-2">
            <Cpu className="w-4 h-4 text-[#54D68C]" />
            <span className="font-mono font-bold text-xs">Crane & Reefer IoT</span>
          </div>
          <span className="text-[10px] text-[#A8B3BA] block mt-1">Modbus TCP & MQTT Gateways</span>
        </button>
      </div>

      {/* Protocol Deep-Dive Content */}
      <div className="p-6 rounded-xl bg-[#0D202D] border border-[#1677A8]/40 space-y-6">
        
        {activeProtocol === 'ais' && (
          <div className="space-y-4">
            <div className="flex items-center justify-between">
              <div>
                <h3 className="font-heading font-bold text-white text-base">AIS Stream Ingestion & Decoding Pipeline</h3>
                <p className="text-xs text-[#A8B3BA]">Ingests dual VHF frequencies (161.975 MHz and 162.025 MHz) with satellite AIS fallback.</p>
              </div>
              <button
                onClick={() => copyCode(sampleNmea, 1)}
                className="flex items-center gap-1.5 text-xs font-mono px-3 py-1.5 rounded bg-[#07141F] border border-[#1677A8]/40 text-[#A8B3BA] hover:text-white"
              >
                {copiedIndex === 1 ? <Check className="w-3.5 h-3.5 text-[#54D68C]" /> : <Copy className="w-3.5 h-3.5" />}
                <span>{copiedIndex === 1 ? 'Copied Payload' : 'Copy Sample Payload'}</span>
              </button>
            </div>

            <div className="bg-[#050E16] border border-[#1677A8]/30 rounded-lg p-4 font-mono text-xs text-[#54D68C] overflow-x-auto">
              <pre>{sampleNmea}</pre>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-3 text-xs">
              <div className="p-3 rounded bg-[#07141F] border border-[#1677A8]/20">
                <span className="font-bold text-white block mb-1">Latency SLA</span>
                <p className="text-[#A8B3BA]">&lt; 400ms end-to-end AIS packet ingestion and GIS polygon matching.</p>
              </div>
              <div className="p-3 rounded bg-[#07141F] border border-[#1677A8]/20">
                <span className="font-bold text-white block mb-1">Draught Bathymetry Check</span>
                <p className="text-[#A8B3BA]">Auto-checks vessel draught against tidal depth contour matrix every 10 seconds.</p>
              </div>
              <div className="p-3 rounded bg-[#07141F] border border-[#1677A8]/20">
                <span className="font-bold text-white block mb-1">Anti-Spoofing Filter</span>
                <p className="text-[#A8B3BA]">Filters erratic MMSI telemetry spikes using Kalman position estimation filters.</p>
              </div>
            </div>
          </div>
        )}

        {activeProtocol === 'tos' && (
          <div className="space-y-4">
            <div className="flex items-center justify-between">
              <div>
                <h3 className="font-heading font-bold text-white text-base">TOS (Terminal Operating System) Bi-Directional REST API</h3>
                <p className="text-xs text-[#A8B3BA]">Certified integrations with Navis N4, Tideworks Mainsail, Octopi by Navis, and CyberLogitec OPUS.</p>
              </div>
              <button
                onClick={() => copyCode(sampleTosJson, 2)}
                className="flex items-center gap-1.5 text-xs font-mono px-3 py-1.5 rounded bg-[#07141F] border border-[#1677A8]/40 text-[#A8B3BA] hover:text-white"
              >
                {copiedIndex === 2 ? <Check className="w-3.5 h-3.5 text-[#54D68C]" /> : <Copy className="w-3.5 h-3.5" />}
                <span>{copiedIndex === 2 ? 'Copied' : 'Copy Endpoint'}</span>
              </button>
            </div>

            <div className="bg-[#050E16] border border-[#1677A8]/30 rounded-lg p-4 font-mono text-xs text-[#38BDF8] overflow-x-auto">
              <pre>{sampleTosJson}</pre>
            </div>

            <div className="p-3 rounded bg-[#07141F] border border-[#1677A8]/30 text-xs text-[#A8B3BA]">
              PORTFLOW exposes webhook callbacks for <code className="text-white">vessel.berthing.commenced</code>, <code className="text-white">crane.move.completed</code>, and <code className="text-white">yard.reefer.anomaly</code>.
            </div>
          </div>
        )}

        {activeProtocol === 'edi' && (
          <div className="space-y-4">
            <div className="flex items-center justify-between">
              <div>
                <h3 className="font-heading font-bold text-white text-base">EDIFACT & ANSI X12 Maritime EDI Gateway</h3>
                <p className="text-xs text-[#A8B3BA]">Full support for SMDG BAPLIE (stowage plans), CODECO (gate movement), and COARRI (container discharge).</p>
              </div>
              <button
                onClick={() => copyCode(sampleEdi, 3)}
                className="flex items-center gap-1.5 text-xs font-mono px-3 py-1.5 rounded bg-[#07141F] border border-[#1677A8]/40 text-[#A8B3BA] hover:text-white"
              >
                {copiedIndex === 3 ? <Check className="w-3.5 h-3.5 text-[#54D68C]" /> : <Copy className="w-3.5 h-3.5" />}
                <span>{copiedIndex === 3 ? 'Copied' : 'Copy BAPLIE EDI'}</span>
              </button>
            </div>

            <div className="bg-[#050E16] border border-[#1677A8]/30 rounded-lg p-4 font-mono text-xs text-amber-300 overflow-x-auto">
              <pre>{sampleEdi}</pre>
            </div>
          </div>
        )}

        {activeProtocol === 'iot' && (
          <div className="space-y-4">
            <div>
              <h3 className="font-heading font-bold text-white text-base">STS Quay Crane & Cold-Chain IoT Edge Protocols</h3>
              <p className="text-xs text-[#A8B3BA]">Real-time edge gateway polling crane motor torques, spreader wind locks, and temperature sensors.</p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-xs">
              <div className="p-4 rounded-lg bg-[#07141F] border border-[#1677A8]/30 space-y-2">
                <span className="font-mono text-[#54D68C] font-bold">MODBUS TCP / OPC-UA (STS CRANES)</span>
                <p className="text-[#A8B3BA] leading-relaxed">
                  Streams crane trolley acceleration, hoist cable tension, gross moves per hour, and wind limit sensors directly to terminal dispatchers.
                </p>
                <div className="font-mono text-[10px] text-[#A8B3BA]">Port: 502 • Poll Interval: 100ms • Edge Buffer: 72h</div>
              </div>

              <div className="p-4 rounded-lg bg-[#07141F] border border-[#1677A8]/30 space-y-2">
                <span className="font-mono text-[#38BDF8] font-bold">MQTT / TLS 1.3 (REEFER COLD CHAIN)</span>
                <p className="text-[#A8B3BA] leading-relaxed">
                  Wireless power plug telemetry monitors supply/return air temperatures for pharmaceutical and perishable cargo, triggering instant alerts on ±0.5°C excursions.
                </p>
                <div className="font-mono text-[10px] text-[#A8B3BA]">Topic: /port/yard/reefer/telemetry • QoS: 1</div>
              </div>
            </div>
          </div>
        )}

      </div>

    </div>
  );
};
