import React, { useState, useEffect, useRef } from 'react';
import { 
  Anchor, 
  Activity, 
  Layers, 
  Grid3X3, 
  BarChart3, 
  Bell, 
  Calculator, 
  Cpu, 
  Eye, 
  Terminal, 
  Radio, 
  ChevronDown,
  CheckCircle2,
  Ship,
  Boxes,
  Globe,
  Palette,
  Sparkles,
  Compass,
  Target,
  Network,
  FileSpreadsheet,
  Info,
  Search,
  X,
  ArrowRight,
  AlertTriangle,
  Clock,
  ExternalLink,
  ShieldCheck,
  Check,
  Volume2,
  VolumeX,
  Menu
} from 'lucide-react';
import { ViewTab, PortFacility, OperationalAlert, Vessel } from '../types';
import { GLOBAL_PORTS, INITIAL_VESSELS } from '../data/mockMaritimeData';
import { PortflowLogo } from './PortflowLogo';
import { CommandPaletteModal } from './CommandPaletteModal';
import { GlobalSearch } from './GlobalSearch';

interface NavbarProps {
  currentTab: ViewTab;
  setCurrentTab: (tab: ViewTab) => void;
  selectedPort: PortFacility;
  setSelectedPort: (port: PortFacility) => void;
  onOpenConsole: () => void;
  unreadAlertsCount: number;
  alerts?: OperationalAlert[];
  onAcknowledgeAlert?: (id: string) => void;
  onMarkAllAlertsRead?: () => void;
  onRequestDemo?: () => void;
  vessels?: Vessel[];
  onSelectVessel?: (vessel: Vessel) => void;
  onSelectContainer?: (containerId: string) => void;
}

interface NavGroup {
  id: string;
  label: string;
  badge?: string;
  items: {
    id: ViewTab;
    title: string;
    description: string;
    icon: React.ComponentType<{ className?: string }>;
    badge?: string;
  }[];
}

export const Navbar: React.FC<NavbarProps> = ({
  currentTab,
  setCurrentTab,
  selectedPort,
  setSelectedPort,
  onOpenConsole,
  unreadAlertsCount,
  alerts,
  onAcknowledgeAlert,
  onMarkAllAlertsRead,
  onRequestDemo,
  vessels,
  onSelectVessel,
  onSelectContainer,
}) => {
  const [utcTime, setUtcTime] = useState<string>('');
  const [isPortDropdownOpen, setIsPortDropdownOpen] = useState(false);
  const [portFilterQuery, setPortFilterQuery] = useState('');
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [mobileExpandedGroup, setMobileExpandedGroup] = useState<string | null>('operations');
  
  // Navigation Dropdown state (Desktop)
  const [activeDropdown, setActiveDropdown] = useState<string | null>(null);
  const dropdownTimeoutRef = useRef<NodeJS.Timeout | null>(null);
  const portDropdownRef = useRef<HTMLDivElement | null>(null);
  const notificationRef = useRef<HTMLDivElement | null>(null);

  // Search Command Palette Modal state
  const [isSearchModalOpen, setIsSearchModalOpen] = useState(false);

  // Notification Flyout state
  const [isNotificationOpen, setIsNotificationOpen] = useState(false);
  const [notifications, setNotifications] = useState([
    {
      id: 'notif-1',
      title: 'Quayside Wind Gust Advisory',
      desc: 'Wind speed exceeded 32 kts at Maasvlakte Quay. STS Crane 04 speed throttled.',
      time: '3 min ago',
      severity: 'warning',
      unread: true,
      tab: 'alerts' as ViewTab,
    },
    {
      id: 'notif-2',
      title: 'Reefer Temp Alarm Resolved',
      desc: 'Container MSKU-982410 restored to setpoint -18.2°C in Yard Block C-04.',
      time: '12 min ago',
      severity: 'success',
      unread: true,
      tab: 'cargo' as ViewTab,
    },
    {
      id: 'notif-3',
      title: 'Pilot Assigned: CMA CGM JACQUES SAADÉ',
      desc: 'Harbor pilot boarded at Sea Buoy Alpha. ETA Berth 03: 14:35 UTC.',
      time: '28 min ago',
      severity: 'info',
      unread: false,
      tab: 'vessels' as ViewTab,
    },
    {
      id: 'notif-4',
      title: 'Demurrage Penalty Avoided',
      desc: 'Smart dwell scheduling saved $18,400 on Evergreen voyage EV-918.',
      time: '1 hr ago',
      severity: 'info',
      unread: false,
      tab: 'calculator' as ViewTab,
    },
  ]);

  // Global Keyboard Shortcuts (`Ctrl+K` / `⌘K` and `Escape`) + click-outside dismissal
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        setIsSearchModalOpen(prev => !prev);
      } else if (e.key === 'Escape') {
        setIsPortDropdownOpen(false);
        setIsNotificationOpen(false);
        setActiveDropdown(null);
      }
    };
    const handleClickOutside = (e: MouseEvent) => {
      if (portDropdownRef.current && !portDropdownRef.current.contains(e.target as Node)) {
        setIsPortDropdownOpen(false);
      }
      if (notificationRef.current && !notificationRef.current.contains(e.target as Node)) {
        setIsNotificationOpen(false);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    document.addEventListener('mousedown', handleClickOutside);
    return () => {
      window.removeEventListener('keydown', handleKeyDown);
      document.removeEventListener('mousedown', handleClickOutside);
    };
  }, []);

  // Update UTC clock every second
  useEffect(() => {
    const updateTime = () => {
      const now = new Date();
      setUtcTime(now.toUTCString().slice(17, 25) + ' UTC / ZULU');
    };
    updateTime();
    const interval = setInterval(updateTime, 1000);
    return () => clearInterval(interval);
  }, []);

  // Categorized Navigation Groups for Dropdowns
  const navGroups: NavGroup[] = [
    {
      id: 'operations',
      label: 'Operations & Fleet',
      badge: 'Live OS',
      items: [
        { id: 'overview', title: 'Terminal OS (Overview)', description: 'Master facility cockpit & primary throughput stats', icon: Compass, badge: 'Unified' },
        { id: 'operations', title: 'Operations Dashboard', description: 'Real-time multi-terminal cockpit with live telemetry', icon: Radio, badge: 'SaaS Cockpit' },
        { id: 'vessels', title: 'Vessel Traffic & AIS Radar', description: 'Live AIS Class-A tracking & pilotage coordination', icon: Ship, badge: 'Live AIS' },
        { id: 'cargo', title: 'Cargo & Containers', description: 'IoT reefer telemetry & OCR gate flow tracking', icon: Boxes, badge: 'IoT Cold-Chain' },
        { id: 'berths', title: 'Berth Matrix & Planning', description: 'Quayside allocation, crane gantt & tidal windows', icon: Layers },
        { id: 'yard', title: 'Container Yard Operations', description: '3D yard block matrix, RTG dispatch & reshuffle BI', icon: Grid3X3 },
      ],
    },
    {
      id: 'intelligence',
      label: 'Intelligence & Reports',
      badge: 'Real-Time BI',
      items: [
        { id: 'analytics', title: 'Operational Intelligence', description: 'Turnaround velocity, dwell reduction & IMO 2030 CO2', icon: BarChart3, badge: 'Analytics' },
        { id: 'reports', title: 'Operational Reports & Audits', description: 'Customizable PDF/CSV audit logs & compliance sheets', icon: FileSpreadsheet, badge: 'Audit BI' },
        { id: 'alerts', title: 'Alerts & Exception Engine', description: 'Maritime exception handling & geofence alarms', icon: Bell, badge: unreadAlertsCount > 0 ? `${unreadAlertsCount} active` : undefined },
        { id: 'calculator', title: 'Demurrage & ROI Engine', description: 'Simulate OpEx savings on fuel, dwell & gate flow', icon: Calculator, badge: 'ROI Calc' },
      ],
    },
    {
      id: 'platform',
      label: 'Platform & Solutions',
      items: [
        { id: 'platform', title: 'Platform Architecture', description: 'Event-driven kernel, TOS bridges (Navis N4) & APIs', icon: Cpu, badge: 'Core' },
        { id: 'solutions', title: 'Solutions by Role', description: 'Tailored hubs for Harbor Masters & Logistics Directors', icon: Compass, badge: '4 Hubs' },
        { id: 'strategy', title: 'UX Strategy & Personas', description: 'Design thinking framework & enterprise user journeys', icon: Target, badge: '5 Personas' },
        { id: 'architecture', title: 'Tech Specs & Security', description: 'SOC 2 Type II, 99.98% SLA & high-availability cloud', icon: Cpu },
      ],
    },
    {
      id: 'company',
      label: 'Company & Design',
      items: [
        { id: 'about', title: 'About PORTFLOW', description: 'Our mission, leadership & global maritime footprint', icon: Info, badge: 'Mission' },
        { id: 'brand', title: 'Brand Identity System', description: 'Design system, color tokens, typography & logo specs', icon: Palette, badge: 'Tokens' },
        { id: 'sitemap', title: 'Sitemap & Information Arch', description: 'Complete site taxonomy & navigational hierarchy', icon: Network },
        { id: 'casestudy', title: 'Behance Design Case Study', description: 'Visual showcase of the PORTFLOW product experience', icon: Eye },
        { id: 'demo', title: 'Request Live Demo', description: 'Book a 1-on-1 walkthrough with a Solutions Architect', icon: Sparkles, badge: 'Live B2B' },
      ],
    },
  ];

  // Mouse enter/leave handler for smooth dropdown experience
  const handleMouseEnter = (groupId: string) => {
    if (dropdownTimeoutRef.current) clearTimeout(dropdownTimeoutRef.current);
    setActiveDropdown(groupId);
  };

  const handleMouseLeave = () => {
    dropdownTimeoutRef.current = setTimeout(() => {
      setActiveDropdown(null);
    }, 180);
  };

  const markAllNotificationsAsRead = () => {
    if (onMarkAllAlertsRead) {
      onMarkAllAlertsRead();
    } else {
      setNotifications(prev => prev.map(n => ({ ...n, unread: false })));
    }
  };

  const displayNotifications = alerts
    ? alerts.slice(0, 6).map((a) => ({
        id: a.id,
        title: a.title,
        desc: a.description,
        time: a.timestamp,
        severity:
          a.severity === 'Critical' || a.severity === 'Warning'
            ? 'warning'
            : a.severity === 'Resolved'
            ? 'success'
            : 'info',
        unread: !a.acknowledged,
        tab: 'alerts' as ViewTab,
      }))
    : notifications;

  const unreadCount = alerts
    ? unreadAlertsCount
    : notifications.filter(n => n.unread).length;

  const filteredPorts = GLOBAL_PORTS.filter(p => 
    p.name.toLowerCase().includes(portFilterQuery.toLowerCase()) ||
    p.code.toLowerCase().includes(portFilterQuery.toLowerCase()) ||
    p.region.toLowerCase().includes(portFilterQuery.toLowerCase())
  );

  return (
    <>
      <header className="sticky top-0 z-40 bg-[#07141F]/95 backdrop-blur-md border-b border-[#1677A8]/30 text-[#F4F6F3] transition-all font-sans">
        
        {/* ─────────────────────────────────────────────────────────────
            TOP UTILITY TELEMETRY & PORT SWITCHER BAR
        ───────────────────────────────────────────────────────────── */}
        <div className="border-b border-[#0D202D] bg-[#050E16] px-4 py-1.5 text-xs text-[#A8B3BA] flex flex-wrap items-center justify-between gap-2">
          <div className="flex items-center gap-4">
            <div className="flex items-center gap-1.5 text-[#54D68C]">
              <span className="relative flex h-2 w-2">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-[#54D68C] opacity-75" />
                <span className="relative inline-flex rounded-full h-2 w-2 bg-[#54D68C]" />
              </span>
              <span className="font-mono font-medium tracking-tight text-[11px]">AIS GATEWAY: CONNECTED (99.98% SLA)</span>
            </div>

            <span className="hidden sm:inline text-slate-700">|</span>

            <div className="hidden sm:flex items-center gap-1.5 font-mono text-[11px]">
              <Radio className="w-3 h-3 text-[#1677A8]" />
              <span>VTS RADAR: ACTIVE</span>
            </div>

            <span className="hidden md:inline text-slate-700">|</span>

            <div className="hidden md:flex items-center gap-1.5 text-[11px]">
              <span className="text-[#A8B3BA]">TOS BRIDGE:</span>
              <span className="text-white font-mono">NAVIS N4 &amp; EDI 310 SYNCED</span>
            </div>
          </div>

          <div className="flex items-center gap-3">
            {/* Live UTC Clock */}
            <div className="font-mono text-[11px] text-[#54D68C] bg-[#0D202D] px-2 py-0.5 rounded border border-[#1677A8]/30">
              {utcTime || '14:24:00 UTC / ZULU'}
            </div>

            {/* Port Selector Dropdown */}
            <div className="relative" ref={portDropdownRef}>
              <button
                id="port-selector-btn"
                onClick={() => setIsPortDropdownOpen(!isPortDropdownOpen)}
                aria-expanded={isPortDropdownOpen}
                aria-label="Select global maritime terminal"
                className="flex items-center gap-1.5 px-2.5 py-0.5 rounded-lg bg-[#0D202D] hover:bg-[#1677A8]/20 border border-[#1677A8]/40 text-[#F4F6F3] text-[11px] transition-all cursor-pointer hover:border-[#38BDF8]"
                title="Switch active port complex"
              >
                <Globe className="w-3 h-3 text-[#1677A8]" />
                <span className="font-medium truncate max-w-[120px] sm:max-w-[160px]">{selectedPort.name.split('(')[0]}</span>
                <span className="font-mono text-[#54D68C]">({selectedPort.code})</span>
                <ChevronDown className={`w-3 h-3 text-[#A8B3BA] transition-transform duration-200 ${isPortDropdownOpen ? 'rotate-180 text-white' : ''}`} />
              </button>

              {isPortDropdownOpen && (
                <div className="absolute right-0 mt-1.5 w-80 bg-[#07141F] border border-[#1677A8]/50 rounded-2xl shadow-2xl py-2 z-50 animate-in fade-in zoom-in-95 duration-150">
                  <div className="px-3 pb-2 border-b border-[#1677A8]/20 space-y-1.5">
                    <div className="text-[10px] uppercase tracking-wider text-[#A8B3BA] font-mono">
                      Select Global Maritime Terminal
                    </div>
                    <div className="relative">
                      <Search className="w-3.5 h-3.5 text-slate-500 absolute left-2.5 top-1/2 -translate-y-1/2" />
                      <input
                        type="text"
                        placeholder="Search port name or UN/LOCODE..."
                        value={portFilterQuery}
                        onChange={(e) => setPortFilterQuery(e.target.value)}
                        className="w-full bg-[#050E16] border border-[#1677A8]/30 rounded-lg pl-8 pr-2.5 py-1 text-xs text-white outline-none focus:border-[#38BDF8] placeholder:text-slate-600"
                        autoFocus
                      />
                    </div>
                  </div>

                  <div className="max-h-60 overflow-y-auto py-1 divide-y divide-[#1677A8]/10">
                    {filteredPorts.map((port) => (
                      <button
                        key={port.code}
                        onClick={() => {
                          setSelectedPort(port);
                          setIsPortDropdownOpen(false);
                          setPortFilterQuery('');
                        }}
                        className={`w-full text-left px-3 py-2 text-xs flex items-center justify-between hover:bg-[#1677A8]/20 transition-colors cursor-pointer ${
                          selectedPort.code === port.code ? 'bg-[#1677A8]/30 text-white font-medium' : 'text-[#A8B3BA]'
                        }`}
                      >
                        <div>
                          <div className="text-[#F4F6F3] font-medium flex items-center gap-1.5">
                            <span>{port.name}</span>
                            <span className="font-mono text-[10px] text-[#54D68C]">({port.code})</span>
                          </div>
                          <div className="text-[10px] text-[#A8B3BA]">{port.region}</div>
                        </div>
                        {selectedPort.code === port.code && (
                          <CheckCircle2 className="w-4 h-4 text-[#54D68C] shrink-0" />
                        )}
                      </button>
                    ))}
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>

        {/* ─────────────────────────────────────────────────────────────
            MAIN NAVIGATION BAR (LOGO, DROPDOWNS, SEARCH, CTAs)
        ───────────────────────────────────────────────────────────── */}
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16 gap-2">
            
            {/* Logo */}
            <div className="flex items-center gap-6 shrink-0">
              <button 
                onClick={() => setCurrentTab('overview')}
                className="flex items-center text-left group cursor-pointer"
                title="Go to PORTFLOW Terminal OS Overview"
              >
                <PortflowLogo variant="primary" size="md" showTagline={false} />
              </button>
            </div>

            {/* Desktop Navigation with Interactive Megamenu Dropdowns */}
            <nav className="hidden xl:flex items-center gap-1">
              {navGroups.map((group) => {
                const isOpen = activeDropdown === group.id;
                const isGroupActive = group.items.some(item => item.id === currentTab);

                return (
                  <div
                    key={group.id}
                    className="relative"
                    onMouseEnter={() => handleMouseEnter(group.id)}
                    onMouseLeave={handleMouseLeave}
                  >
                    <button
                      onClick={() => setActiveDropdown(isOpen ? null : group.id)}
                      className={`flex items-center gap-1.5 px-3 py-2 rounded-lg text-xs font-semibold tracking-wide transition-all cursor-pointer ${
                        isGroupActive
                          ? 'bg-[#1677A8]/30 text-white border border-[#1677A8]/50 shadow-sm'
                          : 'text-[#A8B3BA] hover:text-white hover:bg-[#0D202D]'
                      }`}
                    >
                      <span>{group.label}</span>
                      {group.badge && (
                        <span className="text-[9px] font-mono px-1.5 py-0.2 rounded-full bg-[#07141F] text-[#54D68C] border border-[#54D68C]/30">
                          {group.badge}
                        </span>
                      )}
                      <ChevronDown className={`w-3.5 h-3.5 text-[#A8B3BA] transition-transform duration-200 ${isOpen ? 'rotate-180 text-white' : ''}`} />
                    </button>

                    {/* Megamenu Dropdown Flyout */}
                    {isOpen && (
                      <div className="absolute top-full left-0 mt-1 w-96 bg-[#07141F] border border-[#1677A8]/40 rounded-2xl shadow-2xl p-2 z-50 animate-in fade-in slide-in-from-top-2 duration-150 backdrop-blur-xl">
                        <div className="px-3 py-1.5 text-[10px] font-mono uppercase tracking-wider text-[#38BDF8] border-b border-[#1677A8]/20 flex items-center justify-between">
                          <span>{group.label}</span>
                          <span className="text-[9px] text-[#A8B3BA]">{group.items.length} Modules</span>
                        </div>

                        <div className="py-1.5 space-y-1">
                          {group.items.map((item) => {
                            const Icon = item.icon;
                            const isActive = currentTab === item.id;
                            return (
                              <button
                                key={item.id}
                                onClick={() => {
                                  setCurrentTab(item.id);
                                  setActiveDropdown(null);
                                }}
                                className={`w-full flex items-start gap-3 p-2.5 rounded-xl text-left transition-all cursor-pointer ${
                                  isActive
                                    ? 'bg-[#1677A8]/30 border border-[#54D68C]/40 text-white shadow-sm'
                                    : 'text-[#A8B3BA] hover:bg-[#0D202D] hover:text-white border border-transparent'
                                }`}
                              >
                                <div className={`p-2 rounded-lg shrink-0 mt-0.5 ${isActive ? 'bg-[#54D68C] text-black' : 'bg-[#050E16] text-[#38BDF8]'}`}>
                                  <Icon className="w-4 h-4" />
                                </div>
                                <div className="min-w-0">
                                  <div className="flex items-center gap-1.5">
                                    <span className="font-bold text-xs text-white">{item.title}</span>
                                    {item.badge && (
                                      <span className="text-[9px] font-mono px-1.5 py-0.2 rounded bg-[#07141F] text-[#54D68C] border border-[#54D68C]/30">
                                        {item.badge}
                                      </span>
                                    )}
                                  </div>
                                  <p className="text-[11px] text-[#A8B3BA] line-clamp-1 mt-0.5">
                                    {item.description}
                                  </p>
                                </div>
                              </button>
                            );
                          })}
                        </div>
                      </div>
                    )}
                  </div>
                );
              })}
            </nav>

            {/* Top Right Action & Interaction Buttons */}
            <div className="flex items-center gap-2 sm:gap-3">
              
              {/* Inline Global Search with Autocomplete Dropdown (Vessels, Ports, Containers) */}
              <GlobalSearch
                vessels={vessels && vessels.length > 0 ? vessels : INITIAL_VESSELS}
                selectedPort={selectedPort}
                onSelectVessel={(vessel) => {
                  if (onSelectVessel) onSelectVessel(vessel);
                  else setCurrentTab('vessels');
                }}
                onSelectPort={(port) => setSelectedPort(port)}
                onSelectContainer={(containerId) => {
                  if (onSelectContainer) onSelectContainer(containerId);
                  else setCurrentTab('cargo');
                }}
                className="hidden md:block w-52 lg:w-64"
              />

              {/* Real-time Notification Bell Dropdown */}
              <div className="relative" ref={notificationRef}>
                <button
                  onClick={() => setIsNotificationOpen(!isNotificationOpen)}
                  aria-expanded={isNotificationOpen}
                  aria-label="Maritime Notifications and Alerts"
                  className="relative p-2 rounded-lg bg-[#0D202D] hover:bg-[#1677A8]/30 border border-[#1677A8]/40 text-[#A8B3BA] hover:text-white transition-all cursor-pointer"
                  title="Maritime Notifications & Alerts"
                >
                  <Bell className="w-4 h-4" />
                  {unreadCount > 0 && (
                    <span className="absolute -top-1 -right-1 w-4 h-4 rounded-full bg-rose-500 text-white text-[9px] font-bold flex items-center justify-center animate-pulse">
                      {unreadCount}
                    </span>
                  )}
                </button>

                {/* Notifications Flyout */}
                {isNotificationOpen && (
                  <div className="absolute right-0 mt-2 w-80 sm:w-96 bg-[#07141F] border border-[#1677A8]/50 rounded-2xl shadow-2xl p-3 z-50 animate-in fade-in zoom-in-95 duration-150 backdrop-blur-xl">
                    <div className="flex items-center justify-between border-b border-[#1677A8]/20 pb-2 mb-2">
                      <div className="flex items-center gap-2">
                        <Bell className="w-4 h-4 text-[#54D68C]" />
                        <span className="text-xs font-bold font-heading text-white uppercase">Operational Alerts</span>
                        {unreadCount > 0 && (
                          <span className="px-1.5 py-0.2 rounded-full bg-rose-500/20 text-rose-300 text-[10px] font-mono font-bold">
                            {unreadCount} new
                          </span>
                        )}
                      </div>

                      <button
                        onClick={markAllNotificationsAsRead}
                        className="text-[10px] text-[#38BDF8] hover:underline cursor-pointer font-mono"
                      >
                        Mark all read
                      </button>
                    </div>

                    <div className="space-y-2 max-h-72 overflow-y-auto pr-1">
                      {displayNotifications.map((n) => (
                        <button
                          key={n.id}
                          onClick={() => {
                            if (n.unread && onAcknowledgeAlert) {
                              onAcknowledgeAlert(n.id);
                            }
                            setCurrentTab(n.tab);
                            setIsNotificationOpen(false);
                          }}
                          className={`w-full p-2.5 rounded-xl border text-left transition-all cursor-pointer flex items-start gap-2.5 ${
                            n.unread
                              ? 'bg-[#1677A8]/20 border-[#38BDF8]/40 text-white'
                              : 'bg-[#050E16] border-[#1677A8]/20 text-[#A8B3BA] hover:text-white'
                          }`}
                        >
                          <div className="mt-0.5 shrink-0">
                            {n.severity === 'warning' && <AlertTriangle className="w-3.5 h-3.5 text-amber-400" />}
                            {n.severity === 'success' && <CheckCircle2 className="w-3.5 h-3.5 text-[#54D68C]" />}
                            {n.severity === 'info' && <Radio className="w-3.5 h-3.5 text-[#38BDF8]" />}
                          </div>
                          <div className="min-w-0 flex-1">
                            <div className="flex items-center justify-between">
                              <span className="font-bold text-xs truncate text-white">{n.title}</span>
                              <span className="text-[9px] font-mono text-[#A8B3BA] shrink-0 ml-1">{n.time}</span>
                            </div>
                            <p className="text-[11px] text-[#A8B3BA] line-clamp-2 mt-0.5">
                              {n.desc}
                            </p>
                          </div>
                        </button>
                      ))}
                    </div>

                    <div className="pt-2 mt-2 border-t border-[#1677A8]/20 flex items-center justify-between">
                      <button
                        onClick={() => {
                          setCurrentTab('alerts');
                          setIsNotificationOpen(false);
                        }}
                        className="w-full py-1.5 rounded-lg bg-[#050E16] hover:bg-[#1677A8]/30 border border-[#1677A8]/30 text-center text-xs font-mono text-[#38BDF8] hover:text-white transition-colors cursor-pointer"
                      >
                        View Full Alert &amp; Exception Center →
                      </button>
                    </div>
                  </div>
                )}
              </div>

              {/* Request Demo Button */}
              <button
                id="navbar-request-demo-btn"
                onClick={() => {
                  if (onRequestDemo) onRequestDemo();
                  else setCurrentTab('demo');
                }}
                className="flex items-center gap-1.5 px-3.5 py-2 rounded-lg bg-[#54D68C] hover:bg-[#48be7c] text-black text-xs font-bold font-heading transition-all shadow-md active:scale-95 cursor-pointer"
              >
                <Sparkles className="w-3.5 h-3.5" />
                <span>Request Demo</span>
              </button>

              {/* Port Master Console Trigger */}
              <button
                id="open-live-console-btn"
                onClick={onOpenConsole}
                className="relative group flex items-center gap-2 px-3.5 py-2 rounded-lg bg-[#0D202D] hover:bg-[#1677A8]/30 border border-[#1677A8]/60 text-white text-xs font-medium transition-all shadow-md active:scale-95 cursor-pointer"
              >
                <Terminal className="w-4 h-4 text-[#54D68C] group-hover:animate-pulse" />
                <span className="hidden sm:inline">Console</span>
                <span className="flex h-1.5 w-1.5 rounded-full bg-[#54D68C]" />
              </button>

              {/* Mobile Menu Button */}
              <button
                onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
                className="xl:hidden p-2 rounded-lg bg-[#0D202D] border border-[#1677A8]/30 text-[#A8B3BA] hover:text-white cursor-pointer"
                title="Toggle Mobile Menu"
              >
                {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
              </button>

            </div>

          </div>
        </div>

        {/* ─────────────────────────────────────────────────────────────
            MOBILE ACCORDION DRAWER MENU
        ───────────────────────────────────────────────────────────── */}
        {mobileMenuOpen && (
          <div className="xl:hidden bg-[#07141F] border-b border-[#1677A8]/40 px-4 py-4 space-y-4 animate-in slide-in-from-top-4 duration-200">
            
            {/* Quick Mobile Search */}
            <button
              onClick={() => {
                setMobileMenuOpen(false);
                setIsSearchModalOpen(true);
              }}
              className="w-full flex items-center justify-between p-2.5 rounded-xl bg-[#050E16] border border-[#1677A8]/30 text-xs text-[#A8B3BA]"
            >
              <div className="flex items-center gap-2">
                <Search className="w-4 h-4 text-[#38BDF8]" />
                <span>Search all modules &amp; vessels...</span>
              </div>
              <kbd className="px-1.5 py-0.5 rounded bg-[#0D202D] border border-[#1677A8]/30 text-[10px] font-mono">
                ⌘K
              </kbd>
            </button>

            {/* Accordion Categories */}
            <div className="space-y-2">
              {navGroups.map((group) => {
                const isExpanded = mobileExpandedGroup === group.id;
                return (
                  <div key={group.id} className="rounded-xl border border-[#1677A8]/20 bg-[#050E16] overflow-hidden">
                    <button
                      onClick={() => setMobileExpandedGroup(isExpanded ? null : group.id)}
                      className="w-full flex items-center justify-between px-3 py-2.5 text-xs font-bold text-white uppercase tracking-wider font-heading"
                    >
                      <div className="flex items-center gap-2">
                        <span>{group.label}</span>
                        {group.badge && (
                          <span className="text-[9px] font-mono px-1.5 py-0.2 rounded bg-[#07141F] text-[#54D68C]">
                            {group.badge}
                          </span>
                        )}
                      </div>
                      <ChevronDown className={`w-4 h-4 text-[#A8B3BA] transition-transform ${isExpanded ? 'rotate-180 text-white' : ''}`} />
                    </button>

                    {isExpanded && (
                      <div className="p-2 space-y-1 border-t border-[#1677A8]/20">
                        {group.items.map((item) => {
                          const Icon = item.icon;
                          const isActive = currentTab === item.id;
                          return (
                            <button
                              key={item.id}
                              onClick={() => {
                                setCurrentTab(item.id);
                                setMobileMenuOpen(false);
                              }}
                              className={`w-full flex items-center justify-between p-2 rounded-lg text-xs transition-colors cursor-pointer ${
                                isActive ? 'bg-[#1677A8] text-white font-bold' : 'text-[#A8B3BA] hover:bg-[#0D202D]'
                              }`}
                            >
                              <div className="flex items-center gap-2">
                                <Icon className={`w-4 h-4 ${isActive ? 'text-[#54D68C]' : 'text-[#38BDF8]'}`} />
                                <span>{item.title}</span>
                              </div>
                              {item.badge && (
                                <span className="text-[9px] font-mono px-1.5 py-0.2 rounded bg-[#07141F] text-[#54D68C]">
                                  {item.badge}
                                </span>
                              )}
                            </button>
                          );
                        })}
                      </div>
                    )}
                  </div>
                );
              })}
            </div>

            {/* Quick Mobile Action Links */}
            <div className="grid grid-cols-2 gap-2 pt-2 border-t border-[#1677A8]/20">
              <button
                onClick={() => {
                  if (onRequestDemo) onRequestDemo();
                  else setCurrentTab('demo');
                  setMobileMenuOpen(false);
                }}
                className="py-2.5 rounded-xl bg-[#54D68C] text-black font-bold text-xs text-center cursor-pointer"
              >
                Request Demo
              </button>
              <button
                onClick={() => {
                  onOpenConsole();
                  setMobileMenuOpen(false);
                }}
                className="py-2.5 rounded-xl bg-[#0D202D] border border-[#1677A8]/40 text-white font-bold text-xs text-center"
              >
                Port Master Console
              </button>
            </div>

          </div>
        )}

      </header>

      {/* Global Command Palette Search Modal */}
      <CommandPaletteModal
        isOpen={isSearchModalOpen}
        onClose={() => setIsSearchModalOpen(false)}
        setCurrentTab={setCurrentTab}
        onOpenConsole={onOpenConsole}
        selectedPort={selectedPort}
        vessels={vessels && vessels.length > 0 ? vessels : INITIAL_VESSELS}
        onSelectVessel={(vessel) => {
          if (onSelectVessel) onSelectVessel(vessel);
          else setCurrentTab('vessels');
        }}
        onSelectPort={(port) => setSelectedPort(port)}
        onSelectContainer={(containerId) => {
          if (onSelectContainer) onSelectContainer(containerId);
          else setCurrentTab('cargo');
        }}
      />
    </>
  );
};
