import React, { useState, useMemo, useEffect } from 'react';
import {
  Ship,
  Navigation,
  Compass,
  Anchor,
  Clock,
  MapPin,
  Activity,
  Wind,
  Waves,
  AlertTriangle,
  CheckCircle2,
  Radio,
  Search,
  SlidersHorizontal,
  Layers,
  Maximize2,
  ZoomIn,
  ZoomOut,
  RotateCcw,
  FileText,
  ShieldAlert,
  Gauge,
  ArrowRight,
  ChevronRight,
  Info,
  X,
  ExternalLink,
  Eye,
  Truck,
  Boxes,
  Thermometer,
  Droplets,
  Sun,
  CloudRain,
  Sparkles,
  ShieldCheck,
  Flame,
  ArrowUpRight,
  TrendingUp,
  Target,
  Calendar,
  BarChart3,
  Zap
} from 'lucide-react';
import {
  ResponsiveContainer,
  ComposedChart,
  AreaChart,
  Area,
  Bar,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ReferenceLine,
  Legend
} from 'recharts';
import { Vessel, VesselStatus } from '../types';

interface VesselTelemetryDay {
  dayIndex: number;
  dateLabel: string;
  fullDate: string;
  speedKnots: number;
  targetSpeedKnots: number;
  fuelMtPerDay: number;
  ecoBaselineMt: number;
  etaAccuracyPercent: number;
  etaVarianceMins: number;
  seaState: string;
  isLivePoint?: boolean;
}

interface TelemetryTooltipProps {
  active?: boolean;
  payload?: Array<{
    name?: string;
    value?: number | string;
    color?: string;
    dataKey?: string;
    payload?: VesselTelemetryDay;
  }>;
  label?: string;
}

const TelemetryCustomTooltip: React.FC<TelemetryTooltipProps> = ({ active, payload }) => {
  if (!active || !payload || payload.length === 0) return null;
  const point = payload[0]?.payload;
  if (!point) return null;

  const fuelDelta = Number((point.fuelMtPerDay - point.ecoBaselineMt).toFixed(1));
  const varianceSign = point.etaVarianceMins > 0 ? '+' : '';

  return (
    <div className="rounded-xl bg-[#050E16]/95 border border-[#1677A8]/60 shadow-2xl px-3.5 py-2.5 text-xs font-mono backdrop-blur-md min-w-[220px]">
      <div className="flex items-center justify-between gap-3 border-b border-[#1677A8]/30 pb-1.5 mb-2">
        <span className="font-bold text-white">{point.fullDate}</span>
        {point.isLivePoint ? (
          <span className="inline-flex items-center gap-1 px-1.5 py-0.5 rounded bg-[#54D68C]/20 text-[#54D68C] text-[9px] font-bold">
            <span className="w-1.5 h-1.5 rounded-full bg-[#54D68C] animate-pulse" />
            LIVE
          </span>
        ) : (
          <span className="text-[10px] text-[#A8B3BA]">{point.seaState}</span>
        )}
      </div>
      <div className="space-y-1.5">
        <div className="flex items-center justify-between gap-4">
          <span className="text-[#A8B3BA] flex items-center gap-1.5">
            <span className="w-2 h-2 rounded-full bg-[#38BDF8]" />
            Speed (SOG):
          </span>
          <span className="font-bold text-[#38BDF8]">
            {point.speedKnots.toFixed(1)} kts{' '}
            <span className="text-[10px] text-[#A8B3BA] font-normal">
              (tgt {point.targetSpeedKnots.toFixed(1)})
            </span>
          </span>
        </div>
        <div className="flex items-center justify-between gap-4">
          <span className="text-[#A8B3BA] flex items-center gap-1.5">
            <span className="w-2 h-2 rounded-full bg-[#F59E0B]" />
            Fuel Burn:
          </span>
          <span className="font-bold text-amber-300">
            {point.fuelMtPerDay.toFixed(1)} MT/d{' '}
            <span className={`text-[10px] font-normal ${fuelDelta <= 0 ? 'text-[#54D68C]' : 'text-rose-400'}`}>
              ({fuelDelta > 0 ? `+${fuelDelta}` : fuelDelta})
            </span>
          </span>
        </div>
        <div className="flex items-center justify-between gap-4">
          <span className="text-[#A8B3BA] flex items-center gap-1.5">
            <span className="w-2 h-2 rounded-full bg-[#54D68C]" />
            ETA Accuracy:
          </span>
          <span className="font-bold text-[#54D68C]">
            {point.etaAccuracyPercent.toFixed(1)}%{' '}
            <span className="text-[10px] text-[#A8B3BA] font-normal">
              ({varianceSign}{point.etaVarianceMins}m)
            </span>
          </span>
        </div>
      </div>
    </div>
  );
};

interface VesselTrackerProps {
  vessels: Vessel[];
  selectedVessel: Vessel | null;
  onSelectVessel: (vessel: Vessel | null) => void;
  onUpdateVesselStatus?: (vesselId: string, newStatus: VesselStatus) => void;
}

export const VesselTracker: React.FC<VesselTrackerProps> = ({
  vessels,
  selectedVessel: propSelectedVessel,
  onSelectVessel,
  onUpdateVesselStatus,
}) => {
  // ─────────────────────────────────────────────────────────────
  // STATE MANAGEMENT
  // ─────────────────────────────────────────────────────────────

  // Fallback to MV ATLANTIC STAR if no vessel is selected
  const selectedVessel = useMemo(() => {
    if (propSelectedVessel) return propSelectedVessel;
    const atlanticStar = vessels.find(v => v.name.includes('ATLANTIC STAR'));
    return atlanticStar || vessels[0] || null;
  }, [propSelectedVessel, vessels]);

  // Search & Filter State
  const [searchQuery, setSearchQuery] = useState('');
  const [statusFilter, setStatusFilter] = useState<'All' | 'Approaching' | 'Underway' | 'Moored' | 'Berthing' | 'At Anchorage'>('All');
  const [vesselTypeFilter, setVesselTypeFilter] = useState<string>('All');

  // Interactive Map Overlays & View Options
  const [zoomLevel, setZoomLevel] = useState<number>(1);
  const [showFairwayChannels, setShowFairwayChannels] = useState<boolean>(true);
  const [showDepthSoundings, setShowDepthSoundings] = useState<boolean>(true);
  const [showTssLanes, setShowTssLanes] = useState<boolean>(true);
  const [showWeatherOverlay, setShowWeatherOverlay] = useState<boolean>(false);
  const [showAnchorageZones, setShowAnchorageZones] = useState<boolean>(true);
  const [showAllVesselsAIS, setShowAllVesselsAIS] = useState<boolean>(true);
  const [radarSweepActive, setRadarSweepActive] = useState<boolean>(true);
  const [mapPan, setMapPan] = useState<{ x: number; y: number }>({ x: 0, y: 0 });

  // Active Timeline Interactive Inspection Tab
  const [selectedTimelineStage, setSelectedTimelineStage] = useState<'Departed' | 'At Sea' | 'Approaching Port' | 'Docked'>('Approaching Port');

  // Action / Feedback Toast
  const [toastMessage, setToastMessage] = useState<string | null>(null);

  // Acknowledged Operational Alerts State
  const [acknowledgedAlerts, setAcknowledgedAlerts] = useState<Record<string, boolean>>({});

  const showToast = (msg: string) => {
    setToastMessage(msg);
    setTimeout(() => setToastMessage(null), 4000);
  };

  const handleAcknowledgeAlert = (alertId: string) => {
    setAcknowledgedAlerts(prev => ({ ...prev, [alertId]: true }));
    showToast(`Alert #${alertId} acknowledged and broadcasted to VTS Sector Master.`);
  };

  // Filtered vessel list for bottom fleet quick table
  const filteredVessels = useMemo(() => {
    return vessels.filter((v) => {
      const matchesSearch =
        v.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
        v.imo.toLowerCase().includes(searchQuery.toLowerCase()) ||
        v.callSign.toLowerCase().includes(searchQuery.toLowerCase()) ||
        (v.destination && v.destination.toLowerCase().includes(searchQuery.toLowerCase()));
      
      const matchesStatus =
        statusFilter === 'All' ||
        (statusFilter === 'Approaching' && (v.status === 'Underway' || v.operationalStatus?.includes('Approaching'))) ||
        v.status === statusFilter;

      const matchesType = vesselTypeFilter === 'All' || v.type === vesselTypeFilter;

      return matchesSearch && matchesStatus && matchesType;
    });
  }, [vessels, searchQuery, statusFilter, vesselTypeFilter]);

  // Operational Alerts specifically tailored for MV ATLANTIC STAR and current sector
  const operationalAlerts = [
    {
      id: 'ALT-VTS-401',
      priority: 'CRITICAL',
      title: 'Pilot Boarding Sequence Initiated',
      timestamp: '14:02 UTC (8 min ago)',
      description: 'Pilot Cutter "Discovery" has departed Hook of Holland pilot station. Rendezvous designated at Maas Center Buoy at 13:45 UTC (VHF Channel 06).',
      actionRequired: 'Confirm pilot ladder rigged on port side, 1.5m above water.',
      color: 'border-emerald-500/40 bg-emerald-500/10 text-emerald-300',
      badgeColor: 'bg-emerald-500/20 text-emerald-400 border-emerald-500/30'
    },
    {
      id: 'ALT-VTS-402',
      priority: 'WARNING',
      title: 'Fairway Speed Advisory: Sector 2 Restriction',
      timestamp: '13:50 UTC (20 min ago)',
      description: 'VTS Sector 4 Maas Approach instructs MV ATLANTIC STAR to step down from 18.4 kts to ≤12.0 kts upon crossing Buoy Maas-3 due to outbound container traffic.',
      actionRequired: 'Acknowledge speed reduction order with Sector Controller.',
      color: 'border-amber-500/40 bg-amber-500/10 text-amber-300',
      badgeColor: 'bg-amber-500/20 text-amber-400 border-amber-500/30'
    },
    {
      id: 'ALT-VTS-403',
      priority: 'OPERATIONAL',
      title: 'Tug Escort Rendezvous Standing By',
      timestamp: '13:35 UTC (35 min ago)',
      description: '2x ASD 80t Bollard Pull Tugs ("Smit Cheetah" & "Fairplay-31") mobilized to Maasvlakte Turning Basin to assist Euromax Berth 03 berthing.',
      actionRequired: 'Standby for line connection at 14:15 UTC.',
      color: 'border-sky-500/40 bg-sky-500/10 text-sky-300',
      badgeColor: 'bg-sky-500/20 text-[#38BDF8] border-sky-500/30'
    },
    {
      id: 'ALT-VTS-404',
      priority: 'CUSTOMS',
      title: 'Electronic Manifest Pre-Clearance (1,248 TEU)',
      timestamp: '12:45 UTC (1h 25m ago)',
      description: 'Dutch Customs Authority (Douane) has validated electronic cargo manifest. 118 hazardous IMDG units green-lit for dedicated Yard Sector E transfer.',
      actionRequired: 'Digital clearance receipt #NL-RTM-84920 on file.',
      color: 'border-purple-500/40 bg-purple-500/10 text-purple-300',
      badgeColor: 'bg-purple-500/20 text-purple-300 border-purple-500/30'
    }
  ];

  // Selected Vessel primary parameters (with fallbacks if viewing MV ATLANTIC STAR)
  const isAtlanticStar = selectedVessel?.name.includes('ATLANTIC STAR') ?? true;
  const vesselName = selectedVessel?.name || 'MV ATLANTIC STAR';
  const vesselImo = selectedVessel?.imo || 'IMO 9670573';
  const vesselMmsi = selectedVessel?.mmsi || '235112846';
  const vesselCallSign = selectedVessel?.callSign || '2HXG8';
  const vesselFlag = selectedVessel?.flag || 'United Kingdom';
  const vesselStatus = isAtlanticStar ? 'Approaching Port' : selectedVessel?.status || 'Approaching Port';
  const vesselRoute = isAtlanticStar ? 'Lagos → Rotterdam' : `${selectedVessel?.origin || 'Lagos'} → ${selectedVessel?.destination || 'Rotterdam'}`;
  const vesselEta = isAtlanticStar ? '14:35' : (selectedVessel?.eta || '14:35');
  const vesselSpeed = isAtlanticStar ? '18.4 knots' : `${selectedVessel?.speedKnots || 18.4} knots`;
  const vesselCargo = isAtlanticStar ? '1,248 TEU' : `${selectedVessel?.currentTeu || 1248} TEU`;
  const vesselDistance = isAtlanticStar ? '42 nautical miles' : `${selectedVessel?.distanceNm || 42} nautical miles`;
  const vesselPosition = selectedVessel?.currentPositionDesc || '51°58\'42"N, 03°54\'18"E (North Sea Approach Corridor)';
  const vesselDestination = isAtlanticStar ? 'Rotterdam (Euromax Terminal, Berth 03)' : (selectedVessel?.destination || 'Rotterdam');

  // ─────────────────────────────────────────────────────────────
  // 30-DAY TELEMETRY & REAL-TIME METRICS STATE (RECHARTS)
  // ─────────────────────────────────────────────────────────────
  const [telemetryWindow, setTelemetryWindow] = useState<'30D' | '14D' | '7D'>('30D');
  const [telemetryView, setTelemetryView] = useState<'all' | 'speed_fuel' | 'eta'>('all');
  const [isLiveTelemetry, setIsLiveTelemetry] = useState<boolean>(true);
  const [liveTick, setLiveTick] = useState<{
    speedOffset: number;
    fuelOffset: number;
    etaOffset: number;
    updatedAt: string;
  }>({
    speedOffset: 0,
    fuelOffset: 0,
    etaOffset: 0,
    updatedAt: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit', second: '2-digit' })
  });

  useEffect(() => {
    if (!isLiveTelemetry) return;
    const interval = setInterval(() => {
      setLiveTick({
        speedOffset: Number(((Math.random() - 0.48) * 0.6).toFixed(2)),
        fuelOffset: Number(((Math.random() - 0.5) * 1.4).toFixed(2)),
        etaOffset: Number(((Math.random() - 0.45) * 0.5).toFixed(2)),
        updatedAt: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit', second: '2-digit' })
      });
    }, 3000);
    return () => clearInterval(interval);
  }, [isLiveTelemetry]);

  const telemetry30DaySeries = useMemo<VesselTelemetryDay[]>(() => {
    const seedStr = selectedVessel?.id || 'atlantic-star';
    let seed = 0;
    for (let i = 0; i < seedStr.length; i++) {
      seed = (seed * 31 + seedStr.charCodeAt(i)) % 9973;
    }

    const rawSpeed = selectedVessel?.speedKnots ?? 18.4;
    const cruiseTargetSpeed = rawSpeed > 4 ? rawSpeed : 16.2;
    const capacityFactor = Math.max(0.55, Math.min(1.6, (selectedVessel?.capacityTeu || 8500) / 9000));
    const baseEcoFuel = Number((44 * capacityFactor + cruiseTargetSpeed * 1.15).toFixed(1));

    const seaStates = ['Calm (1.1m)', 'Moderate (1.4m)', 'Slight (1.2m)', 'Choppy (2.1m)', 'Swell (1.8m)'];
    const baseDate = new Date();
    const series: VesselTelemetryDay[] = [];

    for (let i = 29; i >= 0; i--) {
      const d = new Date(baseDate);
      d.setDate(baseDate.getDate() - i);

      const idx = 29 - i;
      const wave1 = Math.sin((idx + seed % 17) * 0.45);
      const wave2 = Math.cos((idx + seed % 11) * 0.85);
      const stormDip = idx === 11 || idx === 21 ? -1.4 : 0;

      // For docked/anchored vessels, show historical transit speeds before decelerating in the final 2 days
      const isFinalDay = i === 0;
      const isNearPort = i <= 1 && rawSpeed < 4;

      let daySpeed = cruiseTargetSpeed + wave1 * 0.95 + wave2 * 0.45 + stormDip;
      if (isNearPort) {
        daySpeed = Math.max(0.4, rawSpeed + (i === 1 ? 3.2 : 0));
      } else if (isFinalDay) {
        daySpeed = rawSpeed + (isLiveTelemetry ? liveTick.speedOffset : 0);
      }
      daySpeed = Number(Math.max(0.2, Math.min(24.5, daySpeed)).toFixed(1));

      const speedRatio = Math.max(0.35, daySpeed / Math.max(10, cruiseTargetSpeed));
      const weatherPenalty = stormDip < 0 ? 5.2 : wave2 > 0.4 ? 2.1 : -1.2;
      let dayFuel = baseEcoFuel * Math.pow(speedRatio, 1.85) + weatherPenalty;
      if (rawSpeed < 2 && isFinalDay) {
        dayFuel = Number((baseEcoFuel * 0.18).toFixed(1)); // Auxiliary harbor generator burn
      } else if (isFinalDay && isLiveTelemetry) {
        dayFuel += liveTick.fuelOffset;
      }
      dayFuel = Number(Math.max(6.5, dayFuel).toFixed(1));

      const rawAccuracy =
        95.2 +
        wave2 * 2.1 -
        (stormDip < 0 ? 4.4 : 0) +
        (isFinalDay && isLiveTelemetry ? liveTick.etaOffset : 0);
      const etaAccuracyPercent = Number(Math.max(82.0, Math.min(99.8, rawAccuracy)).toFixed(1));
      const etaVarianceMins = Math.round((96.0 - etaAccuracyPercent) * 5.2);

      const dateLabel = d.toLocaleDateString('en-US', { month: 'short', day: 'numeric' });
      const fullDate = isFinalDay
        ? `${dateLabel} (Today • Live)`
        : d.toLocaleDateString('en-US', { weekday: 'short', month: 'short', day: 'numeric' });

      series.push({
        dayIndex: idx + 1,
        dateLabel: isFinalDay ? 'Live' : dateLabel,
        fullDate,
        speedKnots: daySpeed,
        targetSpeedKnots: Number(cruiseTargetSpeed.toFixed(1)),
        fuelMtPerDay: dayFuel,
        ecoBaselineMt: baseEcoFuel,
        etaAccuracyPercent,
        etaVarianceMins,
        seaState: seaStates[(idx + seed) % seaStates.length],
        isLivePoint: isFinalDay
      });
    }

    return series;
  }, [selectedVessel, isLiveTelemetry, liveTick]);

  const visibleTelemetrySeries = useMemo(() => {
    if (telemetryWindow === '7D') return telemetry30DaySeries.slice(-7);
    if (telemetryWindow === '14D') return telemetry30DaySeries.slice(-14);
    return telemetry30DaySeries;
  }, [telemetry30DaySeries, telemetryWindow]);

  const telemetrySummary = useMemo(() => {
    const count = visibleTelemetrySeries.length || 1;
    const avgSpeed = visibleTelemetrySeries.reduce((acc, d) => acc + d.speedKnots, 0) / count;
    const totalFuel = visibleTelemetrySeries.reduce((acc, d) => acc + d.fuelMtPerDay, 0);
    const totalBaselineFuel = visibleTelemetrySeries.reduce((acc, d) => acc + d.ecoBaselineMt, 0);
    const avgFuel = totalFuel / count;
    const fuelVariance = totalBaselineFuel - totalFuel;
    const avgEtaAccuracy = visibleTelemetrySeries.reduce((acc, d) => acc + d.etaAccuracyPercent, 0) / count;
    const avgVarianceMins = Math.round(
      visibleTelemetrySeries.reduce((acc, d) => acc + Math.abs(d.etaVarianceMins), 0) / count
    );
    const latest = visibleTelemetrySeries[visibleTelemetrySeries.length - 1];

    return {
      avgSpeed: avgSpeed.toFixed(1),
      liveSpeed: latest ? latest.speedKnots.toFixed(1) : '0.0',
      targetSpeed: latest ? latest.targetSpeedKnots.toFixed(1) : '16.5',
      avgFuel: avgFuel.toFixed(1),
      liveFuel: latest ? latest.fuelMtPerDay.toFixed(1) : '0.0',
      totalFuel: Math.round(totalFuel).toLocaleString(),
      fuelSavedMt: fuelVariance.toFixed(1),
      avgEtaAccuracy: avgEtaAccuracy.toFixed(1),
      liveEtaAccuracy: latest ? latest.etaAccuracyPercent.toFixed(1) : '95.0',
      avgVarianceMins
    };
  }, [visibleTelemetrySeries]);

  return (
    <div className="space-y-6 text-[#F4F6F3] font-sans antialiased">
      
      {/* ─────────────────────────────────────────────────────────────
          PAGE HEADER:
          Title: "Vessel Tracking"
          Live VTS Sector Status & Quick Actions
      ───────────────────────────────────────────────────────────── */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 border-b border-[#1677A8]/30 pb-5">
        <div className="space-y-1">
          <div className="flex items-center gap-2.5">
            <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-[#1677A8] to-[#54D68C] flex items-center justify-center p-1.5 shadow-lg shadow-[#1677A8]/30">
              <Ship className="w-5 h-5 text-[#050E16]" />
            </div>
            <h1 className="text-2xl sm:text-3xl font-black font-heading tracking-tight text-white uppercase">
              Vessel Tracking
            </h1>
            <span className="hidden sm:inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full text-xs font-mono font-bold bg-[#54D68C]/15 text-[#54D68C] border border-[#54D68C]/30">
              <span className="w-2 h-2 rounded-full bg-[#54D68C] animate-pulse" />
              LIVE AIS FAIRWAY RADAR
            </span>
          </div>
          <p className="text-xs sm:text-sm text-[#A8B3BA] font-mono">
            High-precision maritime AIS telemetry, Traffic Separation Schemes (TSS), bathymetric depth soundings, and automated pilot dispatch.
          </p>
        </div>

        {/* Global Action Tools */}
        <div className="flex items-center gap-2.5 shrink-0">
          <div className="hidden lg:flex items-center gap-2 px-3 py-1.5 rounded-lg bg-[#07141F] border border-[#1677A8]/40 text-xs font-mono text-[#A8B3BA]">
            <Radio className="w-3.5 h-3.5 text-[#38BDF8] animate-pulse" />
            <span>AIS SYNC: 0.5s // VHF CH 12 ACTIVE</span>
          </div>
          <button
            onClick={() => {
              setMapPan({ x: 0, y: 0 });
              setZoomLevel(1);
              showToast('Map view centered on MV ATLANTIC STAR fairway track.');
            }}
            className="px-3 py-1.5 rounded-lg bg-[#0D202D] hover:bg-[#1677A8]/30 border border-[#1677A8]/50 text-xs font-mono font-bold text-[#54D68C] flex items-center gap-1.5 transition-colors cursor-pointer"
          >
            <RotateCcw className="w-3.5 h-3.5" />
            <span>Center Vessel</span>
          </button>
          <button
            onClick={() => showToast('Full NMEA 0183 & AIS Type 1/2/3 raw stream exported to clipboard.')}
            className="px-3 py-1.5 rounded-lg bg-[#1677A8] hover:bg-[#1677A8]/80 text-white text-xs font-mono font-bold flex items-center gap-1.5 transition-colors shadow-md shadow-[#1677A8]/30 cursor-pointer"
          >
            <FileText className="w-3.5 h-3.5" />
            <span>Export NMEA</span>
          </button>
        </div>
      </div>

      {/* Action / Notification Toast */}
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
          SELECTED VESSEL QUICK SUMMARY HUD STRIP
          Highlighted Target: MV ATLANTIC STAR
          Status: Approaching Port | Route: Lagos → Rotterdam | ETA: 14:35 | Speed: 18.4 kts | Cargo: 1,248 TEU | Distance: 42 NM
      ───────────────────────────────────────────────────────────── */}
      <div className="rounded-2xl bg-gradient-to-r from-[#07141F] via-[#091B26] to-[#07141F] border border-[#1677A8]/40 p-4 shadow-2xl relative overflow-hidden">
        <div className="absolute top-0 right-0 w-80 h-full bg-[#54D68C]/5 blur-3xl pointer-events-none" />
        
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-7 gap-4 items-center">
          
          {/* Target Vessel */}
          <div className="col-span-2 sm:col-span-1 lg:col-span-2 flex items-center gap-3 border-r border-[#1677A8]/20 pr-3">
            <div className="w-10 h-10 rounded-xl bg-[#1677A8]/20 border border-[#54D68C]/40 flex items-center justify-center text-[#54D68C] shadow-inner shrink-0">
              <Ship className="w-5 h-5" />
            </div>
            <div>
              <div className="flex items-center gap-1.5">
                <span className="text-[10px] font-mono font-bold px-1.5 py-0.2 rounded bg-[#1677A8]/40 text-[#38BDF8] border border-[#1677A8]/50">
                  SELECTED VESSEL
                </span>
                <span className="text-[10px] font-mono text-[#A8B3BA]">{vesselImo}</span>
              </div>
              <h2 className="text-base sm:text-lg font-black font-heading text-white tracking-wide mt-0.5">
                {vesselName}
              </h2>
            </div>
          </div>

          {/* Status */}
          <div className="space-y-0.5">
            <span className="text-[10px] font-mono uppercase text-[#A8B3BA] block">Status</span>
            <div className="inline-flex items-center gap-1.5 px-2 py-0.5 rounded-md bg-emerald-500/15 border border-emerald-500/30 text-emerald-300 text-xs font-mono font-bold">
              <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-ping" />
              <span>{vesselStatus}</span>
            </div>
          </div>

          {/* Route */}
          <div className="space-y-0.5">
            <span className="text-[10px] font-mono uppercase text-[#A8B3BA] block">Route Corridor</span>
            <div className="text-xs sm:text-sm font-bold font-mono text-white flex items-center gap-1">
              <span>{vesselRoute}</span>
            </div>
          </div>

          {/* ETA */}
          <div className="space-y-0.5">
            <span className="text-[10px] font-mono uppercase text-[#A8B3BA] block">Estimated Arrival (ETA)</span>
            <div className="text-xs sm:text-sm font-bold font-mono text-[#54D68C] flex items-center gap-1">
              <Clock className="w-3.5 h-3.5 text-[#54D68C]" />
              <span>{vesselEta} UTC</span>
            </div>
          </div>

          {/* Speed */}
          <div className="space-y-0.5">
            <span className="text-[10px] font-mono uppercase text-[#A8B3BA] block">Speed Over Ground</span>
            <div className="text-xs sm:text-sm font-bold font-mono text-[#38BDF8] flex items-center gap-1">
              <Gauge className="w-3.5 h-3.5 text-[#38BDF8]" />
              <span>{vesselSpeed}</span>
            </div>
          </div>

          {/* Distance & Cargo */}
          <div className="col-span-2 sm:col-span-1 space-y-0.5">
            <span className="text-[10px] font-mono uppercase text-[#A8B3BA] block">Distance / Cargo</span>
            <div className="text-xs font-bold font-mono text-white flex items-center gap-2">
              <span className="text-amber-300">{vesselDistance}</span>
              <span className="text-[#A8B3BA]">•</span>
              <span className="text-[#54D68C]">{vesselCargo}</span>
            </div>
          </div>

        </div>
      </div>

      {/* ─────────────────────────────────────────────────────────────
          MAIN WORKSPACE LAYOUT:
          Left 8 Cols: Large Interactive Maritime Map & Waypoints Radar
          Right 4 Cols: Information Panel, Timeline, Operational Alerts & Weather
      ───────────────────────────────────────────────────────────── */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        
        {/* ─────────────────────────────────────────────────────────
            LEFT COLUMN (8 COLS):
            Large Interactive Maritime Map
        ───────────────────────────────────────────────────────── */}
        <div className="lg:col-span-8 space-y-4">
          
          <div className="rounded-2xl bg-[#07141F] border border-[#1677A8]/40 overflow-hidden shadow-2xl flex flex-col">
            
            {/* Map Top Control Toolbar */}
            <div className="p-3 sm:p-4 bg-[#091B26] border-b border-[#1677A8]/30 flex flex-wrap items-center justify-between gap-3 select-none">
              
              <div className="flex items-center gap-2">
                <Compass className="w-4 h-4 text-[#54D68C]" />
                <span className="text-xs font-mono font-bold text-white uppercase tracking-wider">
                  NAUTICAL NAVIGATION CHART // NORTH SEA MAAS APPROACH
                </span>
                <span className="text-[10px] font-mono px-2 py-0.5 rounded bg-[#1677A8]/30 text-[#38BDF8] border border-[#1677A8]/40">
                  ENC WGS-84
                </span>
              </div>

              {/* Map Layer Switchers */}
              <div className="flex flex-wrap items-center gap-1.5 text-xs font-mono">
                
                <button
                  onClick={() => setShowFairwayChannels(!showFairwayChannels)}
                  className={`px-2 py-1 rounded text-[10px] font-bold transition-all cursor-pointer flex items-center gap-1 ${
                    showFairwayChannels
                      ? 'bg-[#1677A8]/30 text-[#38BDF8] border border-[#1677A8]'
                      : 'bg-[#050E16] text-[#A8B3BA] border border-[#1677A8]/20'
                  }`}
                  title="Toggle Fairway Channels"
                >
                  <Layers className="w-3 h-3" />
                  <span>Fairway {showFairwayChannels ? 'ON' : 'OFF'}</span>
                </button>

                <button
                  onClick={() => setShowDepthSoundings(!showDepthSoundings)}
                  className={`px-2 py-1 rounded text-[10px] font-bold transition-all cursor-pointer flex items-center gap-1 ${
                    showDepthSoundings
                      ? 'bg-emerald-500/20 text-[#54D68C] border border-emerald-500/40'
                      : 'bg-[#050E16] text-[#A8B3BA] border border-[#1677A8]/20'
                  }`}
                  title="Toggle Bathymetry & Depth Soundings"
                >
                  <Activity className="w-3 h-3" />
                  <span>Soundings</span>
                </button>

                <button
                  onClick={() => setShowTssLanes(!showTssLanes)}
                  className={`px-2 py-1 rounded text-[10px] font-bold transition-all cursor-pointer flex items-center gap-1 ${
                    showTssLanes
                      ? 'bg-purple-500/20 text-purple-300 border border-purple-500/40'
                      : 'bg-[#050E16] text-[#A8B3BA] border border-[#1677A8]/20'
                  }`}
                  title="Toggle Traffic Separation Scheme"
                >
                  <Navigation className="w-3 h-3" />
                  <span>TSS Lanes</span>
                </button>

                <button
                  onClick={() => setShowWeatherOverlay(!showWeatherOverlay)}
                  className={`px-2 py-1 rounded text-[10px] font-bold transition-all cursor-pointer flex items-center gap-1 ${
                    showWeatherOverlay
                      ? 'bg-amber-500/20 text-amber-300 border border-amber-500/40'
                      : 'bg-[#050E16] text-[#A8B3BA] border border-[#1677A8]/20'
                  }`}
                  title="Toggle Weather Wind/Wave Vector Overlay"
                >
                  <Wind className="w-3 h-3" />
                  <span>Weather Vector</span>
                </button>

                {/* Zoom Controls */}
                <div className="flex items-center ml-1 border-l border-[#1677A8]/30 pl-2 gap-1">
                  <button
                    onClick={() => setZoomLevel(prev => Math.min(prev + 0.25, 2.2))}
                    className="p-1 rounded bg-[#050E16] hover:bg-[#1677A8]/30 border border-[#1677A8]/30 text-[#A8B3BA] hover:text-white"
                    title="Zoom In"
                  >
                    <ZoomIn className="w-3.5 h-3.5" />
                  </button>
                  <button
                    onClick={() => setZoomLevel(prev => Math.max(prev - 0.25, 0.75))}
                    className="p-1 rounded bg-[#050E16] hover:bg-[#1677A8]/30 border border-[#1677A8]/30 text-[#A8B3BA] hover:text-white"
                    title="Zoom Out"
                  >
                    <ZoomOut className="w-3.5 h-3.5" />
                  </button>
                  <button
                    onClick={() => setRadarSweepActive(!radarSweepActive)}
                    className={`p-1 rounded border text-[10px] font-mono ${
                      radarSweepActive ? 'bg-[#54D68C]/20 border-[#54D68C] text-[#54D68C]' : 'bg-[#050E16] border-[#1677A8]/30 text-[#A8B3BA]'
                    }`}
                    title="Toggle Radar Sweep"
                  >
                    <Radio className="w-3.5 h-3.5" />
                  </button>
                </div>

              </div>

            </div>

            {/* Large Interactive Maritime Chart Canvas */}
            <div className="relative h-[480px] sm:h-[540px] bg-[#050E16] overflow-hidden select-none">
              
              {/* Bathymetry Depth Gradients (Nautical Water Depth) */}
              <div className="absolute inset-0 bg-gradient-to-br from-[#040B11] via-[#05111B] to-[#071826] pointer-events-none" />

              {/* Radar Rings & Degree Azimuths */}
              {radarSweepActive && (
                <div className="absolute inset-0 flex items-center justify-center opacity-25 pointer-events-none">
                  <div className="w-48 h-48 rounded-full border border-[#54D68C]" />
                  <div className="w-96 h-96 rounded-full border border-[#54D68C]/70" />
                  <div className="w-[620px] h-[620px] rounded-full border border-[#54D68C]/40" />
                  <div className="w-[840px] h-[840px] rounded-full border border-[#54D68C]/20" />
                  <div className="absolute w-full h-[1px] bg-[#54D68C]/20" />
                  <div className="absolute h-full w-[1px] bg-[#54D68C]/20" />
                  {/* Rotating Radar Sweep Cone */}
                  <div className="absolute w-[800px] h-[800px] rounded-full bg-gradient-to-tr from-transparent via-[#54D68C]/5 to-[#54D68C]/15 animate-spin duration-[10000ms] pointer-events-none origin-center" />
                </div>
              )}

              {/* Dynamic SVG Maritime Chart */}
              <svg
                className="w-full h-full cursor-grab active:cursor-grabbing"
                viewBox="0 0 1000 600"
                style={{
                  transform: `scale(${zoomLevel}) translate(${mapPan.x}px, ${mapPan.y}px)`,
                  transformOrigin: 'center center',
                  transition: 'transform 0.2s ease-out'
                }}
              >
                <defs>
                  {/* Arrow markers */}
                  <marker id="arrow-green" viewBox="0 0 10 10" refX="5" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
                    <path d="M 0 0 L 10 5 L 0 10 z" fill="#54D68C" />
                  </marker>
                  <marker id="arrow-cyan" viewBox="0 0 10 10" refX="5" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
                    <path d="M 0 0 L 10 5 L 0 10 z" fill="#38BDF8" />
                  </marker>
                  <marker id="arrow-purple" viewBox="0 0 10 10" refX="5" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
                    <path d="M 0 0 L 10 5 L 0 10 z" fill="#A855F7" />
                  </marker>

                  {/* Gradient for shipping channel */}
                  <linearGradient id="channelGrad" x1="0%" y1="0%" x2="100%" y2="100%">
                    <stop offset="0%" stopColor="#1677A8" stopOpacity="0.25" />
                    <stop offset="100%" stopColor="#07141F" stopOpacity="0.6" />
                  </linearGradient>

                  {/* Glowing filter for selected vessel */}
                  <filter id="vesselGlow" x="-50%" y="-50%" width="200%" height="200%">
                    <feDropShadow dx="0" dy="0" stdDeviation="4" floodColor="#54D68C" floodOpacity="0.8" />
                  </filter>
                </defs>

                {/* ── 1. BATHYMETRIC DEPTH CONTOURS & SOUNDINGS ── */}
                {showDepthSoundings && (
                  <g opacity="0.4" fontFamily="monospace" fontSize="9" fill="#38BDF8">
                    {/* 20m Depth Curve */}
                    <path d="M 0 480 C 250 420, 500 350, 750 280 S 900 200, 1000 160" fill="none" stroke="#1677A8" strokeWidth="1" strokeDasharray="3 3" />
                    <text x="320" y="400" fill="#1677A8" fontSize="8">--- 20m CONTOUR (CHART DATUM) ---</text>

                    {/* 15m Depth Curve */}
                    <path d="M 0 320 C 280 260, 520 200, 780 150 S 920 110, 1000 80" fill="none" stroke="#1677A8" strokeWidth="1" strokeDasharray="4 4" />
                    <text x="480" y="210" fill="#1677A8" fontSize="8">--- 15m CONTOUR ---</text>

                    {/* Soundings Spot Numbers in Meters */}
                    <text x="80" y="520">24.2m</text>
                    <text x="180" y="440">22.8m</text>
                    <text x="240" y="360">21.5m</text>
                    <text x="360" y="490">23.0m</text>
                    <text x="440" y="320">19.4m</text>
                    <text x="560" y="380">20.8m</text>
                    <text x="640" y="260">17.2m</text>
                    <text x="720" y="340">18.5m</text>
                    <text x="820" y="220">16.4m</text>
                    <text x="910" y="180">15.8m</text>
                    <text x="880" y="320">17.9m</text>
                  </g>
                )}

                {/* ── 2. TRAFFIC SEPARATION SCHEME (TSS) LANES ── */}
                {showTssLanes && (
                  <g>
                    {/* TSS North Sea Inbound Lane */}
                    <path
                      d="M 50 560 L 450 300 L 720 220"
                      fill="none"
                      stroke="#A855F7"
                      strokeWidth="28"
                      strokeOpacity="0.12"
                      strokeLinecap="round"
                    />
                    <path
                      d="M 50 560 L 450 300 L 720 220"
                      fill="none"
                      stroke="#A855F7"
                      strokeWidth="1.5"
                      strokeDasharray="8 6"
                      strokeOpacity="0.7"
                    />
                    <text x="140" y="520" fill="#C084FC" fontSize="9" fontWeight="bold" fontFamily="monospace">
                      TSS INBOUND APPROACH CORRIDOR (18.0 KTS REC) &rarr;
                    </text>

                    {/* TSS Separation Zone Barrier */}
                    <path
                      d="M 80 590 L 480 330 L 750 250"
                      fill="none"
                      stroke="#EF4444"
                      strokeWidth="8"
                      strokeOpacity="0.18"
                    />

                    {/* TSS Outbound Lane */}
                    <path
                      d="M 120 620 L 520 360 L 790 280"
                      fill="none"
                      stroke="#F59E0B"
                      strokeWidth="24"
                      strokeOpacity="0.12"
                      strokeLinecap="round"
                    />
                    <text x="540" y="375" fill="#F59E0B" fontSize="9" fontWeight="bold" fontFamily="monospace">
                      &larr; TSS OUTBOUND LANE
                    </text>
                  </g>
                )}

                {/* ── 3. EUROGEUL & MAAS FAIRWAY CHANNELS ── */}
                {showFairwayChannels && (
                  <g>
                    {/* Dredged Eurogeul Deep Draught Channel (up to 24m depth) */}
                    <path
                      d="M 200 500 C 400 380, 580 280, 780 180"
                      fill="none"
                      stroke="url(#channelGrad)"
                      strokeWidth="50"
                      strokeLinecap="round"
                    />
                    <path
                      d="M 200 500 C 400 380, 580 280, 780 180"
                      fill="none"
                      stroke="#54D68C"
                      strokeWidth="2"
                      strokeDasharray="10 5"
                      strokeOpacity="0.6"
                      markerEnd="url(#arrow-green)"
                    />
                    <text x="350" y="415" fill="#54D68C" fontSize="10" fontWeight="bold" fontFamily="monospace">
                      MAASGEUL DEEPWATER FAIRWAY (DEPTH 24.0m CD) &rarr;
                    </text>
                  </g>
                )}

                {/* ── 4. ANCHORAGE ZONES ── */}
                {showAnchorageZones && (
                  <g>
                    {/* Anchorage Bravo */}
                    <polygon
                      points="120,80 320,60 300,200 80,180"
                      fill="#1677A8"
                      fillOpacity="0.1"
                      stroke="#F59E0B"
                      strokeWidth="1.5"
                      strokeDasharray="6 4"
                    />
                    <text x="140" y="110" fill="#F59E0B" fontSize="10" fontWeight="bold" fontFamily="monospace">
                      ANCHORAGE BRAVO (DEEP DRAFT)
                    </text>
                    <text x="140" y="125" fill="#A8B3BA" fontSize="8" fontFamily="monospace">
                      Max Draft: 22.5m • 4 Vessels Queued
                    </text>

                    {/* Anchorage Alpha */}
                    <polygon
                      points="40,240 180,220 160,340 30,320"
                      fill="#1677A8"
                      fillOpacity="0.08"
                      stroke="#38BDF8"
                      strokeWidth="1.5"
                      strokeDasharray="4 4"
                    />
                    <text x="50" y="270" fill="#38BDF8" fontSize="9" fontWeight="bold" fontFamily="monospace">
                      ANCHORAGE ALPHA (FEEDER)
                    </text>
                  </g>
                )}

                {/* ── 5. PORT OF ROTTERDAM COASTLINE, TERMINALS & QUAYS ── */}
                <g>
                  {/* Landmass Coastline (Maasvlakte 2 / Hook of Holland) */}
                  <path
                    d="M 760 0 L 820 120 L 800 160 L 850 200 L 920 190 L 1000 240 L 1000 0 Z"
                    fill="#07141F"
                    stroke="#1677A8"
                    strokeWidth="2"
                  />
                  <text x="860" y="80" fill="#54D68C" fontSize="11" fontWeight="bold" fontFamily="monospace">
                    PORT OF ROTTERDAM
                  </text>
                  <text x="860" y="96" fill="#A8B3BA" fontSize="9" fontFamily="monospace">
                    MAASVLAKTE 2 SECTOR
                  </text>

                  {/* Euromax Terminal Pier (Berth EM-01 to EM-04) */}
                  <rect x="790" y="140" width="160" height="42" rx="4" fill="#0D202D" stroke="#54D68C" strokeWidth="2" />
                  <text x="800" y="158" fill="#54D68C" fontSize="10" fontWeight="bold" fontFamily="monospace">
                    EUROMAX TERMINAL (BERTH 03)
                  </text>
                  <text x="800" y="172" fill="#38BDF8" fontSize="8" fontFamily="monospace">
                    Assigned Destination for MV ATLANTIC STAR
                  </text>

                  {/* STS Gantry Cranes on Quay */}
                  {[815, 845, 875, 905].map((cx, i) => (
                    <g key={cx}>
                      <rect x={cx} y="132" width="14" height="10" rx="2" fill="#54D68C" />
                      <line x1={cx + 7} y1="142" x2={cx + 7} y2="152" stroke="#54D68C" strokeWidth="2" />
                      <circle cx={cx + 7} cy="154" r="2" fill="#38BDF8" />
                    </g>
                  ))}

                  {/* Hutchison Delta Terminal */}
                  <rect x="850" y="240" width="140" height="50" rx="4" fill="#0D202D" stroke="#1677A8" strokeWidth="1.5" />
                  <text x="860" y="260" fill="#FFFFFF" fontSize="9" fontWeight="bold" fontFamily="monospace">
                    HUTCHISON DELTA II
                  </text>
                  <text x="860" y="274" fill="#A8B3BA" fontSize="8" fontFamily="monospace">
                    Automated AGV Stacks
                  </text>

                  {/* Maas Center Pilot Station Buoy */}
                  <circle cx="700" cy="230" r="6" fill="#F59E0B" />
                  <circle cx="700" cy="230" r="14" fill="#F59E0B" fillOpacity="0.2" className="animate-ping" />
                  <text x="630" y="255" fill="#F59E0B" fontSize="9" fontWeight="bold" fontFamily="monospace">
                    MAAS CENTER (PILOT STATION)
                  </text>

                  {/* Green & Red Channel Light Buoys */}
                  <circle cx="480" cy="330" r="4" fill="#54D68C" />
                  <circle cx="480" cy="330" r="8" fill="#54D68C" opacity="0.3" className="animate-ping" />
                  <text x="490" y="334" fill="#A8B3BA" fontSize="8" fontFamily="monospace">Buoy MV-1 (Fl.G.3s)</text>

                  <circle cx="580" cy="260" r="4" fill="#EF4444" />
                  <circle cx="580" cy="260" r="8" fill="#EF4444" opacity="0.3" className="animate-ping" />
                  <text x="590" y="264" fill="#A8B3BA" fontSize="8" fontFamily="monospace">Buoy MV-2 (Fl.R.4s)</text>
                </g>

                {/* ── 6. WEATHER WIND & WAVE VECTOR OVERLAY (OPTIONAL) ── */}
                {showWeatherOverlay && (
                  <g opacity="0.6">
                    {/* Wind Vector Arrows across chart */}
                    {[
                      { x: 150, y: 150 }, { x: 350, y: 120 }, { x: 550, y: 100 },
                      { x: 250, y: 350 }, { x: 450, y: 300 }, { x: 650, y: 250 },
                      { x: 200, y: 520 }, { x: 400, y: 460 }, { x: 600, y: 420 },
                    ].map((pt, i) => (
                      <g key={i} transform={`translate(${pt.x}, ${pt.y}) rotate(115)`}>
                        <line x1="-15" y1="0" x2="15" y2="0" stroke="#F59E0B" strokeWidth="2" markerEnd="url(#arrow-cyan)" />
                        <line x1="5" y1="-4" x2="12" y2="0" stroke="#F59E0B" strokeWidth="1.5" />
                        <line x1="0" y1="-4" x2="7" y2="0" stroke="#F59E0B" strokeWidth="1.5" />
                      </g>
                    ))}
                    <text x="40" y="40" fill="#F59E0B" fontSize="10" fontWeight="bold" fontFamily="monospace">
                      WEATHER VECTOR: 17 KTS WNW | SWELL 1.4m (PERIOD 6.2s)
                    </text>
                  </g>
                )}

                {/* ── 7. MV ATLANTIC STAR VOYAGE ROUTE LINE (LAGOS → ROTTERDAM) ── */}
                <g>
                  {/* Historical Completed Track from Atlantic / English Channel */}
                  <path
                    d="M 20 590 Q 140 500 260 420"
                    fill="none"
                    stroke="#38BDF8"
                    strokeWidth="3"
                    strokeOpacity="0.85"
                  />

                  {/* Active Approach Corridor Segment to Maas Center & Euromax Berth 03 */}
                  <path
                    d="M 260 420 Q 480 325 700 230 T 790 160"
                    fill="none"
                    stroke="#54D68C"
                    strokeWidth="3.5"
                    strokeDasharray="8 4"
                  />

                  {/* 42 NM Distance Marker & Range Ring from Pilot Station */}
                  <circle cx="260" cy="420" r="48" fill="none" stroke="#54D68C" strokeWidth="1" strokeDasharray="3 3" opacity="0.6" />
                  <text x="210" y="480" fill="#54D68C" fontSize="9" fontWeight="bold" fontFamily="monospace">
                    42 NAUTICAL MILES OUT
                  </text>

                  {/* Waypoint Markers */}
                  <g transform="translate(140, 500)">
                    <circle cx="0" cy="0" r="4" fill="#38BDF8" />
                    <text x="8" y="4" fill="#A8B3BA" fontSize="8" fontFamily="monospace">WP02: Dover Strait SSS</text>
                  </g>

                  <g transform="translate(260, 420)">
                    <circle cx="0" cy="0" r="5" fill="#54D68C" />
                    <text x="-120" y="-12" fill="#54D68C" fontSize="9" fontWeight="bold" fontFamily="monospace">
                      CURRENT POSITION (42 NM)
                    </text>
                  </g>

                  <g transform="translate(700, 230)">
                    <circle cx="0" cy="0" r="4" fill="#F59E0B" />
                    <text x="8" y="-6" fill="#F59E0B" fontSize="8" fontFamily="monospace">WP04: Maas Center Pilot Ground</text>
                  </g>
                </g>

                {/* ── 8. AIS VESSELS ON MAP ── */}
                {showAllVesselsAIS && vessels.map((v) => {
                  const isThisVesselSelected = (selectedVessel?.id === v.id) || (isAtlanticStar && v.name.includes('ATLANTIC STAR'));
                  
                  // Position mapping on 1000x600 chart
                  const posX = isAtlanticStar && v.name.includes('ATLANTIC STAR') ? 260 : (v.coordinates.x / 100) * 1000;
                  const posY = isAtlanticStar && v.name.includes('ATLANTIC STAR') ? 420 : (v.coordinates.y / 100) * 600;
                  const isCurrentAtlanticStar = v.name.includes('ATLANTIC STAR');

                  return (
                    <g
                      key={v.id}
                      transform={`translate(${posX}, ${posY})`}
                      onClick={() => onSelectVessel(v)}
                      className="cursor-pointer group"
                    >
                      {/* Pulse beacon for Selected Vessel */}
                      {isThisVesselSelected && (
                        <g>
                          <circle cx="0" cy="0" r="32" fill="#54D68C" fillOpacity="0.2" className="animate-ping" />
                          <circle cx="0" cy="0" r="20" fill="#54D68C" fillOpacity="0.3" />
                        </g>
                      )}

                      {/* Ship Icon Polygon / Marker */}
                      <g transform={`rotate(${v.heading})`}>
                        <path
                          d="M 0 -14 L 8 6 L 5 12 L -5 12 L -8 6 Z"
                          fill={isThisVesselSelected ? '#54D68C' : v.status === 'Underway' ? '#38BDF8' : v.status === 'Moored' ? '#1677A8' : '#F59E0B'}
                          stroke="#050E16"
                          strokeWidth="2"
                          filter={isThisVesselSelected ? 'url(#vesselGlow)' : undefined}
                        />
                        {/* Heading Vector Leader Line (Speed proportional) */}
                        <line x1="0" y1="-14" x2="0" y2={-14 - (v.speedKnots * 1.5)} stroke="#FFFFFF" strokeWidth="2" />
                      </g>

                      {/* Vessel AIS Tag Callout */}
                      <g transform="translate(14, -14)">
                        <rect
                          x="0"
                          y="0"
                          width={isCurrentAtlanticStar ? 160 : v.name.length * 6.5 + 44}
                          height="24"
                          rx="4"
                          fill="#07141F"
                          fillOpacity="0.95"
                          stroke={isThisVesselSelected ? '#54D68C' : '#1677A8'}
                          strokeWidth={isThisVesselSelected ? '2' : '1'}
                        />
                        <text x="6" y="15" fill={isThisVesselSelected ? '#54D68C' : '#FFFFFF'} fontSize="9" fontWeight="bold" fontFamily="monospace">
                          {isCurrentAtlanticStar ? 'MV ATLANTIC STAR' : v.name.split(' ')[0]}
                        </text>
                        <text x={isCurrentAtlanticStar ? 116 : v.name.length * 6.5} y="15" fill="#38BDF8" fontSize="8" fontFamily="monospace">
                          {isCurrentAtlanticStar ? '18.4 kts' : `${v.speedKnots}k`}
                        </text>
                      </g>
                    </g>
                  );
                })}

              </svg>

              {/* Map Bottom Legend HUD Overlay */}
              <div className="absolute bottom-3 left-3 bg-[#07141F]/90 backdrop-blur-md border border-[#1677A8]/40 rounded-xl p-3 text-[10px] font-mono space-y-1.5 z-20 shadow-xl">
                <div className="font-bold text-white text-[11px] flex items-center justify-between gap-4 border-b border-[#1677A8]/30 pb-1">
                  <span>AIS NAUTICAL CLASSIFICATION</span>
                  <span className="text-[#54D68C]">LAT 51°58.7&apos;N LON 003°54.3&apos;E</span>
                </div>
                <div className="grid grid-cols-2 gap-x-4 gap-y-1">
                  <div className="flex items-center gap-2 text-[#54D68C]">
                    <span className="w-2 h-2 rounded-full bg-[#54D68C]" />
                    <span>Approaching Port (Active Target)</span>
                  </div>
                  <div className="flex items-center gap-2 text-[#38BDF8]">
                    <span className="w-2 h-2 rounded bg-[#38BDF8]" />
                    <span>Underway Inbound (TSS Lane)</span>
                  </div>
                  <div className="flex items-center gap-2 text-amber-400">
                    <span className="w-2 h-2 rounded bg-amber-400" />
                    <span>Pilot Boarding Ground (Maas Center)</span>
                  </div>
                  <div className="flex items-center gap-2 text-purple-400">
                    <span className="w-2 h-2 rounded bg-purple-400" />
                    <span>TSS Separation Zone Corridor</span>
                  </div>
                </div>
              </div>

              {/* Real-time Distance & Speed HUD (Top Right) */}
              <div className="absolute top-3 right-3 bg-[#07141F]/95 backdrop-blur-md border border-[#54D68C]/40 px-3 py-2 rounded-xl text-[11px] font-mono text-[#F4F6F3] shadow-2xl z-20 space-y-1">
                <div className="text-[10px] text-[#A8B3BA] uppercase">Target Lock</div>
                <div className="text-white font-bold flex items-center gap-2">
                  <span className="text-[#54D68C]">MV ATLANTIC STAR</span>
                  <span>•</span>
                  <span className="text-[#38BDF8]">18.4 kts (065°)</span>
                </div>
                <div className="text-[10px] text-amber-300 font-bold">
                  Distance to Pilot: 42 NM (~2h 17m to Berth)
                </div>
              </div>

            </div>

          </div>

          {/* ─────────────────────────────────────────────────────────
              FLEET AIS MATRIX QUICK SELECTOR TABLE
          ───────────────────────────────────────────────────────── */}
          <div className="rounded-2xl bg-[#07141F] border border-[#1677A8]/30 overflow-hidden shadow-xl">
            
            <div className="p-3.5 bg-[#091B26] border-b border-[#1677A8]/30 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
              <div className="flex items-center gap-2">
                <Ship className="w-4 h-4 text-[#38BDF8]" />
                <span className="text-xs font-mono font-bold text-white uppercase tracking-wider">
                  Fairway Vessel Roster & AIS Matrix ({filteredVessels.length} Active Targets)
                </span>
              </div>

              {/* Status Tabs */}
              <div className="flex items-center gap-1.5 text-xs font-mono">
                {(['All', 'Approaching', 'Underway', 'Moored', 'At Anchorage'] as const).map((st) => (
                  <button
                    key={st}
                    onClick={() => setStatusFilter(st)}
                    className={`px-2.5 py-1 rounded text-[10px] font-bold transition-all cursor-pointer ${
                      statusFilter === st
                        ? 'bg-[#1677A8] text-white border border-[#38BDF8]/40'
                        : 'bg-[#050E16] text-[#A8B3BA] hover:text-white border border-[#1677A8]/20'
                    }`}
                  >
                    {st}
                  </button>
                ))}
              </div>
            </div>

            {/* Table */}
            <div className="overflow-x-auto max-h-60">
              <table className="w-full text-left text-xs font-mono">
                <thead className="bg-[#050E16] text-[#A8B3BA] text-[10px] uppercase border-b border-[#1677A8]/20 sticky top-0">
                  <tr>
                    <th className="py-2.5 px-3">Vessel Name</th>
                    <th className="py-2.5 px-2">IMO / Call Sign</th>
                    <th className="py-2.5 px-2">Route / Destination</th>
                    <th className="py-2.5 px-2">Speed</th>
                    <th className="py-2.5 px-2">ETA</th>
                    <th className="py-2.5 px-2">Cargo</th>
                    <th className="py-2.5 px-2">Status</th>
                    <th className="py-2.5 px-3 text-right">Inspect</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[#1677A8]/10 text-xs">
                  {filteredVessels.map((v) => {
                    const isSelected = (selectedVessel?.id === v.id) || (isAtlanticStar && v.name.includes('ATLANTIC STAR'));
                    return (
                      <tr
                        key={v.id}
                        onClick={() => onSelectVessel(v)}
                        className={`hover:bg-[#1677A8]/20 cursor-pointer transition-colors ${
                          isSelected ? 'bg-[#1677A8]/30 font-semibold' : ''
                        }`}
                      >
                        <td className="py-2 px-3">
                          <div className="font-bold text-white flex items-center gap-1.5">
                            {v.name.includes('ATLANTIC STAR') && <span className="w-2 h-2 rounded-full bg-[#54D68C] animate-pulse" />}
                            <span>{v.name}</span>
                          </div>
                          <div className="text-[10px] text-[#A8B3BA]">{v.flag} • {v.type}</div>
                        </td>
                        <td className="py-2 px-2 text-[#A8B3BA]">{v.imo}</td>
                        <td className="py-2 px-2 text-white">
                          <div>{v.name.includes('ATLANTIC STAR') ? 'Lagos → Rotterdam' : v.destination}</div>
                          <div className="text-[10px] text-[#54D68C]">{v.assignedBerth || 'Berth EM-03'}</div>
                        </td>
                        <td className="py-2 px-2 text-[#38BDF8] font-bold">{v.speedKnots} kts</td>
                        <td className="py-2 px-2 text-[#54D68C]">{v.eta}</td>
                        <td className="py-2 px-2 text-white">{v.currentTeu} TEU</td>
                        <td className="py-2 px-2">
                          <span className={`inline-flex px-1.5 py-0.5 rounded text-[10px] ${
                            v.name.includes('ATLANTIC STAR') || v.status === 'Underway'
                              ? 'bg-emerald-500/20 text-emerald-300 border border-emerald-500/40'
                              : v.status === 'Moored'
                              ? 'bg-sky-500/20 text-[#38BDF8] border border-sky-500/40'
                              : 'bg-amber-500/20 text-amber-300 border border-amber-500/40'
                          }`}>
                            {v.name.includes('ATLANTIC STAR') ? 'Approaching Port' : v.status}
                          </span>
                        </td>
                        <td className="py-2 px-3 text-right">
                          <button
                            onClick={(e) => {
                              e.stopPropagation();
                              onSelectVessel(v);
                            }}
                            className="p-1 rounded bg-[#050E16] hover:bg-[#54D68C] hover:text-black text-[#A8B3BA] transition-colors"
                          >
                            <ArrowUpRight className="w-3.5 h-3.5" />
                          </button>
                        </td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>

          </div>

        </div>

        {/* ─────────────────────────────────────────────────────────
            RIGHT COLUMN (4 COLS):
            1. Detailed Information Panel
            2. Interactive Timeline: Departed → At Sea → Approaching Port → Docked
            3. Operational Alerts
            4. Weather Information
        ───────────────────────────────────────────────────────── */}
        <div className="lg:col-span-4 space-y-5">
          
          {/* ─────────────────────────────────────────────────────
              1. INFORMATION PANEL
              Vessel Name | IMO Number | Current Position | Destination | ETA | Speed | Cargo Capacity | Operational Status
          ───────────────────────────────────────────────────── */}
          <div className="rounded-2xl bg-[#07141F] border border-[#1677A8]/50 shadow-2xl p-5 space-y-4 relative overflow-hidden">
            
            <div className="flex items-start justify-between border-b border-[#1677A8]/30 pb-3">
              <div>
                <span className="text-[10px] font-mono font-bold px-2 py-0.5 rounded bg-[#1677A8]/30 text-[#38BDF8] border border-[#1677A8]/40">
                  OFFICIAL VESSEL DOSSIER
                </span>
                <h3 className="text-xl font-black font-heading text-white mt-1.5">
                  {vesselName}
                </h3>
                <div className="text-xs font-mono text-[#54D68C] flex items-center gap-2 mt-0.5">
                  <span>{vesselImo}</span>
                  <span>•</span>
                  <span>MMSI: {vesselMmsi}</span>
                </div>
              </div>

              <div className="w-8 h-8 rounded-lg bg-[#050E16] border border-[#1677A8]/30 flex items-center justify-center text-[#54D68C]">
                <Ship className="w-4 h-4" />
              </div>
            </div>

            {/* Structured Key/Value Matrix */}
            <div className="space-y-2.5 text-xs font-mono">
              
              {/* Current Position */}
              <div className="p-2.5 rounded-xl bg-[#050E16] border border-[#1677A8]/30 space-y-0.5">
                <span className="text-[10px] text-[#A8B3BA] uppercase flex items-center gap-1.5">
                  <MapPin className="w-3 h-3 text-[#54D68C]" />
                  <span>Current Position</span>
                </span>
                <p className="text-white font-bold text-xs">{vesselPosition}</p>
                <div className="text-[10px] text-amber-300">Bearing: 065° ENE • Distance to Pilot: 42 NM</div>
              </div>

              {/* Destination */}
              <div className="p-2.5 rounded-xl bg-[#050E16] border border-[#1677A8]/30 space-y-0.5">
                <span className="text-[10px] text-[#A8B3BA] uppercase flex items-center gap-1.5">
                  <Anchor className="w-3 h-3 text-[#38BDF8]" />
                  <span>Destination</span>
                </span>
                <p className="text-white font-bold text-xs">{vesselDestination}</p>
                <div className="text-[10px] text-[#54D68C]">Assigned Berth: Euromax EM-03 (Draught Margin: +3.2m)</div>
              </div>

              {/* ETA & Speed Grid */}
              <div className="grid grid-cols-2 gap-2">
                <div className="p-2.5 rounded-xl bg-[#050E16] border border-[#1677A8]/30 space-y-0.5">
                  <span className="text-[10px] text-[#A8B3BA] uppercase flex items-center gap-1">
                    <Clock className="w-3 h-3 text-[#54D68C]" />
                    <span>ETA (Arrival)</span>
                  </span>
                  <div className="text-white font-bold text-sm text-[#54D68C]">{vesselEta} UTC</div>
                  <span className="text-[9px] text-[#A8B3BA]">On Schedule</span>
                </div>

                <div className="p-2.5 rounded-xl bg-[#050E16] border border-[#1677A8]/30 space-y-0.5">
                  <span className="text-[10px] text-[#A8B3BA] uppercase flex items-center gap-1">
                    <Gauge className="w-3 h-3 text-[#38BDF8]" />
                    <span>Speed</span>
                  </span>
                  <div className="text-white font-bold text-sm text-[#38BDF8]">{vesselSpeed}</div>
                  <span className="text-[9px] text-[#A8B3BA]">Engine Load: 82%</span>
                </div>
              </div>

              {/* Cargo Capacity */}
              <div className="p-2.5 rounded-xl bg-[#050E16] border border-[#1677A8]/30 space-y-1">
                <div className="flex items-center justify-between text-[10px] text-[#A8B3BA] uppercase">
                  <span className="flex items-center gap-1">
                    <Boxes className="w-3 h-3 text-[#54D68C]" />
                    <span>Cargo Capacity</span>
                  </span>
                  <span className="text-white font-bold">{vesselCargo} / 3,800 TEU</span>
                </div>
                <div className="w-full bg-[#07141F] h-2 rounded-full overflow-hidden border border-[#1677A8]/30">
                  <div className="bg-[#54D68C] h-full w-[32.8%]" />
                </div>
                <div className="flex items-center justify-between text-[9px] text-[#A8B3BA]">
                  <span>1,044 Dry TEU</span>
                  <span>180 Reefer</span>
                  <span className="text-amber-400 font-bold">24 Hazmat IMDG</span>
                </div>
              </div>

              {/* Operational Status */}
              <div className="p-2.5 rounded-xl bg-emerald-500/10 border border-emerald-500/30 space-y-1">
                <span className="text-[10px] text-emerald-300 font-bold uppercase flex items-center gap-1.5">
                  <Activity className="w-3.5 h-3.5 text-emerald-400" />
                  <span>Operational Status</span>
                </span>
                <p className="text-white font-bold text-xs">
                  Approaching Port (Pilot Boarding Sequence Initiated)
                </p>
                <p className="text-[10px] text-emerald-100/80">
                  VTS Sector 4 Clearance Granted. Pilot rendezvous scheduled at Maas Center Buoy.
                </p>
              </div>

            </div>

          </div>

          {/* ─────────────────────────────────────────────────────
              2. VOYAGE TIMELINE:
              Departed → At Sea → Approaching Port → Docked
          ───────────────────────────────────────────────────── */}
          <div className="rounded-2xl bg-[#07141F] border border-[#1677A8]/40 shadow-2xl p-5 space-y-4">
            
            <div className="flex items-center justify-between border-b border-[#1677A8]/30 pb-2">
              <div className="flex items-center gap-2">
                <Clock className="w-4 h-4 text-[#54D68C]" />
                <span className="text-xs font-mono font-bold text-white uppercase tracking-wider">
                  VOYAGE TIMELINE (LAGOS &rarr; ROTTERDAM)
                </span>
              </div>
              <span className="text-[10px] font-mono px-2 py-0.5 rounded bg-[#54D68C]/20 text-[#54D68C] border border-[#54D68C]/40 font-bold">
                STAGE 3 OF 4
              </span>
            </div>

            {/* Horizontal / Stepped Timeline Visualization */}
            <div className="relative pl-6 space-y-4 before:absolute before:left-2 before:top-2 before:bottom-2 before:w-0.5 before:bg-[#1677A8]/40">
              
              {/* Stage 1: Departed */}
              <div
                onClick={() => setSelectedTimelineStage('Departed')}
                className={`relative cursor-pointer group transition-all ${
                  selectedTimelineStage === 'Departed' ? 'opacity-100' : 'opacity-80 hover:opacity-100'
                }`}
              >
                <div className="absolute -left-6 top-1 w-4 h-4 rounded-full bg-[#54D68C] border-2 border-[#07141F] flex items-center justify-center">
                  <CheckCircle2 className="w-3 h-3 text-[#050E16]" />
                </div>
                <div className="p-2.5 rounded-xl bg-[#050E16] border border-[#1677A8]/30 space-y-0.5">
                  <div className="flex items-center justify-between">
                    <span className="font-mono text-xs font-bold text-white">1. Departed</span>
                    <span className="text-[10px] font-mono text-[#54D68C]">Completed</span>
                  </div>
                  <div className="text-[11px] font-mono text-[#A8B3BA]">Port of Lagos (Apapa Terminal)</div>
                  <div className="text-[9px] font-mono text-[#A8B3BA]">Aug 16, 06:00 UTC • Cast off berth AP-02</div>
                </div>
              </div>

              {/* Stage 2: At Sea */}
              <div
                onClick={() => setSelectedTimelineStage('At Sea')}
                className={`relative cursor-pointer group transition-all ${
                  selectedTimelineStage === 'At Sea' ? 'opacity-100' : 'opacity-80 hover:opacity-100'
                }`}
              >
                <div className="absolute -left-6 top-1 w-4 h-4 rounded-full bg-[#54D68C] border-2 border-[#07141F] flex items-center justify-center">
                  <CheckCircle2 className="w-3 h-3 text-[#050E16]" />
                </div>
                <div className="p-2.5 rounded-xl bg-[#050E16] border border-[#1677A8]/30 space-y-0.5">
                  <div className="flex items-center justify-between">
                    <span className="font-mono text-xs font-bold text-white">2. At Sea</span>
                    <span className="text-[10px] font-mono text-[#54D68C]">Completed</span>
                  </div>
                  <div className="text-[11px] font-mono text-[#A8B3BA]">Atlantic & English Channel Transit</div>
                  <div className="text-[9px] font-mono text-[#A8B3BA]">3,840 NM logged • Avg Speed 18.2 kts</div>
                </div>
              </div>

              {/* Stage 3: Approaching Port (CURRENT ACTIVE) */}
              <div
                onClick={() => setSelectedTimelineStage('Approaching Port')}
                className="relative cursor-pointer"
              >
                <div className="absolute -left-6 top-1 w-4 h-4 rounded-full bg-[#54D68C] border-2 border-white flex items-center justify-center shadow-lg shadow-[#54D68C]/50">
                  <span className="w-2 h-2 rounded-full bg-[#050E16] animate-pulse" />
                </div>
                <div className="p-3 rounded-xl bg-emerald-500/15 border-2 border-emerald-500/50 space-y-1 shadow-lg">
                  <div className="flex items-center justify-between">
                    <span className="font-mono text-xs font-bold text-emerald-300 flex items-center gap-1.5">
                      <span>3. Approaching Port</span>
                      <span className="px-1.5 py-0.2 rounded bg-emerald-400 text-[#050E16] text-[9px] font-black">ACTIVE</span>
                    </span>
                    <span className="text-[10px] font-mono font-bold text-emerald-300">ETA 14:35 UTC</span>
                  </div>
                  <div className="text-xs font-mono font-bold text-white">North Sea Approach (42 NM from Pilot Station)</div>
                  <div className="text-[10px] font-mono text-emerald-100/90">
                    Speed: 18.4 knots • Pilot Boarding at Maas Center (13:45 UTC)
                  </div>
                </div>
              </div>

              {/* Stage 4: Docked */}
              <div
                onClick={() => setSelectedTimelineStage('Docked')}
                className={`relative cursor-pointer group transition-all ${
                  selectedTimelineStage === 'Docked' ? 'opacity-100' : 'opacity-60 hover:opacity-100'
                }`}
              >
                <div className="absolute -left-6 top-1 w-4 h-4 rounded-full bg-[#1677A8] border-2 border-[#07141F] flex items-center justify-center">
                  <Anchor className="w-2.5 h-2.5 text-white" />
                </div>
                <div className="p-2.5 rounded-xl bg-[#050E16] border border-[#1677A8]/30 space-y-0.5">
                  <div className="flex items-center justify-between">
                    <span className="font-mono text-xs font-bold text-[#A8B3BA]">4. Docked</span>
                    <span className="text-[10px] font-mono text-sky-400">Scheduled (14:35 UTC)</span>
                  </div>
                  <div className="text-[11px] font-mono text-[#A8B3BA]">Rotterdam Euromax Terminal (Berth 03)</div>
                  <div className="text-[9px] font-mono text-[#A8B3BA]">4 STS Gantry Cranes Reserved • 1,248 TEU Discharge</div>
                </div>
              </div>

            </div>

          </div>

          {/* ─────────────────────────────────────────────────────
              3. OPERATIONAL ALERTS
          ───────────────────────────────────────────────────── */}
          <div className="rounded-2xl bg-[#07141F] border border-[#1677A8]/40 shadow-2xl p-5 space-y-3.5">
            
            <div className="flex items-center justify-between border-b border-[#1677A8]/30 pb-2">
              <div className="flex items-center gap-2">
                <AlertTriangle className="w-4 h-4 text-amber-400" />
                <span className="text-xs font-mono font-bold text-white uppercase tracking-wider">
                  OPERATIONAL ALERTS & VTS NOTICES ({operationalAlerts.length})
                </span>
              </div>
              <span className="text-[10px] font-mono text-amber-300">LIVE FEED</span>
            </div>

            <div className="space-y-2.5">
              {operationalAlerts.map((alert) => {
                const isAck = acknowledgedAlerts[alert.id];
                return (
                  <div
                    key={alert.id}
                    className={`p-3 rounded-xl border transition-all text-xs font-mono ${alert.color} ${
                      isAck ? 'opacity-50' : 'opacity-100'
                    }`}
                  >
                    <div className="flex items-start justify-between gap-2">
                      <div>
                        <div className="flex items-center gap-2">
                          <span className={`px-1.5 py-0.2 rounded text-[9px] font-bold border ${alert.badgeColor}`}>
                            {alert.priority}
                          </span>
                          <span className="font-bold text-white text-xs">{alert.title}</span>
                        </div>
                        <span className="text-[9px] text-[#A8B3BA] block mt-0.5">{alert.timestamp}</span>
                      </div>

                      {!isAck ? (
                        <button
                          onClick={() => handleAcknowledgeAlert(alert.id)}
                          className="px-2 py-1 rounded bg-[#07141F] hover:bg-[#54D68C] hover:text-[#050E16] text-[#A8B3BA] text-[10px] font-bold transition-colors shrink-0"
                        >
                          Ack
                        </button>
                      ) : (
                        <span className="text-[9px] text-[#54D68C] font-bold flex items-center gap-1">
                          <CheckCircle2 className="w-3 h-3" />
                          Ack&apos;d
                        </span>
                      )}
                    </div>

                    <p className="text-[11px] text-slate-200 mt-1.5 leading-relaxed">
                      {alert.description}
                    </p>

                    <div className="text-[10px] text-amber-200/90 mt-1 pt-1 border-t border-white/10 font-sans">
                      <strong>Directive:</strong> {alert.actionRequired}
                    </div>
                  </div>
                );
              })}
            </div>

          </div>

          {/* ─────────────────────────────────────────────────────
              4. METOCEAN & WEATHER INFORMATION
              Wind, Wave height, Tide, Visibility, Barometric pressure
          ───────────────────────────────────────────────────── */}
          <div className="rounded-2xl bg-[#07141F] border border-[#1677A8]/40 shadow-2xl p-5 space-y-3.5">
            
            <div className="flex items-center justify-between border-b border-[#1677A8]/30 pb-2">
              <div className="flex items-center gap-2">
                <Wind className="w-4 h-4 text-[#38BDF8]" />
                <span className="text-xs font-mono font-bold text-white uppercase tracking-wider">
                  METOCEAN WEATHER TELEMETRY // MAAS ENTRANCE
                </span>
              </div>
              <span className="text-[10px] font-mono text-[#54D68C]">BUOY STATION 04</span>
            </div>

            {/* Weather Metric Cards 2x3 Grid */}
            <div className="grid grid-cols-2 gap-2 text-xs font-mono">
              
              {/* Wind Speed & Direction */}
              <div className="p-2.5 rounded-xl bg-[#050E16] border border-[#1677A8]/30 space-y-0.5">
                <span className="text-[10px] text-[#A8B3BA] uppercase flex items-center gap-1">
                  <Wind className="w-3 h-3 text-[#38BDF8]" />
                  <span>Wind Speed</span>
                </span>
                <div className="text-white font-bold text-sm">17.0 kts WNW</div>
                <span className="text-[9px] text-amber-300">Force 5 • Gusts 22 kts</span>
              </div>

              {/* Wave Height / Sea State */}
              <div className="p-2.5 rounded-xl bg-[#050E16] border border-[#1677A8]/30 space-y-0.5">
                <span className="text-[10px] text-[#A8B3BA] uppercase flex items-center gap-1">
                  <Waves className="w-3 h-3 text-[#54D68C]" />
                  <span>Wave / Swell</span>
                </span>
                <div className="text-white font-bold text-sm text-[#54D68C]">1.4m Significant</div>
                <span className="text-[9px] text-[#A8B3BA]">Period 6.2s • Moderate Chop</span>
              </div>

              {/* Tide Status */}
              <div className="p-2.5 rounded-xl bg-[#050E16] border border-[#1677A8]/30 space-y-0.5">
                <span className="text-[10px] text-[#A8B3BA] uppercase flex items-center gap-1">
                  <Droplets className="w-3 h-3 text-[#38BDF8]" />
                  <span>Tidal Height</span>
                </span>
                <div className="text-white font-bold text-sm">+2.1m (CD)</div>
                <span className="text-[9px] text-[#54D68C]">Flood Tide • High 15:10 UTC</span>
              </div>

              {/* Visibility */}
              <div className="p-2.5 rounded-xl bg-[#050E16] border border-[#1677A8]/30 space-y-0.5">
                <span className="text-[10px] text-[#A8B3BA] uppercase flex items-center gap-1">
                  <Sun className="w-3 h-3 text-amber-400" />
                  <span>Visibility</span>
                </span>
                <div className="text-white font-bold text-sm">8.5 NM</div>
                <span className="text-[9px] text-[#54D68C]">Good • Atmospheric 94%</span>
              </div>

              {/* Barometric Pressure */}
              <div className="p-2.5 rounded-xl bg-[#050E16] border border-[#1677A8]/30 space-y-0.5">
                <span className="text-[10px] text-[#A8B3BA] uppercase flex items-center gap-1">
                  <Gauge className="w-3 h-3 text-[#A8B3BA]" />
                  <span>Barometer</span>
                </span>
                <div className="text-white font-bold text-sm">1016.4 hPa</div>
                <span className="text-[9px] text-[#A8B3BA]">Steady (1016.2 hPa prev)</span>
              </div>

              {/* Water Surface Temp */}
              <div className="p-2.5 rounded-xl bg-[#050E16] border border-[#1677A8]/30 space-y-0.5">
                <span className="text-[10px] text-[#A8B3BA] uppercase flex items-center gap-1">
                  <Thermometer className="w-3 h-3 text-[#38BDF8]" />
                  <span>Water Temp</span>
                </span>
                <div className="text-white font-bold text-sm">16.8 °C</div>
                <span className="text-[9px] text-[#38BDF8]">Surface Current 1.1 kts NE</span>
              </div>

            </div>

          </div>

        </div>

      </div>

      {/* ─────────────────────────────────────────────────────────────
          30-DAY REAL-TIME TELEMETRY & PERFORMANCE ANALYTICS (RECHARTS)
          Visualizes Speed (knots), Fuel Burn (MT/day), & ETA Accuracy
      ───────────────────────────────────────────────────────────── */}
      <section
        aria-label="30-Day Vessel Telemetry and Performance Analytics"
        className="rounded-2xl bg-[#07141F] border border-[#1677A8]/40 shadow-2xl overflow-hidden"
      >
        {/* Analytics Header & Interactive Controls */}
        <div className="p-5 sm:p-6 border-b border-[#1677A8]/30 bg-gradient-to-r from-[#050E16] via-[#07141F] to-[#0D202D] flex flex-col lg:flex-row lg:items-center justify-between gap-4">
          <div className="space-y-1">
            <div className="flex flex-wrap items-center gap-2.5">
              <div className="w-8 h-8 rounded-lg bg-[#1677A8]/20 border border-[#38BDF8]/40 flex items-center justify-center text-[#38BDF8]">
                <BarChart3 className="w-4 h-4" />
              </div>
              <h2 className="text-base sm:text-lg font-black font-heading text-white uppercase tracking-tight">
                30-Day Telemetry &amp; Performance Analytics
              </h2>
              <span className="px-2.5 py-0.5 rounded-full text-[11px] font-mono font-bold bg-[#1677A8]/25 text-[#38BDF8] border border-[#38BDF8]/30">
                {vesselName}
              </span>
              <button
                type="button"
                onClick={() => setIsLiveTelemetry(prev => !prev)}
                className={`inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full text-[10px] font-mono font-bold border transition-colors cursor-pointer ${
                  isLiveTelemetry
                    ? 'bg-[#54D68C]/15 text-[#54D68C] border-[#54D68C]/40 hover:bg-[#54D68C]/25'
                    : 'bg-slate-800/80 text-slate-400 border-slate-600/40 hover:text-white'
                }`}
                title="Toggle real-time AIS telemetry feed updates"
              >
                <span className={`w-1.5 h-1.5 rounded-full ${isLiveTelemetry ? 'bg-[#54D68C] animate-pulse' : 'bg-slate-500'}`} />
                {isLiveTelemetry ? `LIVE FEED • ${liveTick.updatedAt}` : 'LIVE PAUSED'}
              </button>
            </div>
            <p className="text-xs text-[#A8B3BA] font-mono">
              Real-time AIS speed over ground, bunker fuel consumption vs. eco-baseline, and 30-day schedule ETA adherence for {vesselImo}.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            {/* Metric Focus Switcher */}
            <div className="inline-flex rounded-xl bg-[#050E16] p-1 border border-[#1677A8]/30 text-[11px] font-mono">
              {[
                { id: 'all', label: 'All Metrics' },
                { id: 'speed_fuel', label: 'Speed & Fuel' },
                { id: 'eta', label: 'ETA Accuracy' }
              ].map((tab) => (
                <button
                  key={tab.id}
                  type="button"
                  onClick={() => setTelemetryView(tab.id as 'all' | 'speed_fuel' | 'eta')}
                  className={`px-2.5 py-1 rounded-lg font-bold transition-colors cursor-pointer ${
                    telemetryView === tab.id
                      ? 'bg-[#1677A8] text-white shadow-sm'
                      : 'text-[#A8B3BA] hover:text-white'
                  }`}
                >
                  {tab.label}
                </button>
              ))}
            </div>

            {/* Timeframe Window Switcher */}
            <div className="inline-flex rounded-xl bg-[#050E16] p-1 border border-[#1677A8]/30 text-[11px] font-mono">
              {(['30D', '14D', '7D'] as const).map((range) => (
                <button
                  key={range}
                  type="button"
                  onClick={() => setTelemetryWindow(range)}
                  className={`px-2.5 py-1 rounded-lg font-bold transition-colors cursor-pointer flex items-center gap-1 ${
                    telemetryWindow === range
                      ? 'bg-[#54D68C] text-[#050E16]'
                      : 'text-[#A8B3BA] hover:text-white'
                  }`}
                >
                  <Calendar className="w-3 h-3" />
                  {range}
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* 4 Summary Telemetry KPI Strip */}
        <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-3 p-5 pb-2">
          <div className="rounded-xl bg-[#050E16] border border-[#1677A8]/30 p-3.5 space-y-1">
            <div className="flex items-center justify-between text-[11px] font-mono text-[#A8B3BA] uppercase">
              <span className="flex items-center gap-1.5">
                <Gauge className="w-3.5 h-3.5 text-[#38BDF8]" />
                Real-Time Speed (SOG)
              </span>
              <span className="text-[#38BDF8] font-bold">LIVE</span>
            </div>
            <div className="flex items-baseline gap-2">
              <span className="text-2xl font-black font-heading text-white">{telemetrySummary.liveSpeed}</span>
              <span className="text-xs font-mono text-[#38BDF8]">knots</span>
            </div>
            <div className="text-[11px] font-mono text-[#A8B3BA]">
              {telemetryWindow} Avg: <strong className="text-white">{telemetrySummary.avgSpeed} kts</strong> • Eco Target {telemetrySummary.targetSpeed} kts
            </div>
          </div>

          <div className="rounded-xl bg-[#050E16] border border-[#1677A8]/30 p-3.5 space-y-1">
            <div className="flex items-center justify-between text-[11px] font-mono text-[#A8B3BA] uppercase">
              <span className="flex items-center gap-1.5">
                <Flame className="w-3.5 h-3.5 text-amber-400" />
                Fuel Consumption
              </span>
              <span className="text-amber-300 font-bold">VLSFO</span>
            </div>
            <div className="flex items-baseline gap-2">
              <span className="text-2xl font-black font-heading text-white">{telemetrySummary.liveFuel}</span>
              <span className="text-xs font-mono text-amber-300">MT / day</span>
            </div>
            <div className="text-[11px] font-mono text-[#A8B3BA]">
              {telemetryWindow} Total: <strong className="text-white">{telemetrySummary.totalFuel} MT</strong> • Avg {telemetrySummary.avgFuel} MT/d
            </div>
          </div>

          <div className="rounded-xl bg-[#050E16] border border-[#1677A8]/30 p-3.5 space-y-1">
            <div className="flex items-center justify-between text-[11px] font-mono text-[#A8B3BA] uppercase">
              <span className="flex items-center gap-1.5">
                <Target className="w-3.5 h-3.5 text-[#54D68C]" />
                ETA Accuracy
              </span>
              <span className="text-[#54D68C] font-bold">SLA 95%</span>
            </div>
            <div className="flex items-baseline gap-2">
              <span className="text-2xl font-black font-heading text-[#54D68C]">{telemetrySummary.liveEtaAccuracy}%</span>
              <span className="text-xs font-mono text-[#A8B3BA]">confidence</span>
            </div>
            <div className="text-[11px] font-mono text-[#A8B3BA]">
              {telemetryWindow} Mean: <strong className="text-white">{telemetrySummary.avgEtaAccuracy}%</strong> • ±{telemetrySummary.avgVarianceMins} min variance
            </div>
          </div>

          <div className="rounded-xl bg-[#050E16] border border-[#1677A8]/30 p-3.5 space-y-1">
            <div className="flex items-center justify-between text-[11px] font-mono text-[#A8B3BA] uppercase">
              <span className="flex items-center gap-1.5">
                <Zap className="w-3.5 h-3.5 text-[#38BDF8]" />
                Eco-Routing Delta
              </span>
              <span className="text-[#54D68C] font-bold">OPTIMIZED</span>
            </div>
            <div className="flex items-baseline gap-2">
              <span className={`text-2xl font-black font-heading ${Number(telemetrySummary.fuelSavedMt) >= 0 ? 'text-[#54D68C]' : 'text-amber-300'}`}>
                {Number(telemetrySummary.fuelSavedMt) >= 0 ? `+${telemetrySummary.fuelSavedMt}` : telemetrySummary.fuelSavedMt}
              </span>
              <span className="text-xs font-mono text-[#A8B3BA]">MT vs baseline</span>
            </div>
            <div className="text-[11px] font-mono text-[#A8B3BA]">
              Route: <strong className="text-white">{vesselRoute}</strong>
            </div>
          </div>
        </div>

        {/* Recharts Charts Grid */}
        <div
          className={`p-5 grid gap-5 ${
            telemetryView === 'all' ? 'grid-cols-1 xl:grid-cols-2' : 'grid-cols-1'
          }`}
        >
          {/* CHART 1: Speed Over Ground (knots) & Fuel Consumption (MT/day) */}
          {(telemetryView === 'all' || telemetryView === 'speed_fuel') && (
            <div className="rounded-xl bg-[#050E16] border border-[#1677A8]/30 p-4 space-y-3">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <div>
                  <h3 className="text-xs sm:text-sm font-mono font-bold text-white uppercase tracking-wider flex items-center gap-2">
                    <TrendingUp className="w-4 h-4 text-[#38BDF8]" />
                    Vessel Speed (kts) vs. Fuel Consumption (MT/day)
                  </h3>
                  <p className="text-[11px] font-mono text-[#A8B3BA]">
                    Dual-axis correlation across the last {telemetryWindow === '30D' ? '30 days' : telemetryWindow === '14D' ? '14 days' : '7 days'} with eco-burn baseline
                  </p>
                </div>
                <div className="flex items-center gap-3 text-[10px] font-mono">
                  <span className="inline-flex items-center gap-1 text-[#38BDF8]">
                    <span className="w-2.5 h-2.5 rounded-sm bg-[#38BDF8]" /> Speed (kts)
                  </span>
                  <span className="inline-flex items-center gap-1 text-amber-300">
                    <span className="w-2.5 h-2.5 rounded-sm bg-[#F59E0B]" /> Fuel (MT/d)
                  </span>
                </div>
              </div>

              <div className="h-72 w-full">
                <ResponsiveContainer width="100%" height="100%">
                  <ComposedChart data={visibleTelemetrySeries} margin={{ top: 10, right: 8, left: -12, bottom: 0 }}>
                    <defs>
                      <linearGradient id="vesselSpeedGradient" x1="0" y1="0" x2="0" y2="1">
                        <stop offset="5%" stopColor="#38BDF8" stopOpacity={0.35} />
                        <stop offset="95%" stopColor="#38BDF8" stopOpacity={0.02} />
                      </linearGradient>
                    </defs>
                    <CartesianGrid strokeDasharray="3 3" stroke="#1677A8" strokeOpacity={0.2} vertical={false} />
                    <XAxis
                      dataKey="dateLabel"
                      stroke="#A8B3BA"
                      fontSize={10}
                      tickLine={false}
                      axisLine={{ stroke: '#1677A8', strokeOpacity: 0.35 }}
                      minTickGap={16}
                    />
                    <YAxis
                      yAxisId="speed"
                      stroke="#38BDF8"
                      fontSize={10}
                      tickLine={false}
                      axisLine={false}
                      domain={[0, 26]}
                      unit=" kt"
                    />
                    <YAxis
                      yAxisId="fuel"
                      orientation="right"
                      stroke="#F59E0B"
                      fontSize={10}
                      tickLine={false}
                      axisLine={false}
                      domain={[0, 'dataMax + 15']}
                      unit=" MT"
                    />
                    <Tooltip content={<TelemetryCustomTooltip />} />
                    <Legend
                      wrapperStyle={{ fontSize: '11px', fontFamily: 'monospace', paddingTop: '8px' }}
                    />
                    <Bar
                      yAxisId="fuel"
                      dataKey="fuelMtPerDay"
                      name="Fuel Burn (MT/d)"
                      fill="#F59E0B"
                      fillOpacity={0.55}
                      radius={[4, 4, 0, 0]}
                      barSize={telemetryWindow === '30D' ? 9 : 16}
                    />
                    <Line
                      yAxisId="fuel"
                      type="monotone"
                      dataKey="ecoBaselineMt"
                      name="Eco Baseline (MT/d)"
                      stroke="#F59E0B"
                      strokeDasharray="4 4"
                      strokeWidth={1.5}
                      dot={false}
                    />
                    <Area
                      yAxisId="speed"
                      type="monotone"
                      dataKey="speedKnots"
                      name="Speed Over Ground (kts)"
                      stroke="#38BDF8"
                      strokeWidth={2.5}
                      fill="url(#vesselSpeedGradient)"
                      activeDot={{ r: 5, fill: '#38BDF8', stroke: '#050E16', strokeWidth: 2 }}
                    />
                  </ComposedChart>
                </ResponsiveContainer>
              </div>
            </div>
          )}

          {/* CHART 2: 30-Day ETA Accuracy & Schedule Adherence */}
          {(telemetryView === 'all' || telemetryView === 'eta') && (
            <div className="rounded-xl bg-[#050E16] border border-[#1677A8]/30 p-4 space-y-3">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <div>
                  <h3 className="text-xs sm:text-sm font-mono font-bold text-white uppercase tracking-wider flex items-center gap-2">
                    <Clock className="w-4 h-4 text-[#54D68C]" />
                    ETA Accuracy &amp; Berth Window Adherence (%)
                  </h3>
                  <p className="text-[11px] font-mono text-[#A8B3BA]">
                    Predictive arrival confidence vs. 95% terminal SLA threshold over {telemetryWindow === '30D' ? '30 days' : telemetryWindow === '14D' ? '14 days' : '7 days'}
                  </p>
                </div>
                <span className="px-2 py-0.5 rounded bg-[#54D68C]/15 border border-[#54D68C]/30 text-[10px] font-mono font-bold text-[#54D68C]">
                  SLA TARGET ≥ 95.0%
                </span>
              </div>

              <div className="h-72 w-full">
                <ResponsiveContainer width="100%" height="100%">
                  <AreaChart data={visibleTelemetrySeries} margin={{ top: 10, right: 12, left: -12, bottom: 0 }}>
                    <defs>
                      <linearGradient id="etaAccuracyGradient" x1="0" y1="0" x2="0" y2="1">
                        <stop offset="5%" stopColor="#54D68C" stopOpacity={0.42} />
                        <stop offset="95%" stopColor="#54D68C" stopOpacity={0.02} />
                      </linearGradient>
                    </defs>
                    <CartesianGrid strokeDasharray="3 3" stroke="#1677A8" strokeOpacity={0.2} vertical={false} />
                    <XAxis
                      dataKey="dateLabel"
                      stroke="#A8B3BA"
                      fontSize={10}
                      tickLine={false}
                      axisLine={{ stroke: '#1677A8', strokeOpacity: 0.35 }}
                      minTickGap={16}
                    />
                    <YAxis
                      stroke="#54D68C"
                      fontSize={10}
                      tickLine={false}
                      axisLine={false}
                      domain={[80, 100]}
                      unit="%"
                    />
                    <Tooltip content={<TelemetryCustomTooltip />} />
                    <Legend
                      wrapperStyle={{ fontSize: '11px', fontFamily: 'monospace', paddingTop: '8px' }}
                    />
                    <ReferenceLine
                      y={95}
                      stroke="#38BDF8"
                      strokeDasharray="5 4"
                      label={{
                        value: '95% SLA',
                        position: 'insideTopRight',
                        fill: '#38BDF8',
                        fontSize: 10,
                        fontFamily: 'monospace'
                      }}
                    />
                    <Area
                      type="monotone"
                      dataKey="etaAccuracyPercent"
                      name="ETA Accuracy (%)"
                      stroke="#54D68C"
                      strokeWidth={2.5}
                      fill="url(#etaAccuracyGradient)"
                      activeDot={{ r: 5, fill: '#54D68C', stroke: '#050E16', strokeWidth: 2 }}
                    />
                  </AreaChart>
                </ResponsiveContainer>
              </div>
            </div>
          )}
        </div>
      </section>

    </div>
  );
};
