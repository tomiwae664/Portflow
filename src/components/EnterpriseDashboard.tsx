import React, { useState, useMemo, useEffect } from 'react';
import {
  Ship,
  Boxes,
  Grid3X3,
  BarChart3,
  Bell,
  FileText,
  Settings,
  Search,
  HelpCircle,
  User,
  Activity,
  Layers,
  ArrowUpRight,
  ArrowDownRight,
  TrendingUp,
  AlertTriangle,
  Clock,
  CheckCircle2,
  Check,
  Filter,
  Eye,
  Sliders,
  RefreshCw,
  Navigation,
  Compass,
  Anchor,
  X,
  ExternalLink,
  ChevronDown,
  ChevronRight,
  Info,
  Maximize2,
  Calendar,
  Radio,
  Truck,
  ShieldCheck,
  Flame,
  Wind,
  Waves
} from 'lucide-react';
import { Vessel, PortFacility, ViewTab } from '../types';

interface EnterpriseDashboardProps {
  setCurrentTab?: (tab: ViewTab) => void;
  selectedPort?: PortFacility;
  vessels?: Vessel[];
  onOpenConsole?: () => void;
  onRequestDemo?: () => void;
}

export const EnterpriseDashboard: React.FC<EnterpriseDashboardProps> = ({
  setCurrentTab,
  selectedPort,
  vessels = [],
  onOpenConsole,
  onRequestDemo,
}) => {
  // ─────────────────────────────────────────────────────────────
  // STATE MANAGEMENT
  // ─────────────────────────────────────────────────────────────
  
  // Sidebar active navigation item
  const [activeSidebarItem, setActiveSidebarItem] = useState<
    'Overview' | 'Vessels' | 'Containers' | 'Port Operations' | 'Analytics' | 'Alerts' | 'Reports' | 'Settings'
  >('Overview');

  // Top bar search query & state
  const [searchQuery, setSearchQuery] = useState('');
  const [isSearchFocused, setIsSearchFocused] = useState(false);
  const [notificationsOpen, setNotificationsOpen] = useState(false);
  const [helpModalOpen, setHelpModalOpen] = useState(false);
  const [profileDropdownOpen, setProfileDropdownOpen] = useState(false);
  const [settingsModalOpen, setSettingsModalOpen] = useState(false);
  const [terminalSettings, setTerminalSettings] = useState({
    aisRefreshSec: '2s',
    edi310AutoSync: true,
    autoYardRebalance: true,
    highContrastRadar: false,
  });

  // Date Shift & Filter
  const [dateRange, setDateRange] = useState<'live-24h' | 'today' | '7d' | '30d' | 'custom'>('live-24h');
  const [isDatePickerOpen, setIsDatePickerOpen] = useState(false);
  const [customDate, setCustomDate] = useState('2026-08-25');

  // Map Route Layer & Controls
  const [showAllRoutes, setShowAllRoutes] = useState(true);
  const [showArrivalRoutes, setShowArrivalRoutes] = useState(true);
  const [showDepartureRoutes, setShowDepartureRoutes] = useState(true);
  const [showVesselMarkers, setShowVesselMarkers] = useState(true);
  const [showPortInfrastructure, setShowPortInfrastructure] = useState(true);
  const [showWeatherOverlay, setShowWeatherOverlay] = useState(false);
  const [showAisTrails, setShowAisTrails] = useState(true);
  const [showRadarSweep, setShowRadarSweep] = useState(true);
  const [mapZoom, setMapZoom] = useState<number>(1);
  const [selectedMapVesselId, setSelectedMapVesselId] = useState<string | null>('VES-01');

  // Vessel Table Status & Sorting
  const [tableStatusFilter, setTableStatusFilter] = useState<'All' | 'Approaching' | 'Docked' | 'Departed' | 'Delayed'>('All');
  const [sortColumn, setSortColumn] = useState<'name' | 'status' | 'destination' | 'eta' | 'speed' | 'cargo'>('name');
  const [sortDirection, setSortDirection] = useState<'asc' | 'desc'>('asc');
  
  // Selected Vessel for Modal Inspection
  const [inspectedVessel, setInspectedVessel] = useState<any | null>(null);
  const [dispatchedVesselIds, setDispatchedVesselIds] = useState<string[]>([]);
  const [toastMessage, setToastMessage] = useState<{
    title: string;
    detail: string;
    tone: 'success' | 'info' | 'warning';
  } | null>(null);

  const showToast = (
    title: string,
    detail: string,
    tone: 'success' | 'info' | 'warning' = 'success'
  ) => {
    setToastMessage({ title, detail, tone });
  };

  useEffect(() => {
    if (!toastMessage) return;
    const timer = setTimeout(() => setToastMessage(null), 4000);
    return () => clearTimeout(timer);
  }, [toastMessage]);

  // Alert Center Interactive State
  const [alertFilter, setAlertFilter] = useState<'all' | 'weather' | 'inspection' | 'vessel' | 'capacity'>('all');
  const [alertsList, setAlertsList] = useState([
    {
      id: 'alt-1',
      category: 'weather',
      title: 'Weather Delay',
      time: '14:20 UTC',
      desc: 'Force 7 WNW gusts in Outer Sector 2. Inbound speed reduced by 3.5 kts for Ever Given (+45m pilot delay).',
      affected: 'Ever Given (IMO 9811000)',
      actionText: 'Adjust ETA',
      severity: 'warning',
      resolved: false,
      acknowledged: false,
    },
    {
      id: 'alt-2',
      category: 'inspection',
      title: 'Container Inspection Flagged',
      time: '14:12 UTC',
      desc: 'Customs Border Force flagged container MSKU-847291-0 (Bay 14, Tier 4) for mandatory radiological scan.',
      affected: 'Location: Yard Block B-04',
      actionText: 'View Dossier',
      severity: 'info',
      resolved: false,
      acknowledged: false,
    },
    {
      id: 'alt-3',
      category: 'vessel',
      title: 'Vessel Arrival Imminent',
      time: '14:02 UTC',
      desc: 'CMA CGM JACQUES SAADÉ crossed pilot waypoint Alpha. Tug assist ASD 2810 & 2811 dispatched to Berth 03.',
      affected: 'Mooring Est: 14:35 UTC',
      actionText: 'Track Tug',
      severity: 'success',
      resolved: false,
      acknowledged: true,
    },
    {
      id: 'alt-4',
      category: 'capacity',
      title: 'Yard Capacity Warning',
      time: '13:48 UTC',
      desc: 'Yard Block C ground slots reached 88.4% capacity threshold. Automated stacking router diverted 42 TEU to Block D.',
      affected: 'Autopilot: Engaged',
      actionText: 'Yard Balance',
      severity: 'warning',
      resolved: false,
      acknowledged: false,
    },
  ]);

  // Analytics Hovered Day (for 30-day activity chart)
  const [hoveredDayIndex, setHoveredDayIndex] = useState<number | null>(29);

  // Close modals on Escape key
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setInspectedVessel(null);
        setNotificationsOpen(false);
        setHelpModalOpen(false);
        setProfileDropdownOpen(false);
        setSettingsModalOpen(false);
        setIsDatePickerOpen(false);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, []);

  // ─────────────────────────────────────────────────────────────
  // SAMPLE OPERATIONAL DATA
  // ─────────────────────────────────────────────────────────────

  // 8 Comprehensive Vessels representing Approaching, Docked, Departed, Delayed
  const enterpriseVessels = [
    {
      id: 'VES-01',
      name: 'CMA CGM JACQUES SAADÉ',
      callSign: 'FMRY',
      imo: 'IMO 9839179',
      status: 'Approaching' as const,
      statusColor: 'text-emerald-400 bg-emerald-500/10 border-emerald-500/30',
      destination: 'Euromax Terminal (Berth 03)',
      eta: 'Today, 14:35 UTC',
      cargo: '21,840 TEU (Electronics & Auto)',
      draft: '15.8m',
      speed: '16.4 kts',
      heading: 268,
      routeType: 'arrival',
      coords: { x: 38, y: 46 },
      quay: 'Berth 03',
      cranes: 5,
      hazardousUnits: 34,
      reeferUnits: 412,
    },
    {
      id: 'VES-02',
      name: 'MSC ISABELLA',
      callSign: '3FDA4',
      imo: 'IMO 9839284',
      status: 'Docked' as const,
      statusColor: 'text-[#38BDF8] bg-sky-500/10 border-sky-500/30',
      destination: 'Hutchison Delta II (Berth 02)',
      eta: 'Docked (Arrived 09:12 UTC)',
      cargo: '22,910 TEU (Retail & Pharma Reefer)',
      draft: '16.2m',
      speed: '0.0 kts',
      heading: 90,
      routeType: 'docked',
      coords: { x: 62, y: 38 },
      quay: 'Berth 02',
      cranes: 6,
      hazardousUnits: 52,
      reeferUnits: 540,
    },
    {
      id: 'VES-03',
      name: 'EVER GIVEN',
      callSign: 'H3RC',
      imo: 'IMO 9811000',
      status: 'Delayed' as const,
      statusColor: 'text-amber-400 bg-amber-500/10 border-amber-500/30',
      destination: 'Maasvlakte Deep Quay (Berth 01)',
      eta: 'Today, 16:15 UTC (+45m Weather Delay)',
      cargo: '19,450 TEU (Machinery & Textiles)',
      draft: '14.5m',
      speed: '11.8 kts',
      heading: 275,
      routeType: 'arrival',
      coords: { x: 22, y: 58 },
      quay: 'Berth 01',
      cranes: 6,
      hazardousUnits: 18,
      reeferUnits: 280,
    },
    {
      id: 'VES-04',
      name: 'HAPAG-LLOYD AL ZUBARA',
      callSign: 'D5LM8',
      imo: 'IMO 9708875',
      status: 'Departed' as const,
      statusColor: 'text-slate-400 bg-slate-500/10 border-slate-500/30',
      destination: 'Outbound to Port of Singapore',
      eta: 'Departed (12:40 UTC)',
      cargo: '19,870 TEU (Chemicals & Industrial)',
      draft: '14.2m',
      speed: '18.2 kts',
      heading: 290,
      routeType: 'departure',
      coords: { x: 80, y: 24 },
      quay: 'Sea Channel',
      cranes: 0,
      hazardousUnits: 64,
      reeferUnits: 190,
    },
    {
      id: 'VES-05',
      name: 'MAERSK MC-KINNEY MOLLER',
      callSign: 'OWGR2',
      imo: 'IMO 9619907',
      status: 'Approaching' as const,
      statusColor: 'text-emerald-400 bg-emerald-500/10 border-emerald-500/30',
      destination: 'APM Terminal Pier West',
      eta: 'Tomorrow, 04:30 UTC',
      cargo: '17,800 TEU (Medical & Frozen Seafood)',
      draft: '14.8m',
      speed: '14.2 kts',
      heading: 260,
      routeType: 'arrival',
      coords: { x: 14, y: 32 },
      quay: 'Berth 04',
      cranes: 4,
      hazardousUnits: 12,
      reeferUnits: 390,
    },
    {
      id: 'VES-06',
      name: 'COSCO SHIPPING UNIVERSE',
      callSign: 'VRSR8',
      imo: 'IMO 9795610',
      status: 'Docked' as const,
      statusColor: 'text-[#38BDF8] bg-sky-500/10 border-sky-500/30',
      destination: 'RWG Deepwater (Berth 05)',
      eta: 'Docked (Arrived 06:45 UTC)',
      cargo: '21,237 TEU (High-Tech & Photovoltaic)',
      draft: '15.9m',
      speed: '0.0 kts',
      heading: 90,
      routeType: 'docked',
      coords: { x: 74, y: 44 },
      quay: 'Berth 05',
      cranes: 5,
      hazardousUnits: 28,
      reeferUnits: 310,
    },
    {
      id: 'VES-07',
      name: 'ONE TRUST',
      callSign: '3FEE8',
      imo: 'IMO 9769283',
      status: 'Delayed' as const,
      statusColor: 'text-amber-400 bg-amber-500/10 border-amber-500/30',
      destination: 'ECT Delta Pier South',
      eta: 'Today, 18:00 UTC (+30m Pilot Queue)',
      cargo: '20,170 TEU (Automotive Sub-assemblies)',
      draft: '15.1m',
      speed: '10.5 kts',
      heading: 265,
      routeType: 'arrival',
      coords: { x: 28, y: 72 },
      quay: 'Berth 02B',
      cranes: 4,
      hazardousUnits: 20,
      reeferUnits: 250,
    },
    {
      id: 'VES-08',
      name: 'OOCL HONG KONG',
      callSign: 'VRQU8',
      imo: 'IMO 9776171',
      status: 'Departed' as const,
      statusColor: 'text-slate-400 bg-slate-500/10 border-slate-500/30',
      destination: 'Outbound to Port of Hamburg',
      eta: 'Departed (08:20 UTC)',
      cargo: '21,413 TEU (Specialty Freight & Machinery)',
      draft: '14.0m',
      speed: '17.6 kts',
      heading: 295,
      routeType: 'departure',
      coords: { x: 88, y: 16 },
      quay: 'Sea Channel',
      cranes: 0,
      hazardousUnits: 45,
      reeferUnits: 320,
    },
  ];

  // Filtered & Sorted vessel table data
  const filteredTableVessels = useMemo(() => {
    const list = enterpriseVessels.filter((v) => {
      const matchesFilter = tableStatusFilter === 'All' || v.status === tableStatusFilter;
      const matchesSearch =
        searchQuery === '' ||
        v.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
        v.imo.toLowerCase().includes(searchQuery.toLowerCase()) ||
        v.destination.toLowerCase().includes(searchQuery.toLowerCase()) ||
        v.cargo.toLowerCase().includes(searchQuery.toLowerCase());
      return matchesFilter && matchesSearch;
    });

    return list.sort((a, b) => {
      let comparison = 0;
      if (sortColumn === 'name') {
        comparison = a.name.localeCompare(b.name);
      } else if (sortColumn === 'status') {
        comparison = a.status.localeCompare(b.status);
      } else if (sortColumn === 'destination') {
        comparison = a.destination.localeCompare(b.destination);
      } else if (sortColumn === 'eta') {
        comparison = a.eta.localeCompare(b.eta);
      } else if (sortColumn === 'speed') {
        comparison = parseFloat(a.speed) - parseFloat(b.speed);
      } else if (sortColumn === 'cargo') {
        comparison = a.hazardousUnits + a.reeferUnits - (b.hazardousUnits + b.reeferUnits);
      }
      return sortDirection === 'asc' ? comparison : -comparison;
    });
  }, [enterpriseVessels, tableStatusFilter, searchQuery, sortColumn, sortDirection]);

  // Handle Sort Column Toggle
  const handleSort = (col: 'name' | 'status' | 'destination' | 'eta' | 'speed' | 'cargo') => {
    if (sortColumn === col) {
      setSortDirection(prev => (prev === 'asc' ? 'desc' : 'asc'));
    } else {
      setSortColumn(col);
      setSortDirection('asc');
    }
  };

  // 30-Day Activity Historical Telemetry Data
  const thirtyDayData = useMemo(() => {
    return Array.from({ length: 30 }, (_, i) => {
      const day = i + 1;
      const baseVessels = 18 + Math.round(Math.sin(i * 0.4) * 6 + (i % 5));
      const baseTeu = 14200 + Math.round(Math.cos(i * 0.3) * 3800 + i * 120);
      const craneMoves = Number((31.5 + Math.sin(i * 0.5) * 4.2).toFixed(1));
      const berthOccupancy = Math.min(94, Math.max(62, 74 + Math.round(Math.sin(i * 0.6) * 12)));
      return {
        day: `Day ${day}`,
        date: `2026-08-${day < 10 ? '0' + day : day}`,
        vessels: baseVessels,
        teu: baseTeu,
        craneMoves,
        berthOccupancy,
      };
    });
  }, []);

  const activeHoveredData = hoveredDayIndex !== null ? thirtyDayData[hoveredDayIndex] : thirtyDayData[29];

  // Sidebar navigation items list
  interface SidebarNavItem {
    id: 'Overview' | 'Vessels' | 'Containers' | 'Port Operations' | 'Analytics' | 'Alerts' | 'Reports' | 'Settings';
    icon: React.ComponentType<{ className?: string }>;
    badge?: string | null;
    badgeColor?: string;
  }

  const unresolvedAlertsCount = alertsList.filter((a) => !a.resolved && !a.acknowledged).length;

  const sidebarItems: SidebarNavItem[] = [
    { id: 'Overview', icon: Activity, badge: null },
    { id: 'Vessels', icon: Ship, badge: '24' },
    { id: 'Containers', icon: Boxes, badge: '186' },
    { id: 'Port Operations', icon: Grid3X3, badge: null },
    { id: 'Analytics', icon: BarChart3, badge: '30d' },
    {
      id: 'Alerts',
      icon: Bell,
      badge: unresolvedAlertsCount > 0 ? String(unresolvedAlertsCount) : null,
      badgeColor: 'bg-amber-500/20 text-amber-300 border-amber-500/30',
    },
    { id: 'Reports', icon: FileText, badge: null },
    { id: 'Settings', icon: Settings, badge: null },
  ];

  return (
    <div className="w-full bg-[#050E16] text-[#F4F6F3] font-sans antialiased flex flex-col min-h-screen border border-[#1677A8]/30 rounded-2xl shadow-2xl overflow-hidden">
      
      {/* ─────────────────────────────────────────────────────────────
          TOP BAR
          Search | Notifications | Help | Profile
      ───────────────────────────────────────────────────────────── */}
      <header className="h-14 bg-[#07141F] border-b border-[#1677A8]/30 px-4 sm:px-6 flex items-center justify-between gap-4 z-30 select-none">
        
        {/* Left Branding & Live Terminal Badge */}
        <div className="flex items-center gap-3 shrink-0">
          <div className="flex items-center gap-2">
            <div className="w-7 h-7 rounded-lg bg-gradient-to-br from-[#1677A8] to-[#54D68C] flex items-center justify-center p-1 shadow-md shadow-[#1677A8]/30">
              <Ship className="w-4 h-4 text-black" />
            </div>
            <div className="flex flex-col">
              <span className="font-heading font-black text-sm tracking-wider text-white flex items-center gap-1.5">
                PORTFLOW <span className="text-[10px] font-mono font-bold px-1.5 py-0.2 rounded bg-[#54D68C]/20 text-[#54D68C] border border-[#54D68C]/40">ENTERPRISE OS</span>
              </span>
              <span className="text-[9px] font-mono text-[#A8B3BA] leading-none">
                TERMINAL: {(selectedPort?.name || 'Rotterdam Maasvlakte').toUpperCase()} // {selectedPort?.code || 'NLRTM'}
              </span>
            </div>
          </div>

          <div className="hidden md:flex items-center gap-2 pl-3 border-l border-[#1677A8]/30 text-[11px] font-mono text-[#A8B3BA]">
            <span className="w-2 h-2 rounded-full bg-[#54D68C] animate-pulse" />
            <span>LIVE DISPATCH LINK (0.2s AIS SYNC)</span>
          </div>
        </div>

        {/* Center: Universal Search */}
        <div className="flex-1 max-w-lg mx-auto relative">
          <div className={`relative flex items-center rounded-lg border transition-all ${
            isSearchFocused ? 'bg-[#050E16] border-[#54D68C] ring-1 ring-[#54D68C]/30' : 'bg-[#050E16]/80 border-[#1677A8]/30 hover:border-[#1677A8]/60'
          }`}>
            <Search className="w-4 h-4 text-[#A8B3BA] ml-3 shrink-0" />
            <input
              type="text"
              id="topbar-search-input"
              placeholder="Search Vessels, Container IDs (e.g. MSKU), Berths, Manifests..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              onFocus={() => setIsSearchFocused(true)}
              onBlur={() => setIsSearchFocused(false)}
              className="w-full bg-transparent px-3 py-1.5 text-xs font-mono text-white placeholder-[#A8B3BA]/60 focus:outline-none"
            />
            {searchQuery && (
              <button onClick={() => setSearchQuery('')} className="p-1 mr-2 text-[#A8B3BA] hover:text-white">
                <X className="w-3.5 h-3.5" />
              </button>
            )}
            <kbd className="hidden sm:inline-block mr-2 px-1.5 py-0.5 text-[9px] font-mono bg-[#0D202D] text-[#A8B3BA] rounded border border-[#1677A8]/30">
              ⌘K
            </kbd>
          </div>
        </div>

        {/* Right Action Icons: Notifications | Help | Profile */}
        <div className="flex items-center gap-2 sm:gap-3 shrink-0">
          
          {/* Notifications Button & Dropdown */}
          <div className="relative">
            <button
              id="topbar-notifications-btn"
              onClick={() => {
                setNotificationsOpen(!notificationsOpen);
                setHelpModalOpen(false);
                setProfileDropdownOpen(false);
              }}
              className="relative p-2 rounded-lg bg-[#050E16] hover:bg-[#0D202D] border border-[#1677A8]/30 text-[#A8B3BA] hover:text-white transition-colors cursor-pointer"
              title="Operational Notifications"
            >
              <Bell className="w-4 h-4 text-[#38BDF8]" />
              {unresolvedAlertsCount > 0 && (
                <span className="absolute -top-1 -right-1 w-4 h-4 rounded-full bg-amber-500 text-black text-[9px] font-mono font-bold flex items-center justify-center">
                  {unresolvedAlertsCount}
                </span>
              )}
            </button>

            {/* Notifications Menu */}
            {notificationsOpen && (
              <div className="absolute right-0 mt-2 w-80 sm:w-96 rounded-xl bg-[#07141F] border border-[#1677A8]/50 shadow-2xl p-4 z-50 space-y-3">
                <div className="flex items-center justify-between border-b border-[#1677A8]/30 pb-2">
                  <span className="text-xs font-mono font-bold text-white uppercase flex items-center gap-1.5">
                    <Bell className="w-3.5 h-3.5 text-amber-400" />
                    <span>Operational Broadcasts ({unresolvedAlertsCount})</span>
                  </span>
                  <button onClick={() => setNotificationsOpen(false)} aria-label="Close broadcasts" className="text-[#A8B3BA] hover:text-white text-xs cursor-pointer">
                    <X className="w-4 h-4" />
                  </button>
                </div>

                <div className="space-y-2 text-xs max-h-64 overflow-y-auto pr-1">
                  {alertsList.map((a) => (
                    <div
                      key={a.id}
                      className={`p-2.5 rounded border ${
                        a.resolved || a.acknowledged
                          ? 'bg-[#050E16] border-[#1677A8]/20 opacity-70'
                          : a.severity === 'warning'
                          ? 'bg-amber-500/10 border-amber-500/30'
                          : a.severity === 'info'
                          ? 'bg-sky-500/10 border-sky-500/30'
                          : 'bg-emerald-500/10 border-emerald-500/30'
                      }`}
                    >
                      <div className="font-mono font-bold text-[11px] flex justify-between text-white">
                        <span>{a.title}</span>
                        <span className="text-[9px] text-[#A8B3BA]">{a.time}</span>
                      </div>
                      <p className="text-[11px] text-slate-300 mt-0.5">{a.desc}</p>
                    </div>
                  ))}
                </div>

                <div className="pt-2 border-t border-[#1677A8]/30 flex justify-between text-[11px] font-mono">
                  <button
                    onClick={() => {
                      setAlertsList(prev => prev.map(a => ({ ...a, acknowledged: true })));
                      showToast('Broadcasts Cleared', 'All operational broadcasts marked as read.', 'info');
                    }}
                    className="text-[#38BDF8] hover:underline cursor-pointer"
                  >
                    Mark All Read
                  </button>
                  <button
                    onClick={() => {
                      setNotificationsOpen(false);
                      if (setCurrentTab) setCurrentTab('alerts');
                      else setActiveSidebarItem('Alerts');
                    }}
                    className="text-[#54D68C] hover:underline font-bold cursor-pointer"
                  >
                    View Alert Center &rarr;
                  </button>
                </div>
              </div>
            )}
          </div>

          {/* Help Button & Modal */}
          <div className="relative">
            <button
              id="topbar-help-btn"
              onClick={() => {
                setHelpModalOpen(!helpModalOpen);
                setNotificationsOpen(false);
                setProfileDropdownOpen(false);
              }}
              className="p-2 rounded-lg bg-[#050E16] hover:bg-[#0D202D] border border-[#1677A8]/30 text-[#A8B3BA] hover:text-white transition-colors cursor-pointer"
              title="Help & Terminal Documentation"
            >
              <HelpCircle className="w-4 h-4 text-[#A8B3BA]" />
            </button>

            {helpModalOpen && (
              <div className="absolute right-0 mt-2 w-80 rounded-xl bg-[#07141F] border border-[#1677A8]/50 shadow-2xl p-4 z-50 space-y-3">
                <div className="flex items-center justify-between border-b border-[#1677A8]/30 pb-2">
                  <span className="text-xs font-mono font-bold text-white uppercase flex items-center gap-1.5">
                    <HelpCircle className="w-3.5 h-3.5 text-[#38BDF8]" />
                    <span>Dispatch Operations SOP</span>
                  </span>
                  <button onClick={() => setHelpModalOpen(false)} className="text-[#A8B3BA] hover:text-white">
                    <X className="w-4 h-4" />
                  </button>
                </div>
                <div className="space-y-2 text-xs text-[#A8B3BA]">
                  <p><strong className="text-white">VTS Fairway Protocol:</strong> Minimum separation envelope is 1.5 nautical miles for vessels &gt;300m LOA.</p>
                  <p><strong className="text-white">Emergency Keybinds:</strong> <kbd className="px-1 py-0.5 rounded bg-black text-[#54D68C] font-mono text-[10px]">ESC</kbd> clears focus, <kbd className="px-1 py-0.5 rounded bg-black text-[#54D68C] font-mono text-[10px]">⌘K</kbd> opens global finder.</p>
                  <p><strong className="text-white">Support Hotline:</strong> Port Master Control Room: VHF CH 12 or +31 10 252 1000.</p>
                </div>
              </div>
            )}
          </div>

          {/* Profile User Dropdown */}
          <div className="relative">
            <button
              id="topbar-profile-btn"
              onClick={() => {
                setProfileDropdownOpen(!profileDropdownOpen);
                setNotificationsOpen(false);
                setHelpModalOpen(false);
              }}
              className="flex items-center gap-2 pl-2 pr-3 py-1 rounded-lg bg-[#050E16] hover:bg-[#0D202D] border border-[#1677A8]/30 transition-colors cursor-pointer"
            >
              <div className="w-6 h-6 rounded-full bg-[#1677A8] text-white text-[11px] font-mono font-bold flex items-center justify-center border border-[#54D68C]/50">
                OT
              </div>
              <div className="hidden sm:flex flex-col text-left">
                <span className="text-xs font-mono font-bold text-white leading-tight">Operations Team</span>
                <span className="text-[9px] font-mono text-[#54D68C] leading-none">Chief Dispatcher</span>
              </div>
              <ChevronDown className="w-3 h-3 text-[#A8B3BA]" />
            </button>

            {profileDropdownOpen && (
              <div className="absolute right-0 mt-2 w-56 rounded-xl bg-[#07141F] border border-[#1677A8]/50 shadow-2xl p-2 z-50 text-xs font-mono space-y-1">
                <div className="p-2 border-b border-[#1677A8]/30">
                  <div className="font-bold text-white">Operations Team (Lead)</div>
                  <div className="text-[10px] text-[#A8B3BA]">dispatcher@portflow.terminal.eu</div>
                </div>
                <button
                  onClick={() => { setProfileDropdownOpen(false); setSettingsModalOpen(true); }}
                  className="w-full text-left p-2 rounded hover:bg-[#1677A8]/20 text-[#A8B3BA] hover:text-white flex items-center gap-2 cursor-pointer"
                >
                  <Settings className="w-3.5 h-3.5" />
                  <span>Terminal Configuration</span>
                </button>
                <button
                  onClick={() => { setProfileDropdownOpen(false); if (onRequestDemo) onRequestDemo(); }}
                  className="w-full text-left p-2 rounded hover:bg-[#1677A8]/20 text-[#54D68C] flex items-center gap-2"
                >
                  <ExternalLink className="w-3.5 h-3.5" />
                  <span>Request Enterprise License</span>
                </button>
              </div>
            )}
          </div>

        </div>

      </header>

      {/* ─────────────────────────────────────────────────────────────
          APP WORKSPACE: SIDEBAR + MAIN CONTENT AREA
      ───────────────────────────────────────────────────────────── */}
      <div className="flex-1 flex overflow-hidden">
        
        {/* ─────────────────────────────────────────────────────────────
            SIDEBAR
            Overview | Vessels | Containers | Port Operations | Analytics | Alerts | Reports | Settings
        ───────────────────────────────────────────────────────────── */}
        <aside className="w-16 sm:w-60 bg-[#07141F] border-r border-[#1677A8]/30 flex flex-col justify-between p-2 sm:p-3 shrink-0 z-20">
          
          {/* Nav Items */}
          <div className="space-y-1.5">
            <div className="hidden sm:block px-3 py-1.5 text-[10px] font-mono uppercase tracking-widest text-[#A8B3BA]">
              Operations Navigation
            </div>

            {sidebarItems.map((item) => {
              const Icon = item.icon;
              const isActive = activeSidebarItem === item.id;
              return (
                <button
                  key={item.id}
                  id={`sidebar-item-${item.id.toLowerCase().replace(/\s+/g, '-')}`}
                  onClick={() => {
                    setActiveSidebarItem(item.id);
                    if (item.id === 'Vessels' && setCurrentTab) {
                      setCurrentTab('vessels');
                    } else if (item.id === 'Containers' && setCurrentTab) {
                      setCurrentTab('cargo');
                    } else if (item.id === 'Port Operations' && setCurrentTab) {
                      setCurrentTab('berths');
                    } else if (item.id === 'Analytics' && setCurrentTab) {
                      setCurrentTab('analytics');
                    } else if (item.id === 'Alerts' && setCurrentTab) {
                      setCurrentTab('alerts');
                    } else if (item.id === 'Reports' && setCurrentTab) {
                      setCurrentTab('reports');
                    } else if (item.id === 'Settings') {
                      setSettingsModalOpen(true);
                    }
                  }}
                  className={`w-full flex items-center justify-between px-3 py-2.5 rounded-xl text-xs font-mono transition-all cursor-pointer ${
                    isActive
                      ? 'bg-[#1677A8] text-white font-bold shadow-lg shadow-[#1677A8]/20 border border-[#38BDF8]/40'
                      : 'text-[#A8B3BA] hover:bg-[#0D202D] hover:text-white border border-transparent'
                  }`}
                  title={item.id}
                >
                  <div className="flex items-center gap-3">
                    <Icon className={`w-4 h-4 shrink-0 ${isActive ? 'text-[#54D68C]' : 'text-[#38BDF8]'}`} />
                    <span className="hidden sm:inline">{item.id}</span>
                  </div>

                  {item.badge && (
                    <span
                      className={`hidden sm:inline-block px-1.5 py-0.5 rounded text-[10px] font-mono border ${
                        item.badgeColor || (isActive ? 'bg-black/30 text-white border-white/20' : 'bg-[#050E16] text-[#A8B3BA] border-[#1677A8]/30')
                      }`}
                    >
                      {item.badge}
                    </span>
                  )}
                </button>
              );
            })}
          </div>

          {/* Sidebar Bottom Telemetry Widget */}
          <div className="hidden sm:block p-3 rounded-xl bg-[#050E16] border border-[#1677A8]/30 text-xs font-mono space-y-1.5">
            <div className="flex items-center justify-between text-[#A8B3BA] text-[10px]">
              <span>TIDE WINDOW</span>
              <span className="text-[#54D68C] font-bold">{selectedPort?.weather.tideStatus || '+2.4m HIGH'}</span>
            </div>
            <div className="flex items-center justify-between text-[#A8B3BA] text-[10px]">
              <span>WIND SPEED</span>
              <span className="text-amber-400 font-bold">{selectedPort?.weather.windKnots ?? 14} kts</span>
            </div>
            <div className="w-full bg-[#0D202D] h-1.5 rounded-full overflow-hidden mt-1">
              <div className="bg-[#54D68C] h-full" style={{ width: `${selectedPort?.berthOccupancyPercent || 78}%` }} />
            </div>
            <div className="text-[9px] text-[#A8B3BA] text-center pt-0.5">
              Berth Occupancy: {selectedPort?.berthOccupancyPercent || 78}% • Swell {selectedPort?.weather.swellMeters ?? 0.8}m
            </div>
          </div>

        </aside>

        {/* ─────────────────────────────────────────────────────────────
            MAIN CONTENT AREA
        ───────────────────────────────────────────────────────────── */}
        <main className="flex-1 overflow-y-auto p-4 sm:p-6 lg:p-8 space-y-6 bg-[#050E16]">
          
          {/* MAIN GREETING HEADER */}
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 border-b border-[#1677A8]/30 pb-4">
            <div className="space-y-1">
              <div className="flex items-center gap-2 text-xs font-mono text-[#54D68C]">
                <span className="w-2 h-2 rounded-full bg-[#54D68C] animate-ping" />
                <span className="font-bold">SYSTEM ACTIVE // {dateRange === 'live-24h' ? 'LIVE 24H SHIFT (06:00 – 14:00 UTC)' : dateRange === 'today' ? "TODAY'S LINEUP" : dateRange === '7d' ? '7-DAY ROLLING WINDOW' : dateRange === '30d' ? '30-DAY CONSOLIDATED' : `DATE: ${customDate}`}</span>
              </div>
              <h1 className="text-2xl sm:text-3xl font-black font-heading tracking-tight text-white uppercase">
                Good morning, Operations Team
              </h1>
              <p className="text-xs sm:text-sm text-[#A8B3BA] font-mono">
                Real-time terminal oversight, active fairway traffic, and container yard synchronization for {selectedPort?.name || 'Port of Rotterdam'}.
              </p>
            </div>

            {/* Quick Actions & Date Selection */}
            <div className="flex flex-wrap items-center gap-2">
              {/* Date Filter Dropdown */}
              <div className="relative">
                <button
                  id="dashboard-date-selector"
                  onClick={() => setIsDatePickerOpen(!isDatePickerOpen)}
                  className="px-3 py-2 rounded-lg bg-[#07141F] hover:bg-[#1677A8]/20 border border-[#1677A8]/40 text-xs font-mono text-white flex items-center gap-2 transition-all cursor-pointer"
                  aria-expanded={isDatePickerOpen}
                  aria-label="Select operation shift and date range"
                >
                  <Calendar className="w-3.5 h-3.5 text-[#54D68C]" />
                  <span className="font-bold">
                    {dateRange === 'live-24h' && 'Live 24H Shift'}
                    {dateRange === 'today' && "Today's Lineup"}
                    {dateRange === '7d' && 'Past 7 Days'}
                    {dateRange === '30d' && 'Past 30 Days'}
                    {dateRange === 'custom' && customDate}
                  </span>
                  <ChevronDown className={`w-3.5 h-3.5 text-[#A8B3BA] transition-transform ${isDatePickerOpen ? 'rotate-180' : ''}`} />
                </button>

                {isDatePickerOpen && (
                  <div className="absolute right-0 top-full mt-2 w-56 bg-[#07141F] border border-[#1677A8]/60 rounded-xl shadow-2xl p-2 z-30 font-mono text-xs space-y-1">
                    <div className="px-2.5 py-1 text-[10px] text-[#A8B3BA] uppercase font-bold tracking-wider">
                      Shift / Horizon
                    </div>
                    {[
                      { id: 'live-24h', label: 'Live 24H Shift (Active)' },
                      { id: 'today', label: "Today's Complete Rotation" },
                      { id: '7d', label: '7-Day Rolling Horizon' },
                      { id: '30d', label: '30-Day Port History' },
                    ].map((opt) => (
                      <button
                        key={opt.id}
                        onClick={() => {
                          setDateRange(opt.id as any);
                          setIsDatePickerOpen(false);
                        }}
                        className={`w-full text-left px-2.5 py-1.5 rounded-lg flex items-center justify-between transition-colors ${
                          dateRange === opt.id
                            ? 'bg-[#1677A8] text-white font-bold'
                            : 'text-[#A8B3BA] hover:bg-[#0D202D] hover:text-white'
                        }`}
                      >
                        <span>{opt.label}</span>
                        {dateRange === opt.id && <Check className="w-3 h-3 text-[#54D68C]" />}
                      </button>
                    ))}
                    <div className="pt-2 border-t border-[#1677A8]/30 px-2.5 space-y-1">
                      <div className="text-[10px] text-[#A8B3BA] uppercase">Custom Date:</div>
                      <input
                        type="date"
                        value={customDate}
                        onChange={(e) => {
                          setCustomDate(e.target.value);
                          setDateRange('custom');
                        }}
                        className="w-full px-2 py-1 rounded bg-[#050E16] border border-[#1677A8]/40 text-white text-xs"
                      />
                    </div>
                  </div>
                )}
              </div>

              <button
                onClick={() => {
                  if (onOpenConsole) onOpenConsole();
                }}
                className="px-3.5 py-2 rounded-lg bg-[#0D202D] hover:bg-[#1677A8]/30 border border-[#1677A8]/50 text-xs font-mono font-bold text-[#54D68C] flex items-center gap-1.5 transition-colors cursor-pointer"
              >
                <Radio className="w-3.5 h-3.5 text-[#54D68C] animate-pulse" />
                <span>Live Console</span>
              </button>
              <button
                onClick={() => {
                  // Subtle visual refresh
                  setHoveredDayIndex(29);
                }}
                className="p-2 rounded-lg bg-[#07141F] hover:bg-[#1677A8]/20 border border-[#1677A8]/30 text-[#A8B3BA] hover:text-white transition-colors"
                title="Refresh Live Feeds"
                aria-label="Refresh feeds"
              >
                <RefreshCw className="w-4 h-4" />
              </button>
            </div>
          </div>

          {/* ─────────────────────────────────────────────────────────────
              KPI SECTION:
              24 Active Vessels | 186 Containers | 12 Arrivals Today | 8 Departures
          ───────────────────────────────────────────────────────────── */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            
            {/* KPI 1: 24 Active Vessels */}
            <div className="p-4 rounded-xl bg-[#07141F] border border-[#1677A8]/40 shadow-lg space-y-2 relative overflow-hidden group hover:border-[#54D68C]/50 transition-all">
              <div className="absolute top-0 right-0 w-20 h-20 bg-[#54D68C]/5 rounded-full blur-xl pointer-events-none" />
              <div className="flex items-center justify-between text-xs text-[#A8B3BA] font-mono">
                <span className="uppercase text-[11px] font-bold text-slate-300">Active Vessels</span>
                <Ship className="w-4 h-4 text-[#54D68C]" />
              </div>
              <div className="text-3xl font-black font-mono text-white tracking-tight">
                24 Active Vessels
              </div>
              <div className="flex items-center justify-between text-[11px] font-mono text-[#A8B3BA] pt-1 border-t border-[#1677A8]/20">
                <span className="text-[#54D68C] flex items-center gap-1 font-bold">
                  <TrendingUp className="w-3 h-3" />
                  <span>12 In Fairway</span>
                </span>
                <span>8 Docked • 4 Anchor</span>
              </div>
            </div>

            {/* KPI 2: 186 Containers */}
            <div
              onClick={() => {
                if (setCurrentTab) setCurrentTab('cargo');
              }}
              className="p-4 rounded-xl bg-[#07141F] border border-[#1677A8]/40 shadow-lg space-y-2 relative overflow-hidden group hover:border-[#38BDF8] transition-all cursor-pointer"
              title="Click to view Cargo & Container Tracking"
            >
              <div className="absolute top-0 right-0 w-20 h-20 bg-[#38BDF8]/5 rounded-full blur-xl pointer-events-none" />
              <div className="flex items-center justify-between text-xs text-[#A8B3BA] font-mono">
                <span className="uppercase text-[11px] font-bold text-slate-300">Yard Staged Units</span>
                <Boxes className="w-4 h-4 text-[#38BDF8] group-hover:scale-110 transition-transform" />
              </div>
              <div className="text-3xl font-black font-mono text-white tracking-tight">
                186 Containers
              </div>
              <div className="flex items-center justify-between text-[11px] font-mono text-[#A8B3BA] pt-1 border-t border-[#1677A8]/20">
                <span className="text-[#38BDF8] font-bold">142 Standard TEU</span>
                <span>32 Reefer • 12 Hazmat</span>
              </div>
            </div>

            {/* KPI 3: 12 Arrivals Today */}
            <div className="p-4 rounded-xl bg-[#07141F] border border-[#1677A8]/40 shadow-lg space-y-2 relative overflow-hidden group hover:border-emerald-400/50 transition-all">
              <div className="absolute top-0 right-0 w-20 h-20 bg-emerald-500/5 rounded-full blur-xl pointer-events-none" />
              <div className="flex items-center justify-between text-xs text-[#A8B3BA] font-mono">
                <span className="uppercase text-[11px] font-bold text-slate-300">Arrivals Today</span>
                <ArrowDownRight className="w-4 h-4 text-emerald-400" />
              </div>
              <div className="text-3xl font-black font-mono text-white tracking-tight">
                12 Arrivals Today
              </div>
              <div className="flex items-center justify-between text-[11px] font-mono text-[#A8B3BA] pt-1 border-t border-[#1677A8]/20">
                <span className="text-emerald-400 font-bold">9 On-Schedule</span>
                <span>2 Pilot Boarded • 1 Delayed</span>
              </div>
            </div>

            {/* KPI 4: 8 Departures */}
            <div className="p-4 rounded-xl bg-[#07141F] border border-[#1677A8]/40 shadow-lg space-y-2 relative overflow-hidden group hover:border-sky-400/50 transition-all">
              <div className="absolute top-0 right-0 w-20 h-20 bg-sky-500/5 rounded-full blur-xl pointer-events-none" />
              <div className="flex items-center justify-between text-xs text-[#A8B3BA] font-mono">
                <span className="uppercase text-[11px] font-bold text-slate-300">Departures Today</span>
                <ArrowUpRight className="w-4 h-4 text-sky-400" />
              </div>
              <div className="text-3xl font-black font-mono text-white tracking-tight">
                8 Departures
              </div>
              <div className="flex items-center justify-between text-[11px] font-mono text-[#A8B3BA] pt-1 border-t border-[#1677A8]/20">
                <span className="text-sky-400 font-bold">6 Customs Cleared</span>
                <span>2 Finalizing Crane Lift</span>
              </div>
            </div>

          </div>

          {/* ─────────────────────────────────────────────────────────────
              MIDDLE GRID:
              MAIN MAP (Left 8 Cols) + RIGHT PANEL (Right 4 Cols)
          ───────────────────────────────────────────────────────────── */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
            
            {/* ─────────────────────────────────────────────────────────
                MAIN MAP:
                Port | Vessel Locations | Routes | Arrival Routes | Departure Routes
            ───────────────────────────────────────────────────────── */}
            <div className="lg:col-span-8 rounded-2xl bg-[#07141F] border border-[#1677A8]/40 overflow-hidden shadow-2xl flex flex-col">
              
              {/* Map Header & Layer Controller */}
              <div className="p-3 sm:p-4 bg-[#091B26] border-b border-[#1677A8]/30 flex flex-wrap items-center justify-between gap-3">
                <div className="flex items-center gap-2">
                  <Compass className="w-4 h-4 text-[#54D68C]" />
                  <span className="text-xs font-mono font-bold text-white uppercase tracking-wider">
                    MAIN PORT & VESSEL ROUTE RADAR // MAASVLAKTE FAIRWAY
                  </span>
                </div>

                {/* Interactive Layer Switches & Zoom Controls */}
                <div className="flex flex-wrap items-center gap-2 text-xs font-mono">
                  {/* Layer toggles */}
                  <button
                    onClick={() => setShowArrivalRoutes(!showArrivalRoutes)}
                    className={`px-2.5 py-1 rounded text-[11px] font-bold transition-all cursor-pointer flex items-center gap-1.5 ${
                      showArrivalRoutes
                        ? 'bg-emerald-500/20 text-emerald-300 border border-emerald-500/50'
                        : 'bg-[#050E16] text-[#A8B3BA] border border-[#1677A8]/20'
                    }`}
                  >
                    <span className="w-2 h-2 rounded-full bg-emerald-400" />
                    <span>Arrivals</span>
                  </button>

                  <button
                    onClick={() => setShowDepartureRoutes(!showDepartureRoutes)}
                    className={`px-2.5 py-1 rounded text-[11px] font-bold transition-all cursor-pointer flex items-center gap-1.5 ${
                      showDepartureRoutes
                        ? 'bg-amber-500/20 text-amber-300 border border-amber-500/50'
                        : 'bg-[#050E16] text-[#A8B3BA] border border-[#1677A8]/20'
                    }`}
                  >
                    <span className="w-2 h-2 rounded-full bg-amber-400" />
                    <span>Departures</span>
                  </button>

                  <button
                    onClick={() => setShowWeatherOverlay(!showWeatherOverlay)}
                    className={`px-2.5 py-1 rounded text-[11px] font-bold transition-all cursor-pointer flex items-center gap-1.5 ${
                      showWeatherOverlay
                        ? 'bg-amber-500/20 text-amber-300 border border-amber-500/50'
                        : 'bg-[#050E16] text-[#A8B3BA] border border-[#1677A8]/20'
                    }`}
                    title="Toggle Wind & Current vectors"
                  >
                    <Wind className="w-3 h-3" />
                    <span>Weather</span>
                  </button>

                  <button
                    onClick={() => setShowVesselMarkers(!showVesselMarkers)}
                    className={`px-2.5 py-1 rounded text-[11px] font-bold transition-all cursor-pointer flex items-center gap-1.5 ${
                      showVesselMarkers
                        ? 'bg-sky-500/20 text-[#38BDF8] border border-sky-500/50'
                        : 'bg-[#050E16] text-[#A8B3BA] border border-[#1677A8]/20'
                    }`}
                  >
                    <Ship className="w-3 h-3" />
                    <span>Vessels</span>
                  </button>

                  {/* Zoom in/out buttons */}
                  <div className="flex items-center rounded-lg bg-[#050E16] border border-[#1677A8]/30 overflow-hidden ml-1">
                    <button
                      onClick={() => setMapZoom(prev => Math.min(1.75, prev + 0.25))}
                      className="px-2 py-1 text-slate-300 hover:text-white hover:bg-[#1677A8]/20 font-bold border-r border-[#1677A8]/30 transition-colors"
                      title="Zoom in map"
                      aria-label="Zoom in"
                    >
                      +
                    </button>
                    <button
                      onClick={() => setMapZoom(prev => Math.max(0.75, prev - 0.25))}
                      className="px-2 py-1 text-slate-300 hover:text-white hover:bg-[#1677A8]/20 font-bold border-r border-[#1677A8]/30 transition-colors"
                      title="Zoom out map"
                      aria-label="Zoom out"
                    >
                      -
                    </button>
                    <button
                      onClick={() => setMapZoom(1)}
                      className="px-2 py-1 text-[10px] text-[#A8B3BA] hover:text-[#54D68C] hover:bg-[#1677A8]/20 transition-colors"
                      title="Reset map view"
                      aria-label="Reset zoom"
                    >
                      ⟲ {Math.round(mapZoom * 100)}%
                    </button>
                  </div>
                </div>
              </div>

              {/* Dynamic Interactive SVG Map Canvas */}
              <div className="relative h-96 sm:h-[440px] bg-[#050E16] overflow-hidden p-4 select-none">
                
                {/* Sonar & Radar Grid Rings */}
                <div className="absolute inset-0 flex items-center justify-center opacity-20 pointer-events-none">
                  <div className="w-64 h-64 rounded-full border border-[#1677A8]" />
                  <div className="w-[450px] h-[450px] rounded-full border border-[#1677A8]" />
                  <div className="w-[700px] h-[700px] rounded-full border border-[#1677A8]/50" />
                  <div className="absolute w-full h-[1px] bg-[#1677A8]/30" />
                  <div className="absolute h-full w-[1px] bg-[#1677A8]/30" />
                </div>

                <svg 
                  className="w-full h-full transition-transform duration-300 origin-center" 
                  viewBox="0 0 900 450"
                  style={{ transform: `scale(${mapZoom})` }}
                >
                  <defs>
                    <marker id="arrow-green" viewBox="0 0 10 10" refX="5" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
                      <path d="M 0 0 L 10 5 L 0 10 z" fill="#54D68C" />
                    </marker>
                    <marker id="arrow-amber" viewBox="0 0 10 10" refX="5" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
                      <path d="M 0 0 L 10 5 L 0 10 z" fill="#F59E0B" />
                    </marker>
                    <marker id="arrow-weather" viewBox="0 0 10 10" refX="5" refY="5" markerWidth="5" markerHeight="5" orient="auto-start-reverse">
                      <path d="M 0 0 L 10 5 L 0 10 z" fill="#F59E0B" fillOpacity="0.7" />
                    </marker>
                    <linearGradient id="fairway-grad" x1="0%" y1="0%" x2="100%" y2="100%">
                      <stop offset="0%" stopColor="#1677A8" stopOpacity="0.15" />
                      <stop offset="100%" stopColor="#07141F" stopOpacity="0.4" />
                    </linearGradient>
                  </defs>

                  {/* Weather Wind & Current Layer */}
                  {showWeatherOverlay && (
                    <g className="weather-overlay">
                      {/* Wind vectors across fairway */}
                      {[
                        { x1: 100, y1: 300, x2: 140, y2: 320, label: '14 kts' },
                        { x1: 250, y1: 250, x2: 290, y2: 270, label: '16 kts' },
                        { x1: 450, y1: 180, x2: 490, y2: 200, label: '18 kts (Gale 7)' },
                        { x1: 650, y1: 120, x2: 690, y2: 140, label: '15 kts' },
                        { x1: 780, y1: 80, x2: 820, y2: 100, label: '12 kts' },
                      ].map((w, idx) => (
                        <g key={idx}>
                          <line
                            x1={w.x1}
                            y1={w.y1}
                            x2={w.x2}
                            y2={w.y2}
                            stroke="#F59E0B"
                            strokeWidth="2"
                            strokeDasharray="4,4"
                            strokeOpacity="0.8"
                            markerEnd="url(#arrow-weather)"
                          />
                          <text x={w.x1} y={w.y1 - 6} fill="#F59E0B" fontSize="8" fontFamily="monospace">
                            WSW {w.label}
                          </text>
                        </g>
                      ))}
                    </g>
                  )}

                  {/* Dredged Shipping Channel Fairway Base */}
                  <path
                    d="M 50 380 C 220 320, 350 220, 520 200 S 760 180, 850 120"
                    fill="none"
                    stroke="url(#fairway-grad)"
                    strokeWidth="70"
                    strokeLinecap="round"
                  />
                  <path
                    d="M 50 380 C 220 320, 350 220, 520 200 S 760 180, 850 120"
                    fill="none"
                    stroke="#1677A8"
                    strokeWidth="1"
                    strokeDasharray="6,6"
                    strokeOpacity="0.4"
                  />

                  {/* PORT INFRASTRUCTURE (Quays, Berths, Container Terminals) */}
                  {showPortInfrastructure && (
                    <g>
                      {/* Deepwater Maasvlakte Quay (Berth 01 - 03) */}
                      <rect x="520" y="80" width="280" height="48" rx="6" fill="#07141F" stroke="#1677A8" strokeWidth="2" />
                      <text x="530" y="102" fill="#54D68C" fontSize="11" fontWeight="bold" fontFamily="monospace">
                        MAASVLAKTE DEEP QUAY (BERTH 01-03)
                      </text>
                      <text x="530" y="118" fill="#A8B3BA" fontSize="9" fontFamily="monospace">
                        Depth: 17.5m CD • 18 STS Post-Panamax Cranes
                      </text>

                      {/* Euromax Terminal Pier */}
                      <rect x="360" y="50" width="140" height="40" rx="4" fill="#07141F" stroke="#38BDF8" strokeWidth="1.5" />
                      <text x="370" y="70" fill="#38BDF8" fontSize="10" fontWeight="bold" fontFamily="monospace">
                        EUROMAX PIER
                      </text>
                      <text x="370" y="82" fill="#A8B3BA" fontSize="8" fontFamily="monospace">
                        Berth 04 & 05
                      </text>

                      {/* Hutchison Delta Terminal */}
                      <rect x="680" y="240" width="180" height="50" rx="4" fill="#07141F" stroke="#1677A8" strokeWidth="1.5" />
                      <text x="690" y="262" fill="#FFFFFF" fontSize="10" fontWeight="bold" fontFamily="monospace">
                        HUTCHISON DELTA II
                      </text>
                      <text x="690" y="278" fill="#A8B3BA" fontSize="8" fontFamily="monospace">
                        Automated AGV Stacks
                      </text>

                      {/* STS Cranes along the Quay */}
                      {[560, 610, 660, 710, 760].map((cx, i) => (
                        <g key={cx}>
                          <rect x={cx} y="70" width="14" height="12" rx="2" fill="#54D68C" />
                          <line x1={cx + 7} y1="82" x2={cx + 7} y2="100" stroke="#54D68C" strokeWidth="2" />
                          <circle cx={cx + 7} cy="102" r="2.5" fill="#38BDF8" />
                        </g>
                      ))}

                      {/* Anchorage Bravo Waiting Area */}
                      <rect x="60" y="80" width="160" height="80" rx="8" fill="#1677A8" fillOpacity="0.1" stroke="#1677A8" strokeWidth="1" strokeDasharray="4,4" />
                      <text x="75" y="105" fill="#38BDF8" fontSize="10" fontWeight="bold" fontFamily="monospace">
                        ANCHORAGE BRAVO
                      </text>
                      <text x="75" y="122" fill="#A8B3BA" fontSize="9" fontFamily="monospace">
                        Holding Area (4 Ships)
                      </text>
                    </g>
                  )}

                  {/* ARRIVAL ROUTES (Green Lines with direction arrows) */}
                  {showArrivalRoutes && (
                    <g>
                      {/* Primary Deep-Draught Inbound Route */}
                      <path
                        d="M 60 400 Q 240 330 420 230 T 560 140"
                        fill="none"
                        stroke="#54D68C"
                        strokeWidth="3"
                        strokeDasharray="8,5"
                        markerEnd="url(#arrow-green)"
                      />
                      <text x="210" y="345" fill="#54D68C" fontSize="10" fontWeight="bold" fontFamily="monospace">
                        INBOUND CORRIDOR ALPHA (ARRIVAL) &rarr;
                      </text>

                      {/* Secondary Feeder Inbound Route */}
                      <path
                        d="M 120 200 Q 260 160 380 100"
                        fill="none"
                        stroke="#54D68C"
                        strokeWidth="2"
                        strokeDasharray="6,4"
                        strokeOpacity="0.8"
                        markerEnd="url(#arrow-green)"
                      />
                    </g>
                  )}

                  {/* DEPARTURE ROUTES (Amber/Orange Lines with direction arrows) */}
                  {showDepartureRoutes && (
                    <g>
                      {/* Outbound Deep-Sea Departure Route */}
                      <path
                        d="M 750 140 Q 640 220 480 290 T 100 420"
                        fill="none"
                        stroke="#F59E0B"
                        strokeWidth="3"
                        strokeDasharray="8,5"
                        markerEnd="url(#arrow-amber)"
                      />
                      <text x="560" y="270" fill="#F59E0B" fontSize="10" fontWeight="bold" fontFamily="monospace">
                        &larr; OUTBOUND EGRESS ROUTE (DEPARTURE)
                      </text>
                    </g>
                  )}

                  {/* VESSEL LOCATIONS ON MAP */}
                  {showVesselMarkers && (
                    <g>
                      {enterpriseVessels.map((v) => {
                        const isSelected = selectedMapVesselId === v.id;
                        // Transform percentage coordinates to 900x450 scale
                        const posX = (v.coords.x / 100) * 900;
                        const posY = (v.coords.y / 100) * 450;

                        return (
                          <g
                            key={v.id}
                            transform={`translate(${posX}, ${posY})`}
                            onClick={() => {
                              setSelectedMapVesselId(v.id);
                              setInspectedVessel(v);
                            }}
                            className="cursor-pointer group"
                          >
                            {/* Pulse effect if selected or approaching */}
                            {isSelected && (
                              <circle cx="0" cy="0" r="22" fill="#54D68C" fillOpacity="0.2" className="animate-ping" />
                            )}

                            {/* Vessel Icon Marker */}
                            <circle
                              cx="0"
                              cy="0"
                              r="9"
                              fill={v.status === 'Approaching' ? '#54D68C' : v.status === 'Docked' ? '#38BDF8' : v.status === 'Delayed' ? '#F59E0B' : '#94A3B8'}
                              stroke="#07141F"
                              strokeWidth="2"
                            />

                            {/* Heading line vector */}
                            <line
                              x1="0"
                              y1="0"
                              x2={Math.cos((v.heading - 90) * (Math.PI / 180)) * 20}
                              y2={Math.sin((v.heading - 90) * (Math.PI / 180)) * 20}
                              stroke="#FFFFFF"
                              strokeWidth="2"
                            />

                            {/* Vessel Callout Badge */}
                            <g transform="translate(14, -10)">
                              <rect
                                x="0"
                                y="0"
                                width={v.name.length * 6.5 + 40}
                                height="22"
                                rx="4"
                                fill="#07141F"
                                fillOpacity="0.95"
                                stroke={isSelected ? '#54D68C' : '#1677A8'}
                                strokeWidth={isSelected ? '2' : '1'}
                              />
                              <text x="6" y="14" fill="#FFFFFF" fontSize="9" fontWeight="bold" fontFamily="monospace">
                                {v.name.split(' ')[0]}
                              </text>
                              <text x={v.name.length * 6.5 - 2} y="14" fill="#54D68C" fontSize="8" fontFamily="monospace">
                                {v.speed}
                              </text>
                            </g>
                          </g>
                        );
                      })}
                    </g>
                  )}
                </svg>

                {/* Bottom Overlay Legend */}
                <div className="absolute bottom-3 left-3 right-3 flex flex-wrap items-center justify-between gap-2 p-2 rounded-lg bg-[#07141F]/90 border border-[#1677A8]/40 text-[11px] font-mono backdrop-blur-md">
                  <div className="flex items-center gap-4">
                    <span className="flex items-center gap-1.5 text-emerald-400">
                      <span className="w-2.5 h-1 rounded-full bg-emerald-400" />
                      <span>Arrival Channel (Green)</span>
                    </span>
                    <span className="flex items-center gap-1.5 text-amber-400">
                      <span className="w-2.5 h-1 rounded-full bg-amber-400" />
                      <span>Departure Channel (Orange)</span>
                    </span>
                    <span className="flex items-center gap-1.5 text-sky-400">
                      <span className="w-2 h-2 rounded-full bg-sky-400" />
                      <span>Moored Berths</span>
                    </span>
                  </div>

                  <div className="text-[#A8B3BA]">
                    Selected: <strong className="text-white">{enterpriseVessels.find(v => v.id === selectedMapVesselId)?.name || 'CMA CGM JACQUES SAADÉ'}</strong>
                  </div>
                </div>

              </div>

            </div>

            {/* ─────────────────────────────────────────────────────────
                RIGHT PANEL:
                Recent Alerts:
                - Weather Delay
                - Container Inspection
                - Vessel Arrival
                - Capacity Warning
            ───────────────────────────────────────────────────────── */}
            <div className="lg:col-span-4 rounded-2xl bg-[#07141F] border border-[#1677A8]/40 p-4 sm:p-5 flex flex-col justify-between shadow-2xl space-y-4">
              
              <div className="space-y-3">
                
                {/* Panel Header */}
                <div className="flex items-center justify-between border-b border-[#1677A8]/30 pb-3">
                  <div className="flex items-center gap-2">
                    <AlertTriangle className="w-4 h-4 text-amber-400" />
                    <span className="text-xs font-mono font-bold text-white uppercase tracking-wider">
                      Recent Alerts
                    </span>
                  </div>
                  <span className="text-[10px] font-mono px-2 py-0.5 rounded bg-amber-500/20 text-amber-300 border border-amber-500/30 font-bold">
                    {alertsList.filter(a => !a.resolved).length} Active
                  </span>
                </div>

                {/* Alert Category Filter Pills */}
                <div className="flex flex-wrap gap-1 text-[10px] font-mono">
                  {(['all', 'weather', 'inspection', 'vessel', 'capacity'] as const).map((cat) => (
                    <button
                      key={cat}
                      onClick={() => setAlertFilter(cat)}
                      className={`px-2 py-0.5 rounded uppercase font-bold transition-all cursor-pointer ${
                        alertFilter === cat
                          ? 'bg-[#1677A8] text-white border border-[#38BDF8]/50'
                          : 'bg-[#050E16] text-[#A8B3BA] hover:text-white border border-[#1677A8]/20'
                      }`}
                    >
                      {cat}
                    </button>
                  ))}
                </div>

                {/* Filtered Alerts List */}
                <div className="space-y-2.5 max-h-[380px] overflow-y-auto pr-1">
                  {alertsList
                    .filter(a => alertFilter === 'all' || a.category === alertFilter)
                    .map((alert) => (
                      <div
                        key={alert.id}
                        className={`p-3 rounded-xl border text-xs space-y-1.5 transition-all ${
                          alert.resolved
                            ? 'bg-[#050E16]/40 border-slate-700/40 opacity-60'
                            : alert.severity === 'warning'
                            ? 'bg-amber-500/10 border-amber-500/30 hover:bg-amber-500/15'
                            : alert.severity === 'info'
                            ? 'bg-sky-500/10 border-sky-500/30 hover:bg-sky-500/15'
                            : 'bg-emerald-500/10 border-emerald-500/30 hover:bg-emerald-500/15'
                        }`}
                      >
                        <div className="flex items-center justify-between font-mono font-bold">
                          <span className={`flex items-center gap-1.5 ${
                            alert.severity === 'warning' ? 'text-amber-300' :
                            alert.severity === 'info' ? 'text-[#38BDF8]' : 'text-emerald-300'
                          }`}>
                            {alert.category === 'weather' && <Wind className="w-3.5 h-3.5 text-amber-400" />}
                            {alert.category === 'inspection' && <ShieldCheck className="w-3.5 h-3.5 text-[#38BDF8]" />}
                            {alert.category === 'vessel' && <Ship className="w-3.5 h-3.5 text-emerald-400" />}
                            {alert.category === 'capacity' && <Grid3X3 className="w-3.5 h-3.5 text-purple-400" />}
                            <span>{alert.title}</span>
                          </span>
                          <span className="text-[10px] bg-black/40 px-1.5 py-0.5 rounded text-slate-300">
                            {alert.time}
                          </span>
                        </div>
                        <p className="text-[11px] text-slate-200 leading-tight">
                          {alert.desc}
                        </p>
                        <div className="pt-1 flex items-center justify-between text-[10px] font-mono">
                          <span className="text-[#A8B3BA]">{alert.affected}</span>
                          <div className="flex items-center gap-2">
                            {!alert.resolved && (
                              <button
                                onClick={() => {
                                  setAlertsList(prev => prev.map(a => a.id === alert.id ? { ...a, resolved: true } : a));
                                }}
                                className="text-[10px] px-1.5 py-0.5 rounded bg-[#050E16] hover:bg-[#1677A8]/30 text-[#54D68C] font-bold border border-[#1677A8]/40"
                              >
                                Resolve ✓
                              </button>
                            )}
                            <button
                              onClick={() => {
                                setAlertsList(prev => prev.map(a => a.id === alert.id ? { ...a, acknowledged: true } : a));
                                if (alert.category === 'vessel') {
                                  setSelectedMapVesselId('VES-01');
                                }
                                showToast(
                                  `${alert.actionText} Executed`,
                                  `${alert.title} — ${alert.affected}`,
                                  alert.severity === 'warning' ? 'warning' : 'info'
                                );
                              }}
                              className="text-[#38BDF8] font-bold hover:underline cursor-pointer"
                            >
                              {alert.actionText} &rarr;
                            </button>
                          </div>
                        </div>
                      </div>
                    ))}
                </div>

              </div>

              {/* Quick Action Footer on Right Panel */}
              <div className="pt-3 border-t border-[#1677A8]/30 flex items-center justify-between text-xs font-mono">
                <span className="text-[#A8B3BA]">Alert Policy: Real-time EDI</span>
                <button
                  onClick={() => setActiveSidebarItem('Alerts')}
                  className="text-[#54D68C] hover:underline font-bold"
                >
                  Manage Rules &rarr;
                </button>
              </div>

            </div>

          </div>

          {/* ─────────────────────────────────────────────────────────────
              VESSEL TABLE:
              Vessel | Status | Destination | ETA | Cargo | Action
              Statuses: Approaching | Docked | Departed | Delayed
          ───────────────────────────────────────────────────────────── */}
          <div className="rounded-2xl bg-[#07141F] border border-[#1677A8]/40 overflow-hidden shadow-2xl space-y-4 p-4 sm:p-6">
            
            {/* Table Control Toolbar */}
            <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[#1677A8]/30 pb-4">
              <div className="space-y-1">
                <div className="flex items-center gap-2">
                  <Ship className="w-4 h-4 text-[#38BDF8]" />
                  <h3 className="text-sm font-mono font-bold text-white uppercase tracking-wider">
                    OPERATIONAL VESSEL ROSTER // ACTIVE TRAFFIC & LINEUP
                  </h3>
                </div>
                <p className="text-xs text-[#A8B3BA] font-mono">
                  Displaying {filteredTableVessels.length} vessels filtered by operational status and destination.
                </p>
              </div>

              {/* Status Filter Tabs (Approaching | Docked | Departed | Delayed | All) */}
              <div className="flex rounded-lg bg-[#050E16] p-1 border border-[#1677A8]/30 text-xs">
                {(['All', 'Approaching', 'Docked', 'Departed', 'Delayed'] as const).map((st) => (
                  <button
                    key={st}
                    id={`vessel-filter-${st.toLowerCase()}`}
                    onClick={() => setTableStatusFilter(st)}
                    className={`px-3 py-1.5 rounded-md text-xs font-mono transition-all cursor-pointer ${
                      tableStatusFilter === st
                        ? 'bg-[#1677A8] text-white font-bold shadow'
                        : 'text-[#A8B3BA] hover:text-white'
                    }`}
                  >
                    {st}
                  </button>
                ))}
              </div>
            </div>

            {/* Dense, Professional Enterprise Table */}
            <div className="overflow-x-auto">
              <table className="w-full text-left text-xs font-mono">
                <thead className="bg-[#050E16] text-[#A8B3BA] border-b border-[#1677A8]/30 uppercase text-[11px] tracking-wider select-none">
                  <tr>
                    <th 
                      onClick={() => handleSort('name')}
                      className="p-3 cursor-pointer hover:text-white transition-colors"
                      title="Sort by Vessel Name"
                    >
                      <div className="flex items-center gap-1.5">
                        <span>Vessel</span>
                        {sortColumn === 'name' ? (
                          <span className="text-[#54D68C]">{sortDirection === 'asc' ? '▲' : '▼'}</span>
                        ) : (
                          <span className="opacity-30 text-[10px]">⇅</span>
                        )}
                      </div>
                    </th>
                    <th 
                      onClick={() => handleSort('status')}
                      className="p-3 cursor-pointer hover:text-white transition-colors"
                      title="Sort by Status"
                    >
                      <div className="flex items-center gap-1.5">
                        <span>Status</span>
                        {sortColumn === 'status' ? (
                          <span className="text-[#54D68C]">{sortDirection === 'asc' ? '▲' : '▼'}</span>
                        ) : (
                          <span className="opacity-30 text-[10px]">⇅</span>
                        )}
                      </div>
                    </th>
                    <th 
                      onClick={() => handleSort('destination')}
                      className="p-3 cursor-pointer hover:text-white transition-colors"
                      title="Sort by Destination Quay/Terminal"
                    >
                      <div className="flex items-center gap-1.5">
                        <span>Destination</span>
                        {sortColumn === 'destination' ? (
                          <span className="text-[#54D68C]">{sortDirection === 'asc' ? '▲' : '▼'}</span>
                        ) : (
                          <span className="opacity-30 text-[10px]">⇅</span>
                        )}
                      </div>
                    </th>
                    <th 
                      onClick={() => handleSort('eta')}
                      className="p-3 cursor-pointer hover:text-white transition-colors"
                      title="Sort by Estimated Time of Arrival"
                    >
                      <div className="flex items-center gap-1.5">
                        <span>ETA</span>
                        {sortColumn === 'eta' ? (
                          <span className="text-[#54D68C]">{sortDirection === 'asc' ? '▲' : '▼'}</span>
                        ) : (
                          <span className="opacity-30 text-[10px]">⇅</span>
                        )}
                      </div>
                    </th>
                    <th 
                      onClick={() => handleSort('cargo')}
                      className="p-3 cursor-pointer hover:text-white transition-colors"
                      title="Sort by Hazardous/Reefer Cargo load"
                    >
                      <div className="flex items-center gap-1.5">
                        <span>Cargo Manifest</span>
                        {sortColumn === 'cargo' ? (
                          <span className="text-[#54D68C]">{sortDirection === 'asc' ? '▲' : '▼'}</span>
                        ) : (
                          <span className="opacity-30 text-[10px]">⇅</span>
                        )}
                      </div>
                    </th>
                    <th className="p-3 text-right">Action</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[#1677A8]/15 text-slate-200">
                  {filteredTableVessels.map((v) => (
                    <tr
                      key={v.id}
                      className="hover:bg-[#1677A8]/15 transition-colors group"
                    >
                      {/* Vessel Column */}
                      <td className="p-3">
                        <div className="flex items-center gap-2.5">
                          <div className="p-1.5 rounded bg-[#091B26] border border-[#1677A8]/30 group-hover:border-[#54D68C]/50">
                            <Ship className="w-4 h-4 text-[#38BDF8]" />
                          </div>
                          <div>
                            <div className="font-bold text-white text-xs">{v.name}</div>
                            <div className="text-[10px] text-[#A8B3BA] flex items-center gap-2">
                              <span>{v.imo}</span>
                              <span>•</span>
                              <span>Callsign: {v.callSign}</span>
                            </div>
                          </div>
                        </div>
                      </td>

                      {/* Status Column (Approaching, Docked, Departed, Delayed) */}
                      <td className="p-3">
                        <span className={`inline-flex items-center gap-1 px-2.5 py-1 rounded-full text-[11px] font-bold border ${v.statusColor}`}>
                          <span className={`w-1.5 h-1.5 rounded-full ${
                            v.status === 'Approaching' ? 'bg-emerald-400 animate-pulse' :
                            v.status === 'Docked' ? 'bg-sky-400' :
                            v.status === 'Delayed' ? 'bg-amber-400' : 'bg-slate-400'
                          }`} />
                          <span>{v.status}</span>
                        </span>
                      </td>

                      {/* Destination Column */}
                      <td className="p-3 text-white font-medium">
                        {v.destination}
                      </td>

                      {/* ETA Column */}
                      <td className="p-3">
                        <div className="text-white font-bold">{v.eta}</div>
                        <div className="text-[10px] text-[#A8B3BA]">Speed: {v.speed} • Draft {v.draft}</div>
                      </td>

                      {/* Cargo Column */}
                      <td className="p-3">
                        <div className="text-slate-300">{v.cargo}</div>
                        <div className="text-[10px] text-[#54D68C]">
                          {v.hazardousUnits} Hazmat • {v.reeferUnits} Reefer
                        </div>
                      </td>

                      {/* Action Column */}
                      <td className="p-3 text-right">
                        <div className="inline-flex items-center gap-1.5">
                          <button
                            onClick={() => setInspectedVessel(v)}
                            className="px-2.5 py-1 rounded bg-[#0D202D] hover:bg-[#1677A8]/30 border border-[#1677A8]/40 text-[#54D68C] hover:text-white text-[11px] font-bold transition-all cursor-pointer"
                          >
                            Inspect
                          </button>
                          <button
                            onClick={() => {
                              setDispatchedVesselIds(prev => prev.includes(v.id) ? prev : [...prev, v.id]);
                              setSelectedMapVesselId(v.id);
                              showToast(
                                'Pilot & Tug Dispatched',
                                `${v.name} (${v.imo}) coordination assigned to ${v.quay}.`,
                                'success'
                              );
                            }}
                            className={`px-2.5 py-1 rounded border text-[11px] transition-all cursor-pointer ${
                              dispatchedVesselIds.includes(v.id)
                                ? 'bg-[#54D68C]/15 border-[#54D68C]/40 text-[#54D68C] font-bold'
                                : 'bg-[#050E16] hover:bg-[#1677A8]/20 border-[#1677A8]/20 text-[#A8B3BA] hover:text-[#38BDF8]'
                            }`}
                            title="Dispatch Pilot & Tug Assist"
                          >
                            {dispatchedVesselIds.includes(v.id) ? 'Dispatched ✓' : 'Dispatch'}
                          </button>
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            {filteredTableVessels.length === 0 && (
              <div className="p-8 text-center text-xs font-mono text-[#A8B3BA]">
                No vessels matching the filter "{tableStatusFilter}".
              </div>
            )}

          </div>

          {/* ─────────────────────────────────────────────────────────────
              ANALYTICS SECTION:
              30-Day Port Activity Chart
          ───────────────────────────────────────────────────────────── */}
          <div className="rounded-2xl bg-[#07141F] border border-[#1677A8]/40 overflow-hidden shadow-2xl p-4 sm:p-6 space-y-6">
            
            {/* Analytics Header & Summary KPIs */}
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 border-b border-[#1677A8]/30 pb-4">
              <div className="space-y-1">
                <div className="flex items-center gap-2">
                  <BarChart3 className="w-4 h-4 text-[#54D68C]" />
                  <h3 className="text-sm font-mono font-bold text-white uppercase tracking-wider">
                    30-DAY PORT ACTIVITY & CONTAINER THROUGHPUT ANALYTICS
                  </h3>
                </div>
                <p className="text-xs text-[#A8B3BA] font-mono">
                  Continuous 30-day historical window tracking daily vessel calls, TEU throughput volume, and STS crane efficiency.
                </p>
              </div>

              {/* 30-Day Aggregate Metric Chips */}
              <div className="flex flex-wrap items-center gap-2 text-xs font-mono">
                <div className="px-3 py-1.5 rounded-lg bg-[#050E16] border border-[#1677A8]/30">
                  <span className="text-[#A8B3BA]">30d Total Calls: </span>
                  <strong className="text-white">742 Vessels</strong>
                </div>
                <div className="px-3 py-1.5 rounded-lg bg-[#050E16] border border-[#1677A8]/30">
                  <span className="text-[#A8B3BA]">30d Volume: </span>
                  <strong className="text-[#54D68C]">482,900 TEU</strong>
                </div>
                <div className="px-3 py-1.5 rounded-lg bg-[#050E16] border border-[#1677A8]/30">
                  <span className="text-[#A8B3BA]">Avg Crane Productivity: </span>
                  <strong className="text-[#38BDF8]">33.8 GMPH</strong>
                </div>
              </div>
            </div>

            {/* Interactive 30-Day Chart */}
            <div className="space-y-4">
              
              {/* Active Hover Telemetry readout */}
              <div className="flex flex-wrap items-center justify-between gap-2 p-3 rounded-xl bg-[#091B26] border border-[#1677A8]/30 text-xs font-mono">
                <div className="flex items-center gap-2">
                  <Calendar className="w-3.5 h-3.5 text-[#54D68C]" />
                  <span className="text-white font-bold">{activeHoveredData.date} ({activeHoveredData.day})</span>
                </div>
                <div className="flex items-center gap-4">
                  <span className="text-slate-300">Vessel Calls: <strong className="text-[#54D68C]">{activeHoveredData.vessels} Ships</strong></span>
                  <span className="text-slate-300">Throughput: <strong className="text-[#38BDF8]">{activeHoveredData.teu.toLocaleString()} TEU</strong></span>
                  <span className="text-slate-300">Crane Gross MPH: <strong className="text-white">{activeHoveredData.craneMoves}</strong></span>
                  <span className="text-slate-300">Berth Saturation: <strong className="text-amber-400">{activeHoveredData.berthOccupancy}%</strong></span>
                </div>
              </div>

              {/* 30-Day High-Density Bar & Trend Line Grid */}
              <div className="relative h-64 sm:h-72 bg-[#050E16] rounded-xl border border-[#1677A8]/30 p-4 flex flex-col justify-end">
                
                {/* Horizontal Gridlines */}
                <div className="absolute inset-0 p-4 flex flex-col justify-between pointer-events-none opacity-20 text-[9px] font-mono text-[#A8B3BA]">
                  <div className="border-b border-[#1677A8] w-full flex justify-between"><span>25k TEU / 35 Ships</span></div>
                  <div className="border-b border-[#1677A8] w-full flex justify-between"><span>20k TEU / 28 Ships</span></div>
                  <div className="border-b border-[#1677A8] w-full flex justify-between"><span>15k TEU / 21 Ships</span></div>
                  <div className="border-b border-[#1677A8] w-full flex justify-between"><span>10k TEU / 14 Ships</span></div>
                  <div className="border-b border-[#1677A8] w-full flex justify-between"><span>5k TEU / 7 Ships</span></div>
                </div>

                {/* Bars Representation */}
                <div className="relative z-10 h-48 flex items-end gap-1 sm:gap-2">
                  {thirtyDayData.map((d, index) => {
                    const isHovered = hoveredDayIndex === index;
                    const heightPercent = ((d.teu - 10000) / 10000) * 80 + 20;

                    return (
                      <div
                        key={d.day}
                        onMouseEnter={() => setHoveredDayIndex(index)}
                        className="flex-1 flex flex-col items-center justify-end h-full group cursor-pointer"
                      >
                        {/* Bar */}
                        <div
                          className={`w-full rounded-t transition-all ${
                            isHovered
                              ? 'bg-gradient-to-t from-[#54D68C] to-[#38BDF8] shadow-lg shadow-[#54D68C]/30'
                              : 'bg-[#1677A8]/50 group-hover:bg-[#1677A8]/80'
                          }`}
                          style={{ height: `${Math.min(100, Math.max(15, heightPercent))}%` }}
                        />
                        
                        {/* X-Axis day tick label */}
                        <span className={`text-[8px] sm:text-[9px] font-mono mt-1 ${
                          isHovered ? 'text-[#54D68C] font-bold' : 'text-[#A8B3BA]/60'
                        }`}>
                          {index + 1}
                        </span>
                      </div>
                    );
                  })}
                </div>

                {/* X-Axis Label */}
                <div className="flex justify-between text-[10px] font-mono text-[#A8B3BA] pt-2 border-t border-[#1677A8]/30">
                  <span>Day 1 (30 Days Ago)</span>
                  <span>Timeline: Past 30 Days Port Operating History</span>
                  <span>Day 30 (Today)</span>
                </div>

              </div>

            </div>

          </div>

        </main>

      </div>

      {/* ─────────────────────────────────────────────────────────────
          INSPECTED VESSEL MODAL (Detailed Dossier)
      ───────────────────────────────────────────────────────────── */}
      {inspectedVessel && (
        <div className="fixed inset-0 z-50 bg-[#050E16]/90 backdrop-blur-md flex items-center justify-center p-4">
          <div className="w-full max-w-2xl bg-[#07141F] border border-[#1677A8]/60 rounded-2xl shadow-2xl p-6 text-xs font-mono space-y-4">
            
            <div className="flex items-center justify-between border-b border-[#1677A8]/30 pb-3">
              <div className="flex items-center gap-2">
                <Ship className="w-4 h-4 text-[#54D68C]" />
                <span className="text-sm font-bold text-white uppercase">Vessel Telemetry Dossier</span>
              </div>
              <button
                onClick={() => setInspectedVessel(null)}
                className="p-1 rounded bg-[#050E16] hover:bg-[#0D202D] text-[#A8B3BA] hover:text-white"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <div className="grid grid-cols-2 gap-3 bg-[#050E16] p-4 rounded-xl border border-[#1677A8]/30">
              <div>
                <span className="text-[#A8B3BA] block">Vessel Name:</span>
                <span className="text-white font-bold text-sm">{inspectedVessel.name}</span>
              </div>
              <div>
                <span className="text-[#A8B3BA] block">IMO / Callsign:</span>
                <span className="text-white">{inspectedVessel.imo} • {inspectedVessel.callSign}</span>
              </div>
              <div>
                <span className="text-[#A8B3BA] block">Current Status:</span>
                <span className="text-emerald-400 font-bold">{inspectedVessel.status}</span>
              </div>
              <div>
                <span className="text-[#A8B3BA] block">Destination:</span>
                <span className="text-white">{inspectedVessel.destination}</span>
              </div>
              <div>
                <span className="text-[#A8B3BA] block">ETA Timestamp:</span>
                <span className="text-[#54D68C]">{inspectedVessel.eta}</span>
              </div>
              <div>
                <span className="text-[#A8B3BA] block">Current Draft / Speed:</span>
                <span className="text-white">{inspectedVessel.draft} • {inspectedVessel.speed} (HDG {inspectedVessel.heading}°)</span>
              </div>
              <div className="col-span-2">
                <span className="text-[#A8B3BA] block">Cargo Manifest:</span>
                <span className="text-slate-200">{inspectedVessel.cargo} ({inspectedVessel.hazardousUnits} Hazmat Units • {inspectedVessel.reeferUnits} Active Reefers)</span>
              </div>
            </div>

            <div className="flex justify-end gap-2 pt-2">
              <button
                onClick={() => setInspectedVessel(null)}
                className="px-4 py-2 rounded-lg bg-[#050E16] hover:bg-[#0D202D] border border-[#1677A8]/30 text-[#A8B3BA] hover:text-white font-bold"
              >
                Close
              </button>
              <button
                onClick={() => {
                  setDispatchedVesselIds(prev =>
                    prev.includes(inspectedVessel.id) ? prev : [...prev, inspectedVessel.id]
                  );
                  showToast(
                    'Berth Priority Locked',
                    `${inspectedVessel.name} confirmed for ${inspectedVessel.destination}.`,
                    'success'
                  );
                  setInspectedVessel(null);
                }}
                className="px-4 py-2 rounded-lg bg-[#54D68C] text-black font-bold hover:bg-[#54D68C]/90 cursor-pointer"
              >
                Confirm Dispatch Schedule
              </button>
            </div>

          </div>
        </div>
      )}

      {/* Terminal Configuration & Settings Modal */}
      {settingsModalOpen && (
        <div
          className="fixed inset-0 z-50 bg-[#050E16]/90 backdrop-blur-md flex items-center justify-center p-4"
          role="dialog"
          aria-modal="true"
          aria-labelledby="terminal-settings-title"
        >
          <div className="w-full max-w-lg bg-[#07141F] border border-[#1677A8]/60 rounded-2xl shadow-2xl p-6 text-xs font-mono space-y-5">
            <div className="flex items-center justify-between border-b border-[#1677A8]/30 pb-3">
              <div className="flex items-center gap-2">
                <Settings className="w-4 h-4 text-[#54D68C]" />
                <span id="terminal-settings-title" className="text-sm font-bold text-white uppercase">
                  Terminal Configuration ({selectedPort?.code || 'NLRTM'})
                </span>
              </div>
              <button
                onClick={() => {
                  setSettingsModalOpen(false);
                  setActiveSidebarItem('Overview');
                }}
                aria-label="Close terminal configuration"
                className="p-1 rounded bg-[#050E16] hover:bg-[#0D202D] text-[#A8B3BA] hover:text-white cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <div className="space-y-4">
              <div className="flex items-center justify-between p-3 rounded-xl bg-[#050E16] border border-[#1677A8]/30">
                <div>
                  <div className="text-white font-bold">AIS Transponder Polling Rate</div>
                  <div className="text-[10px] text-[#A8B3BA]">Fairway &amp; anchorage radar update cadence</div>
                </div>
                <select
                  value={terminalSettings.aisRefreshSec}
                  onChange={(e) => setTerminalSettings({ ...terminalSettings, aisRefreshSec: e.target.value })}
                  className="bg-[#0D202D] border border-[#1677A8]/40 text-white rounded-lg px-2.5 py-1.5 outline-none"
                >
                  <option value="1s">1s (Ultra-Low Latency)</option>
                  <option value="2s">2s (Standard VTS)</option>
                  <option value="5s">5s (Low Bandwidth)</option>
                </select>
              </div>

              <label className="flex items-center justify-between p-3 rounded-xl bg-[#050E16] border border-[#1677A8]/30 cursor-pointer">
                <div>
                  <div className="text-white font-bold">EDIFACT 310 / Navis N4 Auto-Sync</div>
                  <div className="text-[10px] text-[#A8B3BA]">Continuously synchronize manifest &amp; gate clearances</div>
                </div>
                <input
                  type="checkbox"
                  checked={terminalSettings.edi310AutoSync}
                  onChange={(e) => setTerminalSettings({ ...terminalSettings, edi310AutoSync: e.target.checked })}
                  className="w-4 h-4 accent-[#54D68C]"
                />
              </label>

              <label className="flex items-center justify-between p-3 rounded-xl bg-[#050E16] border border-[#1677A8]/30 cursor-pointer">
                <div>
                  <div className="text-white font-bold">Automated Yard Block Rebalancing</div>
                  <div className="text-[10px] text-[#A8B3BA]">Divert overflow containers when block saturation &gt; 85%</div>
                </div>
                <input
                  type="checkbox"
                  checked={terminalSettings.autoYardRebalance}
                  onChange={(e) => setTerminalSettings({ ...terminalSettings, autoYardRebalance: e.target.checked })}
                  className="w-4 h-4 accent-[#54D68C]"
                />
              </label>
            </div>

            <div className="flex justify-end gap-2 pt-2 border-t border-[#1677A8]/30">
              <button
                onClick={() => {
                  setSettingsModalOpen(false);
                  setActiveSidebarItem('Overview');
                }}
                className="px-4 py-2 rounded-lg bg-[#050E16] hover:bg-[#0D202D] border border-[#1677A8]/30 text-[#A8B3BA] hover:text-white font-bold cursor-pointer"
              >
                Cancel
              </button>
              <button
                onClick={() => {
                  setSettingsModalOpen(false);
                  setActiveSidebarItem('Overview');
                  showToast(
                    'Terminal Configuration Saved',
                    `${selectedPort?.name || 'Port of Rotterdam'} settings updated (${terminalSettings.aisRefreshSec} AIS sync).`,
                    'success'
                  );
                }}
                className="px-4 py-2 rounded-lg bg-[#54D68C] text-black font-bold hover:bg-[#48be7c] cursor-pointer"
              >
                Save Configuration
              </button>
            </div>
          </div>
        </div>
      )}

      {/* In-App Operational Action Toast */}
      {toastMessage && (
        <div
          role="status"
          aria-live="polite"
          className="fixed bottom-5 right-5 z-50 max-w-sm rounded-xl bg-[#07141F] border border-[#54D68C]/50 shadow-2xl p-3.5 text-xs font-mono flex items-start gap-3 animate-in fade-in slide-in-from-bottom-3 duration-200"
        >
          <div className="mt-0.5 shrink-0">
            {toastMessage.tone === 'warning' ? (
              <AlertTriangle className="w-4 h-4 text-amber-400" />
            ) : toastMessage.tone === 'info' ? (
              <Info className="w-4 h-4 text-[#38BDF8]" />
            ) : (
              <CheckCircle2 className="w-4 h-4 text-[#54D68C]" />
            )}
          </div>
          <div className="flex-1 min-w-0 space-y-0.5">
            <div className="font-bold text-white">{toastMessage.title}</div>
            <div className="text-[11px] text-[#A8B3BA]">{toastMessage.detail}</div>
          </div>
          <button
            onClick={() => setToastMessage(null)}
            aria-label="Dismiss notification"
            className="text-[#A8B3BA] hover:text-white cursor-pointer"
          >
            <X className="w-3.5 h-3.5" />
          </button>
        </div>
      )}

    </div>
  );
};
