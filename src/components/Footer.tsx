import React from 'react';
import { 
  Anchor, 
  Globe, 
  ShieldCheck, 
  FileText, 
  Layers, 
  Ship, 
  Activity, 
  Terminal, 
  ExternalLink, 
  Sparkles,
  MapPin,
  Palette,
  Compass,
  Target,
  Network,
  Cpu
} from 'lucide-react';
import { ViewTab } from '../types';
import { PortflowLogo } from './PortflowLogo';

interface FooterProps {
  setCurrentTab: (tab: ViewTab) => void;
  onOpenConsole: () => void;
}

export const Footer: React.FC<FooterProps> = ({ setCurrentTab, onOpenConsole }) => {
  const globalHubs = [
    { city: 'Rotterdam', address: 'Maasvlakte Maritime Tower 4, Port of Rotterdam, Netherlands', phone: '+31 10 491 8000' },
    { city: 'Singapore', address: 'Marina Bay Financial Centre Tower 2, Singapore 018983', phone: '+65 6820 4000' },
    { city: 'Houston / LA', address: 'San Pedro Bay Port Plaza, Terminal Island, CA 90731, USA', phone: '+1 310 732 3500' },
    { city: 'Dubai', address: 'DP World Maritime Centre, Jebel Ali Free Zone, UAE', phone: '+971 4 881 1110' },
  ];

  return (
    <footer className="bg-[#050E16] border-t border-[#1677A8]/30 text-[#A8B3BA] pt-14 pb-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
        
        {/* Top Brand & Links Row */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-8">
          
          {/* Col 1-2: Brand Identity */}
          <div className="lg:col-span-2 space-y-4">
            <button onClick={() => setCurrentTab('overview')} className="text-left">
              <PortflowLogo variant="primary" size="md" showTagline={true} />
            </button>

            <p className="text-xs leading-relaxed max-w-sm text-[#A8B3BA]">
              PORTFLOW is the conceptual enterprise digital operating system for global port authorities, terminal operators, and ocean carrier alliances.
            </p>

            {/* Behance Note */}
            <div className="inline-flex items-center gap-2 p-2.5 rounded-lg bg-[#0D202D] border border-[#1677A8]/30 text-xs">
              <Sparkles className="w-4 h-4 text-[#54D68C] shrink-0" />
              <span className="text-[11px]">
                Self-initiated design portfolio project demonstrating B2B SaaS, Maritime Logistics UX, and enterprise web architecture.
              </span>
            </div>
          </div>

          {/* Col 3: Operational Modules */}
          <div className="space-y-3">
            <h4 className="text-xs font-mono font-bold uppercase text-white tracking-wider">Platform Modules</h4>
            <ul className="space-y-2 text-xs">
              <li>
                <button onClick={() => setCurrentTab('operations')} className="text-[#54D68C] hover:underline font-bold flex items-center gap-1.5">
                  <Activity className="w-3.5 h-3.5" />
                  <span>Operations Dashboard (SaaS)</span>
                </button>
              </li>
              <li>
                <button onClick={() => setCurrentTab('platform')} className="text-[#38BDF8] hover:underline font-bold flex items-center gap-1.5">
                  <Cpu className="w-3.5 h-3.5" />
                  <span>PORTFLOW Platform</span>
                </button>
              </li>
              <li>
                <button onClick={() => setCurrentTab('solutions')} className="text-[#54D68C] hover:underline font-bold flex items-center gap-1.5">
                  <Layers className="w-3.5 h-3.5" />
                  <span>Connected Solutions (4 Hubs)</span>
                </button>
              </li>
              <li>
                <button onClick={() => setCurrentTab('vessels')} className="hover:text-white transition-colors">
                  Vessel Traffic (VTS) & AIS Radar
                </button>
              </li>
              <li>
                <button onClick={() => setCurrentTab('berths')} className="hover:text-white transition-colors">
                  Deepwater Berth Optimizer
                </button>
              </li>
              <li>
                <button onClick={() => setCurrentTab('yard')} className="hover:text-white transition-colors">
                  Container Yard & STS Cranes
                </button>
              </li>
              <li>
                <button onClick={() => setCurrentTab('analytics')} className="hover:text-white transition-colors">
                  Predictive Port Congestion
                </button>
              </li>
              <li>
                <button onClick={() => setCurrentTab('alerts')} className="hover:text-white transition-colors">
                  Metocean & Incident Dispatch
                </button>
              </li>
            </ul>
          </div>

          {/* Col 4: Enterprise & Tech */}
          <div className="space-y-3">
            <h4 className="text-xs font-mono font-bold uppercase text-white tracking-wider">Strategy, Brand & IA</h4>
            <ul className="space-y-2 text-xs">
              <li>
                <button onClick={() => setCurrentTab('sitemap')} className="text-[#54D68C] hover:underline font-medium flex items-center gap-1.5">
                  <Network className="w-3.5 h-3.5" />
                  <span>Sitemap & IA Blueprint</span>
                </button>
              </li>
              <li>
                <button onClick={() => setCurrentTab('strategy')} className="text-[#38BDF8] hover:underline font-medium flex items-center gap-1.5">
                  <Compass className="w-3.5 h-3.5" />
                  <span>UX Strategy & 5 Personas</span>
                </button>
              </li>
              <li>
                <button onClick={() => setCurrentTab('brand')} className="hover:text-white transition-colors flex items-center gap-1.5">
                  <Palette className="w-3.5 h-3.5" />
                  <span>Brand Board & Design System</span>
                </button>
              </li>
              <li>
                <button onClick={() => setCurrentTab('calculator')} className="hover:text-white transition-colors">
                  Terminal ROI Calculator
                </button>
              </li>
              <li>
                <button onClick={() => setCurrentTab('architecture')} className="hover:text-white transition-colors">
                  TOS & EDIFACT API Gateway
                </button>
              </li>
              <li>
                <button onClick={() => setCurrentTab('casestudy')} className="hover:text-white transition-colors">
                  Behance Case Study & Personas
                </button>
              </li>
              <li>
                <button onClick={() => setCurrentTab('about')} className="text-[#54D68C] hover:underline font-bold transition-colors">
                  About PORTFLOW (Mission &amp; Vision)
                </button>
              </li>
              <li>
                <button onClick={() => setCurrentTab('demo')} className="text-[#38BDF8] hover:underline font-bold transition-colors flex items-center gap-1.5">
                  <Sparkles className="w-3.5 h-3.5 text-[#54D68C]" />
                  <span>Request a Demo (Live Suite)</span>
                </button>
              </li>
              <li>
                <button onClick={onOpenConsole} className="hover:text-white transition-colors">
                  Launch Port Master Console
                </button>
              </li>
            </ul>
          </div>

          {/* Col 5: Compliance & Security */}
          <div className="space-y-3">
            <h4 className="text-xs font-mono font-bold uppercase text-white tracking-wider">Standards & Security</h4>
            <div className="space-y-2 text-xs">
              <div className="flex items-center gap-2 text-[#F4F6F3]">
                <ShieldCheck className="w-4 h-4 text-[#54D68C]" />
                <span>IMO FAL Compendium</span>
              </div>
              <div className="flex items-center gap-2 text-[#F4F6F3]">
                <ShieldCheck className="w-4 h-4 text-[#54D68C]" />
                <span>DNV GL Cyber Security Class</span>
              </div>
              <div className="flex items-center gap-2 text-[#F4F6F3]">
                <ShieldCheck className="w-4 h-4 text-[#54D68C]" />
                <span>ISO 27001 / ISO 9001</span>
              </div>
              <div className="flex items-center gap-2 text-[#F4F6F3]">
                <ShieldCheck className="w-4 h-4 text-[#54D68C]" />
                <span>UN/CEFACT EDI Standards</span>
              </div>
            </div>
          </div>

        </div>

        {/* Global Hubs Grid */}
        <div className="border-t border-[#1677A8]/20 pt-8">
          <h4 className="text-xs font-mono font-bold uppercase text-[#A8B3BA] mb-4 flex items-center gap-2">
            <MapPin className="w-4 h-4 text-[#1677A8]" />
            <span>PORTFLOW Global Maritime Operations Centers</span>
          </h4>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 text-xs">
            {globalHubs.map((hub) => (
              <div key={hub.city} className="p-3 rounded-lg bg-[#07141F] border border-[#1677A8]/20 space-y-1">
                <div className="font-bold text-white">{hub.city} Hub</div>
                <div className="text-[11px] text-[#A8B3BA]">{hub.address}</div>
                <div className="text-[10px] font-mono text-[#54D68C]">{hub.phone}</div>
              </div>
            ))}
          </div>
        </div>

        {/* Bottom Legal & Portfolio Attribution */}
        <div className="border-t border-[#1677A8]/20 pt-6 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-[#A8B3BA]">
          <div>
            &copy; 2026 PORTFLOW. Conceptual B2B Maritime Technology Portfolio Project.
          </div>
          <div className="font-mono text-[11px] text-[#54D68C]">
            Space Grotesk + Inter • React 19 + TypeScript + Tailwind
          </div>
        </div>

      </div>
    </footer>
  );
};
