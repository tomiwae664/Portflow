import React, { useState, useMemo, useEffect } from 'react';
import { 
  BarChart3, 
  TrendingUp, 
  TrendingDown, 
  Clock, 
  Zap, 
  ShieldCheck, 
  AlertTriangle, 
  Calendar, 
  Download, 
  Filter, 
  Leaf, 
  Activity, 
  Layers, 
  Ship, 
  Boxes, 
  Anchor, 
  Compass, 
  ArrowUpRight, 
  ArrowDownRight, 
  RefreshCw, 
  Gauge, 
  CheckCircle2, 
  FileSpreadsheet, 
  FileText, 
  Search, 
  Sparkles, 
  Maximize2, 
  Share2, 
  Info, 
  Radio, 
  Grid3X3, 
  SlidersHorizontal, 
  RotateCcw,
  X,
  ChevronDown,
  ChevronRight,
  Truck,
  ArrowRight
} from 'lucide-react';
import { 
  ResponsiveContainer, 
  AreaChart, 
  Area, 
  XAxis, 
  YAxis, 
  Tooltip, 
  CartesianGrid, 
  BarChart, 
  Bar, 
  Legend, 
  LineChart, 
  Line,
  ComposedChart,
  ReferenceLine,
  Cell
} from 'recharts';

// ─────────────────────────────────────────────────────────────
// DATA TYPES
// ─────────────────────────────────────────────────────────────

export type DateFilterPreset = 'today' | '7d' | '30d' | 'q3' | 'ytd' | 'custom';
export type TerminalFilter = 'All' | 'Maasvlakte II' | 'Euromax Gateway' | 'APM Pier 400' | 'Delta Dedicated' | 'Waalhaven South';
export type VesselClassFilter = 'All' | 'Ultra Large (ULCV)' | 'Neo-Panamax' | 'Feeder Shuttles' | 'Bulk & Tankers';
export type CargoTypeFilter = 'All' | 'Dry Container (TEU)' | 'Refrigerated (Reefer)' | 'Hazardous (IMDG)' | 'Liquid Bulk' | 'Breakbulk';

export interface OperationalMetricRow {
  id: string;
  category: 'Quayside' | 'Yard & Storage' | 'Gate & Intermodal' | 'Environmental & Safety';
  metric: string;
  subtext: string;
  current: string;
  currentValue: number;
  previous: string;
  previousValue: number;
  unit: string;
  changePercent: number;
  isPositiveGood: boolean;
  trend: 'Optimal' | 'Improving' | 'Watch' | 'Critical';
  sparkline: number[];
}

// ─────────────────────────────────────────────────────────────
// COMPONENT IMPLEMENTATION
// ─────────────────────────────────────────────────────────────

export const CapacityAnalytics: React.FC = () => {
  // ─── Filter States ─────────────────────────────────────────
  const [dateFilter, setDateFilter] = useState<DateFilterPreset>('7d');
  const [terminalFilter, setTerminalFilter] = useState<TerminalFilter>('All');
  const [vesselFilter, setVesselFilter] = useState<VesselClassFilter>('All');
  const [cargoFilter, setCargoFilter] = useState<CargoTypeFilter>('All');
  
  // Custom Date Picker Modal
  const [startDate, setStartDate] = useState<string>('2026-08-17');
  const [endDate, setEndDate] = useState<string>('2026-08-24');
  const [isDatePickerOpen, setIsDatePickerOpen] = useState<boolean>(false);

  // Table Category Filter & Search
  const [tableCategory, setTableCategory] = useState<string>('All');
  const [tableSearch, setTableSearch] = useState<string>('');
  const [sortField, setSortField] = useState<'metric' | 'current' | 'change'>('metric');
  const [sortOrder, setSortOrder] = useState<'asc' | 'desc'>('asc');

  // Live Auto-Refresh State
  const [isLiveAutoRefresh, setIsLiveAutoRefresh] = useState<boolean>(true);
  const [lastRefreshedAt, setLastRefreshedAt] = useState<string>('Just now (15:20 UTC)');
  const [toastMessage, setToastMessage] = useState<string | null>(null);

  // Operational Action Modal / Export Modal
  const [isExportModalOpen, setIsExportModalOpen] = useState<boolean>(false);
  const [selectedMetricDetail, setSelectedMetricDetail] = useState<OperationalMetricRow | null>(null);

  const showToast = (msg: string) => {
    setToastMessage(msg);
    setTimeout(() => setToastMessage(null), 3500);
  };

  // ─── Filter Multipliers to dynamically recalibrate data ───
  const filterMultiplier = useMemo(() => {
    let factor = 1.0;
    if (dateFilter === 'today') factor *= 0.18;
    if (dateFilter === '7d') factor *= 1.0;
    if (dateFilter === '30d') factor *= 3.8;
    if (dateFilter === 'q3') factor *= 9.2;
    if (dateFilter === 'ytd') factor *= 24.5;

    if (terminalFilter === 'Maasvlakte II') factor *= 0.38;
    if (terminalFilter === 'Euromax Gateway') factor *= 0.32;
    if (terminalFilter === 'APM Pier 400') factor *= 0.18;
    if (terminalFilter === 'Delta Dedicated') factor *= 0.12;

    if (vesselFilter === 'Ultra Large (ULCV)') factor *= 0.65;
    if (vesselFilter === 'Neo-Panamax') factor *= 0.25;
    if (vesselFilter === 'Feeder Shuttles') factor *= 0.10;

    if (cargoFilter === 'Refrigerated (Reefer)') factor *= 0.22;
    if (cargoFilter === 'Hazardous (IMDG)') factor *= 0.14;

    return factor;
  }, [dateFilter, terminalFilter, vesselFilter, cargoFilter]);

  // ─── 1. KPI Cards Computed ─────────────────────────────────
  const kpiData = useMemo(() => {
    const isToday = dateFilter === 'today';
    const baseVessels = isToday ? 28 : Math.round(142 * (filterMultiplier > 2 ? Math.min(filterMultiplier * 0.4, 4.2) : 1));
    const atBerth = Math.round(baseVessels * 0.22);
    const inbound = Math.round(baseVessels * 0.11);
    const anchored = Math.round(baseVessels * 0.06);

    const baseTeu = Math.round(486250 * (filterMultiplier > 2 ? filterMultiplier * 0.35 : (dateFilter === 'today' ? 0.14 : 1)));
    const tonnage = (baseTeu * 0.0132).toFixed(2);

    const avgTat = (18.6 * (terminalFilter === 'Maasvlakte II' ? 0.94 : terminalFilter === 'APM Pier 400' ? 1.08 : 1.0)).toFixed(1);
    const targetTat = 21.0;
    const tatDiffHours = (targetTat - parseFloat(avgTat)).toFixed(1);
    const tatDiffPercent = ((parseFloat(tatDiffHours) / targetTat) * 100).toFixed(1);

    const capacityPercent = (78.4 * (terminalFilter === 'Maasvlakte II' ? 1.04 : terminalFilter === 'Waalhaven South' ? 0.88 : 1.0)).toFixed(1);
    const activeBerths = terminalFilter === 'All' ? '14 / 18' : '4 / 4';

    return {
      totalVessels: {
        value: baseVessels,
        split: `${atBerth} At Berth • ${inbound} Inbound • ${anchored} In Anchorage`,
        change: '+8.4%',
        isPositive: true,
        reliability: '96.4% On-Time Berthing',
      },
      cargoVolume: {
        value: `${baseTeu.toLocaleString()} TEU`,
        tonnage: `${tonnage}M Metric Tons`,
        split: '43% Import • 38% Export • 19% Transshipment',
        change: '+12.3%',
        isPositive: true,
        reefers: '14,820 Reefer Moves',
      },
      averageTurnaround: {
        value: `${avgTat} Hours`,
        target: `Target: ${targetTat.toFixed(1)}h`,
        change: `-${tatDiffHours}h (-${tatDiffPercent}%)`,
        isPositive: true,
        split: '15.8h Berth Working • 2.8h Pilot & Mooring',
        craneRate: '34.2 moves/hr GCR',
      },
      portCapacity: {
        value: `${capacityPercent}%`,
        sub: `${activeBerths} Berths Operating`,
        change: '-5.7% Congestion Buffer',
        isPositive: true,
        split: '74.8% Yard Stack • 81.2% Quayside',
        status: parseFloat(capacityPercent) > 85 ? 'HIGH CONGESTION' : 'OPTIMAL EFFICIENCY',
      }
    };
  }, [dateFilter, filterMultiplier, terminalFilter]);

  // ─── 2. Chart Data: Vessel Traffic ─────────────────────────
  const vesselTrafficData = useMemo(() => {
    const basePoints = [
      { time: '00:00', arrivals: 4, atBerth: 12, departures: 3, anchored: 2, totalActive: 21 },
      { time: '04:00', arrivals: 6, atBerth: 14, departures: 2, anchored: 3, totalActive: 25 },
      { time: '08:00', arrivals: 12, atBerth: 16, departures: 8, anchored: 5, totalActive: 41 },
      { time: '12:00', arrivals: 15, atBerth: 18, departures: 11, anchored: 6, totalActive: 50 },
      { time: '16:00', arrivals: 11, atBerth: 17, departures: 9, anchored: 4, totalActive: 41 },
      { time: '20:00', arrivals: 8, atBerth: 15, departures: 6, anchored: 3, totalActive: 32 },
      { time: '23:59', arrivals: 5, atBerth: 13, departures: 4, anchored: 2, totalActive: 24 },
    ];

    if (dateFilter === '7d' || dateFilter === '30d') {
      return [
        { time: 'Mon Aug 18', arrivals: 22, atBerth: 14, departures: 18, anchored: 4, totalActive: 58 },
        { time: 'Tue Aug 19', arrivals: 28, atBerth: 16, departures: 24, anchored: 6, totalActive: 74 },
        { time: 'Wed Aug 20', arrivals: 34, atBerth: 18, departures: 30, anchored: 8, totalActive: 90 },
        { time: 'Thu Aug 21', arrivals: 31, atBerth: 17, departures: 29, anchored: 5, totalActive: 82 },
        { time: 'Fri Aug 22', arrivals: 38, atBerth: 18, departures: 35, anchored: 7, totalActive: 98 },
        { time: 'Sat Aug 23', arrivals: 26, atBerth: 15, departures: 22, anchored: 3, totalActive: 66 },
        { time: 'Sun Aug 24', arrivals: 29, atBerth: 16, departures: 27, anchored: 4, totalActive: 76 },
      ];
    }

    return basePoints;
  }, [dateFilter]);

  // ─── 3. Chart Data: Cargo Volume ───────────────────────────
  const cargoVolumeData = useMemo(() => {
    return [
      { category: 'Maasvlakte II', importTeu: 94200, exportTeu: 82100, transshipment: 41000, grossTonsK: 2840 },
      { category: 'Euromax Gateway', importTeu: 76400, exportTeu: 68500, transshipment: 32400, grossTonsK: 2280 },
      { category: 'APM Pier 400', importTeu: 45100, exportTeu: 39800, transshipment: 18900, grossTonsK: 1350 },
      { category: 'Delta Dedicated', importTeu: 38200, exportTeu: 32600, transshipment: 14200, grossTonsK: 1120 },
      { category: 'Waalhaven South', importTeu: 24100, exportTeu: 19400, transshipment: 8100, grossTonsK: 680 },
    ];
  }, []);

  // ─── 4. Chart Data: Port Utilization ───────────────────────
  const portUtilizationData = useMemo(() => {
    return [
      { time: '00:00', berthOccupancy: 68, yardDensity: 71, craneUtilization: 64, gateSaturation: 42 },
      { time: '04:00', berthOccupancy: 72, yardDensity: 73, craneUtilization: 70, gateSaturation: 48 },
      { time: '08:00', berthOccupancy: 84, yardDensity: 78, craneUtilization: 88, gateSaturation: 82 },
      { time: '12:00', berthOccupancy: 89, yardDensity: 82, craneUtilization: 94, gateSaturation: 91 },
      { time: '16:00', berthOccupancy: 82, yardDensity: 79, craneUtilization: 86, gateSaturation: 86 },
      { time: '20:00', berthOccupancy: 76, yardDensity: 75, craneUtilization: 78, gateSaturation: 62 },
      { time: '23:59', berthOccupancy: 70, yardDensity: 72, craneUtilization: 66, gateSaturation: 45 },
    ];
  }, []);

  // ─── 5. Chart Data: Average Turnaround Time (TAT) ──────────
  const turnaroundBenchmarkData = useMemo(() => {
    return [
      { vesselClass: 'ULCV (>18k TEU)', targetTAT: 26.0, actualTAT: 21.8, anchorageWait: 2.2, hoursSaved: 4.2 },
      { vesselClass: 'Neo-Panamax (10k-15k)', targetTAT: 22.0, actualTAT: 18.2, anchorageWait: 1.8, hoursSaved: 3.8 },
      { vesselClass: 'Post-Panamax (6k-9k)', targetTAT: 18.5, actualTAT: 15.1, anchorageWait: 1.4, hoursSaved: 3.4 },
      { vesselClass: 'Feeder Shuttle (<3k)', targetTAT: 12.0, actualTAT: 9.4, anchorageWait: 0.8, hoursSaved: 2.6 },
      { vesselClass: 'Bulk & Energy Tanker', targetTAT: 28.0, actualTAT: 23.5, anchorageWait: 3.1, hoursSaved: 4.5 },
    ];
  }, []);

  // ─── 6. Chart Data: Monthly Performance ────────────────────
  const monthlyPerformanceData = useMemo(() => {
    return [
      { month: 'Sep 25', teu: 412, grossCraneRate: 28.4, avgTAT: 22.6, carbonPerTeu: 18.2 },
      { month: 'Oct 25', teu: 428, grossCraneRate: 29.1, avgTAT: 22.1, carbonPerTeu: 17.8 },
      { month: 'Nov 25', teu: 440, grossCraneRate: 30.0, avgTAT: 21.4, carbonPerTeu: 17.4 },
      { month: 'Dec 25', teu: 462, grossCraneRate: 30.8, avgTAT: 20.8, carbonPerTeu: 16.9 },
      { month: 'Jan 26', teu: 435, grossCraneRate: 31.2, avgTAT: 20.5, carbonPerTeu: 16.4 },
      { month: 'Feb 26', teu: 448, grossCraneRate: 31.9, avgTAT: 20.0, carbonPerTeu: 15.9 },
      { month: 'Mar 26', teu: 465, grossCraneRate: 32.4, avgTAT: 19.6, carbonPerTeu: 15.5 },
      { month: 'Apr 26', teu: 472, grossCraneRate: 32.9, avgTAT: 19.2, carbonPerTeu: 15.1 },
      { month: 'May 26', teu: 480, grossCraneRate: 33.4, avgTAT: 18.9, carbonPerTeu: 14.8 },
      { month: 'Jun 26', teu: 489, grossCraneRate: 33.8, avgTAT: 18.8, carbonPerTeu: 14.5 },
      { month: 'Jul 26', teu: 494, grossCraneRate: 34.0, avgTAT: 18.7, carbonPerTeu: 14.3 },
      { month: 'Aug 26', teu: 508, grossCraneRate: 34.6, avgTAT: 18.4, carbonPerTeu: 14.1 },
    ];
  }, []);

  // ─── 7. Operational Data Table Rows ────────────────────────
  const operationalMetricsTable: OperationalMetricRow[] = useMemo(() => {
    return [
      {
        id: 'MTR-01',
        category: 'Quayside',
        metric: 'Berth Occupancy Rate',
        subtext: 'Percentage of active quay berth windows utilized',
        current: '78.4%',
        currentValue: 78.4,
        previous: '84.1%',
        previousValue: 84.1,
        unit: '%',
        changePercent: -5.7,
        isPositiveGood: true, // Lower is less congested
        trend: 'Optimal',
        sparkline: [82, 85, 84, 80, 79, 78.4],
      },
      {
        id: 'MTR-02',
        category: 'Quayside',
        metric: 'Average Vessel Turnaround (TAT)',
        subtext: 'Total elapsed hours from pilot-in to pilot-out',
        current: '18.6 hrs',
        currentValue: 18.6,
        previous: '21.0 hrs',
        previousValue: 21.0,
        unit: 'hrs',
        changePercent: -11.4,
        isPositiveGood: true, // Faster TAT is good
        trend: 'Improving',
        sparkline: [21.5, 20.8, 20.1, 19.4, 18.9, 18.6],
      },
      {
        id: 'MTR-03',
        category: 'Quayside',
        metric: 'Gross Crane Rate (GCR)',
        subtext: 'Average container lifts performed per STS crane-hour',
        current: '34.2 moves/hr',
        currentValue: 34.2,
        previous: '29.8 moves/hr',
        previousValue: 29.8,
        unit: 'moves/hr',
        changePercent: 14.8,
        isPositiveGood: true, // Higher is good
        trend: 'Improving',
        sparkline: [29.8, 30.5, 31.8, 32.9, 33.7, 34.2],
      },
      {
        id: 'MTR-04',
        category: 'Yard & Storage',
        metric: 'Yard Container Dwell Time',
        subtext: 'Average duration export/import boxes sit in yard stacks',
        current: '3.2 days',
        currentValue: 3.2,
        previous: '4.1 days',
        previousValue: 4.1,
        unit: 'days',
        changePercent: -22.0,
        isPositiveGood: true, // Shorter dwell is good
        trend: 'Optimal',
        sparkline: [4.2, 3.9, 3.7, 3.5, 3.3, 3.2],
      },
      {
        id: 'MTR-05',
        category: 'Gate & Intermodal',
        metric: 'Truck Gate Cycle Time (Ingate to Outgate)',
        subtext: 'OCR scan, optical safety check, RTG transfer, and exit',
        current: '22.4 mins',
        currentValue: 22.4,
        previous: '28.6 mins',
        previousValue: 28.6,
        unit: 'mins',
        changePercent: -21.7,
        isPositiveGood: true, // Shorter is good
        trend: 'Improving',
        sparkline: [28.6, 27.2, 25.4, 24.1, 23.0, 22.4],
      },
      {
        id: 'MTR-06',
        category: 'Gate & Intermodal',
        metric: 'Intermodal Rail On-Time Dispatch',
        subtext: 'Hinterland container shuttle trains departing on schedule',
        current: '95.8%',
        currentValue: 95.8,
        previous: '90.2%',
        previousValue: 90.2,
        unit: '%',
        changePercent: 6.2,
        isPositiveGood: true,
        trend: 'Optimal',
        sparkline: [89, 91, 92, 94, 95.1, 95.8],
      },
      {
        id: 'MTR-07',
        category: 'Quayside',
        metric: 'Anchorage Waiting Time (AWT)',
        subtext: 'Hours spent waiting at outer Maas roadstead for berth',
        current: '2.1 hrs',
        currentValue: 2.1,
        previous: '4.8 hrs',
        previousValue: 4.8,
        unit: 'hrs',
        changePercent: -56.3,
        isPositiveGood: true, // Lower is good
        trend: 'Optimal',
        sparkline: [4.8, 4.2, 3.6, 2.9, 2.4, 2.1],
      },
      {
        id: 'MTR-08',
        category: 'Yard & Storage',
        metric: 'Reefer Monitoring & Plug Saturation',
        subtext: '440V refrigerated container power connections engaged',
        current: '72.6%',
        currentValue: 72.6,
        previous: '79.1%',
        previousValue: 79.1,
        unit: '%',
        changePercent: -8.2,
        isPositiveGood: true,
        trend: 'Optimal',
        sparkline: [78, 77, 76, 74, 73, 72.6],
      },
      {
        id: 'MTR-09',
        category: 'Quayside',
        metric: 'Vessel Schedule Proforma Reliability',
        subtext: 'Arrivals adhering strictly to booked operational window',
        current: '96.8%',
        currentValue: 96.8,
        previous: '91.2%',
        previousValue: 91.2,
        unit: '%',
        changePercent: 6.1,
        isPositiveGood: true,
        trend: 'Improving',
        sparkline: [91.2, 92.5, 93.8, 95.0, 96.2, 96.8],
      },
      {
        id: 'MTR-10',
        category: 'Environmental & Safety',
        metric: 'Scope 1 & 2 Carbon Intensity per TEU',
        subtext: 'Kg of CO₂ equivalent emissions per container handled',
        current: '14.2 kg',
        currentValue: 14.2,
        previous: '16.8 kg',
        previousValue: 16.8,
        unit: 'kg',
        changePercent: -15.5,
        isPositiveGood: true, // Lower is greener
        trend: 'Optimal',
        sparkline: [17.0, 16.5, 15.8, 15.1, 14.6, 14.2],
      }
    ];
  }, []);

  // Filter & Sort Table Rows
  const filteredTableRows = useMemo(() => {
    let list = operationalMetricsTable.filter(r => {
      const matchesCategory = tableCategory === 'All' || r.category === tableCategory;
      const matchesSearch = 
        r.metric.toLowerCase().includes(tableSearch.toLowerCase()) ||
        r.subtext.toLowerCase().includes(tableSearch.toLowerCase()) ||
        r.category.toLowerCase().includes(tableSearch.toLowerCase());
      return matchesCategory && matchesSearch;
    });

    list.sort((a, b) => {
      if (sortField === 'metric') {
        return sortOrder === 'asc' ? a.metric.localeCompare(b.metric) : b.metric.localeCompare(a.metric);
      }
      if (sortField === 'current') {
        return sortOrder === 'asc' ? a.currentValue - b.currentValue : b.currentValue - a.currentValue;
      }
      if (sortField === 'change') {
        return sortOrder === 'asc' ? a.changePercent - b.changePercent : b.changePercent - a.changePercent;
      }
      return 0;
    });

    return list;
  }, [operationalMetricsTable, tableCategory, tableSearch, sortField, sortOrder]);

  // Export CSV Functionality
  const handleExportCSV = () => {
    const headers = ['Metric ID,Category,Metric Name,Current Value,Previous Value,Change Percent,Trend Status\n'];
    const rows = filteredTableRows.map(r => 
      `"${r.id}","${r.category}","${r.metric}","${r.current}","${r.previous}","${r.changePercent}%","${r.trend}"`
    );
    const csvContent = 'data:text/csv;charset=utf-8,' + headers.concat(rows).join('\n');
    const encodedUri = encodeURI(csvContent);
    const link = document.createElement('a');
    link.setAttribute('href', encodedUri);
    link.setAttribute('download', `PORTFLOW_Operational_Intelligence_${dateFilter.toUpperCase()}_2026.csv`);
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    showToast('Operational Metrics CSV Export Generated Successfully.');
    setIsExportModalOpen(false);
  };

  // Trigger Live Refresh Simulation
  const handleTriggerRefresh = () => {
    const now = new Date();
    setLastRefreshedAt(`Just now (${now.getUTCHours().toString().padStart(2, '0')}:${now.getUTCMinutes().toString().padStart(2, '0')} UTC)`);
    showToast('Telemetry & BI Engine Synchronized with Port TOS.');
  };

  // Reset all filters
  const handleResetFilters = () => {
    setDateFilter('7d');
    setTerminalFilter('All');
    setVesselFilter('All');
    setCargoFilter('All');
    setTableCategory('All');
    setTableSearch('');
    showToast('All operational intelligence filters reset to defaults.');
  };

  const activeFiltersCount = (terminalFilter !== 'All' ? 1 : 0) + (vesselFilter !== 'All' ? 1 : 0) + (cargoFilter !== 'All' ? 1 : 0) + (dateFilter !== '7d' ? 1 : 0);

  return (
    <div className="space-y-6 text-[#F4F6F3] font-sans antialiased" id="operational-intelligence-dashboard">
      
      {/* ─────────────────────────────────────────────────────────────
          PAGE TITLE & ENTERPRISE HEADER
          PAGE TITLE: Operational Intelligence
      ───────────────────────────────────────────────────────────── */}
      <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4 border-b border-[#1677A8]/30 pb-5">
        <div className="space-y-1">
          <div className="flex items-center gap-3 flex-wrap">
            <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-[#1677A8] to-[#54D68C] flex items-center justify-center p-2 shadow-lg shadow-[#1677A8]/30">
              <BarChart3 className="w-5 h-5 text-[#050E16]" />
            </div>
            
            <h1 className="text-2xl sm:text-3xl font-black font-heading tracking-tight text-white uppercase">
              Operational Intelligence
            </h1>

            <span className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full text-xs font-mono font-bold bg-[#54D68C]/15 text-[#54D68C] border border-[#54D68C]/30">
              <span className="w-2 h-2 rounded-full bg-[#54D68C] animate-pulse" />
              PORT TOS REAL-TIME BI ENGINE
            </span>
          </div>

          <p className="text-xs sm:text-sm text-[#A8B3BA] font-mono">
            High-precision maritime operations intelligence: Vessel throughput, berth dwell, crane productivity (GCR), yard density, and prescriptive turn-time radar.
          </p>
        </div>

        {/* Manager Controls: Shift Badge, Live Auto-Refresh & Export Tools */}
        <div className="flex items-center gap-2.5 shrink-0 flex-wrap">
          {/* Operations Shift Pill */}
          <div className="hidden xl:flex items-center gap-2 px-3 py-1.5 rounded-lg bg-[#07141F] border border-[#1677A8]/40 text-xs font-mono text-[#A8B3BA]">
            <Clock className="w-3.5 h-3.5 text-[#38BDF8]" />
            <span>Shift 2: <strong>14:00 – 22:00 UTC</strong></span>
            <span className="text-[#54D68C] font-bold">• Quay Op Lead: M. Van Der Meer</span>
          </div>

          {/* Live Sync Trigger */}
          <button
            onClick={handleTriggerRefresh}
            className="px-3 py-1.5 rounded-lg bg-[#0D202D] hover:bg-[#1677A8]/30 border border-[#1677A8]/50 text-xs font-mono text-[#38BDF8] flex items-center gap-1.5 transition-colors cursor-pointer"
            title="Refresh Live Metrics"
          >
            <RefreshCw className="w-3.5 h-3.5 animate-spin-hover" />
            <span className="hidden sm:inline">{lastRefreshedAt}</span>
          </button>

          {/* Export Report Trigger */}
          <button
            onClick={() => setIsExportModalOpen(true)}
            className="px-3.5 py-1.5 rounded-lg bg-[#1677A8] hover:bg-[#1677A8]/80 text-white text-xs font-mono font-bold flex items-center gap-1.5 transition-colors shadow-md shadow-[#1677A8]/30 cursor-pointer"
          >
            <Download className="w-3.5 h-3.5" />
            <span>Export BI Report</span>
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
          ENTERPRISE FILTERS BAR
          Filters: Date, Terminal, Vessel, Cargo Type
      ───────────────────────────────────────────────────────────── */}
      <div className="rounded-2xl bg-[#07141F] border border-[#1677A8]/40 p-4 shadow-xl space-y-3">
        <div className="flex items-center justify-between border-b border-[#1677A8]/20 pb-2.5">
          <div className="flex items-center gap-2 text-xs font-mono font-bold text-[#A8B3BA] uppercase tracking-wider">
            <Filter className="w-3.5 h-3.5 text-[#54D68C]" />
            <span>Operations Telemetry Filters & Scope Control</span>
            {activeFiltersCount > 0 && (
              <span className="px-2 py-0.5 rounded-full bg-[#1677A8] text-white text-[10px]">
                {activeFiltersCount} Active
              </span>
            )}
          </div>

          {activeFiltersCount > 0 && (
            <button
              onClick={handleResetFilters}
              className="text-[11px] font-mono text-[#54D68C] hover:underline flex items-center gap-1 cursor-pointer"
            >
              <RotateCcw className="w-3 h-3" />
              <span>Reset All Filters</span>
            </button>
          )}
        </div>

        {/* 4 Interactive Dropdown / Preset Selectors */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
          
          {/* 1. Date Filter */}
          <div className="space-y-1">
            <label className="text-[10px] font-mono uppercase text-[#A8B3BA] flex items-center justify-between">
              <span>1. Date Range</span>
              <Calendar className="w-3 h-3 text-[#38BDF8]" />
            </label>
            <div className="relative">
              <select
                value={dateFilter}
                onChange={(e) => {
                  const val = e.target.value as DateFilterPreset;
                  if (val === 'custom') {
                    setIsDatePickerOpen(true);
                  } else {
                    setDateFilter(val);
                  }
                }}
                className="w-full bg-[#050E16] border border-[#1677A8]/40 focus:border-[#54D68C] rounded-xl px-3 py-2 text-xs text-white font-mono appearance-none outline-none cursor-pointer"
              >
                <option value="today" className="bg-[#07141F]">Today (24h Live)</option>
                <option value="7d" className="bg-[#07141F]">Last 7 Days (Default)</option>
                <option value="30d" className="bg-[#07141F]">Last 30 Days (Rolling)</option>
                <option value="q3" className="bg-[#07141F]">Q3 2026 Quarter</option>
                <option value="ytd" className="bg-[#07141F]">Year to Date (2026 YTD)</option>
                <option value="custom" className="bg-[#07141F]">Custom Range...</option>
              </select>
              <ChevronDown className="w-3.5 h-3.5 text-[#A8B3BA] absolute right-3 top-1/2 -translate-y-1/2 pointer-events-none" />
            </div>
          </div>

          {/* 2. Terminal Filter */}
          <div className="space-y-1">
            <label className="text-[10px] font-mono uppercase text-[#A8B3BA] flex items-center justify-between">
              <span>2. Terminal Complex</span>
              <Anchor className="w-3 h-3 text-[#54D68C]" />
            </label>
            <div className="relative">
              <select
                value={terminalFilter}
                onChange={(e) => setTerminalFilter(e.target.value as TerminalFilter)}
                className="w-full bg-[#050E16] border border-[#1677A8]/40 focus:border-[#54D68C] rounded-xl px-3 py-2 text-xs text-white font-mono appearance-none outline-none cursor-pointer"
              >
                <option value="All" className="bg-[#07141F]">All Port Terminals (Unified)</option>
                <option value="Maasvlakte II" className="bg-[#07141F]">Maasvlakte II (Deepwater 1-4)</option>
                <option value="Euromax Gateway" className="bg-[#07141F]">Euromax Gateway (EM 1-4)</option>
                <option value="APM Pier 400" className="bg-[#07141F]">APM Terminals Pier 400</option>
                <option value="Delta Dedicated" className="bg-[#07141F]">Delta Dedicated Quay</option>
                <option value="Waalhaven South" className="bg-[#07141F]">Waalhaven South Hub</option>
              </select>
              <ChevronDown className="w-3.5 h-3.5 text-[#A8B3BA] absolute right-3 top-1/2 -translate-y-1/2 pointer-events-none" />
            </div>
          </div>

          {/* 3. Vessel Class Filter */}
          <div className="space-y-1">
            <label className="text-[10px] font-mono uppercase text-[#A8B3BA] flex items-center justify-between">
              <span>3. Vessel Class</span>
              <Ship className="w-3 h-3 text-[#38BDF8]" />
            </label>
            <div className="relative">
              <select
                value={vesselFilter}
                onChange={(e) => setVesselFilter(e.target.value as VesselClassFilter)}
                className="w-full bg-[#050E16] border border-[#1677A8]/40 focus:border-[#54D68C] rounded-xl px-3 py-2 text-xs text-white font-mono appearance-none outline-none cursor-pointer"
              >
                <option value="All" className="bg-[#07141F]">All Vessel Categories</option>
                <option value="Ultra Large (ULCV)" className="bg-[#07141F]">Ultra Large (ULCV &gt; 18k TEU)</option>
                <option value="Neo-Panamax" className="bg-[#07141F]">Neo-Panamax (10k–15k TEU)</option>
                <option value="Feeder Shuttles" className="bg-[#07141F]">Feeder Shuttles (&lt; 3k TEU)</option>
                <option value="Bulk & Tankers" className="bg-[#07141F]">Bulk Carriers &amp; LNG Tankers</option>
              </select>
              <ChevronDown className="w-3.5 h-3.5 text-[#A8B3BA] absolute right-3 top-1/2 -translate-y-1/2 pointer-events-none" />
            </div>
          </div>

          {/* 4. Cargo Type Filter */}
          <div className="space-y-1">
            <label className="text-[10px] font-mono uppercase text-[#A8B3BA] flex items-center justify-between">
              <span>4. Cargo Type</span>
              <Boxes className="w-3 h-3 text-amber-400" />
            </label>
            <div className="relative">
              <select
                value={cargoFilter}
                onChange={(e) => setCargoFilter(e.target.value as CargoTypeFilter)}
                className="w-full bg-[#050E16] border border-[#1677A8]/40 focus:border-[#54D68C] rounded-xl px-3 py-2 text-xs text-white font-mono appearance-none outline-none cursor-pointer"
              >
                <option value="All" className="bg-[#07141F]">All Cargo Types</option>
                <option value="Dry Container (TEU)" className="bg-[#07141F]">Dry Container (Standard TEU)</option>
                <option value="Refrigerated (Reefer)" className="bg-[#07141F]">Refrigerated (Reefer Cold Chain)</option>
                <option value="Hazardous (IMDG)" className="bg-[#07141F]">Hazardous (IMDG Class Dangerous)</option>
                <option value="Liquid Bulk" className="bg-[#07141F]">Liquid Bulk &amp; Petrochemicals</option>
                <option value="Breakbulk" className="bg-[#07141F]">Breakbulk &amp; Heavy Project</option>
              </select>
              <ChevronDown className="w-3.5 h-3.5 text-[#A8B3BA] absolute right-3 top-1/2 -translate-y-1/2 pointer-events-none" />
            </div>
          </div>

        </div>
      </div>

      {/* ─────────────────────────────────────────────────────────────
          4 KPI CARDS:
          Total Vessels | Cargo Volume | Average Turnaround | Port Capacity
      ───────────────────────────────────────────────────────────── */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        
        {/* KPI 1: Total Vessels */}
        <div className="p-5 rounded-2xl bg-gradient-to-b from-[#091B26] to-[#07141F] border border-[#1677A8]/40 shadow-xl space-y-3 relative overflow-hidden group hover:border-[#54D68C]/60 transition-all">
          <div className="absolute top-0 right-0 w-24 h-24 bg-[#54D68C]/5 rounded-full blur-2xl pointer-events-none" />
          
          <div className="flex items-center justify-between text-xs text-[#A8B3BA] font-mono">
            <span className="uppercase text-[11px] font-bold text-slate-300">Total Vessels</span>
            <div className="w-8 h-8 rounded-lg bg-[#050E16] border border-[#1677A8]/30 flex items-center justify-center text-[#54D68C]">
              <Ship className="w-4 h-4" />
            </div>
          </div>

          <div className="space-y-1">
            <div className="text-3xl font-black font-mono text-white tracking-tight flex items-baseline gap-2">
              <span>{kpiData.totalVessels.value}</span>
              <span className="text-xs font-mono font-bold text-[#54D68C] flex items-center">
                <ArrowUpRight className="w-3.5 h-3.5" />
                {kpiData.totalVessels.change}
              </span>
            </div>
            <div className="text-xs font-mono text-[#54D68C] font-semibold">
              {kpiData.totalVessels.reliability}
            </div>
          </div>

          <div className="pt-2 border-t border-[#1677A8]/20 text-[11px] text-[#A8B3BA] font-mono">
            {kpiData.totalVessels.split}
          </div>
        </div>

        {/* KPI 2: Cargo Volume */}
        <div className="p-5 rounded-2xl bg-gradient-to-b from-[#091B26] to-[#07141F] border border-[#1677A8]/40 shadow-xl space-y-3 relative overflow-hidden group hover:border-[#38BDF8]/60 transition-all">
          <div className="absolute top-0 right-0 w-24 h-24 bg-[#38BDF8]/5 rounded-full blur-2xl pointer-events-none" />
          
          <div className="flex items-center justify-between text-xs text-[#A8B3BA] font-mono">
            <span className="uppercase text-[11px] font-bold text-slate-300">Cargo Volume</span>
            <div className="w-8 h-8 rounded-lg bg-[#050E16] border border-[#1677A8]/30 flex items-center justify-center text-[#38BDF8]">
              <Boxes className="w-4 h-4" />
            </div>
          </div>

          <div className="space-y-1">
            <div className="text-2xl sm:text-3xl font-black font-mono text-white tracking-tight flex items-baseline gap-2">
              <span>{kpiData.cargoVolume.value}</span>
              <span className="text-xs font-mono font-bold text-[#54D68C] flex items-center">
                <ArrowUpRight className="w-3.5 h-3.5" />
                {kpiData.cargoVolume.change}
              </span>
            </div>
            <div className="text-xs font-mono text-[#38BDF8] font-semibold">
              {kpiData.cargoVolume.tonnage}
            </div>
          </div>

          <div className="pt-2 border-t border-[#1677A8]/20 text-[11px] text-[#A8B3BA] font-mono">
            {kpiData.cargoVolume.split}
          </div>
        </div>

        {/* KPI 3: Average Turnaround */}
        <div className="p-5 rounded-2xl bg-gradient-to-b from-[#091B26] to-[#07141F] border border-[#1677A8]/40 shadow-xl space-y-3 relative overflow-hidden group hover:border-[#54D68C]/60 transition-all">
          <div className="absolute top-0 right-0 w-24 h-24 bg-[#54D68C]/5 rounded-full blur-2xl pointer-events-none" />
          
          <div className="flex items-center justify-between text-xs text-[#A8B3BA] font-mono">
            <span className="uppercase text-[11px] font-bold text-slate-300">Average Turnaround</span>
            <div className="w-8 h-8 rounded-lg bg-[#050E16] border border-[#1677A8]/30 flex items-center justify-center text-[#54D68C]">
              <Clock className="w-4 h-4" />
            </div>
          </div>

          <div className="space-y-1">
            <div className="text-3xl font-black font-mono text-white tracking-tight flex items-baseline gap-2">
              <span>{kpiData.averageTurnaround.value}</span>
              <span className="text-xs font-mono font-bold text-[#54D68C] flex items-center">
                <ArrowDownRight className="w-3.5 h-3.5" />
                {kpiData.averageTurnaround.change}
              </span>
            </div>
            <div className="text-xs font-mono text-[#54D68C] font-semibold">
              {kpiData.averageTurnaround.craneRate}
            </div>
          </div>

          <div className="pt-2 border-t border-[#1677A8]/20 text-[11px] text-[#A8B3BA] font-mono">
            {kpiData.averageTurnaround.split}
          </div>
        </div>

        {/* KPI 4: Port Capacity */}
        <div className="p-5 rounded-2xl bg-gradient-to-b from-[#091B26] to-[#07141F] border border-[#1677A8]/40 shadow-xl space-y-3 relative overflow-hidden group hover:border-amber-400/60 transition-all">
          <div className="absolute top-0 right-0 w-24 h-24 bg-amber-400/5 rounded-full blur-2xl pointer-events-none" />
          
          <div className="flex items-center justify-between text-xs text-[#A8B3BA] font-mono">
            <span className="uppercase text-[11px] font-bold text-slate-300">Port Capacity</span>
            <div className="w-8 h-8 rounded-lg bg-[#050E16] border border-[#1677A8]/30 flex items-center justify-center text-amber-400">
              <Gauge className="w-4 h-4" />
            </div>
          </div>

          <div className="space-y-1">
            <div className="text-3xl font-black font-mono text-white tracking-tight flex items-baseline gap-2">
              <span>{kpiData.portCapacity.value}</span>
              <span className="text-xs font-mono font-bold text-[#54D68C] flex items-center">
                <ArrowDownRight className="w-3.5 h-3.5" />
                {kpiData.portCapacity.change}
              </span>
            </div>
            <div className="text-xs font-mono text-emerald-400 font-semibold">
              {kpiData.portCapacity.status}
            </div>
          </div>

          <div className="pt-2 border-t border-[#1677A8]/20 text-[11px] text-[#A8B3BA] font-mono">
            {kpiData.portCapacity.sub} • {kpiData.portCapacity.split}
          </div>
        </div>

      </div>

      {/* ─────────────────────────────────────────────────────────────
          CHARTS SECTION (5 REQUIRED SOPHISTICATED CHARTS)
          1. Vessel Traffic
          2. Cargo Volume
          3. Port Utilization
          4. Average Turnaround Time
          5. Monthly Performance
      ───────────────────────────────────────────────────────────── */}
      
      {/* Grid Row 1: Vessel Traffic (7 Cols) & Port Utilization (5 Cols) */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        
        {/* Chart 1: Vessel Traffic */}
        <div className="lg:col-span-7 p-5 rounded-2xl bg-[#07141F] border border-[#1677A8]/40 shadow-xl space-y-4">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
            <div>
              <span className="text-[10px] font-mono uppercase text-[#54D68C] tracking-wider font-bold">
                AIS Tracking &amp; Quay Allocation
              </span>
              <h3 className="text-base font-bold font-heading text-white">
                Vessel Traffic (Arrivals, Berths, Departures &amp; Queue)
              </h3>
            </div>
            
            <div className="flex items-center gap-3 text-[11px] font-mono flex-wrap">
              <span className="flex items-center gap-1 text-[#54D68C]">
                <span className="w-2.5 h-2.5 rounded-sm bg-[#54D68C]" /> Arrivals
              </span>
              <span className="flex items-center gap-1 text-[#38BDF8]">
                <span className="w-2.5 h-2.5 rounded-sm bg-[#38BDF8]" /> At Berth
              </span>
              <span className="flex items-center gap-1 text-purple-400">
                <span className="w-2.5 h-2.5 rounded-sm bg-purple-400" /> Departures
              </span>
              <span className="flex items-center gap-1 text-amber-400">
                <span className="w-2.5 h-2.5 rounded-sm bg-amber-400" /> Anchorage
              </span>
            </div>
          </div>

          <div className="h-68 w-full">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={vesselTrafficData} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
                <defs>
                  <linearGradient id="colorArrivals" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#54D68C" stopOpacity={0.4} />
                    <stop offset="95%" stopColor="#54D68C" stopOpacity={0.0} />
                  </linearGradient>
                  <linearGradient id="colorBerth" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#38BDF8" stopOpacity={0.3} />
                    <stop offset="95%" stopColor="#38BDF8" stopOpacity={0.0} />
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" stroke="#1677A8" strokeOpacity={0.2} />
                <XAxis dataKey="time" stroke="#A8B3BA" fontSize={11} fontFamily="monospace" />
                <YAxis stroke="#A8B3BA" fontSize={11} fontFamily="monospace" />
                <Tooltip
                  contentStyle={{
                    backgroundColor: '#050E16',
                    borderColor: '#1677A8',
                    borderRadius: '12px',
                    color: '#F4F6F3',
                    fontSize: '11px',
                    fontFamily: 'monospace',
                    boxShadow: '0 10px 25px rgba(0,0,0,0.5)',
                  }}
                />
                <Area type="monotone" dataKey="arrivals" stroke="#54D68C" strokeWidth={2} fillOpacity={1} fill="url(#colorArrivals)" name="Vessel Arrivals" />
                <Area type="monotone" dataKey="atBerth" stroke="#38BDF8" strokeWidth={2} fillOpacity={1} fill="url(#colorBerth)" name="Vessels at Berth" />
                <Line type="monotone" dataKey="departures" stroke="#C084FC" strokeWidth={2} dot={{ r: 3 }} name="Departures" />
                <Line type="monotone" dataKey="anchored" stroke="#FBBF24" strokeWidth={2} strokeDasharray="4 4" dot={{ r: 2 }} name="Anchorage Wait" />
              </AreaChart>
            </ResponsiveContainer>
          </div>

          <div className="grid grid-cols-3 gap-2 pt-2 border-t border-[#1677A8]/20 text-center text-xs font-mono">
            <div className="p-2 rounded bg-[#050E16] border border-[#1677A8]/20">
              <span className="text-[10px] text-[#A8B3BA] block uppercase">Peak Hourly Load</span>
              <span className="font-bold text-white">50 Active Vessels (12:00 UTC)</span>
            </div>
            <div className="p-2 rounded bg-[#050E16] border border-[#1677A8]/20">
              <span className="text-[10px] text-[#A8B3BA] block uppercase">Anchorage Dwell</span>
              <span className="font-bold text-[#54D68C]">2.1 hrs (-56% vs normal)</span>
            </div>
            <div className="p-2 rounded bg-[#050E16] border border-[#1677A8]/20">
              <span className="text-[10px] text-[#A8B3BA] block uppercase">Pilot Rendezvous</span>
              <span className="font-bold text-[#38BDF8]">99.1% On-Schedule</span>
            </div>
          </div>
        </div>

        {/* Chart 3: Port Utilization */}
        <div className="lg:col-span-5 p-5 rounded-2xl bg-[#07141F] border border-[#1677A8]/40 shadow-xl space-y-4">
          <div className="flex items-center justify-between">
            <div>
              <span className="text-[10px] font-mono uppercase text-[#38BDF8] tracking-wider font-bold">
                Capacity Saturation
              </span>
              <h3 className="text-base font-bold font-heading text-white">
                Port Utilization &amp; Safety Thresholds
              </h3>
            </div>
            <span className="text-xs font-mono px-2 py-0.5 rounded bg-emerald-500/20 text-emerald-300 border border-emerald-500/30">
              Buffer: 21.6%
            </span>
          </div>

          <div className="h-68 w-full">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={portUtilizationData} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
                <CartesianGrid strokeDasharray="3 3" stroke="#1677A8" strokeOpacity={0.2} />
                <XAxis dataKey="time" stroke="#A8B3BA" fontSize={11} fontFamily="monospace" />
                <YAxis stroke="#A8B3BA" fontSize={11} fontFamily="monospace" unit="%" domain={[0, 100]} />
                <Tooltip
                  contentStyle={{
                    backgroundColor: '#050E16',
                    borderColor: '#1677A8',
                    borderRadius: '12px',
                    color: '#F4F6F3',
                    fontSize: '11px',
                    fontFamily: 'monospace',
                  }}
                />
                <ReferenceLine y={85} stroke="#EF4444" strokeDasharray="4 4" label={{ value: '85% Congestion Risk Warning', fill: '#EF4444', fontSize: 10, position: 'top' }} />
                <Area type="monotone" dataKey="berthOccupancy" stroke="#54D68C" strokeWidth={2} fill="#54D68C" fillOpacity={0.2} name="Berth Saturation %" />
                <Area type="monotone" dataKey="craneUtilization" stroke="#38BDF8" strokeWidth={2} fill="#38BDF8" fillOpacity={0.15} name="Crane Utilization %" />
                <Line type="monotone" dataKey="yardDensity" stroke="#F59E0B" strokeWidth={2} dot={{ r: 2 }} name="Yard Density %" />
              </AreaChart>
            </ResponsiveContainer>
          </div>

          <div className="p-2.5 rounded-xl bg-[#050E16] border border-[#1677A8]/30 text-xs text-[#A8B3BA] flex items-center justify-between font-mono">
            <div className="flex items-center gap-2">
              <ShieldCheck className="w-4 h-4 text-[#54D68C] shrink-0" />
              <span>All 5 container terminals are operating within the target green safety window (&lt; 85%).</span>
            </div>
          </div>
        </div>

      </div>

      {/* Grid Row 2: Cargo Volume (6 Cols) & Average Turnaround Time (6 Cols) */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        
        {/* Chart 2: Cargo Volume */}
        <div className="lg:col-span-6 p-5 rounded-2xl bg-[#07141F] border border-[#1677A8]/40 shadow-xl space-y-4">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
            <div>
              <span className="text-[10px] font-mono uppercase text-[#54D68C] tracking-wider font-bold">
                Throughput Breakdown
              </span>
              <h3 className="text-base font-bold font-heading text-white">
                Cargo Volume by Terminal (TEU &amp; Gross Tonnage)
              </h3>
            </div>
            
            <div className="flex items-center gap-2 text-[10px] font-mono">
              <span className="flex items-center gap-1 text-[#1677A8]">
                <span className="w-2 h-2 rounded bg-[#1677A8]" /> Import
              </span>
              <span className="flex items-center gap-1 text-[#54D68C]">
                <span className="w-2 h-2 rounded bg-[#54D68C]" /> Export
              </span>
              <span className="flex items-center gap-1 text-[#38BDF8]">
                <span className="w-2 h-2 rounded bg-[#38BDF8]" /> Transshipment
              </span>
            </div>
          </div>

          <div className="h-68 w-full">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={cargoVolumeData} margin={{ top: 10, right: 10, left: -10, bottom: 0 }}>
                <CartesianGrid strokeDasharray="3 3" stroke="#1677A8" strokeOpacity={0.2} />
                <XAxis dataKey="category" stroke="#A8B3BA" fontSize={10} fontFamily="monospace" tickFormatter={(v) => v.split(' ')[0]} />
                <YAxis stroke="#A8B3BA" fontSize={11} fontFamily="monospace" tickFormatter={(v) => `${(v/1000).toFixed(0)}k`} />
                <Tooltip
                  contentStyle={{
                    backgroundColor: '#050E16',
                    borderColor: '#1677A8',
                    borderRadius: '12px',
                    color: '#F4F6F3',
                    fontSize: '11px',
                    fontFamily: 'monospace',
                  }}
                  formatter={(val: number) => [`${val.toLocaleString()} TEU`, '']}
                />
                <Legend wrapperStyle={{ fontSize: '11px', fontFamily: 'monospace' }} />
                <Bar dataKey="importTeu" fill="#1677A8" name="Import TEU" stackId="a" radius={[0, 0, 0, 0]} />
                <Bar dataKey="exportTeu" fill="#54D68C" name="Export TEU" stackId="a" radius={[0, 0, 0, 0]} />
                <Bar dataKey="transshipment" fill="#38BDF8" name="Transshipment" stackId="a" radius={[4, 4, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>

          <div className="flex items-center justify-between text-xs font-mono text-[#A8B3BA] pt-2 border-t border-[#1677A8]/20">
            <span>Maasvlakte II leads volume with <strong>217.3k TEU</strong> handled</span>
            <span className="text-[#54D68C] font-bold">+14.2% YoY growth</span>
          </div>
        </div>

        {/* Chart 4: Average Turnaround Time */}
        <div className="lg:col-span-6 p-5 rounded-2xl bg-[#07141F] border border-[#1677A8]/40 shadow-xl space-y-4">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
            <div>
              <span className="text-[10px] font-mono uppercase text-[#38BDF8] tracking-wider font-bold">
                Efficiency Benchmark
              </span>
              <h3 className="text-base font-bold font-heading text-white">
                Average Turnaround Time: Target vs. PORTFLOW Actual
              </h3>
            </div>
            <span className="text-xs font-mono text-[#54D68C] font-bold">
              -3.7 Hours Average Savings
            </span>
          </div>

          <div className="h-68 w-full">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={turnaroundBenchmarkData} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
                <CartesianGrid strokeDasharray="3 3" stroke="#1677A8" strokeOpacity={0.2} />
                <XAxis dataKey="vesselClass" stroke="#A8B3BA" fontSize={10} fontFamily="monospace" tickFormatter={(v) => v.split(' ')[0]} />
                <YAxis stroke="#A8B3BA" fontSize={11} fontFamily="monospace" unit="h" />
                <Tooltip
                  contentStyle={{
                    backgroundColor: '#050E16',
                    borderColor: '#1677A8',
                    borderRadius: '12px',
                    color: '#F4F6F3',
                    fontSize: '11px',
                    fontFamily: 'monospace',
                  }}
                  formatter={(val: number) => [`${val} Hours`, '']}
                />
                <Legend wrapperStyle={{ fontSize: '11px', fontFamily: 'monospace' }} />
                <Bar dataKey="targetTAT" fill="#1677A8" name="Charter Target (Hours)" radius={[4, 4, 0, 0]} />
                <Bar dataKey="actualTAT" fill="#54D68C" name="PORTFLOW Actual TAT" radius={[4, 4, 0, 0]} />
                <Bar dataKey="anchorageWait" fill="#FBBF24" name="Anchorage Queue Wait" radius={[4, 4, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>

          <div className="flex items-center justify-between text-xs font-mono text-[#A8B3BA] pt-2 border-t border-[#1677A8]/20">
            <span>ULCV Turnaround compressed from 26.0h down to <strong>21.8h</strong></span>
            <span className="text-[#38BDF8] font-bold">$1.4M saved in charter idling</span>
          </div>
        </div>

      </div>

      {/* Grid Row 3: Monthly Performance (12-Month Macro Trend) */}
      <div className="p-5 rounded-2xl bg-[#07141F] border border-[#1677A8]/40 shadow-xl space-y-4">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          <div>
            <div className="flex items-center gap-2">
              <span className="text-[10px] font-mono uppercase text-[#54D68C] tracking-wider font-bold">
                12-Month Macro Progress
              </span>
              <span className="text-xs font-mono px-2 py-0.5 rounded bg-[#1677A8]/30 text-[#38BDF8] border border-[#1677A8]/50">
                12 Months Rolling (Sep 2025 – Aug 2026)
              </span>
            </div>
            <h3 className="text-base sm:text-lg font-bold font-heading text-white">
              Monthly Performance (TEU Throughput, Crane Productivity &amp; Turnaround Compression)
            </h3>
          </div>

          <div className="flex items-center gap-4 text-xs font-mono flex-wrap">
            <span className="flex items-center gap-1.5 text-[#54D68C]">
              <span className="w-3 h-3 rounded bg-[#54D68C]" /> Monthly TEU (k)
            </span>
            <span className="flex items-center gap-1.5 text-[#38BDF8]">
              <span className="w-3 h-1 bg-[#38BDF8]" /> Crane Moves/Hr (GCR)
            </span>
            <span className="flex items-center gap-1.5 text-purple-400">
              <span className="w-3 h-1 bg-purple-400" /> Turnaround TAT (Hrs)
            </span>
          </div>
        </div>

        <div className="h-72 w-full">
          <ResponsiveContainer width="100%" height="100%">
            <ComposedChart data={monthlyPerformanceData} margin={{ top: 10, right: 20, left: -10, bottom: 0 }}>
              <CartesianGrid strokeDasharray="3 3" stroke="#1677A8" strokeOpacity={0.2} />
              <XAxis dataKey="month" stroke="#A8B3BA" fontSize={11} fontFamily="monospace" />
              <YAxis yAxisId="left" stroke="#54D68C" fontSize={11} fontFamily="monospace" tickFormatter={(v) => `${v}k`} />
              <YAxis yAxisId="right" orientation="right" stroke="#38BDF8" fontSize={11} fontFamily="monospace" domain={[15, 40]} />
              <Tooltip
                contentStyle={{
                  backgroundColor: '#050E16',
                  borderColor: '#1677A8',
                  borderRadius: '12px',
                  color: '#F4F6F3',
                  fontSize: '11px',
                  fontFamily: 'monospace',
                }}
              />
              <Bar yAxisId="left" dataKey="teu" fill="#54D68C" opacity={0.8} name="Monthly TEU (Thousands)" radius={[4, 4, 0, 0]} />
              <Line yAxisId="right" type="monotone" dataKey="grossCraneRate" stroke="#38BDF8" strokeWidth={3} dot={{ r: 4 }} name="Crane Moves/Hr (GCR)" />
              <Line yAxisId="right" type="monotone" dataKey="avgTAT" stroke="#C084FC" strokeWidth={3} strokeDasharray="5 5" dot={{ r: 4 }} name="Turnaround Time (Hours)" />
            </ComposedChart>
          </ResponsiveContainer>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-4 gap-3 pt-3 border-t border-[#1677A8]/20 text-xs font-mono">
          <div className="p-3 rounded-xl bg-[#050E16] border border-[#1677A8]/20">
            <span className="text-[10px] text-[#A8B3BA] uppercase block">Annualized Throughput</span>
            <span className="text-base font-bold text-white">5.82 Million TEU</span>
          </div>
          <div className="p-3 rounded-xl bg-[#050E16] border border-[#1677A8]/20">
            <span className="text-[10px] text-[#A8B3BA] uppercase block">Crane Productivity Gain</span>
            <span className="text-base font-bold text-[#38BDF8]">+21.8% (28.4 → 34.6 GCR)</span>
          </div>
          <div className="p-3 rounded-xl bg-[#050E16] border border-[#1677A8]/20">
            <span className="text-[10px] text-[#A8B3BA] uppercase block">Turnaround Efficiency</span>
            <span className="text-base font-bold text-[#54D68C]">-4.2 Hours (-18.6% TAT)</span>
          </div>
          <div className="p-3 rounded-xl bg-[#050E16] border border-[#1677A8]/20">
            <span className="text-[10px] text-[#A8B3BA] uppercase block">Carbon Intensity</span>
            <span className="text-base font-bold text-emerald-400">14.1 kg CO₂e / TEU (-22.5%)</span>
          </div>
        </div>
      </div>

      {/* ─────────────────────────────────────────────────────────────
          OPERATIONAL METRICS DATA TABLE
          Columns: Metric | Current | Previous | Change | Trend
      ───────────────────────────────────────────────────────────── */}
      <div className="rounded-2xl bg-[#07141F] border border-[#1677A8]/40 overflow-hidden shadow-2xl space-y-0">
        
        {/* Table Controls & Filter Category Pills */}
        <div className="p-5 bg-[#091B26] border-b border-[#1677A8]/30 flex flex-col lg:flex-row lg:items-center justify-between gap-4">
          
          <div className="space-y-1">
            <div className="flex items-center gap-2">
              <FileSpreadsheet className="w-4 h-4 text-[#54D68C]" />
              <h3 className="text-base font-mono font-bold text-white uppercase tracking-wider">
                Operational Metrics &amp; Performance Variance Table
              </h3>
            </div>
            <p className="text-xs text-[#A8B3BA] font-mono">
              Comprehensive quayside, yard stack, gate cycle, and decarbonization performance tracking with period-over-period delta.
            </p>
          </div>

          <div className="flex items-center gap-3 flex-wrap">
            {/* Search Input */}
            <div className="relative">
              <Search className="w-3.5 h-3.5 text-[#54D68C] absolute left-3 top-1/2 -translate-y-1/2" />
              <input
                type="text"
                value={tableSearch}
                onChange={(e) => setTableSearch(e.target.value)}
                placeholder="Filter metric..."
                className="bg-[#050E16] border border-[#1677A8]/40 focus:border-[#54D68C] rounded-xl pl-9 pr-3 py-1.5 text-xs text-white placeholder-[#A8B3BA]/60 font-mono outline-none w-44 sm:w-56"
              />
            </div>

            {/* Category Filter Pills */}
            <div className="flex items-center gap-1.5 flex-wrap">
              {['All', 'Quayside', 'Yard & Storage', 'Gate & Intermodal', 'Environmental & Safety'].map((cat) => (
                <button
                  key={cat}
                  onClick={() => setTableCategory(cat)}
                  className={`px-2.5 py-1 rounded-lg text-[10px] font-mono font-bold transition-all cursor-pointer ${
                    tableCategory === cat
                      ? 'bg-[#1677A8] text-white border border-[#54D68C]'
                      : 'bg-[#050E16] text-[#A8B3BA] hover:text-white border border-[#1677A8]/20'
                  }`}
                >
                  {cat}
                </button>
              ))}
            </div>

            {/* CSV Quick Export Button */}
            <button
              onClick={handleExportCSV}
              className="px-3 py-1.5 rounded-lg bg-[#050E16] hover:bg-[#1677A8]/30 border border-[#1677A8]/40 text-xs font-mono text-[#54D68C] flex items-center gap-1.5 transition-colors cursor-pointer"
              title="Download Data Table as CSV"
            >
              <FileSpreadsheet className="w-3.5 h-3.5" />
              <span>CSV</span>
            </button>
          </div>

        </div>

        {/* Interactive Responsive Table */}
        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs font-mono border-collapse">
            
            {/* Table Header: Metric | Current | Previous | Change | Trend */}
            <thead>
              <tr className="bg-[#050E16] border-b border-[#1677A8]/30 text-[#A8B3BA] text-[11px] uppercase tracking-wider">
                <th 
                  className="py-3 px-5 font-bold cursor-pointer hover:text-white transition-colors"
                  onClick={() => {
                    if (sortField === 'metric') setSortOrder(sortOrder === 'asc' ? 'desc' : 'asc');
                    else { setSortField('metric'); setSortOrder('asc'); }
                  }}
                >
                  <div className="flex items-center gap-1.5">
                    <span>Metric &amp; Description</span>
                    {sortField === 'metric' && <span className="text-[#54D68C]">{sortOrder === 'asc' ? '▲' : '▼'}</span>}
                  </div>
                </th>

                <th 
                  className="py-3 px-4 font-bold cursor-pointer hover:text-white transition-colors"
                  onClick={() => {
                    if (sortField === 'current') setSortOrder(sortOrder === 'asc' ? 'desc' : 'asc');
                    else { setSortField('current'); setSortOrder('desc'); }
                  }}
                >
                  <div className="flex items-center gap-1.5">
                    <span>Current</span>
                    {sortField === 'current' && <span className="text-[#54D68C]">{sortOrder === 'asc' ? '▲' : '▼'}</span>}
                  </div>
                </th>

                <th className="py-3 px-4 font-bold">
                  <span>Previous</span>
                </th>

                <th 
                  className="py-3 px-4 font-bold cursor-pointer hover:text-white transition-colors"
                  onClick={() => {
                    if (sortField === 'change') setSortOrder(sortOrder === 'asc' ? 'desc' : 'asc');
                    else { setSortField('change'); setSortOrder('asc'); }
                  }}
                >
                  <div className="flex items-center gap-1.5">
                    <span>Change</span>
                    {sortField === 'change' && <span className="text-[#54D68C]">{sortOrder === 'asc' ? '▲' : '▼'}</span>}
                  </div>
                </th>

                <th className="py-3 px-5 font-bold">
                  <span>Trend &amp; Status</span>
                </th>
              </tr>
            </thead>

            {/* Table Body */}
            <tbody className="divide-y divide-[#1677A8]/15 bg-[#07141F]">
              {filteredTableRows.length === 0 ? (
                <tr>
                  <td colSpan={5} className="py-8 text-center text-[#A8B3BA]">
                    No operational metrics matched your search query.
                  </td>
                </tr>
              ) : (
                filteredTableRows.map((row) => {
                  const isChangeFavorable = row.isPositiveGood ? row.changePercent >= 0 : row.changePercent <= 0;

                  return (
                    <tr 
                      key={row.id}
                      onClick={() => setSelectedMetricDetail(row)}
                      className="hover:bg-[#0D202D]/80 transition-colors group cursor-pointer"
                    >
                      {/* Metric Column */}
                      <td className="py-3.5 px-5">
                        <div className="space-y-0.5">
                          <div className="flex items-center gap-2">
                            <span className="font-bold text-white text-xs sm:text-sm group-hover:text-[#54D68C] transition-colors">
                              {row.metric}
                            </span>
                            <span className="text-[9px] px-1.5 py-0.2 rounded bg-[#050E16] text-[#A8B3BA] border border-[#1677A8]/30">
                              {row.category}
                            </span>
                          </div>
                          <p className="text-[11px] text-[#A8B3BA] font-sans">
                            {row.subtext}
                          </p>
                        </div>
                      </td>

                      {/* Current Column */}
                      <td className="py-3.5 px-4 font-black text-white text-sm">
                        {row.current}
                      </td>

                      {/* Previous Column */}
                      <td className="py-3.5 px-4 text-[#A8B3BA] text-xs">
                        {row.previous}
                      </td>

                      {/* Change Column */}
                      <td className="py-3.5 px-4">
                        <div className="inline-flex items-center gap-1 px-2 py-0.5 rounded text-xs font-bold font-mono">
                          {row.changePercent > 0 ? (
                            <ArrowUpRight className={`w-3.5 h-3.5 ${isChangeFavorable ? 'text-[#54D68C]' : 'text-amber-400'}`} />
                          ) : (
                            <ArrowDownRight className={`w-3.5 h-3.5 ${isChangeFavorable ? 'text-[#54D68C]' : 'text-amber-400'}`} />
                          )}
                          <span className={isChangeFavorable ? 'text-[#54D68C]' : 'text-amber-400'}>
                            {row.changePercent > 0 ? `+${row.changePercent}%` : `${row.changePercent}%`}
                          </span>
                        </div>
                      </td>

                      {/* Trend Column */}
                      <td className="py-3.5 px-5">
                        <div className="flex items-center gap-3">
                          {/* Mini Sparkline Visualization */}
                          <div className="w-20 h-6 flex items-end gap-1">
                            {row.sparkline.map((val, i) => {
                              const min = Math.min(...row.sparkline);
                              const max = Math.max(...row.sparkline);
                              const heightPct = max === min ? 50 : Math.max(15, Math.round(((val - min) / (max - min)) * 100));
                              return (
                                <div
                                  key={i}
                                  className={`w-2 rounded-t-sm transition-all ${
                                    i === row.sparkline.length - 1 ? 'bg-[#54D68C]' : 'bg-[#1677A8]/50'
                                  }`}
                                  style={{ height: `${heightPct}%` }}
                                  title={`Period ${i+1}: ${val}`}
                                />
                              );
                            })}
                          </div>

                          {/* Status Badge */}
                          <span className={`px-2 py-0.5 rounded-full text-[10px] font-bold uppercase ${
                            row.trend === 'Optimal'
                              ? 'bg-emerald-500/15 text-emerald-300 border border-emerald-500/30'
                              : row.trend === 'Improving'
                              ? 'bg-[#1677A8]/30 text-[#38BDF8] border border-[#1677A8]'
                              : 'bg-amber-500/20 text-amber-300 border border-amber-500/40'
                          }`}>
                            {row.trend}
                          </span>
                        </div>
                      </td>
                    </tr>
                  );
                })
              )}
            </tbody>

          </table>
        </div>

        {/* Table Footer Summary */}
        <div className="p-3 bg-[#050E16] border-t border-[#1677A8]/30 flex flex-col sm:flex-row sm:items-center justify-between text-xs text-[#A8B3BA] font-mono gap-2">
          <span>Showing <strong>{filteredTableRows.length}</strong> operational metrics • Sorted by: <strong>{sortField} ({sortOrder})</strong></span>
          <span className="text-[#54D68C]">Click any metric row for full telemetry breakdown</span>
        </div>

      </div>

      {/* ─────────────────────────────────────────────────────────────
          OPERATIONS MANAGER SHIFT ADVISORY & PRESCRIPTIVE RECOMMENDATIONS
      ───────────────────────────────────────────────────────────── */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
        
        {/* Card 1: Prescriptive AI Dispatch */}
        <div className="p-4 rounded-xl bg-[#091B26] border border-[#1677A8]/40 space-y-3">
          <div className="flex items-center justify-between">
            <span className="text-[10px] font-mono uppercase text-[#54D68C] font-bold">Prescriptive Advisory #1</span>
            <Sparkles className="w-4 h-4 text-[#54D68C]" />
          </div>
          <h4 className="font-heading font-bold text-white text-sm">
            Pilot Rendezvous Advance for MV ROTTERDAM EXPRESS
          </h4>
          <p className="text-xs text-[#A8B3BA] leading-relaxed">
            Advancing pilot boarding by 25 minutes at Maas Center Buoy avoids 1.4h of tidal draft restriction and ensures direct all-fast berthing at Euromax Berth 03.
          </p>
          <button
            onClick={() => showToast('Dispatch Order Sent to Port Pilotage Authority.')}
            className="w-full py-1.5 rounded-lg bg-[#1677A8] hover:bg-[#1677A8]/80 text-white text-xs font-mono font-bold flex items-center justify-center gap-1.5 transition-colors cursor-pointer"
          >
            <span>Execute Pilot Advance</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </button>
        </div>

        {/* Card 2: Yard Block Rebalancing */}
        <div className="p-4 rounded-xl bg-[#091B26] border border-[#1677A8]/40 space-y-3">
          <div className="flex items-center justify-between">
            <span className="text-[10px] font-mono uppercase text-[#38BDF8] font-bold">Prescriptive Advisory #2</span>
            <Grid3X3 className="w-4 h-4 text-[#38BDF8]" />
          </div>
          <h4 className="font-heading font-bold text-white text-sm">
            Yard Block D Export Staging Rebalance
          </h4>
          <p className="text-xs text-[#A8B3BA] leading-relaxed">
            Staging 42 empty refrigerated containers from Block E into Block D prior to the 18:00 rail shuttle cut-off reduces crane travel distance by 34%.
          </p>
          <button
            onClick={() => showToast('Yard RTG Work-Order Queued in Terminal TOS.')}
            className="w-full py-1.5 rounded-lg bg-[#050E16] hover:bg-[#1677A8]/40 border border-[#1677A8]/50 text-[#38BDF8] text-xs font-mono font-bold flex items-center justify-center gap-1.5 transition-colors cursor-pointer"
          >
            <span>Queue TOS Work-Order</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </button>
        </div>

        {/* Card 3: Green Port Cold Ironing */}
        <div className="p-4 rounded-xl bg-[#091B26] border border-[#1677A8]/40 space-y-3">
          <div className="flex items-center justify-between">
            <span className="text-[10px] font-mono uppercase text-emerald-400 font-bold">Green Port Cold Ironing</span>
            <Leaf className="w-4 h-4 text-emerald-400" />
          </div>
          <h4 className="font-heading font-bold text-white text-sm">
            Shore Power Microgrid Telemetry
          </h4>
          <p className="text-xs text-[#A8B3BA] leading-relaxed">
            3 ULCVs currently drawing 6.4 MW from offshore wind grid. Mitigated 42.8 Metric Tons CO₂ and 14,200 L of marine diesel in the last 24h.
          </p>
          <div className="p-2 rounded bg-[#050E16] border border-[#1677A8]/30 text-[11px] font-mono text-[#54D68C]">
            GRID LOAD: 6.4 MW (100% RENEWABLE WIND)
          </div>
        </div>

      </div>

      {/* ─────────────────────────────────────────────────────────────
          MODAL: EXPORT OPERATIONAL BI REPORT
      ───────────────────────────────────────────────────────────── */}
      {isExportModalOpen && (
        <div className="fixed inset-0 bg-black/80 backdrop-blur-md z-50 flex items-center justify-center p-4">
          <div className="bg-[#07141F] border border-[#1677A8] rounded-2xl max-w-lg w-full p-6 shadow-2xl space-y-5 animate-in zoom-in-95">
            
            <div className="flex items-center justify-between border-b border-[#1677A8]/30 pb-3">
              <div className="flex items-center gap-2">
                <FileText className="w-5 h-5 text-[#54D68C]" />
                <h3 className="text-lg font-bold font-mono text-white uppercase">
                  Export Operational Intelligence Report
                </h3>
              </div>
              <button 
                onClick={() => setIsExportModalOpen(false)}
                className="text-[#A8B3BA] hover:text-white p-1"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="space-y-3 text-xs font-mono text-[#A8B3BA]">
              <p>Configure parameters for the executive operations management briefing:</p>
              
              <div className="p-3 rounded-xl bg-[#050E16] border border-[#1677A8]/30 space-y-2">
                <div>Selected Scope: <strong className="text-white">{terminalFilter} ({dateFilter.toUpperCase()})</strong></div>
                <div>Vessel Class: <strong className="text-white">{vesselFilter}</strong></div>
                <div>Cargo Type: <strong className="text-white">{cargoFilter}</strong></div>
                <div>Included Datasets: <strong className="text-[#54D68C]">Vessel Traffic, TEU Volume, TAT Benchmarks, Full Variance Matrix</strong></div>
              </div>

              <div className="grid grid-cols-2 gap-3 pt-2">
                <button
                  onClick={handleExportCSV}
                  className="p-3 rounded-xl bg-[#091B26] hover:bg-[#1677A8]/40 border border-[#1677A8]/50 text-white font-bold flex flex-col items-center gap-2 text-center transition-colors cursor-pointer"
                >
                  <FileSpreadsheet className="w-6 h-6 text-[#54D68C]" />
                  <span>Download Full CSV Data</span>
                </button>

                <button
                  onClick={() => {
                    showToast('PDF Executive Briefing compiled and downloaded.');
                    setIsExportModalOpen(false);
                  }}
                  className="p-3 rounded-xl bg-[#1677A8] hover:bg-[#1677A8]/80 text-white font-bold flex flex-col items-center gap-2 text-center transition-colors shadow-lg shadow-[#1677A8]/30 cursor-pointer"
                >
                  <FileText className="w-6 h-6 text-white" />
                  <span>Generate Executive PDF</span>
                </button>
              </div>
            </div>

            <div className="pt-2 flex justify-end">
              <button
                onClick={() => setIsExportModalOpen(false)}
                className="px-4 py-2 rounded-xl bg-[#050E16] hover:bg-[#0D202D] text-xs font-mono text-[#A8B3BA] hover:text-white"
              >
                Close Window
              </button>
            </div>

          </div>
        </div>
      )}

      {/* ─────────────────────────────────────────────────────────────
          MODAL: CUSTOM DATE PICKER
      ───────────────────────────────────────────────────────────── */}
      {isDatePickerOpen && (
        <div className="fixed inset-0 bg-black/80 backdrop-blur-md z-50 flex items-center justify-center p-4">
          <div className="bg-[#07141F] border border-[#1677A8] rounded-2xl max-w-md w-full p-6 shadow-2xl space-y-4 animate-in zoom-in-95">
            <div className="flex items-center justify-between border-b border-[#1677A8]/30 pb-3">
              <div className="flex items-center gap-2">
                <Calendar className="w-4 h-4 text-[#38BDF8]" />
                <h3 className="text-sm font-bold font-mono text-white uppercase">
                  Select Custom Telemetry Window
                </h3>
              </div>
              <button onClick={() => setIsDatePickerOpen(false)} className="text-[#A8B3BA] hover:text-white">
                <X className="w-4 h-4" />
              </button>
            </div>

            <div className="space-y-3 text-xs font-mono">
              <div>
                <label className="text-[10px] text-[#A8B3BA] block mb-1 uppercase">Start Date</label>
                <input
                  type="date"
                  value={startDate}
                  onChange={(e) => setStartDate(e.target.value)}
                  className="w-full bg-[#050E16] border border-[#1677A8]/40 rounded-xl px-3 py-2 text-white outline-none"
                />
              </div>

              <div>
                <label className="text-[10px] text-[#A8B3BA] block mb-1 uppercase">End Date</label>
                <input
                  type="date"
                  value={endDate}
                  onChange={(e) => setEndDate(e.target.value)}
                  className="w-full bg-[#050E16] border border-[#1677A8]/40 rounded-xl px-3 py-2 text-white outline-none"
                />
              </div>
            </div>

            <div className="pt-3 flex items-center justify-end gap-2 text-xs font-mono">
              <button
                onClick={() => setIsDatePickerOpen(false)}
                className="px-3 py-1.5 rounded-lg bg-[#050E16] text-[#A8B3BA]"
              >
                Cancel
              </button>
              <button
                onClick={() => {
                  setDateFilter('custom');
                  setIsDatePickerOpen(false);
                  showToast(`Custom range applied: ${startDate} to ${endDate}`);
                }}
                className="px-4 py-1.5 rounded-lg bg-[#1677A8] text-white font-bold"
              >
                Apply Custom Range
              </button>
            </div>
          </div>
        </div>
      )}

      {/* ─────────────────────────────────────────────────────────────
          MODAL: DRILL DOWN METRIC TELEMETRY DETAILS
      ───────────────────────────────────────────────────────────── */}
      {selectedMetricDetail && (
        <div className="fixed inset-0 bg-black/80 backdrop-blur-md z-50 flex items-center justify-center p-4">
          <div className="bg-[#07141F] border border-[#1677A8] rounded-2xl max-w-lg w-full p-6 shadow-2xl space-y-4 animate-in zoom-in-95">
            <div className="flex items-center justify-between border-b border-[#1677A8]/30 pb-3">
              <div className="space-y-0.5">
                <span className="text-[10px] font-mono uppercase text-[#54D68C]">
                  {selectedMetricDetail.category} Telemetry
                </span>
                <h3 className="text-base font-bold font-mono text-white">
                  {selectedMetricDetail.metric}
                </h3>
              </div>
              <button onClick={() => setSelectedMetricDetail(null)} className="text-[#A8B3BA] hover:text-white">
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="space-y-3 text-xs font-mono text-[#A8B3BA]">
              <p className="text-white font-sans">{selectedMetricDetail.subtext}</p>
              
              <div className="grid grid-cols-3 gap-3 p-3 rounded-xl bg-[#050E16] border border-[#1677A8]/30 text-center">
                <div>
                  <span className="text-[10px] text-[#A8B3BA] block uppercase">Current Value</span>
                  <span className="text-base font-bold text-white">{selectedMetricDetail.current}</span>
                </div>
                <div>
                  <span className="text-[10px] text-[#A8B3BA] block uppercase">Previous Value</span>
                  <span className="text-base font-bold text-[#A8B3BA]">{selectedMetricDetail.previous}</span>
                </div>
                <div>
                  <span className="text-[10px] text-[#A8B3BA] block uppercase">Net Variance</span>
                  <span className="text-base font-bold text-[#54D68C]">
                    {selectedMetricDetail.changePercent > 0 ? `+${selectedMetricDetail.changePercent}%` : `${selectedMetricDetail.changePercent}%`}
                  </span>
                </div>
              </div>

              <div className="p-3 rounded-xl bg-[#091B26] border border-[#1677A8]/40 space-y-1">
                <span className="text-white font-bold">Operational Benchmark Evaluation:</span>
                <p>
                  This metric currently meets the strict IMO Port Efficiency Level 1 criteria with an overall 
                  <strong className="text-[#54D68C]"> {selectedMetricDetail.trend} </strong> 
                  rating. Automated TOS adjustments have locked in continuous process optimization.
                </p>
              </div>
            </div>

            <div className="pt-2 flex justify-end">
              <button
                onClick={() => setSelectedMetricDetail(null)}
                className="px-4 py-1.5 rounded-lg bg-[#1677A8] text-white text-xs font-mono font-bold"
              >
                Done
              </button>
            </div>
          </div>
        </div>
      )}

    </div>
  );
};
