import React, { useState, useMemo } from 'react';
import { 
  Bell, 
  ShieldAlert, 
  AlertTriangle, 
  Info, 
  CheckCircle2, 
  Filter, 
  Radio, 
  Send, 
  X, 
  Check,
  Flame,
  Wind,
  Layers,
  Ship,
  Wrench,
  Clock,
  MapPin,
  Boxes,
  ArrowRight,
  Sparkles,
  RefreshCw,
  Download,
  Search,
  CheckCheck,
  Activity,
  SlidersHorizontal,
  ChevronRight,
  Play,
  RotateCcw,
  History,
  FileSpreadsheet,
  AlertCircle,
  ExternalLink,
  ShieldCheck,
  Gauge
} from 'lucide-react';
import { OperationalAlert } from '../types';

interface AlertsCenterProps {
  alerts: OperationalAlert[];
  onAcknowledgeAlert: (id: string) => void;
  onResolveAlert?: (id: string, resolutionNote?: string) => void;
  onAddAlert: (newAlert: OperationalAlert) => void;
}

type FilterTab = 'All' | 'Critical' | 'Warnings' | 'Resolved' | 'Information';

export const AlertsCenter: React.FC<AlertsCenterProps> = ({
  alerts,
  onAcknowledgeAlert,
  onResolveAlert,
  onAddAlert,
}) => {
  // ─── Filter State ───────────────────────────────────────────
  // Requested filtering: All, Critical, Warnings, Resolved (with Information supported)
  const [activeFilter, setActiveFilter] = useState<FilterTab>('All');
  const [searchQuery, setSearchQuery] = useState<string>('');
  const [selectedLocation, setSelectedLocation] = useState<string>('All');
  const [selectedAssetType, setSelectedAssetType] = useState<string>('All');

  // Broadcast & Action Modals
  const [isBroadcastModalOpen, setIsBroadcastModalOpen] = useState(false);
  const [broadcastTitle, setBroadcastTitle] = useState('');
  const [broadcastDesc, setBroadcastDesc] = useState('');
  const [broadcastLocation, setBroadcastLocation] = useState('Maasvlakte II - Quay 1');
  const [broadcastAsset, setBroadcastAsset] = useState('General Port Sector');
  const [broadcastAction, setBroadcastAction] = useState('Standby on VHF Ch 12 & monitor VTS broadcast');
  const [broadcastSeverity, setBroadcastSeverity] = useState<'Critical' | 'Warning' | 'Information'>('Warning');

  // Operational Action Execution Dialog
  const [activeActionAlert, setActiveActionAlert] = useState<OperationalAlert | null>(null);
  const [actionNotes, setActionNotes] = useState('');

  // Audit Log / Detail Modal
  const [selectedAuditAlert, setSelectedAuditAlert] = useState<OperationalAlert | null>(null);

  // Toast Notification
  const [toastMessage, setToastMessage] = useState<string | null>(null);

  const showToast = (msg: string) => {
    setToastMessage(msg);
    setTimeout(() => setToastMessage(null), 3500);
  };

  // ─── Category Counts ────────────────────────────────────────
  const counts = useMemo(() => {
    const critical = alerts.filter(a => a.severity === 'Critical').length;
    const warnings = alerts.filter(a => a.severity === 'Warning').length;
    const information = alerts.filter(a => a.severity === 'Information').length;
    const resolved = alerts.filter(a => a.severity === 'Resolved').length;
    const unacknowledged = alerts.filter(a => !a.acknowledged).length;

    return {
      all: alerts.length,
      critical,
      warnings,
      information,
      resolved,
      unacknowledged
    };
  }, [alerts]);

  // ─── Unique Locations & Assets for Quick Filtering ───────────
  const uniqueLocations = useMemo(() => {
    const locs = Array.from(new Set(alerts.map(a => a.location).filter(Boolean)));
    return ['All', ...locs];
  }, [alerts]);

  // ─── Filtered Alerts ────────────────────────────────────────
  const filteredAlerts = useMemo(() => {
    return alerts.filter((alert) => {
      // Primary Tab Filter: All, Critical, Warnings, Resolved, Information
      if (activeFilter === 'Critical' && alert.severity !== 'Critical') return false;
      if (activeFilter === 'Warnings' && alert.severity !== 'Warning') return false;
      if (activeFilter === 'Resolved' && alert.severity !== 'Resolved') return false;
      if (activeFilter === 'Information' && alert.severity !== 'Information') return false;

      // Location filter
      if (selectedLocation !== 'All' && alert.location !== selectedLocation) return false;

      // Search Query (ID, Title, Asset, Location, Description, Action)
      if (searchQuery.trim()) {
        const query = searchQuery.toLowerCase();
        const matches = 
          alert.id.toLowerCase().includes(query) ||
          alert.title.toLowerCase().includes(query) ||
          alert.asset.toLowerCase().includes(query) ||
          alert.location.toLowerCase().includes(query) ||
          alert.description.toLowerCase().includes(query) ||
          alert.action.toLowerCase().includes(query);
        if (!matches) return false;
      }

      return true;
    });
  }, [alerts, activeFilter, selectedLocation, searchQuery]);

  // ─── Handlers ───────────────────────────────────────────────
  const handleCreateBroadcast = (e: React.FormEvent) => {
    e.preventDefault();
    if (!broadcastTitle.trim() || !broadcastDesc.trim()) return;

    const now = new Date();
    const timeStr = `${now.getUTCHours().toString().padStart(2, '0')}:${now.getUTCMinutes().toString().padStart(2, '0')} UTC`;

    const newAlert: OperationalAlert = {
      id: `ALT-${Math.floor(9100 + Math.random() * 899)}`,
      timestamp: 'Just now',
      time: timeStr,
      location: broadcastLocation,
      asset: broadcastAsset,
      title: broadcastTitle,
      description: broadcastDesc,
      severity: broadcastSeverity,
      source: 'VTS Harbor Master Console Broadcast',
      action: broadcastAction || 'All units acknowledge on VHF Ch 12',
      actionRequired: broadcastAction || 'All units acknowledge on VHF Ch 12',
      acknowledged: false,
      auditLog: [
        { time: timeStr, actor: 'Operations Console', event: 'Manual broadcast notice transmitted' }
      ]
    };

    onAddAlert(newAlert);
    setBroadcastTitle('');
    setBroadcastDesc('');
    setIsBroadcastModalOpen(false);
    showToast(`Notice #${newAlert.id} broadcasted across port channels.`);
  };

  const handleExecuteAction = () => {
    if (!activeActionAlert) return;
    
    if (onResolveAlert) {
      onResolveAlert(
        activeActionAlert.id,
        actionNotes.trim() ? `Action executed: ${actionNotes}` : `Action executed: ${activeActionAlert.action}`
      );
    } else {
      onAcknowledgeAlert(activeActionAlert.id);
    }

    showToast(`Action dispatched for ${activeActionAlert.asset}: ${activeActionAlert.action}`);
    setActiveActionAlert(null);
    setActionNotes('');
  };

  const handleBatchAcknowledge = () => {
    alerts.forEach(a => {
      if (!a.acknowledged) onAcknowledgeAlert(a.id);
    });
    showToast('All active alerts marked as acknowledged.');
  };

  const handleExportCSV = () => {
    const headers = ['Alert ID,Time,Severity,Asset,Location,Title,Description,Action,Status\n'];
    const rows = filteredAlerts.map(a => 
      `"${a.id}","${a.time || a.timestamp}","${a.severity}","${a.asset}","${a.location}","${a.title}","${a.description}","${a.action}","${a.acknowledged ? 'Acknowledged' : 'Pending'}"`
    );
    const csvContent = 'data:text/csv;charset=utf-8,' + headers.concat(rows).join('\n');
    const encodedUri = encodeURI(csvContent);
    const link = document.createElement('a');
    link.setAttribute('href', encodedUri);
    link.setAttribute('download', `PORTFLOW_Operational_Alerts_${activeFilter.toUpperCase()}_2026.csv`);
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    showToast('Operational Alerts log exported to CSV.');
  };

  return (
    <div className="space-y-6 text-[#F4F6F3] font-sans antialiased" id="operational-alerts-dashboard">
      
      {/* ─────────────────────────────────────────────────────────────
          PAGE TITLE & HEADER
          PAGE TITLE: Operational Alerts
      ───────────────────────────────────────────────────────────── */}
      <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4 border-b border-[#1677A8]/30 pb-5">
        <div className="space-y-1">
          <div className="flex items-center gap-3 flex-wrap">
            <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-[#1677A8] to-[#EF4444] flex items-center justify-center p-2 shadow-lg shadow-rose-950/30">
              <Bell className="w-5 h-5 text-white" />
            </div>
            
            <h1 className="text-2xl sm:text-3xl font-black font-heading tracking-tight text-white uppercase">
              Operational Alerts
            </h1>

            {counts.critical > 0 ? (
              <span className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full text-xs font-mono font-bold bg-rose-500/15 text-rose-400 border border-rose-500/30">
                <span className="w-2 h-2 rounded-full bg-rose-500 animate-ping" />
                {counts.critical} CRITICAL INCIDENTS ACTIVE
              </span>
            ) : (
              <span className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full text-xs font-mono font-bold bg-[#54D68C]/15 text-[#54D68C] border border-[#54D68C]/30">
                <span className="w-2 h-2 rounded-full bg-[#54D68C]" />
                PORT OPERATIONS NORMAL
              </span>
            )}
          </div>

          <p className="text-xs sm:text-sm text-[#A8B3BA] font-mono">
            Direct operational event stream: vessel traffic delays, meteorological alerts, customs holds, and terminal saturation triggers.
          </p>
        </div>

        {/* Action Controls */}
        <div className="flex items-center gap-2.5 shrink-0 flex-wrap">
          {counts.unacknowledged > 0 && (
            <button
              onClick={handleBatchAcknowledge}
              className="px-3 py-1.5 rounded-lg bg-[#07141F] hover:bg-[#1677A8]/30 border border-[#1677A8]/40 text-xs font-mono text-[#A8B3BA] hover:text-white flex items-center gap-1.5 transition-colors cursor-pointer"
              title="Acknowledge all pending alerts"
            >
              <CheckCheck className="w-3.5 h-3.5 text-[#54D68C]" />
              <span>Acknowledge All ({counts.unacknowledged})</span>
            </button>
          )}

          <button
            onClick={handleExportCSV}
            className="px-3 py-1.5 rounded-lg bg-[#07141F] hover:bg-[#1677A8]/30 border border-[#1677A8]/40 text-xs font-mono text-[#A8B3BA] hover:text-white flex items-center gap-1.5 transition-colors cursor-pointer"
          >
            <Download className="w-3.5 h-3.5 text-[#38BDF8]" />
            <span>Export Log</span>
          </button>

          <button
            id="broadcast-maritime-alert-btn"
            onClick={() => setIsBroadcastModalOpen(true)}
            className="px-3.5 py-1.5 rounded-lg bg-[#1677A8] hover:bg-[#1677A8]/80 text-white font-mono font-bold text-xs flex items-center gap-1.5 transition-all shadow-md shadow-[#1677A8]/30 cursor-pointer active:scale-95"
          >
            <Radio className="w-3.5 h-3.5 text-[#54D68C]" />
            <span>Broadcast Notice</span>
          </button>
        </div>
      </div>

      {/* Toast Feedback */}
      {toastMessage && (
        <div className="p-3 rounded-xl bg-[#07141F] border border-[#54D68C] text-white text-xs font-mono flex items-center justify-between shadow-2xl animate-in fade-in slide-in-from-top-2">
          <div className="flex items-center gap-2">
            <CheckCircle2 className="w-4 h-4 text-[#54D68C]" />
            <span className="text-[#54D68C] font-bold">{toastMessage}</span>
          </div>
          <button onClick={() => setToastMessage(null)} className="text-[#A8B3BA] hover:text-white">
            <X className="w-4 h-4" />
          </button>
        </div>
      )}

      {/* ─────────────────────────────────────────────────────────────
          CATEGORY SUMMARY METRICS
          Categories: Critical, Warning, Information, Resolved
      ───────────────────────────────────────────────────────────── */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
        
        {/* Critical Summary */}
        <button
          onClick={() => setActiveFilter('Critical')}
          className={`p-3.5 rounded-xl border transition-all text-left group cursor-pointer ${
            activeFilter === 'Critical'
              ? 'bg-rose-950/40 border-rose-500 ring-1 ring-rose-500'
              : 'bg-[#07141F] border-[#1677A8]/30 hover:border-rose-500/50'
          }`}
        >
          <div className="flex items-center justify-between text-xs font-mono mb-1">
            <span className="text-slate-300 font-bold uppercase text-[11px]">Critical</span>
            <div className="w-6 h-6 rounded-md bg-rose-500/10 border border-rose-500/30 flex items-center justify-center text-rose-400">
              <ShieldAlert className="w-3.5 h-3.5" />
            </div>
          </div>
          <div className="text-2xl font-black font-mono text-white tracking-tight flex items-baseline gap-1.5">
            <span>{counts.critical}</span>
            <span className="text-[10px] font-mono text-rose-400 font-normal">Immediate Action</span>
          </div>
          <div className="text-[10px] text-[#A8B3BA] font-mono mt-1">
            Hazardous, severe capacity or quarantine
          </div>
        </button>

        {/* Warning Summary */}
        <button
          onClick={() => setActiveFilter('Warnings')}
          className={`p-3.5 rounded-xl border transition-all text-left group cursor-pointer ${
            activeFilter === 'Warnings'
              ? 'bg-amber-950/40 border-amber-500 ring-1 ring-amber-500'
              : 'bg-[#07141F] border-[#1677A8]/30 hover:border-amber-500/50'
          }`}
        >
          <div className="flex items-center justify-between text-xs font-mono mb-1">
            <span className="text-slate-300 font-bold uppercase text-[11px]">Warning</span>
            <div className="w-6 h-6 rounded-md bg-amber-500/10 border border-amber-500/30 flex items-center justify-center text-amber-300">
              <AlertTriangle className="w-3.5 h-3.5" />
            </div>
          </div>
          <div className="text-2xl font-black font-mono text-white tracking-tight flex items-baseline gap-1.5">
            <span>{counts.warnings}</span>
            <span className="text-[10px] font-mono text-amber-300 font-normal">Advisory Risk</span>
          </div>
          <div className="text-[10px] text-[#A8B3BA] font-mono mt-1">
            Delays, wind shear &amp; berth window slip
          </div>
        </button>

        {/* Information Summary */}
        <button
          onClick={() => setActiveFilter('Information')}
          className={`p-3.5 rounded-xl border transition-all text-left group cursor-pointer ${
            activeFilter === 'Information'
              ? 'bg-[#1677A8]/20 border-[#1677A8] ring-1 ring-[#1677A8]'
              : 'bg-[#07141F] border-[#1677A8]/30 hover:border-[#1677A8]/60'
          }`}
        >
          <div className="flex items-center justify-between text-xs font-mono mb-1">
            <span className="text-slate-300 font-bold uppercase text-[11px]">Information</span>
            <div className="w-6 h-6 rounded-md bg-[#1677A8]/10 border border-[#1677A8]/30 flex items-center justify-center text-[#38BDF8]">
              <Info className="w-3.5 h-3.5" />
            </div>
          </div>
          <div className="text-2xl font-black font-mono text-white tracking-tight flex items-baseline gap-1.5">
            <span>{counts.information}</span>
            <span className="text-[10px] font-mono text-[#38BDF8] font-normal">Telemetry &amp; Sync</span>
          </div>
          <div className="text-[10px] text-[#A8B3BA] font-mono mt-1">
            Pilot rendezvous, gate OCR &amp; milestones
          </div>
        </button>

        {/* Resolved Summary */}
        <button
          onClick={() => setActiveFilter('Resolved')}
          className={`p-3.5 rounded-xl border transition-all text-left group cursor-pointer ${
            activeFilter === 'Resolved'
              ? 'bg-emerald-950/40 border-[#54D68C] ring-1 ring-[#54D68C]'
              : 'bg-[#07141F] border-[#1677A8]/30 hover:border-[#54D68C]/50'
          }`}
        >
          <div className="flex items-center justify-between text-xs font-mono mb-1">
            <span className="text-slate-300 font-bold uppercase text-[11px]">Resolved</span>
            <div className="w-6 h-6 rounded-md bg-[#54D68C]/10 border border-[#54D68C]/30 flex items-center justify-center text-[#54D68C]">
              <CheckCircle2 className="w-3.5 h-3.5" />
            </div>
          </div>
          <div className="text-2xl font-black font-mono text-white tracking-tight flex items-baseline gap-1.5">
            <span>{counts.resolved}</span>
            <span className="text-[10px] font-mono text-[#54D68C] font-normal">Closed Shift</span>
          </div>
          <div className="text-[10px] text-[#A8B3BA] font-mono mt-1">
            Docking verified &amp; power reconnected
          </div>
        </button>

      </div>

      {/* ─────────────────────────────────────────────────────────────
          FILTERING & SEARCH TOOLBAR
          Requested Filtering: All, Critical, Warnings, Resolved
      ───────────────────────────────────────────────────────────── */}
      <div className="p-3.5 rounded-2xl bg-[#07141F] border border-[#1677A8]/40 shadow-xl space-y-3">
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-3">
          
          {/* Primary Filter Tabs: All, Critical, Warnings, Resolved */}
          <div className="flex items-center gap-1.5 overflow-x-auto pb-1 lg:pb-0 scrollbar-none">
            <button
              onClick={() => setActiveFilter('All')}
              className={`px-3.5 py-1.5 rounded-xl text-xs font-mono font-bold flex items-center gap-1.5 transition-all cursor-pointer shrink-0 ${
                activeFilter === 'All'
                  ? 'bg-[#1677A8] text-white shadow-md'
                  : 'bg-[#050E16] text-[#A8B3BA] hover:text-white border border-[#1677A8]/30'
              }`}
            >
              <span>All</span>
              <span className="px-1.5 py-0.2 text-[10px] rounded-full bg-black/40 text-slate-200">
                {counts.all}
              </span>
            </button>

            <button
              onClick={() => setActiveFilter('Critical')}
              className={`px-3.5 py-1.5 rounded-xl text-xs font-mono font-bold flex items-center gap-1.5 transition-all cursor-pointer shrink-0 ${
                activeFilter === 'Critical'
                  ? 'bg-rose-500 text-white shadow-md'
                  : 'bg-[#050E16] text-[#A8B3BA] hover:text-rose-300 border border-[#1677A8]/30'
              }`}
            >
              <span className="w-2 h-2 rounded-full bg-rose-500" />
              <span>Critical</span>
              <span className="px-1.5 py-0.2 text-[10px] rounded-full bg-black/40 text-rose-300">
                {counts.critical}
              </span>
            </button>

            <button
              onClick={() => setActiveFilter('Warnings')}
              className={`px-3.5 py-1.5 rounded-xl text-xs font-mono font-bold flex items-center gap-1.5 transition-all cursor-pointer shrink-0 ${
                activeFilter === 'Warnings'
                  ? 'bg-amber-500 text-[#07141F] shadow-md'
                  : 'bg-[#050E16] text-[#A8B3BA] hover:text-amber-300 border border-[#1677A8]/30'
              }`}
            >
              <span className="w-2 h-2 rounded-full bg-amber-400" />
              <span>Warnings</span>
              <span className="px-1.5 py-0.2 text-[10px] rounded-full bg-black/40 text-amber-300">
                {counts.warnings}
              </span>
            </button>

            <button
              onClick={() => setActiveFilter('Information')}
              className={`px-3.5 py-1.5 rounded-xl text-xs font-mono font-bold flex items-center gap-1.5 transition-all cursor-pointer shrink-0 ${
                activeFilter === 'Information'
                  ? 'bg-[#38BDF8] text-[#07141F] shadow-md'
                  : 'bg-[#050E16] text-[#A8B3BA] hover:text-[#38BDF8] border border-[#1677A8]/30'
              }`}
            >
              <Info className="w-3 h-3 text-[#38BDF8]" />
              <span>Information</span>
              <span className="px-1.5 py-0.2 text-[10px] rounded-full bg-black/40 text-sky-300">
                {counts.information}
              </span>
            </button>

            <button
              onClick={() => setActiveFilter('Resolved')}
              className={`px-3.5 py-1.5 rounded-xl text-xs font-mono font-bold flex items-center gap-1.5 transition-all cursor-pointer shrink-0 ${
                activeFilter === 'Resolved'
                  ? 'bg-[#54D68C] text-[#07141F] shadow-md'
                  : 'bg-[#050E16] text-[#A8B3BA] hover:text-[#54D68C] border border-[#1677A8]/30'
              }`}
            >
              <Check className="w-3 h-3 text-[#54D68C]" />
              <span>Resolved</span>
              <span className="px-1.5 py-0.2 text-[10px] rounded-full bg-black/40 text-emerald-300">
                {counts.resolved}
              </span>
            </button>
          </div>

          {/* Search & Location Filter */}
          <div className="flex items-center gap-2 flex-1 lg:max-w-md">
            {/* Search Input */}
            <div className="relative flex-1">
              <Search className="w-3.5 h-3.5 text-[#A8B3BA] absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none" />
              <input
                type="text"
                placeholder="Search by Asset, Location, or Keyword..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full pl-8 pr-7 py-1.5 bg-[#050E16] border border-[#1677A8]/40 focus:border-[#54D68C] rounded-xl text-xs text-white placeholder-[#A8B3BA]/60 font-mono outline-none"
              />
              {searchQuery && (
                <button
                  onClick={() => setSearchQuery('')}
                  className="absolute right-2.5 top-1/2 -translate-y-1/2 text-[#A8B3BA] hover:text-white"
                >
                  <X className="w-3 h-3" />
                </button>
              )}
            </div>

            {/* Location Selector */}
            <div className="hidden sm:block">
              <select
                value={selectedLocation}
                onChange={(e) => setSelectedLocation(e.target.value)}
                className="bg-[#050E16] border border-[#1677A8]/40 focus:border-[#54D68C] rounded-xl px-2.5 py-1.5 text-xs text-slate-300 font-mono outline-none cursor-pointer"
              >
                <option value="All">All Locations</option>
                {uniqueLocations.filter(l => l !== 'All').map(loc => (
                  <option key={loc} value={loc}>{loc}</option>
                ))}
              </select>
            </div>
          </div>

        </div>
      </div>

      {/* ─────────────────────────────────────────────────────────────
          OPERATIONAL ALERTS LIST
          Each alert contains: Time, Location, Asset, Description, Severity, Action
      ───────────────────────────────────────────────────────────── */}
      <div className="space-y-3">
        {filteredAlerts.length > 0 ? (
          filteredAlerts.map((alert) => {
            const isCritical = alert.severity === 'Critical';
            const isWarning = alert.severity === 'Warning';
            const isResolved = alert.severity === 'Resolved';
            const isInformation = alert.severity === 'Information';

            return (
              <div
                key={alert.id}
                className={`p-4 sm:p-5 rounded-2xl border transition-all ${
                  isResolved
                    ? 'bg-[#07141F]/80 border-[#1677A8]/20 hover:border-[#54D68C]/40 opacity-90'
                    : isCritical
                    ? 'bg-gradient-to-r from-rose-950/20 via-[#07141F] to-[#07141F] border-rose-500/60 shadow-lg shadow-rose-950/20'
                    : isWarning
                    ? 'bg-gradient-to-r from-amber-950/20 via-[#07141F] to-[#07141F] border-amber-500/50 shadow-md'
                    : 'bg-[#07141F] border-[#1677A8]/40 hover:border-[#1677A8]/70'
                }`}
              >
                <div className="flex flex-col lg:flex-row lg:items-start justify-between gap-4">
                  
                  {/* Left Column: Severity Badge, Title, Mandatory Fields (Time, Location, Asset, Description) */}
                  <div className="space-y-3 flex-1">
                    
                    {/* Top Row: Severity Tag, Time, Alert ID, Category */}
                    <div className="flex flex-wrap items-center gap-2">
                      
                      {/* Severity Badge (Signal Red, Amber, Green only where necessary) */}
                      <span
                        className={`inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full text-xs font-mono font-bold uppercase ${
                          isCritical
                            ? 'bg-rose-500/20 text-rose-300 border border-rose-500/40'
                            : isWarning
                            ? 'bg-amber-500/20 text-amber-300 border border-amber-500/40'
                            : isResolved
                            ? 'bg-[#54D68C]/20 text-[#54D68C] border border-[#54D68C]/40'
                            : 'bg-[#1677A8]/20 text-[#38BDF8] border border-[#1677A8]/40'
                        }`}
                      >
                        {isCritical && <span className="w-1.5 h-1.5 rounded-full bg-rose-500 animate-ping" />}
                        {isWarning && <span className="w-1.5 h-1.5 rounded-full bg-amber-400" />}
                        {isResolved && <Check className="w-3 h-3 text-[#54D68C]" />}
                        {isInformation && <Info className="w-3 h-3 text-[#38BDF8]" />}
                        <span>{alert.severity}</span>
                      </span>

                      {/* Time */}
                      <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded bg-[#050E16] border border-[#1677A8]/30 text-xs font-mono text-slate-300">
                        <Clock className="w-3 h-3 text-[#38BDF8]" />
                        <strong>Time:</strong> {alert.time || alert.timestamp}
                      </span>

                      {/* Alert ID */}
                      <span className="text-[11px] font-mono text-[#A8B3BA]">
                        {alert.id}
                      </span>

                      {/* Source */}
                      <span className="text-[11px] font-mono text-[#A8B3BA] hidden sm:inline">
                        • Source: {alert.source}
                      </span>
                    </div>

                    {/* Alert Title */}
                    <div className="space-y-1">
                      <h3 className="text-base sm:text-lg font-bold font-heading text-white tracking-tight flex items-center gap-2">
                        <span>{alert.title}</span>
                      </h3>
                      
                      {/* Description */}
                      <p className="text-xs sm:text-sm text-slate-300 leading-relaxed font-sans">
                        {alert.description}
                      </p>
                    </div>

                    {/* Operational Metadata Grid: Location & Asset */}
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 pt-1 font-mono text-xs">
                      
                      {/* Location */}
                      <div className="flex items-center gap-1.5 p-2 rounded-lg bg-[#050E16] border border-[#1677A8]/20 text-[#A8B3BA]">
                        <MapPin className="w-3.5 h-3.5 text-[#54D68C] shrink-0" />
                        <span className="text-slate-400">Location:</span>
                        <span className="text-white font-semibold truncate">{alert.location}</span>
                      </div>

                      {/* Asset */}
                      <div className="flex items-center gap-1.5 p-2 rounded-lg bg-[#050E16] border border-[#1677A8]/20 text-[#A8B3BA]">
                        <Ship className="w-3.5 h-3.5 text-[#38BDF8] shrink-0" />
                        <span className="text-slate-400">Asset:</span>
                        <span className="text-white font-semibold truncate">{alert.asset}</span>
                      </div>

                    </div>

                    {/* Action Block */}
                    <div className="p-3 rounded-xl bg-[#050E16] border border-[#1677A8]/30 space-y-1">
                      <div className="flex items-center justify-between text-[11px] font-mono text-[#54D68C] uppercase font-bold">
                        <span className="flex items-center gap-1.5">
                          <Play className="w-3 h-3 text-[#54D68C] fill-[#54D68C]" />
                          Operational Action Protocol
                        </span>
                        {alert.resolvedAt && (
                          <span className="text-[#A8B3BA] font-normal normal-case">
                            Resolved at {alert.resolvedAt} by {alert.resolvedBy}
                          </span>
                        )}
                      </div>
                      <p className="text-xs font-mono text-white">
                        {alert.action || alert.actionRequired}
                      </p>
                    </div>

                  </div>

                  {/* Right Column: Interactive Dispatch & Operational Actions */}
                  <div className="flex sm:flex-row lg:flex-col items-stretch lg:items-end justify-between lg:justify-start gap-2 shrink-0 pt-2 lg:pt-0 border-t lg:border-t-0 border-[#1677A8]/20">
                    
                    {/* Execute Action Button */}
                    {!isResolved ? (
                      <button
                        onClick={() => {
                          setActiveActionAlert(alert);
                          setActionNotes('');
                        }}
                        className={`px-4 py-2 rounded-xl text-xs font-mono font-bold flex items-center justify-center gap-1.5 transition-all shadow-md cursor-pointer ${
                          isCritical
                            ? 'bg-rose-600 hover:bg-rose-500 text-white shadow-rose-950/40'
                            : isWarning
                            ? 'bg-amber-500 hover:bg-amber-400 text-[#07141F] shadow-amber-950/30'
                            : 'bg-[#1677A8] hover:bg-[#1677A8]/80 text-white'
                        }`}
                      >
                        <Play className="w-3.5 h-3.5 fill-current" />
                        <span>Dispatch Action</span>
                      </button>
                    ) : (
                      <div className="px-3 py-1.5 rounded-lg bg-[#54D68C]/10 border border-[#54D68C]/30 text-xs font-mono text-[#54D68C] flex items-center gap-1">
                        <Check className="w-3.5 h-3.5" />
                        <span>Action Completed</span>
                      </div>
                    )}

                    {/* Acknowledge Button */}
                    {!alert.acknowledged ? (
                      <button
                        onClick={() => onAcknowledgeAlert(alert.id)}
                        className="px-3.5 py-1.5 rounded-xl bg-[#050E16] hover:bg-[#1677A8]/30 border border-[#1677A8]/40 text-xs font-mono text-slate-300 hover:text-white flex items-center justify-center gap-1 transition-colors cursor-pointer"
                      >
                        <Check className="w-3.5 h-3.5 text-[#54D68C]" />
                        <span>Acknowledge</span>
                      </button>
                    ) : (
                      <span className="text-[11px] font-mono text-[#A8B3BA] flex items-center gap-1 px-2 py-1">
                        <CheckCheck className="w-3.5 h-3.5 text-[#54D68C]" />
                        <span>Acknowledged</span>
                      </span>
                    )}

                    {/* Audit History Log Button */}
                    {alert.auditLog && alert.auditLog.length > 0 && (
                      <button
                        onClick={() => setSelectedAuditAlert(alert)}
                        className="text-[11px] font-mono text-[#38BDF8] hover:underline flex items-center gap-1 cursor-pointer pt-1"
                      >
                        <History className="w-3 h-3" />
                        <span>Audit Log ({alert.auditLog.length})</span>
                      </button>
                    )}

                  </div>

                </div>
              </div>
            );
          })
        ) : (
          /* Empty State */
          <div className="p-12 text-center bg-[#07141F] rounded-2xl border border-[#1677A8]/30 space-y-3">
            <div className="w-12 h-12 rounded-full bg-[#54D68C]/10 border border-[#54D68C]/30 flex items-center justify-center mx-auto text-[#54D68C]">
              <CheckCircle2 className="w-6 h-6" />
            </div>
            <h4 className="text-base font-bold font-heading text-white">No Alerts in Selected Scope</h4>
            <p className="text-xs text-[#A8B3BA] max-w-md mx-auto font-mono">
              All port operational telemetry for {activeFilter === 'All' ? 'the entire complex' : activeFilter} is currently operating within strict safety tolerances.
            </p>
            <button
              onClick={() => {
                setActiveFilter('All');
                setSearchQuery('');
                setSelectedLocation('All');
              }}
              className="px-3.5 py-1.5 rounded-lg bg-[#1677A8] text-white text-xs font-mono hover:bg-[#1677A8]/80 transition-colors"
            >
              Reset Filters
            </button>
          </div>
        )}
      </div>

      {/* ─────────────────────────────────────────────────────────────
          ACTION DISPATCH MODAL
      ───────────────────────────────────────────────────────────── */}
      {activeActionAlert && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-sm animate-in fade-in">
          <div className="w-full max-w-lg bg-[#07141F] border border-[#1677A8]/60 rounded-2xl shadow-2xl p-6 space-y-5">
            
            <div className="flex items-center justify-between border-b border-[#1677A8]/30 pb-3">
              <div className="flex items-center gap-2">
                <div className={`w-3 h-3 rounded-full ${activeActionAlert.severity === 'Critical' ? 'bg-rose-500' : 'bg-amber-400'}`} />
                <h3 className="text-base font-bold font-heading text-white">
                  Dispatch Operational Action
                </h3>
              </div>
              <button
                onClick={() => setActiveActionAlert(null)}
                className="text-[#A8B3BA] hover:text-white"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Alert Summary */}
            <div className="p-3.5 rounded-xl bg-[#050E16] border border-[#1677A8]/30 space-y-2 text-xs font-mono">
              <div className="flex justify-between text-[#A8B3BA]">
                <span>Asset: <strong className="text-white">{activeActionAlert.asset}</strong></span>
                <span>Time: <strong className="text-white">{activeActionAlert.time || activeActionAlert.timestamp}</strong></span>
              </div>
              <div className="text-[#A8B3BA]">
                Location: <strong className="text-white">{activeActionAlert.location}</strong>
              </div>
              <div className="text-slate-300 font-sans pt-1 border-t border-[#1677A8]/20">
                {activeActionAlert.description}
              </div>
            </div>

            {/* Protocol Directive */}
            <div className="space-y-2">
              <label className="block text-xs font-mono uppercase text-[#54D68C] font-bold">
                Mandated Action Directive
              </label>
              <div className="p-3 rounded-xl bg-[#1677A8]/10 border border-[#1677A8]/40 text-xs font-mono text-white">
                {activeActionAlert.action}
              </div>
            </div>

            {/* Duty Officer Notes */}
            <div className="space-y-1">
              <label className="block text-xs font-mono text-[#A8B3BA]">
                Duty Officer Sign-off Notes / Work Order # (Optional)
              </label>
              <input
                type="text"
                placeholder="e.g. Work Order dispatched to Quay Pilot Team 2..."
                value={actionNotes}
                onChange={(e) => setActionNotes(e.target.value)}
                className="w-full px-3 py-2 bg-[#050E16] border border-[#1677A8]/40 focus:border-[#54D68C] rounded-xl text-xs text-white outline-none font-mono"
              />
            </div>

            <div className="flex justify-end gap-2.5 pt-3 border-t border-[#1677A8]/30 font-mono text-xs">
              <button
                type="button"
                onClick={() => setActiveActionAlert(null)}
                className="px-4 py-2 rounded-xl bg-[#050E16] border border-[#1677A8]/30 text-[#A8B3BA] hover:text-white"
              >
                Cancel
              </button>
              <button
                type="button"
                onClick={handleExecuteAction}
                className="px-4 py-2 rounded-xl bg-[#54D68C] hover:bg-[#43c479] text-[#07141F] font-bold flex items-center gap-1.5 shadow-md shadow-[#54D68C]/20"
              >
                <Check className="w-4 h-4" />
                <span>Confirm &amp; Execute Action</span>
              </button>
            </div>

          </div>
        </div>
      )}

      {/* ─────────────────────────────────────────────────────────────
          AUDIT LOG MODAL
      ───────────────────────────────────────────────────────────── */}
      {selectedAuditAlert && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-sm animate-in fade-in">
          <div className="w-full max-w-lg bg-[#07141F] border border-[#1677A8]/60 rounded-2xl shadow-2xl p-6 space-y-4">
            
            <div className="flex items-center justify-between border-b border-[#1677A8]/30 pb-3">
              <div className="flex items-center gap-2">
                <History className="w-4 h-4 text-[#38BDF8]" />
                <h3 className="text-base font-bold font-heading text-white">
                  Incident Audit Trail ({selectedAuditAlert.id})
                </h3>
              </div>
              <button
                onClick={() => setSelectedAuditAlert(null)}
                className="text-[#A8B3BA] hover:text-white"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="space-y-1 text-xs font-mono text-[#A8B3BA]">
              <div>Asset: <strong className="text-white">{selectedAuditAlert.asset}</strong></div>
              <div>Title: <strong className="text-white">{selectedAuditAlert.title}</strong></div>
            </div>

            {/* Audit Trail Timeline */}
            <div className="space-y-3 pt-2">
              {selectedAuditAlert.auditLog?.map((log, idx) => (
                <div key={idx} className="flex items-start gap-3 text-xs font-mono">
                  <div className="w-2 h-2 rounded-full bg-[#38BDF8] mt-1.5 shrink-0" />
                  <div className="p-2.5 rounded-lg bg-[#050E16] border border-[#1677A8]/20 flex-1 space-y-0.5">
                    <div className="flex justify-between text-[11px] text-[#A8B3BA]">
                      <span className="text-[#38BDF8] font-bold">{log.actor}</span>
                      <span>{log.time}</span>
                    </div>
                    <p className="text-white text-xs">{log.event}</p>
                  </div>
                </div>
              ))}
            </div>

            <div className="pt-3 border-t border-[#1677A8]/30 flex justify-end">
              <button
                onClick={() => setSelectedAuditAlert(null)}
                className="px-4 py-1.5 rounded-lg bg-[#1677A8] text-white text-xs font-mono font-bold"
              >
                Close Audit View
              </button>
            </div>

          </div>
        </div>
      )}

      {/* ─────────────────────────────────────────────────────────────
          BROADCAST OPERATIONAL NOTICE MODAL
      ───────────────────────────────────────────────────────────── */}
      {isBroadcastModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-sm animate-in fade-in">
          <div className="w-full max-w-lg bg-[#07141F] border border-[#1677A8]/60 rounded-2xl shadow-2xl p-6 space-y-4">
            
            <div className="flex items-center justify-between border-b border-[#1677A8]/30 pb-3">
              <div className="flex items-center gap-2">
                <Radio className="w-5 h-5 text-[#54D68C]" />
                <h3 className="font-heading font-bold text-white text-base">Broadcast Operational Notice</h3>
              </div>
              <button
                onClick={() => setIsBroadcastModalOpen(false)}
                className="text-[#A8B3BA] hover:text-white"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <form onSubmit={handleCreateBroadcast} className="space-y-3 text-xs">
              <div>
                <label className="block font-mono text-[#A8B3BA] mb-1">ALERT TITLE / NOTICE</label>
                <input
                  type="text"
                  placeholder="e.g. Vessel arrival delayed / Weather disruption..."
                  value={broadcastTitle}
                  onChange={(e) => setBroadcastTitle(e.target.value)}
                  className="w-full px-3 py-2 bg-[#050E16] border border-[#1677A8]/40 rounded-xl text-white placeholder-[#A8B3BA] focus:outline-none focus:border-[#54D68C] font-mono"
                  required
                />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block font-mono text-[#A8B3BA] mb-1">SEVERITY</label>
                  <select
                    value={broadcastSeverity}
                    onChange={(e) => setBroadcastSeverity(e.target.value as any)}
                    className="w-full px-3 py-2 bg-[#050E16] border border-[#1677A8]/40 rounded-xl text-white focus:outline-none font-mono"
                  >
                    <option value="Critical">Critical</option>
                    <option value="Warning">Warning</option>
                    <option value="Information">Information</option>
                  </select>
                </div>

                <div>
                  <label className="block font-mono text-[#A8B3BA] mb-1">TARGET ASSET</label>
                  <input
                    type="text"
                    placeholder="e.g. MV ATLANTIC STAR"
                    value={broadcastAsset}
                    onChange={(e) => setBroadcastAsset(e.target.value)}
                    className="w-full px-3 py-2 bg-[#050E16] border border-[#1677A8]/40 rounded-xl text-white focus:outline-none font-mono"
                  />
                </div>
              </div>

              <div>
                <label className="block font-mono text-[#A8B3BA] mb-1">LOCATION</label>
                <input
                  type="text"
                  placeholder="e.g. Maasvlakte II - Berth M2-01"
                  value={broadcastLocation}
                  onChange={(e) => setBroadcastLocation(e.target.value)}
                  className="w-full px-3 py-2 bg-[#050E16] border border-[#1677A8]/40 rounded-xl text-white focus:outline-none font-mono"
                />
              </div>

              <div>
                <label className="block font-mono text-[#A8B3BA] mb-1">INCIDENT DESCRIPTION</label>
                <textarea
                  rows={2}
                  placeholder="Describe the operational condition, reason for delay, or weather advisory..."
                  value={broadcastDesc}
                  onChange={(e) => setBroadcastDesc(e.target.value)}
                  className="w-full px-3 py-2 bg-[#050E16] border border-[#1677A8]/40 rounded-xl text-white placeholder-[#A8B3BA] focus:outline-none focus:border-[#54D68C] font-mono"
                  required
                />
              </div>

              <div>
                <label className="block font-mono text-[#A8B3BA] mb-1">REQUIRED ACTION DIRECTIVE</label>
                <input
                  type="text"
                  placeholder="e.g. Dispatch Quay Pilot & rebalance yard stack..."
                  value={broadcastAction}
                  onChange={(e) => setBroadcastAction(e.target.value)}
                  className="w-full px-3 py-2 bg-[#050E16] border border-[#1677A8]/40 rounded-xl text-white focus:outline-none font-mono"
                  required
                />
              </div>

              <div className="flex justify-end gap-2 pt-3 border-t border-[#1677A8]/30 font-mono">
                <button
                  type="button"
                  onClick={() => setIsBroadcastModalOpen(false)}
                  className="px-4 py-2 rounded-xl bg-[#050E16] text-[#A8B3BA] hover:text-white"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-4 py-2 rounded-xl bg-[#54D68C] hover:bg-[#43c479] text-[#07141F] font-bold flex items-center gap-1.5 shadow-md shadow-[#54D68C]/20"
                >
                  <Send className="w-3.5 h-3.5" />
                  <span>Transmit Notice</span>
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

    </div>
  );
};
