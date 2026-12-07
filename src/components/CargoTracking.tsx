import React, { useState, useMemo, useEffect } from 'react';
import {
  Boxes,
  Search,
  CheckCircle2,
  Clock,
  MapPin,
  Ship,
  Truck,
  Layers,
  Activity,
  ShieldCheck,
  Thermometer,
  Droplets,
  Zap,
  Radio,
  FileText,
  Copy,
  ChevronRight,
  ArrowRight,
  Filter,
  Download,
  Share2,
  Eye,
  AlertTriangle,
  RotateCcw,
  Sparkles,
  QrCode,
  Calendar,
  Lock,
  Compass,
  ArrowUpRight,
  Maximize2,
  X,
  Gauge
} from 'lucide-react';
import { CargoContainer, ContainerTimelineStage, ActivityFeedItem } from '../types';
import { CARGO_CONTAINERS } from '../data/mockMaritimeData';

interface CargoTrackingProps {
  onSelectVesselNavigate?: (vesselId: string) => void;
  initialContainerId?: string;
}

export const CargoTracking: React.FC<CargoTrackingProps> = ({
  onSelectVesselNavigate,
  initialContainerId,
}) => {
  // ─────────────────────────────────────────────────────────────
  // STATE MANAGEMENT
  // ─────────────────────────────────────────────────────────────
  const [containersList, setContainersList] = useState<CargoContainer[]>(CARGO_CONTAINERS);
  const [selectedContainerId, setSelectedContainerId] = useState<string>(initialContainerId || 'PFL-48291');

  useEffect(() => {
    if (initialContainerId) {
      setSelectedContainerId(initialContainerId);
    }
  }, [initialContainerId]);
  const [searchQuery, setSearchQuery] = useState<string>('');
  const [statusFilter, setStatusFilter] = useState<string>('All');
  const [typeFilter, setTypeFilter] = useState<string>('All');
  const [activeFeedCategory, setActiveFeedCategory] = useState<string>('All');
  
  // Interactive inspection of timeline stages
  const [inspectedStage, setInspectedStage] = useState<ContainerTimelineStage | null>(null);

  // User notifications / Toast
  const [toastMessage, setToastMessage] = useState<string | null>(null);
  const [copiedField, setCopiedField] = useState<string | null>(null);

  // Quick Action Modals / Overlays
  const [isQrModalOpen, setIsQrModalOpen] = useState<boolean>(false);
  const [isBolModalOpen, setIsBolModalOpen] = useState<boolean>(false);
  const [isSimulateModalOpen, setIsSimulateModalOpen] = useState<boolean>(false);

  // Selected container reference
  const selectedContainer = useMemo(() => {
    return containersList.find(c => c.id === selectedContainerId) || containersList[0];
  }, [containersList, selectedContainerId]);

  const showToast = (msg: string) => {
    setToastMessage(msg);
    setTimeout(() => setToastMessage(null), 3500);
  };

  const copyToClipboard = (text: string, label: string) => {
    navigator.clipboard?.writeText(text);
    setCopiedField(label);
    showToast(`${label} (${text}) copied to clipboard.`);
    setTimeout(() => setCopiedField(null), 2000);
  };

  // Filtered containers list for the quick picker / search results
  const filteredContainers = useMemo(() => {
    return containersList.filter(c => {
      const matchesSearch =
        c.id.toLowerCase().includes(searchQuery.toLowerCase()) ||
        c.displayId.toLowerCase().includes(searchQuery.toLowerCase()) ||
        c.commodity.toLowerCase().includes(searchQuery.toLowerCase()) ||
        c.origin.toLowerCase().includes(searchQuery.toLowerCase()) ||
        c.destination.toLowerCase().includes(searchQuery.toLowerCase()) ||
        c.bolNumber.toLowerCase().includes(searchQuery.toLowerCase()) ||
        c.vesselName.toLowerCase().includes(searchQuery.toLowerCase());

      const matchesStatus = statusFilter === 'All' || c.status === statusFilter;
      const matchesType = typeFilter === 'All' || c.type.includes(typeFilter);

      return matchesSearch && matchesStatus && matchesType;
    });
  }, [containersList, searchQuery, statusFilter, typeFilter]);

  // Timeline definitions in exact sequential order
  const TIMELINE_STAGES: {
    stage: ContainerTimelineStage;
    label: string;
    sublabel: string;
    location: string;
    time: string;
    icon: React.ComponentType<{ className?: string }>;
  }[] = [
    {
      stage: 'Picked Up',
      label: 'Picked Up',
      sublabel: 'Factory Stuffing & Depot Release',
      location: 'Lagos (Ikeja Logistics Depot)',
      time: 'Aug 16, 15:00 UTC',
      icon: Truck,
    },
    {
      stage: 'Port',
      label: 'Port',
      sublabel: 'Gate-In & Customs Clearance',
      location: 'Apapa Port Terminal Gate 4',
      time: 'Aug 17, 08:30 UTC',
      icon: MapPin,
    },
    {
      stage: 'Loaded',
      label: 'Loaded',
      sublabel: 'Stowed on MV ATLANTIC STAR',
      location: 'Apapa Container Berth 02',
      time: 'Aug 18, 09:12 UTC',
      icon: Layers,
    },
    {
      stage: 'In Transit',
      label: 'In Transit',
      sublabel: 'Ocean Transit (North Sea Approach)',
      location: 'North Sea Corridor (42 NM out)',
      time: 'Today, 14:32 UTC (Active)',
      icon: Ship,
    },
    {
      stage: 'Arriving',
      label: 'Arriving',
      sublabel: 'Pilot Boarding & Berth Mooring',
      location: 'Rotterdam (Euromax Berth 03)',
      time: 'Today, 14:35 UTC (ETA)',
      icon: Compass,
    },
    {
      stage: 'Delivered',
      label: 'Delivered',
      sublabel: 'Intermodal Rail to Consignee',
      location: 'Venlo Distribution Hub, NL',
      time: 'Tomorrow, 09:00 UTC',
      icon: CheckCircle2,
    },
  ];

  // Helper to determine stage status
  const getStageState = (stage: ContainerTimelineStage) => {
    const stageOrder: ContainerTimelineStage[] = ['Picked Up', 'Port', 'Loaded', 'In Transit', 'Arriving', 'Delivered'];
    const currentIndex = stageOrder.indexOf(selectedContainer.currentStage);
    const targetIndex = stageOrder.indexOf(stage);

    if (targetIndex < currentIndex) return 'completed';
    if (targetIndex === currentIndex) return 'current';
    return 'upcoming';
  };

  // Activity Feed Filtered
  const filteredActivityFeed = useMemo(() => {
    let feed = selectedContainer.activityFeed || [];
    if (activeFeedCategory !== 'All') {
      feed = feed.filter(item => item.category === activeFeedCategory);
    }
    if (inspectedStage) {
      feed = feed.filter(item => item.stage === inspectedStage);
    }
    return feed;
  }, [selectedContainer, activeFeedCategory, inspectedStage]);

  // Handle stage simulation
  const handleSimulateAdvance = (nextStage: ContainerTimelineStage) => {
    setContainersList(prev =>
      prev.map(c => {
        if (c.id === selectedContainer.id) {
          const updatedFeed: ActivityFeedItem[] = [
            {
              id: `ACT-SIM-${Date.now()}`,
              timestamp: 'Just Now (Live Milestone)',
              stage: nextStage,
              title: `Milestone Advanced to ${nextStage}`,
              location: nextStage === 'Arriving' ? 'Port of Rotterdam Maas Center' : 'Rotterdam Euromax Gate-Out',
              description: `Automated TOS workflow logged stage transition to ${nextStage}. Geofence beacon confirmed.`,
              category: 'Milestone',
              actor: 'Operator Simulation Dispatch',
              status: 'Completed',
            },
            ...c.activityFeed,
          ];
          return {
            ...c,
            currentStage: nextStage,
            status: nextStage === 'In Transit' ? 'In Transit' : nextStage === 'Loaded' ? 'Loaded' : nextStage === 'Delivered' ? 'Delivered' : 'Port Gate-In',
            lastUpdated: 'Just now, 14:35',
            activityFeed: updatedFeed,
          };
        }
        return c;
      })
    );
    showToast(`Container #${selectedContainer.id} advanced to "${nextStage}".`);
    setIsSimulateModalOpen(false);
  };

  return (
    <div className="space-y-6 text-[#F4F6F3] font-sans antialiased" id="cargo-tracking-screen">
      
      {/* ─────────────────────────────────────────────────────────────
          PAGE HEADER & ENTERPRISE CONTROLS
      ───────────────────────────────────────────────────────────── */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 border-b border-[#1677A8]/30 pb-5">
        <div className="space-y-1">
          <div className="flex items-center gap-2.5">
            <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-[#1677A8] to-[#54D68C] flex items-center justify-center p-1.5 shadow-lg shadow-[#1677A8]/30">
              <Boxes className="w-5 h-5 text-[#050E16]" />
            </div>
            <h1 className="text-2xl sm:text-3xl font-black font-heading tracking-tight text-white uppercase">
              Cargo & Container Tracking
            </h1>
            <span className="hidden sm:inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full text-xs font-mono font-bold bg-[#54D68C]/15 text-[#54D68C] border border-[#54D68C]/30">
              <span className="w-2 h-2 rounded-full bg-[#54D68C] animate-pulse" />
              SATELLITE IOT GATEWAY ACTIVE
            </span>
          </div>
          <p className="text-xs sm:text-sm text-[#A8B3BA] font-mono">
            Real-time intermodal container visibility, smart telemetry, ISO 6346 validation, electronic customs verification, and end-to-end voyage milestones.
          </p>
        </div>

        {/* Global Action Tools */}
        <div className="flex items-center gap-2.5 shrink-0 flex-wrap">
          <button
            onClick={() => setIsQrModalOpen(true)}
            className="px-3 py-1.5 rounded-lg bg-[#0D202D] hover:bg-[#1677A8]/30 border border-[#1677A8]/50 text-xs font-mono font-bold text-[#38BDF8] flex items-center gap-1.5 transition-colors cursor-pointer"
            title="Scan or generate Container QR Code"
          >
            <QrCode className="w-3.5 h-3.5" />
            <span>Digital QR</span>
          </button>
          
          <button
            onClick={() => setIsBolModalOpen(true)}
            className="px-3 py-1.5 rounded-lg bg-[#0D202D] hover:bg-[#1677A8]/30 border border-[#1677A8]/50 text-xs font-mono font-bold text-[#54D68C] flex items-center gap-1.5 transition-colors cursor-pointer"
            title="View Bill of Lading Document"
          >
            <FileText className="w-3.5 h-3.5" />
            <span>Bill of Lading</span>
          </button>

          <button
            onClick={() => setIsSimulateModalOpen(true)}
            className="px-3 py-1.5 rounded-lg bg-[#1677A8] hover:bg-[#1677A8]/80 text-white text-xs font-mono font-bold flex items-center gap-1.5 transition-colors shadow-md shadow-[#1677A8]/30 cursor-pointer"
            title="Simulate Container Milestone advancement"
          >
            <Sparkles className="w-3.5 h-3.5" />
            <span>Simulate Milestone</span>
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
          SEARCH & QUICK PRESET FILTER BAR
          Search: "Search container, shipment or cargo ID"
      ───────────────────────────────────────────────────────────── */}
      <div className="rounded-2xl bg-[#07141F] border border-[#1677A8]/40 p-4 shadow-xl space-y-3">
        <div className="flex flex-col md:flex-row items-center gap-3">
          
          {/* Main Search Input */}
          <div className="relative flex-1 w-full">
            <Search className="w-4 h-4 text-[#54D68C] absolute left-3.5 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search container, shipment or cargo ID"
              className="w-full bg-[#050E16] border border-[#1677A8]/50 focus:border-[#54D68C] focus:ring-1 focus:ring-[#54D68C] rounded-xl pl-10 pr-10 py-2.5 text-xs sm:text-sm text-white placeholder-[#A8B3BA]/60 font-mono transition-all outline-none"
            />
            {searchQuery && (
              <button
                onClick={() => setSearchQuery('')}
                className="absolute right-3.5 top-1/2 -translate-y-1/2 text-[#A8B3BA] hover:text-white"
              >
                <X className="w-4 h-4" />
              </button>
            )}
          </div>

          {/* Status Filter */}
          <div className="flex items-center gap-2 w-full md:w-auto">
            <div className="flex items-center gap-1.5 px-3 py-2 bg-[#050E16] border border-[#1677A8]/30 rounded-xl text-xs font-mono text-[#A8B3BA]">
              <Filter className="w-3.5 h-3.5 text-[#38BDF8]" />
              <select
                value={statusFilter}
                onChange={(e) => setStatusFilter(e.target.value)}
                className="bg-transparent text-white focus:outline-none cursor-pointer text-xs"
              >
                <option value="All" className="bg-[#07141F]">Status: All</option>
                <option value="In Transit" className="bg-[#07141F]">In Transit</option>
                <option value="Loaded" className="bg-[#07141F]">Loaded</option>
                <option value="Port Gate-In" className="bg-[#07141F]">Port Gate-In</option>
                <option value="Delivered" className="bg-[#07141F]">Delivered</option>
              </select>
            </div>

            {/* Quick Reset */}
            {(searchQuery || statusFilter !== 'All') && (
              <button
                onClick={() => {
                  setSearchQuery('');
                  setStatusFilter('All');
                }}
                className="px-2.5 py-2 rounded-xl bg-[#091B26] hover:bg-[#1677A8]/30 border border-[#1677A8]/30 text-xs font-mono text-[#A8B3BA] hover:text-white transition-colors"
                title="Reset filters"
              >
                <RotateCcw className="w-3.5 h-3.5" />
              </button>
            )}
          </div>

        </div>

        {/* Quick Selection Preset Chips */}
        <div className="flex items-center gap-2 overflow-x-auto pb-1 text-xs font-mono scrollbar-thin">
          <span className="text-[10px] text-[#A8B3BA] uppercase tracking-wider shrink-0 mr-1">Quick Select:</span>
          {containersList.map((c) => {
            const isSelected = c.id === selectedContainer.id;
            return (
              <button
                key={c.id}
                onClick={() => {
                  setSelectedContainerId(c.id);
                  setInspectedStage(null);
                  showToast(`Selected ${c.displayId}`);
                }}
                className={`px-3 py-1 rounded-lg shrink-0 flex items-center gap-1.5 transition-all cursor-pointer ${
                  isSelected
                    ? 'bg-[#1677A8] text-white border border-[#54D68C] font-bold shadow-md shadow-[#1677A8]/40'
                    : 'bg-[#050E16] text-[#A8B3BA] hover:text-white border border-[#1677A8]/20 hover:border-[#1677A8]/50'
                }`}
              >
                {isSelected && <span className="w-1.5 h-1.5 rounded-full bg-[#54D68C] animate-pulse" />}
                <span>{c.displayId}</span>
                <span className="text-[10px] opacity-75">({c.origin} → {c.destination})</span>
              </button>
            );
          })}
        </div>
      </div>

      {/* ─────────────────────────────────────────────────────────────
          SELECTED CONTAINER HERO HUD
          Selected: CONTAINER #PFL-48291
          Origin: Lagos | Current Location: Apapa Port | Destination: Rotterdam | Status: In Transit
      ───────────────────────────────────────────────────────────── */}
      <div className="rounded-2xl bg-gradient-to-r from-[#07141F] via-[#091B26] to-[#07141F] border border-[#1677A8]/40 p-5 shadow-2xl relative overflow-hidden">
        <div className="absolute top-0 right-0 w-96 h-full bg-[#54D68C]/5 blur-3xl pointer-events-none" />
        
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-6">
          
          {/* Left: Container Identification & Carrier */}
          <div className="flex items-start sm:items-center gap-4">
            <div className="w-14 h-14 rounded-2xl bg-[#0D202D] border-2 border-[#54D68C] flex items-center justify-center text-[#54D68C] shadow-lg shadow-[#54D68C]/15 shrink-0">
              <Boxes className="w-7 h-7" />
            </div>
            
            <div className="space-y-1">
              <div className="flex items-center gap-2 flex-wrap">
                <span className="text-xs font-mono font-bold px-2 py-0.5 rounded bg-[#1677A8]/40 text-[#38BDF8] border border-[#1677A8]">
                  ISO 6346 • {selectedContainer.isoCode}
                </span>
                <span className="text-xs font-mono text-[#54D68C] font-semibold flex items-center gap-1">
                  <ShieldCheck className="w-3.5 h-3.5 text-[#54D68C]" />
                  SEAL: {selectedContainer.sealNumber} ({selectedContainer.sealIntact ? 'INTACT' : 'CHECK'})
                </span>
              </div>
              
              <div className="flex items-center gap-3">
                <h2 className="text-xl sm:text-2xl font-black font-heading text-white tracking-wide">
                  {selectedContainer.displayId}
                </h2>
                <button
                  onClick={() => copyToClipboard(selectedContainer.id, 'Container ID')}
                  className="text-[#A8B3BA] hover:text-[#54D68C] transition-colors p-1"
                  title="Copy Container ID"
                >
                  <Copy className="w-4 h-4" />
                </button>
              </div>

              <p className="text-xs text-[#A8B3BA] font-mono flex items-center gap-1.5">
                <span>{selectedContainer.carrier}</span>
                <span>•</span>
                <span className="text-[#38BDF8] flex items-center gap-1">
                  <Ship className="w-3 h-3" />
                  Onboard: {selectedContainer.vesselName} ({selectedContainer.vesselImo})
                </span>
              </p>
            </div>
          </div>

          {/* Right: Key Corridor Telemetry Grid (Origin, Current Location, Destination, Status) */}
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 bg-[#050E16]/80 p-3.5 rounded-xl border border-[#1677A8]/30">
            
            {/* Origin */}
            <div className="space-y-0.5">
              <div className="text-[10px] font-mono uppercase text-[#A8B3BA] flex items-center gap-1">
                <MapPin className="w-3 h-3 text-[#38BDF8]" />
                <span>Origin</span>
              </div>
              <div className="text-sm font-bold font-mono text-white">
                {selectedContainer.origin}
              </div>
              <div className="text-[10px] text-[#A8B3BA] font-mono truncate max-w-[130px]" title={selectedContainer.originFacility}>
                {selectedContainer.originFacility.split('(')[0]}
              </div>
            </div>

            {/* Current Location */}
            <div className="space-y-0.5 border-l border-[#1677A8]/20 pl-3">
              <div className="text-[10px] font-mono uppercase text-[#A8B3BA] flex items-center gap-1">
                <Activity className="w-3 h-3 text-[#54D68C]" />
                <span>Current Location</span>
              </div>
              <div className="text-sm font-bold font-mono text-[#54D68C]">
                {selectedContainer.currentLocation}
              </div>
              <div className="text-[10px] text-[#A8B3BA] font-mono">
                {selectedContainer.stowageSlot.split('(')[0]}
              </div>
            </div>

            {/* Destination */}
            <div className="space-y-0.5 border-l border-[#1677A8]/20 pl-3">
              <div className="text-[10px] font-mono uppercase text-[#A8B3BA] flex items-center gap-1">
                <Compass className="w-3 h-3 text-amber-400" />
                <span>Destination</span>
              </div>
              <div className="text-sm font-bold font-mono text-white">
                {selectedContainer.destination}
              </div>
              <div className="text-[10px] text-[#A8B3BA] font-mono truncate max-w-[130px]" title={selectedContainer.destinationFacility}>
                {selectedContainer.destinationFacility.split('(')[0]}
              </div>
            </div>

            {/* Status */}
            <div className="space-y-0.5 border-l border-[#1677A8]/20 pl-3">
              <div className="text-[10px] font-mono uppercase text-[#A8B3BA] flex items-center gap-1">
                <Radio className="w-3 h-3 text-[#54D68C]" />
                <span>Status</span>
              </div>
              <div className="inline-flex items-center gap-1.5 px-2 py-0.5 rounded bg-emerald-500/20 text-emerald-300 border border-emerald-500/40 text-xs font-mono font-bold">
                <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-ping" />
                <span>{selectedContainer.status}</span>
              </div>
              <div className="text-[10px] text-emerald-400/80 font-mono">
                {selectedContainer.lastUpdated}
              </div>
            </div>

          </div>

        </div>
      </div>

      {/* ─────────────────────────────────────────────────────────────
          6-STAGE VOYAGE TIMELINE:
          Picked Up → Port → Loaded → In Transit → Arriving → Delivered
      ───────────────────────────────────────────────────────────── */}
      <div className="rounded-2xl bg-[#07141F] border border-[#1677A8]/40 p-5 shadow-2xl space-y-4">
        
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 border-b border-[#1677A8]/20 pb-3">
          <div className="flex items-center gap-2">
            <Clock className="w-4 h-4 text-[#54D68C]" />
            <h3 className="text-sm font-mono font-bold text-white uppercase tracking-wider">
              Voyage Lifecycle & Intermodal Milestone Timeline
            </h3>
          </div>
          <div className="text-xs font-mono text-[#A8B3BA] flex items-center gap-2">
            <span>Overall Progress:</span>
            <span className="text-[#54D68C] font-bold">66% Completed (At Sea)</span>
          </div>
        </div>

        {/* Interactive Desktop Timeline Stepper */}
        <div className="relative pt-4 pb-2">
          
          {/* Progress Connecting Line */}
          <div className="absolute top-[38px] left-[5%] right-[5%] h-1 bg-[#0D202D] rounded-full hidden md:block">
            <div
              className="h-full bg-gradient-to-r from-[#1677A8] via-[#54D68C] to-[#54D68C] rounded-full transition-all duration-500"
              style={{ width: '66%' }}
            />
          </div>

          {/* Timeline Nodes Grid */}
          <div className="grid grid-cols-2 md:grid-cols-6 gap-4 relative z-10">
            {TIMELINE_STAGES.map((t, idx) => {
              const state = getStageState(t.stage);
              const isSelectedStage = inspectedStage === t.stage;
              const Icon = t.icon;

              return (
                <div
                  key={t.stage}
                  onClick={() => {
                    setInspectedStage(inspectedStage === t.stage ? null : t.stage);
                    showToast(`Filtered activity feed to "${t.stage}" milestone`);
                  }}
                  className={`p-3 rounded-xl transition-all cursor-pointer flex flex-col items-center text-center space-y-2 border ${
                    isSelectedStage
                      ? 'bg-[#1677A8]/30 border-[#54D68C] ring-2 ring-[#54D68C]/30 shadow-lg'
                      : state === 'current'
                      ? 'bg-[#091B26] border-[#54D68C]/80 shadow-md shadow-[#54D68C]/10'
                      : state === 'completed'
                      ? 'bg-[#050E16] border-[#1677A8]/40 hover:border-[#1677A8]'
                      : 'bg-[#050E16]/60 border-[#1677A8]/20 opacity-60 hover:opacity-100'
                  }`}
                >
                  {/* Icon Node */}
                  <div
                    className={`w-10 h-10 rounded-full flex items-center justify-center transition-all ${
                      state === 'current'
                        ? 'bg-[#54D68C] text-[#050E16] ring-4 ring-[#54D68C]/25 animate-pulse'
                        : state === 'completed'
                        ? 'bg-[#1677A8] text-[#54D68C] border border-[#54D68C]/40'
                        : 'bg-[#0D202D] text-[#A8B3BA] border border-[#1677A8]/30'
                    }`}
                  >
                    <Icon className="w-4 h-4" />
                  </div>

                  {/* Stage Label */}
                  <div className="space-y-0.5">
                    <div className="flex items-center justify-center gap-1">
                      <span className={`text-xs font-mono font-black uppercase ${
                        state === 'current' ? 'text-[#54D68C]' : state === 'completed' ? 'text-white' : 'text-[#A8B3BA]'
                      }`}>
                        {t.label}
                      </span>
                    </div>

                    <div className="text-[10px] text-[#A8B3BA] font-mono line-clamp-1" title={t.sublabel}>
                      {t.sublabel}
                    </div>

                    <div className="text-[10px] text-[#38BDF8] font-mono font-bold">
                      {t.time}
                    </div>
                  </div>

                  {/* Status Indicator Pill */}
                  <span className={`text-[9px] font-mono px-2 py-0.5 rounded-full uppercase font-bold ${
                    state === 'current'
                      ? 'bg-[#54D68C]/20 text-[#54D68C] border border-[#54D68C]/40'
                      : state === 'completed'
                      ? 'bg-[#1677A8]/30 text-white border border-[#1677A8]'
                      : 'bg-[#050E16] text-[#A8B3BA] border border-[#1677A8]/20'
                  }`}>
                    {state === 'current' ? '● CURRENT' : state === 'completed' ? '✓ DONE' : 'UPCOMING'}
                  </span>
                </div>
              );
            })}
          </div>

        </div>

        {/* Inspected Stage Notice / Reset Filter */}
        {inspectedStage && (
          <div className="flex items-center justify-between p-2.5 rounded-xl bg-[#1677A8]/20 border border-[#54D68C]/40 text-xs font-mono">
            <div className="flex items-center gap-2">
              <Sparkles className="w-4 h-4 text-[#54D68C]" />
              <span>Filtering activity feed for stage: <strong className="text-white">{inspectedStage}</strong></span>
            </div>
            <button
              onClick={() => setInspectedStage(null)}
              className="text-[#54D68C] hover:underline font-bold"
            >
              Clear Stage Filter
            </button>
          </div>
        )}

      </div>

      {/* ─────────────────────────────────────────────────────────────
          CONTAINER SPECIFICATIONS & IOT SENSOR HUB
          Details:
          40ft High Cube | Industrial Equipment | 18,420 kg | Updated Today, 14:32
      ───────────────────────────────────────────────────────────── */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        
        {/* Left 7 Cols: Physical & Shipping Details Grid */}
        <div className="lg:col-span-7 space-y-4">
          <div className="rounded-2xl bg-[#07141F] border border-[#1677A8]/40 p-5 shadow-xl space-y-4">
            
            <div className="flex items-center justify-between border-b border-[#1677A8]/20 pb-3">
              <div className="flex items-center gap-2">
                <FileText className="w-4 h-4 text-[#38BDF8]" />
                <h3 className="text-sm font-mono font-bold text-white uppercase tracking-wider">
                  Container Specifications & Manifest Details
                </h3>
              </div>
              <span className="text-xs font-mono text-[#54D68C] font-semibold">
                VGM SOLAS VERIFIED
              </span>
            </div>

            {/* 4 Primary Required Attributes in Prominent Cards */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              
              {/* 1. Type: 40ft High Cube */}
              <div className="p-3.5 rounded-xl bg-[#091B26] border border-[#1677A8]/40 space-y-1">
                <div className="text-[10px] font-mono uppercase text-[#A8B3BA] flex items-center justify-between">
                  <span>Container Type & Size</span>
                  <span className="text-[#38BDF8] font-bold">ISO 45G1</span>
                </div>
                <div className="text-base font-bold font-mono text-white flex items-center gap-2">
                  <Boxes className="w-4 h-4 text-[#54D68C]" />
                  <span>{selectedContainer.type}</span>
                </div>
                <p className="text-[10px] text-[#A8B3BA] font-mono">
                  Length: 40ft (12.19m) • Height: 9ft 6in High Cube • Volume: 76.2 m³
                </p>
              </div>

              {/* 2. Commodity: Industrial Equipment */}
              <div className="p-3.5 rounded-xl bg-[#091B26] border border-[#1677A8]/40 space-y-1">
                <div className="text-[10px] font-mono uppercase text-[#A8B3BA] flex items-center justify-between">
                  <span>Commodity Description</span>
                  <span className="text-[#54D68C] font-bold">HS Code 8413.70</span>
                </div>
                <div className="text-base font-bold font-mono text-white flex items-center gap-2">
                  <Zap className="w-4 h-4 text-amber-400" />
                  <span>{selectedContainer.commodity}</span>
                </div>
                <p className="text-[10px] text-[#A8B3BA] font-mono">
                  Precision Turbine Valves, High-Pressure Pumps & Electronic Drive Units
                </p>
              </div>

              {/* 3. Weight: 18,420 kg */}
              <div className="p-3.5 rounded-xl bg-[#091B26] border border-[#1677A8]/40 space-y-1">
                <div className="text-[10px] font-mono uppercase text-[#A8B3BA] flex items-center justify-between">
                  <span>Verified Gross Mass (VGM)</span>
                  <span className="text-emerald-400 font-bold">SOLAS Compliant</span>
                </div>
                <div className="text-base font-bold font-mono text-white flex items-center gap-2">
                  <Gauge className="w-4 h-4 text-[#38BDF8]" />
                  <span>{selectedContainer.weightKg.toLocaleString()} kg</span>
                </div>
                <div className="flex items-center gap-3 text-[10px] text-[#A8B3BA] font-mono">
                  <span>Tare: {selectedContainer.tareWeightKg.toLocaleString()} kg</span>
                  <span>•</span>
                  <span className="text-white">Net Cargo: {selectedContainer.netWeightKg.toLocaleString()} kg</span>
                </div>
              </div>

              {/* 4. Updated Today, 14:32 */}
              <div className="p-3.5 rounded-xl bg-[#091B26] border border-[#1677A8]/40 space-y-1">
                <div className="text-[10px] font-mono uppercase text-[#A8B3BA] flex items-center justify-between">
                  <span>Telemetry Timestamp</span>
                  <span className="text-[#54D68C] font-bold">Live Pulse</span>
                </div>
                <div className="text-base font-bold font-mono text-[#54D68C] flex items-center gap-2">
                  <Clock className="w-4 h-4 text-[#54D68C]" />
                  <span>Updated {selectedContainer.lastUpdated}</span>
                </div>
                <p className="text-[10px] text-[#A8B3BA] font-mono">
                  Satellite Latency: 420ms • Next burst in 08m 28s
                </p>
              </div>

            </div>

            {/* Secondary Manifest & Intermodal Technical Specs */}
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 pt-2 text-xs font-mono">
              <div className="p-2.5 rounded-lg bg-[#050E16] border border-[#1677A8]/20 space-y-0.5">
                <div className="text-[10px] text-[#A8B3BA] uppercase">Bill of Lading</div>
                <div className="text-white font-bold truncate" title={selectedContainer.bolNumber}>
                  {selectedContainer.bolNumber}
                </div>
              </div>

              <div className="p-2.5 rounded-lg bg-[#050E16] border border-[#1677A8]/20 space-y-0.5">
                <div className="text-[10px] text-[#A8B3BA] uppercase">Stowage Position</div>
                <div className="text-[#54D68C] font-bold truncate">
                  {selectedContainer.stowageSlot.split('(')[0]}
                </div>
              </div>

              <div className="p-2.5 rounded-lg bg-[#050E16] border border-[#1677A8]/20 space-y-0.5">
                <div className="text-[10px] text-[#A8B3BA] uppercase">Customs Status</div>
                <div className="text-emerald-300 font-bold flex items-center gap-1">
                  <ShieldCheck className="w-3 h-3 text-[#54D68C]" />
                  <span>{selectedContainer.customsStatus}</span>
                </div>
              </div>

              <div className="p-2.5 rounded-lg bg-[#050E16] border border-[#1677A8]/20 space-y-0.5">
                <div className="text-[10px] text-[#A8B3BA] uppercase">Max Payload</div>
                <div className="text-white font-bold">
                  {selectedContainer.maxPayloadKg.toLocaleString()} kg
                </div>
              </div>
            </div>

          </div>
        </div>

        {/* Right 5 Cols: Smart IoT Environmental Telemetry Hub */}
        <div className="lg:col-span-5 space-y-4">
          <div className="rounded-2xl bg-[#07141F] border border-[#1677A8]/40 p-5 shadow-xl space-y-4">
            
            <div className="flex items-center justify-between border-b border-[#1677A8]/20 pb-3">
              <div className="flex items-center gap-2">
                <Radio className="w-4 h-4 text-[#54D68C] animate-pulse" />
                <h3 className="text-sm font-mono font-bold text-white uppercase tracking-wider">
                  Smart IoT Sensor Telemetry Hub
                </h3>
              </div>
              <span className="text-[10px] font-mono px-2 py-0.5 rounded bg-[#54D68C]/20 text-[#54D68C] border border-[#54D68C]/30">
                94% BATT • 4G LTE-M
              </span>
            </div>

            {/* IoT Gauges */}
            <div className="grid grid-cols-2 gap-3">
              
              {/* Internal Temperature */}
              <div className="p-3 rounded-xl bg-[#091B26] border border-[#1677A8]/30 space-y-1">
                <div className="text-[10px] font-mono text-[#A8B3BA] uppercase flex items-center justify-between">
                  <span>Internal Temp</span>
                  <Thermometer className="w-3.5 h-3.5 text-[#54D68C]" />
                </div>
                <div className="text-lg font-black font-mono text-white">
                  {selectedContainer.temperatureC !== undefined ? `${selectedContainer.temperatureC}°C` : '19.4°C'}
                </div>
                <div className="w-full bg-[#050E16] h-1.5 rounded-full overflow-hidden">
                  <div className="bg-[#54D68C] h-full rounded-full" style={{ width: '48%' }} />
                </div>
                <div className="text-[9px] text-[#A8B3BA] font-mono">Nominal Range: 10°C – 30°C</div>
              </div>

              {/* Relative Humidity */}
              <div className="p-3 rounded-xl bg-[#091B26] border border-[#1677A8]/30 space-y-1">
                <div className="text-[10px] font-mono text-[#A8B3BA] uppercase flex items-center justify-between">
                  <span>Humidity</span>
                  <Droplets className="w-3.5 h-3.5 text-[#38BDF8]" />
                </div>
                <div className="text-lg font-black font-mono text-white">
                  {selectedContainer.humidityPercent !== undefined ? `${selectedContainer.humidityPercent}%` : '54%'}
                </div>
                <div className="w-full bg-[#050E16] h-1.5 rounded-full overflow-hidden">
                  <div className="bg-[#38BDF8] h-full rounded-full" style={{ width: '54%' }} />
                </div>
                <div className="text-[9px] text-[#A8B3BA] font-mono">Threshold: &lt; 65% RH</div>
              </div>

              {/* Shock & Vibration */}
              <div className="p-3 rounded-xl bg-[#091B26] border border-[#1677A8]/30 space-y-1">
                <div className="text-[10px] font-mono text-[#A8B3BA] uppercase flex items-center justify-between">
                  <span>3-Axis Shock G</span>
                  <Activity className="w-3.5 h-3.5 text-emerald-400" />
                </div>
                <div className="text-lg font-black font-mono text-white">
                  {selectedContainer.shockG !== undefined ? `${selectedContainer.shockG} G` : '0.02 G'}
                </div>
                <div className="text-[9px] text-[#54D68C] font-mono font-bold">Zero Heavy Impact Events</div>
              </div>

              {/* Electronic Seal */}
              <div className="p-3 rounded-xl bg-[#091B26] border border-[#1677A8]/30 space-y-1">
                <div className="text-[10px] font-mono text-[#A8B3BA] uppercase flex items-center justify-between">
                  <span>Smart E-Seal</span>
                  <Lock className="w-3.5 h-3.5 text-[#54D68C]" />
                </div>
                <div className="text-lg font-black font-mono text-[#54D68C]">
                  LOCKED
                </div>
                <div className="text-[9px] text-[#A8B3BA] font-mono">ISO 17712 High Security</div>
              </div>

            </div>

            {/* Geofencing corridor note */}
            <div className="p-3 rounded-xl bg-[#050E16] border border-[#1677A8]/30 flex items-start gap-2.5 text-xs font-mono">
              <MapPin className="w-4 h-4 text-[#54D68C] shrink-0 mt-0.5" />
              <div className="space-y-0.5">
                <div className="text-white font-bold">Active Geofence: North Sea Approach Corridor</div>
                <div className="text-[10px] text-[#A8B3BA]">
                  GPS Coordinates: 51°58&apos;42&quot;N, 03°54&apos;18&quot;E • Vessel Speed: 18.4 kts
                </div>
              </div>
            </div>

          </div>
        </div>

      </div>

      {/* ─────────────────────────────────────────────────────────────
          DETAILED ACTIVITY FEED (AUDIT TRAIL & EVENT STREAM)
          Categorized event stream with timestamps, locations, actor signatures, and telemetry snapshots
      ───────────────────────────────────────────────────────────── */}
      <div className="rounded-2xl bg-[#07141F] border border-[#1677A8]/40 overflow-hidden shadow-2xl">
        
        {/* Activity Feed Header & Category Filters */}
        <div className="p-4 bg-[#091B26] border-b border-[#1677A8]/30 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          
          <div className="flex items-center gap-2">
            <Activity className="w-4 h-4 text-[#54D68C]" />
            <h3 className="text-sm font-mono font-bold text-white uppercase tracking-wider">
              Detailed Activity Feed & Audit Trail ({filteredActivityFeed.length} Events)
            </h3>
          </div>

          {/* Filter Categories */}
          <div className="flex items-center gap-1.5 flex-wrap text-xs font-mono">
            {['All', 'Milestone', 'Telemetry', 'Customs', 'Terminal', 'Vessel'].map((cat) => (
              <button
                key={cat}
                onClick={() => setActiveFeedCategory(cat)}
                className={`px-2.5 py-1 rounded-lg text-[10px] font-bold transition-all cursor-pointer ${
                  activeFeedCategory === cat
                    ? 'bg-[#1677A8] text-white border border-[#54D68C]'
                    : 'bg-[#050E16] text-[#A8B3BA] hover:text-white border border-[#1677A8]/20'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>

        </div>

        {/* Activity Feed List */}
        <div className="p-4 sm:p-6 divide-y divide-[#1677A8]/15 space-y-4">
          {filteredActivityFeed.length === 0 ? (
            <div className="p-8 text-center text-xs font-mono text-[#A8B3BA] space-y-2">
              <Boxes className="w-8 h-8 text-[#1677A8] mx-auto opacity-50" />
              <p>No activity events matched the selected filter criteria.</p>
              <button
                onClick={() => {
                  setActiveFeedCategory('All');
                  setInspectedStage(null);
                }}
                className="text-[#54D68C] hover:underline"
              >
                Reset Feed Filters
              </button>
            </div>
          ) : (
            filteredActivityFeed.map((item, index) => {
              const isLatest = index === 0;
              const isUpcoming = item.status === 'Upcoming';

              return (
                <div
                  key={item.id}
                  className={`pt-4 first:pt-0 group transition-colors ${
                    isLatest ? 'relative' : ''
                  }`}
                >
                  <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-2">
                    
                    {/* Event Left: Category Badge & Title */}
                    <div className="space-y-1 flex-1">
                      
                      <div className="flex items-center gap-2 flex-wrap">
                        {/* Status Icon */}
                        {isUpcoming ? (
                          <span className="w-2 h-2 rounded-full bg-amber-400" />
                        ) : isLatest ? (
                          <span className="w-2 h-2 rounded-full bg-[#54D68C] animate-ping" />
                        ) : (
                          <span className="w-2 h-2 rounded-full bg-[#1677A8]" />
                        )}

                        {/* Category Tag */}
                        <span className={`text-[10px] font-mono uppercase font-bold px-2 py-0.5 rounded ${
                          item.category === 'Telemetry'
                            ? 'bg-emerald-500/15 text-emerald-300 border border-emerald-500/30'
                            : item.category === 'Customs'
                            ? 'bg-purple-500/15 text-purple-300 border border-purple-500/30'
                            : item.category === 'Milestone'
                            ? 'bg-[#1677A8]/30 text-[#38BDF8] border border-[#1677A8]/50'
                            : 'bg-[#0D202D] text-[#A8B3BA] border border-[#1677A8]/20'
                        }`}>
                          {item.category}
                        </span>

                        {/* Stage Tag */}
                        <span className="text-[10px] font-mono px-2 py-0.5 rounded bg-[#050E16] text-[#A8B3BA] border border-[#1677A8]/20">
                          Stage: {item.stage}
                        </span>

                        {/* Event Title */}
                        <h4 className="text-xs sm:text-sm font-bold font-mono text-white group-hover:text-[#54D68C] transition-colors">
                          {item.title}
                        </h4>
                      </div>

                      {/* Location & Actor */}
                      <div className="flex items-center gap-3 text-[11px] font-mono text-[#A8B3BA] flex-wrap">
                        <span className="flex items-center gap-1 text-[#38BDF8]">
                          <MapPin className="w-3 h-3" />
                          {item.location}
                        </span>
                        {item.actor && (
                          <>
                            <span>•</span>
                            <span className="text-[#A8B3BA]">Auth: {item.actor}</span>
                          </>
                        )}
                      </div>

                      {/* Description */}
                      <p className="text-xs text-[#A8B3BA] font-sans leading-relaxed pt-1">
                        {item.description}
                      </p>

                      {/* Optional IoT Telemetry Payload Snapshot */}
                      {item.telemetryData && (
                        <div className="mt-2.5 p-2.5 rounded-xl bg-[#050E16] border border-[#54D68C]/30 grid grid-cols-2 sm:grid-cols-4 gap-2 text-[10px] font-mono">
                          <div>
                            <span className="text-[#A8B3BA] block">Temp / Humidity</span>
                            <span className="text-white font-bold">{item.telemetryData.temperature} • {item.telemetryData.humidity}</span>
                          </div>
                          <div>
                            <span className="text-[#A8B3BA] block">Shock G</span>
                            <span className="text-[#54D68C] font-bold">{item.telemetryData.shockG}</span>
                          </div>
                          <div>
                            <span className="text-[#A8B3BA] block">Seal State</span>
                            <span className="text-[#54D68C] font-bold">{item.telemetryData.sealStatus}</span>
                          </div>
                          <div>
                            <span className="text-[#A8B3BA] block">IoT Gateway</span>
                            <span className="text-[#38BDF8] font-bold">{item.telemetryData.battery}</span>
                          </div>
                        </div>
                      )}

                    </div>

                    {/* Event Right: Timestamp */}
                    <div className="text-right shrink-0">
                      <span className={`text-[11px] font-mono font-bold block ${
                        isLatest ? 'text-[#54D68C]' : isUpcoming ? 'text-amber-400' : 'text-[#A8B3BA]'
                      }`}>
                        {item.timestamp}
                      </span>
                      <span className="text-[10px] text-[#A8B3BA] font-mono">
                        {item.status}
                      </span>
                    </div>

                  </div>
                </div>
              );
            })
          )}
        </div>

      </div>

      {/* ─────────────────────────────────────────────────────────────
          MODAL: DIGITAL QR CODE / CONTAINER BARCODE
      ───────────────────────────────────────────────────────────── */}
      {isQrModalOpen && (
        <div className="fixed inset-0 bg-black/80 backdrop-blur-md z-50 flex items-center justify-center p-4">
          <div className="bg-[#07141F] border border-[#54D68C] rounded-2xl max-w-md w-full p-6 shadow-2xl space-y-4 animate-in fade-in zoom-in-95">
            <div className="flex items-center justify-between border-b border-[#1677A8]/30 pb-3">
              <div className="flex items-center gap-2">
                <QrCode className="w-5 h-5 text-[#54D68C]" />
                <h3 className="font-mono font-bold text-white uppercase text-sm">
                  Digital Container Passport & QR Pass
                </h3>
              </div>
              <button onClick={() => setIsQrModalOpen(false)} className="text-[#A8B3BA] hover:text-white">
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* QR Mock Presentation */}
            <div className="bg-white p-6 rounded-xl flex flex-col items-center justify-center space-y-3">
              <div className="w-48 h-48 border-4 border-black p-2 flex flex-col justify-between items-center bg-white">
                <div className="flex justify-between w-full">
                  <div className="w-8 h-8 bg-black" />
                  <div className="w-8 h-8 bg-black" />
                </div>
                <div className="text-center font-mono font-black text-black text-sm tracking-widest">
                  {selectedContainer.displayId}
                </div>
                <div className="flex justify-between w-full">
                  <div className="w-8 h-8 bg-black" />
                  <div className="w-4 h-4 bg-black" />
                </div>
              </div>
              <span className="text-xs font-mono font-black text-black tracking-widest">
                ISO 6346: {selectedContainer.isoCode} • VGM: {selectedContainer.weightKg} KG
              </span>
            </div>

            <div className="text-xs font-mono text-[#A8B3BA] space-y-1">
              <div><strong>Terminal Gate Pass:</strong> GP-APAPA-2026-90412</div>
              <div><strong>Carrier:</strong> {selectedContainer.carrier}</div>
              <div><strong>Seal Number:</strong> {selectedContainer.sealNumber}</div>
            </div>

            <button
              onClick={() => {
                showToast('Container gate pass printed to dispatch terminal.');
                setIsQrModalOpen(false);
              }}
              className="w-full py-2.5 rounded-xl bg-[#54D68C] hover:bg-[#54D68C]/90 text-[#050E16] font-mono font-bold text-xs flex items-center justify-center gap-2 transition-colors cursor-pointer"
            >
              <Download className="w-4 h-4" />
              <span>Download Digital Gate Pass (PDF)</span>
            </button>
          </div>
        </div>
      )}

      {/* ─────────────────────────────────────────────────────────────
          MODAL: BILL OF LADING VIEWER
      ───────────────────────────────────────────────────────────── */}
      {isBolModalOpen && (
        <div className="fixed inset-0 bg-black/80 backdrop-blur-md z-50 flex items-center justify-center p-4">
          <div className="bg-[#07141F] border border-[#1677A8] rounded-2xl max-w-xl w-full p-6 shadow-2xl space-y-4 animate-in fade-in zoom-in-95">
            <div className="flex items-center justify-between border-b border-[#1677A8]/30 pb-3">
              <div className="flex items-center gap-2">
                <FileText className="w-5 h-5 text-[#38BDF8]" />
                <h3 className="font-mono font-bold text-white uppercase text-sm">
                  Ocean Bill of Lading (B/L) #{selectedContainer.bolNumber}
                </h3>
              </div>
              <button onClick={() => setIsBolModalOpen(false)} className="text-[#A8B3BA] hover:text-white">
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="bg-[#050E16] p-4 rounded-xl border border-[#1677A8]/30 space-y-3 text-xs font-mono">
              <div className="grid grid-cols-2 gap-3 border-b border-[#1677A8]/20 pb-2">
                <div>
                  <span className="text-[#A8B3BA] text-[10px] block">Shipper / Exporter:</span>
                  <span className="text-white font-bold">HeavyPower Logistics Nigeria Ltd</span>
                  <span className="text-[#A8B3BA] text-[10px] block">Ikeja Industrial Zone, Lagos</span>
                </div>
                <div>
                  <span className="text-[#A8B3BA] text-[10px] block">Consignee:</span>
                  <span className="text-white font-bold">Dutch Industrial Machinery BV</span>
                  <span className="text-[#A8B3BA] text-[10px] block">Maasvlakte Logistics Park, Rotterdam</span>
                </div>
              </div>

              <div className="grid grid-cols-3 gap-2 border-b border-[#1677A8]/20 pb-2">
                <div>
                  <span className="text-[#A8B3BA] text-[10px] block">Port of Loading:</span>
                  <span className="text-[#38BDF8] font-bold">Lagos (Apapa Port)</span>
                </div>
                <div>
                  <span className="text-[#A8B3BA] text-[10px] block">Port of Discharge:</span>
                  <span className="text-[#54D68C] font-bold">Rotterdam (Euromax)</span>
                </div>
                <div>
                  <span className="text-[#A8B3BA] text-[10px] block">Vessel:</span>
                  <span className="text-white font-bold">{selectedContainer.vesselName}</span>
                </div>
              </div>

              <div className="space-y-1">
                <span className="text-[#A8B3BA] text-[10px] block">Cargo Description & Weight:</span>
                <p className="text-white">
                  1 x 40ft High Cube Container ({selectedContainer.displayId}) containing precision industrial hydraulic valves and turbine equipment.
                </p>
                <div className="flex gap-4 text-[#54D68C] font-bold">
                  <span>Gross Weight: {selectedContainer.weightKg.toLocaleString()} kg</span>
                  <span>Tare: {selectedContainer.tareWeightKg} kg</span>
                  <span>Net: {selectedContainer.netWeightKg} kg</span>
                </div>
              </div>
            </div>

            <div className="flex items-center gap-3">
              <button
                onClick={() => {
                  showToast('Bill of Lading downloaded.');
                  setIsBolModalOpen(false);
                }}
                className="flex-1 py-2.5 rounded-xl bg-[#1677A8] hover:bg-[#1677A8]/80 text-white font-mono font-bold text-xs flex items-center justify-center gap-2 transition-colors cursor-pointer"
              >
                <Download className="w-4 h-4" />
                <span>Download Verified B/L Copy</span>
              </button>
              <button
                onClick={() => setIsBolModalOpen(false)}
                className="px-4 py-2.5 rounded-xl bg-[#091B26] hover:bg-[#1677A8]/30 text-white font-mono text-xs cursor-pointer"
              >
                Close
              </button>
            </div>
          </div>
        </div>
      )}

      {/* ─────────────────────────────────────────────────────────────
          MODAL: SIMULATE MILESTONE STAGE ADVANCE
      ───────────────────────────────────────────────────────────── */}
      {isSimulateModalOpen && (
        <div className="fixed inset-0 bg-black/80 backdrop-blur-md z-50 flex items-center justify-center p-4">
          <div className="bg-[#07141F] border border-[#54D68C] rounded-2xl max-w-md w-full p-6 shadow-2xl space-y-4 animate-in fade-in zoom-in-95">
            <div className="flex items-center justify-between border-b border-[#1677A8]/30 pb-3">
              <div className="flex items-center gap-2">
                <Sparkles className="w-5 h-5 text-[#54D68C]" />
                <h3 className="font-mono font-bold text-white uppercase text-sm">
                  Milestone Simulation Studio
                </h3>
              </div>
              <button onClick={() => setIsSimulateModalOpen(false)} className="text-[#A8B3BA] hover:text-white">
                <X className="w-5 h-5" />
              </button>
            </div>

            <p className="text-xs font-mono text-[#A8B3BA]">
              Test real-time workflow transitions for <strong className="text-white">{selectedContainer.displayId}</strong>. Triggering a milestone updates the status indicators, progress bar, and audit feed instantly.
            </p>

            <div className="space-y-2">
              {(['Picked Up', 'Port', 'Loaded', 'In Transit', 'Arriving', 'Delivered'] as ContainerTimelineStage[]).map((st) => (
                <button
                  key={st}
                  onClick={() => handleSimulateAdvance(st)}
                  className={`w-full p-3 rounded-xl flex items-center justify-between text-xs font-mono font-bold border transition-all cursor-pointer ${
                    selectedContainer.currentStage === st
                      ? 'bg-[#54D68C]/20 text-[#54D68C] border-[#54D68C]'
                      : 'bg-[#050E16] text-[#A8B3BA] hover:text-white hover:bg-[#091B26] border-[#1677A8]/30'
                  }`}
                >
                  <span>Set Stage to: {st}</span>
                  {selectedContainer.currentStage === st ? (
                    <span className="text-[10px] bg-[#54D68C] text-[#050E16] px-2 py-0.5 rounded">Active</span>
                  ) : (
                    <ChevronRight className="w-4 h-4 text-[#38BDF8]" />
                  )}
                </button>
              ))}
            </div>

            <button
              onClick={() => setIsSimulateModalOpen(false)}
              className="w-full py-2 rounded-xl bg-[#091B26] hover:bg-[#1677A8]/30 text-xs font-mono text-[#A8B3BA] hover:text-white"
            >
              Cancel
            </button>
          </div>
        </div>
      )}

    </div>
  );
};
