import React, { useState, useEffect, useRef } from 'react';
import {
  Search,
  Ship,
  Boxes,
  Layers,
  Grid3X3,
  BarChart3,
  Bell,
  Calculator,
  Compass,
  FileSpreadsheet,
  Palette,
  Cpu,
  Eye,
  Info,
  Sparkles,
  ArrowRight,
  Command,
  X,
  Radio,
  Clock,
  ExternalLink,
  ShieldCheck,
  ChevronRight,
  Globe
} from 'lucide-react';
import { ViewTab, PortFacility, Vessel } from '../types';
import { GLOBAL_PORTS, INITIAL_VESSELS, CARGO_CONTAINERS } from '../data/mockMaritimeData';

interface CommandPaletteModalProps {
  isOpen: boolean;
  onClose: () => void;
  setCurrentTab: (tab: ViewTab) => void;
  onOpenConsole?: () => void;
  selectedPort?: PortFacility;
  vessels?: Vessel[];
  onSelectVessel?: (vessel: Vessel) => void;
  onSelectPort?: (port: PortFacility) => void;
  onSelectContainer?: (containerId: string) => void;
}

interface SearchItem {
  id: string;
  title: string;
  category: 'Navigation' | 'Vessels' | 'Ports' | 'Containers' | 'Operations' | 'Intelligence' | 'Tools';
  description: string;
  icon: React.ComponentType<{ className?: string }>;
  tab?: ViewTab;
  action?: () => void;
  badge?: string;
}

export const CommandPaletteModal: React.FC<CommandPaletteModalProps> = ({
  isOpen,
  onClose,
  setCurrentTab,
  onOpenConsole,
  selectedPort,
  vessels,
  onSelectVessel,
  onSelectPort,
  onSelectContainer,
}) => {
  const [query, setQuery] = useState('');
  const [selectedIndex, setSelectedIndex] = useState(0);
  const inputRef = useRef<HTMLInputElement>(null);
  const previousActiveElement = useRef<HTMLElement | null>(null);

  const activeVessels = vessels && vessels.length > 0 ? vessels : INITIAL_VESSELS;

  const searchItems: SearchItem[] = [
    // Live Vessels
    ...activeVessels.map((v): SearchItem => ({
      id: `ves-${v.id}`,
      title: `${v.name} (${v.imo})`,
      category: 'Vessels',
      description: `${v.currentTeu.toLocaleString()} TEU • ${v.status} • ${v.destination} • ETA ${v.eta}`,
      icon: Ship,
      badge: v.status,
      action: () => {
        if (onSelectVessel) onSelectVessel(v);
        else setCurrentTab('vessels');
      },
    })),

    // Global Ports
    ...GLOBAL_PORTS.map((p): SearchItem => ({
      id: `port-${p.code}`,
      title: `${p.name} (${p.code})`,
      category: 'Ports',
      description: `${p.region} • ${p.activeVesselsCount} Active Vessels • ${p.berthOccupancyPercent}% Berth Load`,
      icon: Globe,
      badge: selectedPort?.code === p.code ? 'Active' : p.code,
      action: () => {
        if (onSelectPort) onSelectPort(p);
      },
    })),

    // Cargo Containers
    ...CARGO_CONTAINERS.map((c): SearchItem => ({
      id: `cont-${c.id}`,
      title: `${c.id} — ${c.commodity}`,
      category: 'Containers',
      description: `${c.type} • ${c.origin} → ${c.destination} • ${c.vesselName} • ${c.status}`,
      icon: Boxes,
      badge: c.isReefer && c.temperatureC !== undefined ? `${c.temperatureC}°C` : c.customsStatus,
      action: () => {
        if (onSelectContainer) onSelectContainer(c.id);
        else setCurrentTab('cargo');
      },
    })),

    // Navigation items
    { id: 'nav-overview', title: 'Terminal OS (Overview)', category: 'Navigation', description: 'Central operational terminal overview and master stats', icon: Compass, tab: 'overview' },
    { id: 'nav-operations', title: 'Operations Dashboard', category: 'Operations', description: 'Real-time multi-terminal cockpit with AIS radar and quayside telemetry', icon: Radio, tab: 'operations', badge: 'SaaS Cockpit' },
    { id: 'nav-vessels', title: 'Vessel Traffic & AIS Radar', category: 'Operations', description: 'Live vessel radar, fairway approach, and pilotage coordination', icon: Ship, tab: 'vessels', badge: 'Live AIS' },
    { id: 'nav-cargo', title: 'Cargo & Containers', category: 'Operations', description: 'IoT Reefer monitoring, OCR gate scans, and SOLAS VGM tracking', icon: Boxes, tab: 'cargo', badge: 'IoT Tracking' },
    { id: 'nav-berths', title: 'Berth Matrix & Planning', category: 'Operations', description: 'Deepwater quay scheduling, crane gang allocation, and draft windows', icon: Layers, tab: 'berths' },
    { id: 'nav-yard', title: 'Container Yard Operations', category: 'Operations', description: 'Yard block 3D matrix, reshuffle optimizer, and RTG gantry queues', icon: Grid3X3, tab: 'yard' },
    { id: 'nav-analytics', title: 'Operational Intelligence (BI)', category: 'Intelligence', description: 'Turnaround velocity, dwell reduction, and IMO 2030 CO2 tracking', icon: BarChart3, tab: 'analytics', badge: 'Real-time' },
    { id: 'nav-reports', title: 'Operational Reports & Audits', category: 'Intelligence', description: 'Customizable PDF/CSV audit reports and compliance logs', icon: FileSpreadsheet, tab: 'reports', badge: 'Audit BI' },
    { id: 'nav-alerts', title: 'Alerts & Exception Engine', category: 'Intelligence', description: 'Active maritime alarms, geofence breaches, and priority queues', icon: Bell, tab: 'alerts', badge: 'Live Feed' },
    { id: 'nav-calculator', title: 'ROI & Cost Savings Engine', category: 'Tools', description: 'Interactive demurrage, fuel, and dwell reduction calculator', icon: Calculator, tab: 'calculator' },
    { id: 'nav-platform', title: 'Platform Architecture & APIs', category: 'Tools', description: 'Unified event-driven kernel, TOS bridges (Navis N4/EDI), and microservices', icon: Cpu, tab: 'platform' },
    { id: 'nav-solutions', title: 'Solutions Hub (4 Personas)', category: 'Tools', description: 'Tailored workflows for Harbor Masters, Terminal Ops, Cargo & Logistics', icon: Compass, tab: 'solutions' },
    { id: 'nav-demo', title: 'Request B2B Demo Sandbox', category: 'Tools', description: 'Schedule a personalized demonstration with a Solutions Architect', icon: Sparkles, tab: 'demo', badge: 'B2B Demo' },
    { id: 'nav-brand', title: 'Brand Identity & Design System', category: 'Tools', description: 'PORTFLOW maritime visual tokens, typography, and iconography', icon: Palette, tab: 'brand' },
    { id: 'nav-about', title: 'About PORTFLOW Maritime', category: 'Navigation', description: 'Mission, executive leadership, and global terminal network', icon: Info, tab: 'about' },
    { id: 'nav-casestudy', title: 'Behance Design Case Study', category: 'Tools', description: 'Deep-dive into UI/UX architecture and maritime design decisions', icon: Eye, tab: 'casestudy' },
    
    // Quick Actions
    { 
      id: 'act-console', 
      title: 'Open Port Master Live Console', 
      category: 'Operations', 
      description: 'Launch real-time telemetry console and command terminal', 
      icon: Radio, 
      action: () => {
        if (onOpenConsole) onOpenConsole();
      },
      badge: 'CLI Console'
    },
  ];

  const filteredItems = searchItems.filter(item => {
    const q = query.toLowerCase();
    return (
      item.title.toLowerCase().includes(q) ||
      item.description.toLowerCase().includes(q) ||
      item.category.toLowerCase().includes(q)
    );
  });

  useEffect(() => {
    if (isOpen) {
      previousActiveElement.current = document.activeElement as HTMLElement;
      const timer = setTimeout(() => inputRef.current?.focus(), 50);
      setSelectedIndex(0);
      return () => clearTimeout(timer);
    } else {
      setQuery('');
      if (previousActiveElement.current && typeof previousActiveElement.current.focus === 'function') {
        previousActiveElement.current.focus();
      }
    }
  }, [isOpen]);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (!isOpen) return;

      if (e.key === 'ArrowDown') {
        e.preventDefault();
        setSelectedIndex(prev => (prev < filteredItems.length - 1 ? prev + 1 : 0));
      } else if (e.key === 'ArrowUp') {
        e.preventDefault();
        setSelectedIndex(prev => (prev > 0 ? prev - 1 : filteredItems.length - 1));
      } else if (e.key === 'Enter' && filteredItems[selectedIndex]) {
        e.preventDefault();
        handleSelectItem(filteredItems[selectedIndex]);
      } else if (e.key === 'Escape') {
        e.preventDefault();
        onClose();
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, selectedIndex, filteredItems]);

  const handleSelectItem = (item: SearchItem) => {
    if (item.action) {
      item.action();
    } else if (item.tab) {
      setCurrentTab(item.tab);
    }
    onClose();
  };

  if (!isOpen) return null;

  return (
    <div 
      className="fixed inset-0 z-50 flex items-start justify-center pt-16 sm:pt-24 px-4 bg-[#050E16]/80 backdrop-blur-md animate-in fade-in duration-200"
      role="dialog"
      aria-modal="true"
      aria-labelledby="command-palette-title"
    >
      
      {/* Click backdrop to close */}
      <div className="fixed inset-0" onClick={onClose} aria-hidden="true" />

      <div className="relative w-full max-w-2xl bg-[#07141F] border border-[#1677A8]/50 rounded-2xl shadow-2xl overflow-hidden font-sans z-10 animate-in zoom-in-95 duration-200">
        
        <h2 id="command-palette-title" className="sr-only">Maritime Quick Command Search</h2>

        {/* Search Header */}
        <div className="flex items-center px-4 py-3.5 border-b border-[#1677A8]/30 bg-[#050E16]">
          <Search className="w-5 h-5 text-[#38BDF8] shrink-0 mr-3" aria-hidden="true" />
          <input
            ref={inputRef}
            type="text"
            role="combobox"
            aria-expanded={filteredItems.length > 0}
            aria-autocomplete="list"
            aria-controls="command-search-results"
            aria-activedescendant={filteredItems[selectedIndex] ? `search-item-${filteredItems[selectedIndex].id}` : undefined}
            placeholder="Search operations, vessels, berths, containers, intelligence..."
            value={query}
            onChange={(e) => {
              setQuery(e.target.value);
              setSelectedIndex(0);
            }}
            className="w-full bg-transparent text-white text-sm outline-none placeholder:text-slate-500 font-sans"
          />
          {query && (
            <button
              onClick={() => setQuery('')}
              aria-label="Clear search input"
              className="p-1 rounded text-[#A8B3BA] hover:text-white mr-2 focus:ring-1 focus:ring-[#38BDF8]"
            >
              <X className="w-4 h-4" aria-hidden="true" />
            </button>
          )}
          <kbd className="hidden sm:inline-flex items-center gap-0.5 px-2 py-0.5 rounded bg-[#0D202D] border border-[#1677A8]/30 text-[10px] font-mono text-[#A8B3BA]" aria-label="Escape key to close">
            ESC
          </kbd>
        </div>

        {/* Results List */}
        <div 
          id="command-search-results" 
          role="listbox" 
          aria-label="Search suggestions"
          className="max-h-[60vh] overflow-y-auto p-2 divide-y divide-[#1677A8]/10"
        >
          {filteredItems.length > 0 ? (
            <div className="space-y-1 py-1">
              {filteredItems.map((item, idx) => {
                const Icon = item.icon;
                const isSelected = idx === selectedIndex;
                return (
                  <button
                    key={item.id}
                    id={`search-item-${item.id}`}
                    role="option"
                    aria-selected={isSelected}
                    onClick={() => handleSelectItem(item)}
                    onMouseEnter={() => setSelectedIndex(idx)}
                    className={`w-full flex items-center justify-between p-3 rounded-xl text-left transition-colors cursor-pointer ${
                      isSelected
                        ? 'bg-[#1677A8]/30 border border-[#54D68C]/50 text-white shadow-md'
                        : 'text-[#A8B3BA] hover:bg-[#0D202D]/60 hover:text-white border border-transparent'
                    }`}
                  >
                    <div className="flex items-center gap-3 min-w-0">
                      <div className={`p-2 rounded-lg shrink-0 ${isSelected ? 'bg-[#54D68C] text-black' : 'bg-[#0D202D] text-[#38BDF8]'}`}>
                        <Icon className="w-4 h-4" aria-hidden="true" />
                      </div>
                      <div className="min-w-0">
                        <div className="flex items-center gap-2">
                          <span className="font-bold text-xs text-white truncate">{item.title}</span>
                          <span className="text-[10px] font-mono uppercase px-1.5 py-0.2 rounded bg-[#050E16] text-[#A8B3BA] border border-[#1677A8]/20">
                            {item.category}
                          </span>
                          {item.badge && (
                            <span className="text-[9px] font-mono px-1.5 py-0.2 rounded bg-[#54D68C]/20 text-[#54D68C]">
                              {item.badge}
                            </span>
                          )}
                        </div>
                        <p className="text-[11px] text-[#A8B3BA] line-clamp-1 mt-0.5">
                          {item.description}
                        </p>
                      </div>
                    </div>

                    <ChevronRight className={`w-4 h-4 shrink-0 transition-transform ${isSelected ? 'text-[#54D68C] translate-x-0.5' : 'text-slate-600'}`} aria-hidden="true" />
                  </button>
                );
              })}
            </div>
          ) : (
            <div className="py-12 text-center text-xs font-mono text-[#A8B3BA]" role="status" aria-live="polite">
              <Search className="w-8 h-8 mx-auto text-slate-600 mb-2" aria-hidden="true" />
              <p>No maritime records found matching &quot;{query}&quot;</p>
              <p className="text-[10px] text-slate-500 mt-1">Try searching for &quot;Vessels&quot;, &quot;Berth&quot;, &quot;Reefer&quot;, &quot;Demo&quot;, or &quot;KPI&quot;</p>
            </div>
          )}
        </div>

        {/* Footer shortcuts helper */}
        <div className="px-4 py-2.5 bg-[#050E16] border-t border-[#1677A8]/20 flex items-center justify-between text-[11px] font-mono text-[#A8B3BA]">
          <div className="flex items-center gap-3">
            <span className="flex items-center gap-1">
              <kbd className="px-1.5 py-0.5 rounded bg-[#0D202D] border border-[#1677A8]/30 text-[10px]">↑</kbd>
              <kbd className="px-1.5 py-0.5 rounded bg-[#0D202D] border border-[#1677A8]/30 text-[10px]">↓</kbd>
              Navigate
            </span>
            <span className="flex items-center gap-1">
              <kbd className="px-1.5 py-0.5 rounded bg-[#0D202D] border border-[#1677A8]/30 text-[10px]">↵</kbd>
              Select
            </span>
          </div>
          <div className="text-[#38BDF8]">
            {selectedPort ? `Port: ${selectedPort.name.split('(')[0]} (${selectedPort.code})` : 'PORTFLOW Maritime OS'}
          </div>
        </div>

      </div>
    </div>
  );
};
