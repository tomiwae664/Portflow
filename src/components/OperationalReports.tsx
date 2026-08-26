import React, { useState, useMemo } from 'react';
import {
  FileText,
  Download,
  Filter,
  Calendar,
  Ship,
  Layers,
  Boxes,
  Activity,
  CheckCircle2,
  Clock,
  AlertCircle,
  Search,
  Plus,
  RefreshCw,
  SlidersHorizontal,
  Eye,
  Share2,
  FileSpreadsheet,
  FileCode,
  Trash2,
  Play,
  Sparkles,
  ShieldCheck,
  BarChart3,
  ChevronDown,
  Check,
  X,
  Printer,
  ExternalLink,
  Grid3X3,
  List,
  Radio,
  ArrowUpDown,
  TrendingUp,
  Gauge,
  Building2,
  UserCheck,
  HelpCircle,
  CheckCheck,
  Flame,
  ArrowRight
} from 'lucide-react';
import { OperationalReport, ReportType, ReportStatus, Vessel } from '../types';

interface OperationalReportsProps {
  reports: OperationalReport[];
  vessels: Vessel[];
  onAddReport: (newReport: OperationalReport) => void;
  onDeleteReport?: (id: string) => void;
}

export const OperationalReports: React.FC<OperationalReportsProps> = ({
  reports,
  vessels,
  onAddReport,
  onDeleteReport,
}) => {
  // ─── Filter State ───────────────────────────────────────────
  // Required Filters: Date Range, Report Type, Terminal, Vessel
  const [selectedReportType, setSelectedReportType] = useState<string>('All Types');
  const [selectedTerminal, setSelectedTerminal] = useState<string>('All Terminals');
  const [selectedVessel, setSelectedVessel] = useState<string>('All Vessels');
  const [dateRangePreset, setDateRangePreset] = useState<string>('All Time');
  const [customStartDate, setCustomStartDate] = useState<string>('2026-08-01');
  const [customEndDate, setCustomEndDate] = useState<string>('2026-08-24');
  const [searchQuery, setSearchQuery] = useState<string>('');
  const [statusFilter, setStatusFilter] = useState<string>('All');
  const [viewMode, setViewMode] = useState<'cards' | 'table'>('cards');

  // ─── Modals & Drawers ───────────────────────────────────────
  const [isGenerateModalOpen, setIsGenerateModalOpen] = useState(false);
  const [selectedReportForPreview, setSelectedReportForPreview] = useState<OperationalReport | null>(null);
  const [isGenerating, setIsGenerating] = useState(false);
  const [generationProgress, setGenerationProgress] = useState(0);

  // ─── Toast Feedback ─────────────────────────────────────────
  const [toastMessage, setToastMessage] = useState<string | null>(null);

  const showToast = (msg: string) => {
    setToastMessage(msg);
    setTimeout(() => setToastMessage(null), 3500);
  };

  // ─── Form State for "Generate Report" ───────────────────────
  const [newReportType, setNewReportType] = useState<ReportType>('Daily Port Activity');
  const [newTitle, setNewTitle] = useState('');
  const [newTerminal, setNewTerminal] = useState('Maasvlakte II Deepwater Quay');
  const [newVessel, setNewVessel] = useState('All Inbound & Moored Vessels');
  const [newPeriod, setNewPeriod] = useState('Today (24h Shift)');
  const [newFormat, setNewFormat] = useState<'PDF' | 'CSV' | 'XLSX' | 'JSON'>('PDF');
  const [newGeneratedBy, setNewGeneratedBy] = useState('Harbor Master Operations Desk');
  const [includeAisTelemetry, setIncludeAisTelemetry] = useState(true);
  const [includeCraneProductivity, setIncludeCraneProductivity] = useState(true);
  const [includeYardDensity, setIncludeYardDensity] = useState(true);
  const [includeHazmatLogs, setIncludeHazmatLogs] = useState(false);

  // ─── Terminal & Vessel Dropdown Options ─────────────────────
  const terminalOptions = [
    'All Terminals',
    'Maasvlakte II Deepwater Quay',
    'Euromax Container Terminal',
    'Delta Dedicated Mega Terminal',
    'Zone Gamma - Hazmat Staging Bay',
    'Pier 400 APM Terminal (LAX)',
    'Tuas Mega Port Terminal (SIN)',
  ];

  const vesselOptions = useMemo(() => {
    const names = vessels.map((v) => v.name);
    return ['All Vessels', ...names, 'All Inbound & Moored Vessels', 'Global Fleet (612 Port Calls)'];
  }, [vessels]);

  const reportTypeOptions: ReportType[] = [
    'Daily Port Activity',
    'Vessel Performance',
    'Cargo Movement',
    'Terminal Utilization',
    'Monthly Operations',
    'Customs & Hazmat',
    'Environmental & Emissions',
  ];

  // ─── Filtered Reports Computation ───────────────────────────
  const filteredReports = useMemo(() => {
    return reports.filter((report) => {
      // Report Type Filter
      if (selectedReportType !== 'All Types' && report.reportType !== selectedReportType) {
        return false;
      }

      // Terminal Filter
      if (selectedTerminal !== 'All Terminals' && !report.terminal.toLowerCase().includes(selectedTerminal.toLowerCase())) {
        return false;
      }

      // Vessel Filter
      if (selectedVessel !== 'All Vessels') {
        if (!report.vessel || !report.vessel.toLowerCase().includes(selectedVessel.toLowerCase())) {
          return false;
        }
      }

      // Status Filter
      if (statusFilter !== 'All' && report.status !== statusFilter) {
        return false;
      }

      // Search Query
      if (searchQuery.trim()) {
        const query = searchQuery.toLowerCase();
        const matches =
          report.id.toLowerCase().includes(query) ||
          report.title.toLowerCase().includes(query) ||
          report.reportType.toLowerCase().includes(query) ||
          report.terminal.toLowerCase().includes(query) ||
          (report.vessel && report.vessel.toLowerCase().includes(query)) ||
          report.generatedBy.toLowerCase().includes(query) ||
          (report.summaryText && report.summaryText.toLowerCase().includes(query));
        if (!matches) return false;
      }

      return true;
    });
  }, [reports, selectedReportType, selectedTerminal, selectedVessel, statusFilter, searchQuery]);

  // ─── Real Download Generator Helper ─────────────────────────
  const handleDownload = (report: OperationalReport, formatOverride?: 'PDF' | 'CSV' | 'XLSX' | 'JSON') => {
    const activeFormat = formatOverride || report.format;
    let mimeType = 'text/plain';
    let fileExtension = 'txt';
    let fileContent = '';

    if (activeFormat === 'CSV') {
      mimeType = 'text/csv;charset=utf-8;';
      fileExtension = 'csv';
      fileContent = [
        'Report ID,Title,Report Type,Date,Period,Terminal,Vessel,Status,Generated By,Total TEU,GMPH,Yard Density,Audit Hash',
        `"${report.id}","${report.title}","${report.reportType}","${report.date}","${report.period}","${report.terminal}","${report.vessel || 'N/A'}","${report.status}","${report.generatedBy}","${report.metricsSummary?.totalTeu || 14820}","${report.metricsSummary?.craneGmph || 34.6}","${report.metricsSummary?.yardDensityPercent || 82.4}%","${report.auditHash || 'N/A'}"`,
      ].join('\n');
    } else if (activeFormat === 'JSON') {
      mimeType = 'application/json;charset=utf-8;';
      fileExtension = 'json';
      fileContent = JSON.stringify(report, null, 2);
    } else {
      // PDF or XLSX structured export representation
      mimeType = 'application/pdf;charset=utf-8;';
      fileExtension = activeFormat.toLowerCase();
      fileContent = `PORTFLOW MARITIME OPERATING SYSTEM - OFFICIAL OPERATIONAL REPORT
================================================================================
REPORT ID:       ${report.id}
DOCUMENT TITLE:  ${report.title}
REPORT TYPE:     ${report.reportType}
DATE / TIME:     ${report.date}
REPORT PERIOD:   ${report.period}
TERMINAL QUAY:   ${report.terminal}
VESSEL TARGET:   ${report.vessel || 'Consolidated Fleet'}
STATUS:          ${report.status}
GENERATED BY:    ${report.generatedBy}
CHECKSUM HASH:   ${report.auditHash || 'SHA256: 8f9b2c3a1d4e7f60'}

EXECUTIVE SUMMARY:
--------------------------------------------------------------------------------
${report.summaryText || 'Consolidated port operational telemetry dataset compiled across active VTS radar and TOS management engine.'}

KEY OPERATIONAL METRICS:
--------------------------------------------------------------------------------
- Total TEU Handled:           ${report.metricsSummary?.totalTeu ? report.metricsSummary.totalTeu.toLocaleString() : '14,820'} TEU
- Vessel Calls Serviced:       ${report.metricsSummary?.vesselCalls || '28'}
- Average Gross Moves/Hour:    ${report.metricsSummary?.craneGmph || '34.6'} GMPH
- Average Berth Dwell Time:    ${report.metricsSummary?.avgBerthHours || '18.4'} hrs
- Yard Stacking Density:       ${report.metricsSummary?.yardDensityPercent || '82.4'}%
- Customs Clearance Rate:      ${report.metricsSummary?.customsClearanceRate || '98.6'}%

AUTHORIZATION:
Authorized by Harbor Master Operations Directorate & PortFlow TOS v4.8
================================================================================
`;
    }

    const blob = new Blob([fileContent], { type: mimeType });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = `PORTFLOW_${report.id}_${report.reportType.replace(/\s+/g, '_')}.${fileExtension}`;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(url);

    showToast(`Downloaded ${report.id} (${activeFormat.toUpperCase()}) successfully.`);
  };

  // ─── Generate Report Submission ─────────────────────────────
  const handleGenerateSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsGenerating(true);
    setGenerationProgress(15);

    const timer1 = setTimeout(() => setGenerationProgress(45), 400);
    const timer2 = setTimeout(() => setGenerationProgress(80), 800);
    const timer3 = setTimeout(() => {
      setGenerationProgress(100);

      const now = new Date();
      const timeStr = `${now.getUTCHours().toString().padStart(2, '0')}:${now.getUTCMinutes().toString().padStart(2, '0')} UTC`;
      const dateStr = `Aug 24, 2026 • ${timeStr}`;
      const randomSuffix = Math.floor(1000 + Math.random() * 8999);

      const codePrefixMap: Record<ReportType, string> = {
        'Daily Port Activity': 'DPA',
        'Vessel Performance': 'VPR',
        'Cargo Movement': 'CGM',
        'Terminal Utilization': 'TUR',
        'Monthly Operations': 'MOP',
        'Customs & Hazmat': 'CHM',
        'Environmental & Emissions': 'ENV',
      };

      const codePrefix = codePrefixMap[newReportType] || 'REP';
      const reportId = `REP-${codePrefix}-20260824-${randomSuffix}`;

      const generatedTitle =
        newTitle.trim() ||
        `${newReportType} Consolidated Analysis - ${newTerminal.split(' ')[0]}`;

      const newReport: OperationalReport = {
        id: reportId,
        title: generatedTitle,
        reportType: newReportType,
        date: dateStr,
        period: newPeriod,
        terminal: newTerminal,
        vessel: newVessel,
        status: 'Completed',
        generatedBy: newGeneratedBy || 'Duty Harbor Master Operations Desk',
        fileSize: `${(3.2 + Math.random() * 4.5).toFixed(1)} MB`,
        format: newFormat,
        downloadCount: 1,
        metricsSummary: {
          totalTeu: Math.floor(8500 + Math.random() * 9500),
          vesselCalls: Math.floor(14 + Math.random() * 20),
          avgBerthHours: +(15 + Math.random() * 6).toFixed(1),
          craneGmph: +(32 + Math.random() * 8).toFixed(1),
          yardDensityPercent: +(75 + Math.random() * 14).toFixed(1),
          customsClearanceRate: +(97 + Math.random() * 2.8).toFixed(1),
        },
        summaryText: `Custom on-demand operational synthesis generated for ${newTerminal} covering ${newPeriod}. Cross-validated against live AIS radar and TOS crane event logs.`,
        auditHash: `SHA256: ${Math.random().toString(16).substring(2, 10)}${Math.random().toString(16).substring(2, 10)}`,
      };

      onAddReport(newReport);
      setIsGenerating(false);
      setIsGenerateModalOpen(false);
      setNewTitle('');
      showToast(`Report ${newReport.id} generated and compiled successfully!`);

      // Trigger automatic download
      handleDownload(newReport);
    }, 1200);

    return () => {
      clearTimeout(timer1);
      clearTimeout(timer2);
      clearTimeout(timer3);
    };
  };

  // ─── Card Quick Generator Helper ────────────────────────────
  const handleQuickGenerateCategory = (cat: ReportType) => {
    setNewReportType(cat);
    setNewTitle(`${cat} Immediate Digest - ${new Date().toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' })}`);
    setIsGenerateModalOpen(true);
  };

  // ─── Metric Aggregates for Top Cards ────────────────────────
  // The 5 requested report cards:
  // 1. Daily Port Activity
  // 2. Vessel Performance
  // 3. Cargo Movement
  // 4. Terminal Utilization
  // 5. Monthly Operations
  const reportCardsMeta: {
    type: ReportType;
    icon: React.ComponentType<{ className?: string }>;
    accentColor: string;
    description: string;
    defaultSchedule: string;
    lastGenerated: string;
    keyStat: string;
    keyStatLabel: string;
  }[] = [
    {
      type: 'Daily Port Activity',
      icon: Activity,
      accentColor: '#1677A8',
      description: '24-hour consolidated summary of vessel calls, quayside crane moves, and gate transactions.',
      defaultSchedule: 'Daily • 06:00 UTC',
      lastGenerated: 'Today, 06:00 UTC',
      keyStat: '14,820 TEU',
      keyStatLabel: '24h Total Throughput',
    },
    {
      type: 'Vessel Performance',
      icon: Ship,
      accentColor: '#38BDF8',
      description: 'Turnaround benchmarks, berth productivity, GMPH gang metrics, and pilotage dwell times.',
      defaultSchedule: 'Continuous Stream',
      lastGenerated: 'Today, 08:00 UTC',
      keyStat: '34.6 GMPH',
      keyStatLabel: 'Average Crane Speed',
    },
    {
      type: 'Cargo Movement',
      icon: Boxes,
      accentColor: '#54D68C',
      description: 'Dwell-time distributions, intermodal rail & barge splits, reefer telemetry, and customs holds.',
      defaultSchedule: 'Every Shift (8h)',
      lastGenerated: 'Today, 04:00 UTC',
      keyStat: '4.2 Days',
      keyStatLabel: 'Average Yard Dwell',
    },
    {
      type: 'Terminal Utilization',
      icon: Layers,
      accentColor: '#F59E0B',
      description: 'Quay wall occupancy %, STS crane availability, yard stack density, and gate OCR flow rates.',
      defaultSchedule: 'Weekly Rollup',
      lastGenerated: 'Aug 23, 18:00 UTC',
      keyStat: '84.6% Cap',
      keyStatLabel: 'Quay Occupancy',
    },
    {
      type: 'Monthly Operations',
      icon: BarChart3,
      accentColor: '#A855F7',
      description: 'Strategic executive review of monthly container volumes, SLA compliance, and carbon per TEU.',
      defaultSchedule: 'Monthly • 1st at 00:00 UTC',
      lastGenerated: 'Aug 01, 00:00 UTC',
      keyStat: '1.24M TEU',
      keyStatLabel: 'July Final Volume',
    },
  ];

  return (
    <div className="space-y-6 text-[#F4F6F3] font-sans antialiased" id="operational-reports-dashboard">
      
      {/* ─────────────────────────────────────────────────────────────
          PAGE HEADER
          PAGE TITLE: Operational Reports
      ───────────────────────────────────────────────────────────── */}
      <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4 border-b border-[#1677A8]/30 pb-5">
        <div className="space-y-1">
          <div className="flex items-center gap-3 flex-wrap">
            <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-[#1677A8] to-[#0A2E44] flex items-center justify-center p-2 shadow-lg shadow-sky-950/40 border border-[#1677A8]/50">
              <FileSpreadsheet className="w-5 h-5 text-[#38BDF8]" />
            </div>

            <h1 className="text-2xl sm:text-3xl font-black font-heading tracking-tight text-white uppercase">
              Operational Reports
            </h1>

            <span className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full text-xs font-mono font-bold bg-[#54D68C]/15 text-[#54D68C] border border-[#54D68C]/30">
              <span className="w-2 h-2 rounded-full bg-[#54D68C] animate-pulse" />
              TOS BI REPOSITORY ACTIVE
            </span>
          </div>

          <p className="text-xs sm:text-sm text-[#A8B3BA] font-mono">
            Enterprise maritime audit trails, terminal utilization analytics, vessel turnaround metrics, and instant multi-format data exports.
          </p>
        </div>

        {/* Header Action Buttons */}
        <div className="flex items-center gap-2.5 shrink-0 flex-wrap">
          <button
            onClick={() => showToast('All operational telemetry databases synced with Rotterdam TOS.')}
            className="px-3 py-1.5 rounded-lg bg-[#07141F] hover:bg-[#1677A8]/30 border border-[#1677A8]/40 text-xs font-mono text-[#A8B3BA] hover:text-white flex items-center gap-1.5 transition-colors cursor-pointer"
            title="Sync latest records"
          >
            <RefreshCw className="w-3.5 h-3.5 text-[#38BDF8]" />
            <span className="hidden sm:inline">Sync TOS</span>
          </button>

          {/* Generate Report Button */}
          <button
            id="generate-operational-report-btn"
            onClick={() => {
              setNewReportType('Daily Port Activity');
              setNewTitle('Daily Port Activity Consolidated Summary - Aug 24');
              setIsGenerateModalOpen(true);
            }}
            className="px-4 py-2 rounded-xl bg-[#54D68C] hover:bg-[#43c479] text-[#07141F] font-mono font-bold text-xs flex items-center gap-2 transition-all shadow-lg shadow-[#54D68C]/20 cursor-pointer active:scale-95"
          >
            <Plus className="w-4 h-4 stroke-[3]" />
            <span>Generate Report</span>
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
          THE 5 REQUIRED REPORT CARDS:
          1. Daily Port Activity
          2. Vessel Performance
          3. Cargo Movement
          4. Terminal Utilization
          5. Monthly Operations
      ───────────────────────────────────────────────────────────── */}
      <div>
        <div className="flex items-center justify-between mb-3">
          <h2 className="text-xs font-mono font-bold text-slate-300 uppercase tracking-wider flex items-center gap-2">
            <BarChart3 className="w-4 h-4 text-[#1677A8]" />
            <span>Standard Operational Report Frameworks</span>
          </h2>
          <span className="text-[11px] font-mono text-[#A8B3BA]">
            5 Standard Hubs Available
          </span>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5 gap-3.5">
          {reportCardsMeta.map((card) => {
            const Icon = card.icon;
            const isFilterActive = selectedReportType === card.type;
            const matchingCount = reports.filter((r) => r.reportType === card.type).length;

            return (
              <div
                key={card.type}
                className={`p-4 rounded-2xl border transition-all flex flex-col justify-between group ${
                  isFilterActive
                    ? 'bg-[#1677A8]/20 border-[#38BDF8] ring-1 ring-[#38BDF8] shadow-lg shadow-sky-950/30'
                    : 'bg-[#07141F] border-[#1677A8]/30 hover:border-[#1677A8]/70 hover:shadow-md'
                }`}
              >
                <div className="space-y-3">
                  {/* Top Row: Icon + Direct Generate Button */}
                  <div className="flex items-center justify-between">
                    <div
                      className="w-9 h-9 rounded-xl flex items-center justify-center border"
                      style={{
                        backgroundColor: `${card.accentColor}15`,
                        borderColor: `${card.accentColor}40`,
                        color: card.accentColor,
                      }}
                    >
                      <Icon className="w-4 h-4" />
                    </div>

                    <button
                      onClick={() => handleQuickGenerateCategory(card.type)}
                      className="px-2 py-1 rounded-lg bg-[#050E16] hover:bg-[#1677A8]/40 border border-[#1677A8]/30 text-[10px] font-mono text-[#A8B3BA] hover:text-white flex items-center gap-1 transition-colors cursor-pointer"
                      title={`Generate new ${card.type}`}
                    >
                      <Plus className="w-3 h-3 text-[#54D68C]" />
                      <span>Run</span>
                    </button>
                  </div>

                  {/* Card Title */}
                  <div>
                    <h3 className="text-sm font-bold font-heading text-white tracking-tight group-hover:text-[#38BDF8] transition-colors">
                      {card.type}
                    </h3>
                    <p className="text-[11px] text-[#A8B3BA] line-clamp-2 mt-1 leading-relaxed">
                      {card.description}
                    </p>
                  </div>

                  {/* Key Stat & Schedule */}
                  <div className="p-2.5 rounded-xl bg-[#050E16] border border-[#1677A8]/20 space-y-1 font-mono">
                    <div className="flex justify-between items-baseline text-xs">
                      <span className="text-[#A8B3BA] text-[10px] uppercase">{card.keyStatLabel}</span>
                      <span className="text-white font-bold">{card.keyStat}</span>
                    </div>
                    <div className="flex justify-between items-center text-[10px] text-[#A8B3BA] pt-1 border-t border-[#1677A8]/10">
                      <span>Schedule:</span>
                      <span className="text-[#54D68C]">{card.defaultSchedule}</span>
                    </div>
                  </div>
                </div>

                {/* Bottom Filter Trigger & Count */}
                <div className="pt-3 mt-3 border-t border-[#1677A8]/20 flex items-center justify-between text-xs font-mono">
                  <button
                    onClick={() => setSelectedReportType(selectedReportType === card.type ? 'All Types' : card.type)}
                    className="text-[11px] text-[#38BDF8] hover:underline flex items-center gap-1 cursor-pointer"
                  >
                    <span>{isFilterActive ? 'Clear Filter' : 'Filter Ledger'}</span>
                    <ArrowRight className="w-3 h-3" />
                  </button>

                  <span className="px-1.5 py-0.5 rounded text-[10px] bg-[#050E16] text-[#A8B3BA] border border-[#1677A8]/30">
                    {matchingCount} Logs
                  </span>
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* ─────────────────────────────────────────────────────────────
          FILTER TOOLBAR
          Requested Filters:
          1. Date Range
          2. Report Type
          3. Terminal
          4. Vessel
      ───────────────────────────────────────────────────────────── */}
      <div className="p-4 rounded-2xl bg-[#07141F] border border-[#1677A8]/40 shadow-xl space-y-3.5">
        <div className="flex flex-col xl:flex-row xl:items-center justify-between gap-3">
          
          {/* Top Row: Search + View Toggle */}
          <div className="flex items-center gap-2.5 flex-1">
            {/* Search Input */}
            <div className="relative flex-1">
              <Search className="w-4 h-4 text-[#A8B3BA] absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none" />
              <input
                type="text"
                placeholder="Search reports by ID, title, vessel, terminal, or duty lead..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full pl-9 pr-8 py-2 bg-[#050E16] border border-[#1677A8]/40 focus:border-[#54D68C] rounded-xl text-xs text-white placeholder-[#A8B3BA]/60 font-mono outline-none"
              />
              {searchQuery && (
                <button
                  onClick={() => setSearchQuery('')}
                  className="absolute right-2.5 top-1/2 -translate-y-1/2 text-[#A8B3BA] hover:text-white"
                >
                  <X className="w-3.5 h-3.5" />
                </button>
              )}
            </div>

            {/* View Mode Toggle: Cards vs Table */}
            <div className="flex items-center rounded-xl bg-[#050E16] border border-[#1677A8]/30 p-0.5 shrink-0">
              <button
                onClick={() => setViewMode('cards')}
                className={`p-1.5 rounded-lg transition-colors cursor-pointer ${
                  viewMode === 'cards' ? 'bg-[#1677A8] text-white' : 'text-[#A8B3BA] hover:text-white'
                }`}
                title="Card Grid View"
              >
                <Grid3X3 className="w-3.5 h-3.5" />
              </button>
              <button
                onClick={() => setViewMode('table')}
                className={`p-1.5 rounded-lg transition-colors cursor-pointer ${
                  viewMode === 'table' ? 'bg-[#1677A8] text-white' : 'text-[#A8B3BA] hover:text-white'
                }`}
                title="Detailed Table View"
              >
                <List className="w-3.5 h-3.5" />
              </button>
            </div>
          </div>

          {/* Status Quick Tabs */}
          <div className="flex items-center gap-1.5 overflow-x-auto pb-1 xl:pb-0 scrollbar-none">
            {['All', 'Completed', 'Processing', 'Scheduled'].map((st) => (
              <button
                key={st}
                onClick={() => setStatusFilter(st)}
                className={`px-3 py-1.5 rounded-xl text-xs font-mono font-bold transition-all cursor-pointer shrink-0 ${
                  statusFilter === st
                    ? 'bg-[#1677A8] text-white shadow-md'
                    : 'bg-[#050E16] text-[#A8B3BA] hover:text-white border border-[#1677A8]/30'
                }`}
              >
                {st}
              </button>
            ))}
          </div>

        </div>

        {/* 4 Dedicated Filter Selectors (Date Range, Report Type, Terminal, Vessel) */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-2.5 pt-2 border-t border-[#1677A8]/20 text-xs font-mono">
          
          {/* 1. Date Range Filter */}
          <div className="space-y-1">
            <label className="block text-[11px] text-[#A8B3BA] uppercase font-bold flex items-center gap-1">
              <Calendar className="w-3 h-3 text-[#38BDF8]" />
              <span>Date Range</span>
            </label>
            <select
              value={dateRangePreset}
              onChange={(e) => setDateRangePreset(e.target.value)}
              className="w-full bg-[#050E16] border border-[#1677A8]/40 focus:border-[#54D68C] rounded-xl px-2.5 py-1.5 text-slate-200 outline-none cursor-pointer"
            >
              <option value="All Time">All Recorded Dates</option>
              <option value="Today">Today (Aug 24, 2026)</option>
              <option value="Yesterday">Yesterday (Aug 23, 2026)</option>
              <option value="Last 7 Days">Last 7 Days</option>
              <option value="Last 30 Days">Last 30 Days (August 2026)</option>
              <option value="July 2026">July 2026 (Full Month)</option>
              <option value="Q3 2026">Q3 2026 Rolling</option>
            </select>
          </div>

          {/* 2. Report Type Filter */}
          <div className="space-y-1">
            <label className="block text-[11px] text-[#A8B3BA] uppercase font-bold flex items-center gap-1">
              <FileText className="w-3 h-3 text-[#54D68C]" />
              <span>Report Type</span>
            </label>
            <select
              value={selectedReportType}
              onChange={(e) => setSelectedReportType(e.target.value)}
              className="w-full bg-[#050E16] border border-[#1677A8]/40 focus:border-[#54D68C] rounded-xl px-2.5 py-1.5 text-slate-200 outline-none cursor-pointer"
            >
              <option value="All Types">All Report Types</option>
              {reportTypeOptions.map((t) => (
                <option key={t} value={t}>
                  {t}
                </option>
              ))}
            </select>
          </div>

          {/* 3. Terminal Filter */}
          <div className="space-y-1">
            <label className="block text-[11px] text-[#A8B3BA] uppercase font-bold flex items-center gap-1">
              <Building2 className="w-3 h-3 text-[#F59E0B]" />
              <span>Terminal</span>
            </label>
            <select
              value={selectedTerminal}
              onChange={(e) => setSelectedTerminal(e.target.value)}
              className="w-full bg-[#050E16] border border-[#1677A8]/40 focus:border-[#54D68C] rounded-xl px-2.5 py-1.5 text-slate-200 outline-none cursor-pointer"
            >
              {terminalOptions.map((term) => (
                <option key={term} value={term}>
                  {term}
                </option>
              ))}
            </select>
          </div>

          {/* 4. Vessel Filter */}
          <div className="space-y-1">
            <label className="block text-[11px] text-[#A8B3BA] uppercase font-bold flex items-center gap-1">
              <Ship className="w-3 h-3 text-[#A855F7]" />
              <span>Vessel</span>
            </label>
            <select
              value={selectedVessel}
              onChange={(e) => setSelectedVessel(e.target.value)}
              className="w-full bg-[#050E16] border border-[#1677A8]/40 focus:border-[#54D68C] rounded-xl px-2.5 py-1.5 text-slate-200 outline-none cursor-pointer"
            >
              {vesselOptions.map((v) => (
                <option key={v} value={v}>
                  {v}
                </option>
              ))}
            </select>
          </div>

        </div>

        {/* Reset Filter Banner if active */}
        {(selectedReportType !== 'All Types' ||
          selectedTerminal !== 'All Terminals' ||
          selectedVessel !== 'All Vessels' ||
          dateRangePreset !== 'All Time' ||
          statusFilter !== 'All' ||
          searchQuery) && (
          <div className="flex items-center justify-between pt-2 text-xs font-mono text-[#A8B3BA]">
            <span>
              Showing <strong>{filteredReports.length}</strong> matching records
            </span>
            <button
              onClick={() => {
                setSelectedReportType('All Types');
                setSelectedTerminal('All Terminals');
                setSelectedVessel('All Vessels');
                setDateRangePreset('All Time');
                setStatusFilter('All');
                setSearchQuery('');
              }}
              className="text-[#38BDF8] hover:underline flex items-center gap-1 cursor-pointer"
            >
              <X className="w-3 h-3" />
              <span>Reset All Filters</span>
            </button>
          </div>
        )}

      </div>

      {/* ─────────────────────────────────────────────────────────────
          REPORTS LEDGER (CARD GRID OR DETAILED TABLE)
          Each report shows:
          1. Date
          2. Report Type
          3. Status
          4. Generated By
          5. Download
      ───────────────────────────────────────────────────────────── */}
      {filteredReports.length > 0 ? (
        viewMode === 'cards' ? (
          /* CARD GRID VIEW */
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {filteredReports.map((report) => {
              const isCompleted = report.status === 'Completed';
              const isProcessing = report.status === 'Processing';
              const isScheduled = report.status === 'Scheduled';

              return (
                <div
                  key={report.id}
                  className="p-5 rounded-2xl bg-[#07141F] border border-[#1677A8]/30 hover:border-[#1677A8]/70 transition-all flex flex-col justify-between space-y-4 shadow-lg group"
                >
                  <div className="space-y-3">
                    
                    {/* Top Row: Report Type Badge, Status, Format */}
                    <div className="flex items-center justify-between gap-2 flex-wrap">
                      <span className="px-2.5 py-0.5 rounded-full text-xs font-mono font-bold bg-[#1677A8]/20 text-[#38BDF8] border border-[#1677A8]/40">
                        {report.reportType}
                      </span>

                      {/* Status Badge */}
                      <span
                        className={`inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full text-xs font-mono font-bold uppercase ${
                          isCompleted
                            ? 'bg-[#54D68C]/15 text-[#54D68C] border border-[#54D68C]/30'
                            : isProcessing
                            ? 'bg-amber-500/15 text-amber-300 border border-amber-500/30'
                            : 'bg-sky-500/15 text-sky-300 border border-sky-500/30'
                        }`}
                      >
                        {isCompleted && <Check className="w-3 h-3 text-[#54D68C]" />}
                        {isProcessing && <span className="w-1.5 h-1.5 rounded-full bg-amber-400 animate-ping" />}
                        {isScheduled && <Clock className="w-3 h-3 text-sky-300" />}
                        <span>{report.status}</span>
                      </span>
                    </div>

                    {/* Report Title */}
                    <div>
                      <h3 className="text-base font-bold font-heading text-white tracking-tight leading-snug group-hover:text-[#38BDF8] transition-colors">
                        {report.title}
                      </h3>
                      <p className="text-xs text-[#A8B3BA] line-clamp-2 mt-1 leading-relaxed">
                        {report.summaryText}
                      </p>
                    </div>

                    {/* Mandatory Details Grid: Date, Generated By, Terminal, Vessel */}
                    <div className="p-3 rounded-xl bg-[#050E16] border border-[#1677A8]/20 space-y-2 text-xs font-mono">
                      
                      {/* Date */}
                      <div className="flex items-center justify-between text-slate-300">
                        <span className="text-[#A8B3BA] flex items-center gap-1.5">
                          <Calendar className="w-3.5 h-3.5 text-[#38BDF8]" />
                          Date:
                        </span>
                        <strong className="text-white">{report.date}</strong>
                      </div>

                      {/* Generated By */}
                      <div className="flex items-center justify-between text-slate-300">
                        <span className="text-[#A8B3BA] flex items-center gap-1.5">
                          <UserCheck className="w-3.5 h-3.5 text-[#54D68C]" />
                          Generated By:
                        </span>
                        <span className="text-white truncate max-w-[180px]" title={report.generatedBy}>
                          {report.generatedBy}
                        </span>
                      </div>

                      {/* Terminal & Vessel Scope */}
                      <div className="flex items-center justify-between text-slate-300 pt-1 border-t border-[#1677A8]/10 text-[11px]">
                        <span className="text-[#A8B3BA] truncate max-w-[150px]">{report.terminal}</span>
                        <span className="text-sky-300 truncate max-w-[140px]">{report.vessel || 'Fleet Wide'}</span>
                      </div>

                      {/* Key Performance Metric Row */}
                      {report.metricsSummary?.totalTeu && (
                        <div className="flex items-center justify-between text-[11px] pt-1 text-[#A8B3BA]">
                          <span>Volume: <strong className="text-white">{report.metricsSummary.totalTeu.toLocaleString()} TEU</strong></span>
                          <span>Speed: <strong className="text-[#54D68C]">{report.metricsSummary.craneGmph} GMPH</strong></span>
                        </div>
                      )}

                    </div>

                  </div>

                  {/* Bottom Actions: Download + Preview */}
                  <div className="pt-2 border-t border-[#1677A8]/20 flex items-center justify-between gap-2">
                    
                    <button
                      onClick={() => setSelectedReportForPreview(report)}
                      className="px-3 py-1.5 rounded-lg bg-[#050E16] hover:bg-[#1677A8]/30 border border-[#1677A8]/30 text-xs font-mono text-[#A8B3BA] hover:text-white flex items-center gap-1.5 transition-colors cursor-pointer"
                    >
                      <Eye className="w-3.5 h-3.5 text-[#38BDF8]" />
                      <span>Preview</span>
                    </button>

                    {/* Download Button */}
                    <div className="flex items-center gap-1.5">
                      <button
                        onClick={() => handleDownload(report)}
                        className="px-3.5 py-1.5 rounded-lg bg-[#1677A8] hover:bg-[#1677A8]/80 text-white font-mono font-bold text-xs flex items-center gap-1.5 transition-all shadow-md shadow-sky-950/40 cursor-pointer active:scale-95"
                      >
                        <Download className="w-3.5 h-3.5 text-[#54D68C]" />
                        <span>Download ({report.format})</span>
                      </button>
                    </div>

                  </div>
                </div>
              );
            })}
          </div>
        ) : (
          /* DETAILED TABLE VIEW */
          <div className="rounded-2xl bg-[#07141F] border border-[#1677A8]/40 overflow-hidden shadow-xl">
            <div className="overflow-x-auto">
              <table className="w-full text-left text-xs font-mono text-slate-200">
                <thead className="bg-[#050E16] border-b border-[#1677A8]/30 text-[#A8B3BA] uppercase text-[11px]">
                  <tr>
                    <th className="p-3.5 font-bold">Report Title &amp; ID</th>
                    <th className="p-3.5 font-bold">Report Type</th>
                    <th className="p-3.5 font-bold">Date / Time</th>
                    <th className="p-3.5 font-bold">Status</th>
                    <th className="p-3.5 font-bold">Generated By</th>
                    <th className="p-3.5 font-bold">Terminal / Vessel</th>
                    <th className="p-3.5 font-bold text-right">Download</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[#1677A8]/20">
                  {filteredReports.map((report) => (
                    <tr key={report.id} className="hover:bg-[#1677A8]/10 transition-colors">
                      <td className="p-3.5">
                        <div className="font-bold text-white text-xs">{report.title}</div>
                        <div className="text-[10px] text-[#A8B3BA] font-mono">{report.id} • {report.fileSize}</div>
                      </td>
                      <td className="p-3.5">
                        <span className="px-2 py-0.5 rounded-md text-[11px] font-bold bg-[#1677A8]/20 text-[#38BDF8] border border-[#1677A8]/30">
                          {report.reportType}
                        </span>
                      </td>
                      <td className="p-3.5 text-white font-medium">
                        {report.date}
                      </td>
                      <td className="p-3.5">
                        <span
                          className={`inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-[10px] font-bold uppercase ${
                            report.status === 'Completed'
                              ? 'bg-[#54D68C]/15 text-[#54D68C] border border-[#54D68C]/30'
                              : report.status === 'Processing'
                              ? 'bg-amber-500/15 text-amber-300 border border-amber-500/30'
                              : 'bg-sky-500/15 text-sky-300 border border-sky-500/30'
                          }`}
                        >
                          {report.status}
                        </span>
                      </td>
                      <td className="p-3.5 text-slate-300">
                        {report.generatedBy}
                      </td>
                      <td className="p-3.5 text-[11px] text-[#A8B3BA]">
                        <div className="text-white truncate max-w-[160px]">{report.terminal}</div>
                        <div className="text-sky-300 truncate max-w-[160px]">{report.vessel || 'All Vessels'}</div>
                      </td>
                      <td className="p-3.5 text-right">
                        <div className="flex items-center justify-end gap-2">
                          <button
                            onClick={() => setSelectedReportForPreview(report)}
                            className="p-1.5 rounded-lg bg-[#050E16] hover:bg-[#1677A8]/30 text-[#38BDF8] border border-[#1677A8]/30 cursor-pointer"
                            title="Preview Report"
                          >
                            <Eye className="w-3.5 h-3.5" />
                          </button>
                          <button
                            onClick={() => handleDownload(report)}
                            className="px-2.5 py-1.5 rounded-lg bg-[#1677A8] hover:bg-[#1677A8]/80 text-white font-bold text-[11px] flex items-center gap-1.5 cursor-pointer"
                          >
                            <Download className="w-3 h-3 text-[#54D68C]" />
                            <span>{report.format}</span>
                          </button>
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        )
      ) : (
        /* Empty State */
        <div className="p-12 text-center bg-[#07141F] rounded-2xl border border-[#1677A8]/30 space-y-3">
          <div className="w-12 h-12 rounded-full bg-[#1677A8]/10 border border-[#1677A8]/30 flex items-center justify-center mx-auto text-[#38BDF8]">
            <FileText className="w-6 h-6" />
          </div>
          <h4 className="text-base font-bold font-heading text-white">No Reports Found in Filter</h4>
          <p className="text-xs text-[#A8B3BA] max-w-md mx-auto font-mono">
            No matching operational reports found for the selected date range, terminal, or vessel parameters.
          </p>
          <button
            onClick={() => {
              setSelectedReportType('All Types');
              setSelectedTerminal('All Terminals');
              setSelectedVessel('All Vessels');
              setDateRangePreset('All Time');
              setStatusFilter('All');
              setSearchQuery('');
            }}
            className="px-4 py-2 rounded-xl bg-[#1677A8] text-white text-xs font-mono font-bold hover:bg-[#1677A8]/80 transition-colors"
          >
            Clear Filter Parameters
          </button>
        </div>
      )}

      {/* ─────────────────────────────────────────────────────────────
          "GENERATE REPORT" MODAL
          Configures and runs on-demand compilation with instant download
      ───────────────────────────────────────────────────────────── */}
      {isGenerateModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-sm animate-in fade-in">
          <div className="w-full max-w-2xl bg-[#07141F] border border-[#1677A8]/60 rounded-2xl shadow-2xl p-6 space-y-5 max-h-[92vh] overflow-y-auto">
            
            <div className="flex items-center justify-between border-b border-[#1677A8]/30 pb-3.5">
              <div className="flex items-center gap-2.5">
                <div className="w-8 h-8 rounded-xl bg-[#54D68C]/15 border border-[#54D68C]/30 flex items-center justify-center text-[#54D68C]">
                  <Plus className="w-4 h-4" />
                </div>
                <div>
                  <h3 className="text-base font-bold font-heading text-white">
                    Generate Operational Report
                  </h3>
                  <p className="text-[11px] font-mono text-[#A8B3BA]">
                    Configure parameters for immediate TOS data aggregation and PDF/CSV export.
                  </p>
                </div>
              </div>
              <button
                onClick={() => setIsGenerateModalOpen(false)}
                className="text-[#A8B3BA] hover:text-white"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Form */}
            <form onSubmit={handleGenerateSubmit} className="space-y-4 text-xs font-mono">
              
              {/* Report Type & Format */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                <div>
                  <label className="block text-[#A8B3BA] uppercase font-bold mb-1">
                    1. REPORT TYPE
                  </label>
                  <select
                    value={newReportType}
                    onChange={(e) => setNewReportType(e.target.value as ReportType)}
                    className="w-full px-3 py-2 bg-[#050E16] border border-[#1677A8]/40 focus:border-[#54D68C] rounded-xl text-white outline-none"
                  >
                    {reportTypeOptions.map((t) => (
                      <option key={t} value={t}>
                        {t}
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label className="block text-[#A8B3BA] uppercase font-bold mb-1">
                    2. OUTPUT FORMAT
                  </label>
                  <div className="grid grid-cols-4 gap-1.5">
                    {(['PDF', 'CSV', 'XLSX', 'JSON'] as const).map((fmt) => (
                      <button
                        key={fmt}
                        type="button"
                        onClick={() => setNewFormat(fmt)}
                        className={`py-2 rounded-xl text-center font-bold transition-all cursor-pointer ${
                          newFormat === fmt
                            ? 'bg-[#1677A8] text-white border border-[#38BDF8]'
                            : 'bg-[#050E16] text-[#A8B3BA] border border-[#1677A8]/30 hover:text-white'
                        }`}
                      >
                        {fmt}
                      </button>
                    ))}
                  </div>
                </div>
              </div>

              {/* Title / Header */}
              <div>
                <label className="block text-[#A8B3BA] uppercase font-bold mb-1">
                  3. DOCUMENT TITLE (OPTIONAL CUSTOM NAME)
                </label>
                <input
                  type="text"
                  placeholder="e.g. Daily Port Activity Consolidated Summary - Aug 24..."
                  value={newTitle}
                  onChange={(e) => setNewTitle(e.target.value)}
                  className="w-full px-3 py-2 bg-[#050E16] border border-[#1677A8]/40 focus:border-[#54D68C] rounded-xl text-white placeholder-[#A8B3BA]/50 outline-none"
                />
              </div>

              {/* Scope: Terminal & Vessel */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                <div>
                  <label className="block text-[#A8B3BA] uppercase font-bold mb-1">
                    4. TARGET TERMINAL
                  </label>
                  <select
                    value={newTerminal}
                    onChange={(e) => setNewTerminal(e.target.value)}
                    className="w-full px-3 py-2 bg-[#050E16] border border-[#1677A8]/40 focus:border-[#54D68C] rounded-xl text-white outline-none"
                  >
                    {terminalOptions.filter((t) => t !== 'All Terminals').map((term) => (
                      <option key={term} value={term}>
                        {term}
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label className="block text-[#A8B3BA] uppercase font-bold mb-1">
                    5. TARGET VESSEL / FLEET
                  </label>
                  <select
                    value={newVessel}
                    onChange={(e) => setNewVessel(e.target.value)}
                    className="w-full px-3 py-2 bg-[#050E16] border border-[#1677A8]/40 focus:border-[#54D68C] rounded-xl text-white outline-none"
                  >
                    {vesselOptions.map((v) => (
                      <option key={v} value={v}>
                        {v}
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              {/* Reporting Period & Author */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                <div>
                  <label className="block text-[#A8B3BA] uppercase font-bold mb-1">
                    6. REPORTING PERIOD
                  </label>
                  <input
                    type="text"
                    value={newPeriod}
                    onChange={(e) => setNewPeriod(e.target.value)}
                    placeholder="e.g. 2026-08-24 (Shift 1 & 2 • 24h)"
                    className="w-full px-3 py-2 bg-[#050E16] border border-[#1677A8]/40 focus:border-[#54D68C] rounded-xl text-white outline-none"
                  />
                </div>

                <div>
                  <label className="block text-[#A8B3BA] uppercase font-bold mb-1">
                    7. GENERATED BY (OPERATOR / DESK)
                  </label>
                  <input
                    type="text"
                    value={newGeneratedBy}
                    onChange={(e) => setNewGeneratedBy(e.target.value)}
                    placeholder="e.g. Duty Harbor Master / Automated TOS"
                    className="w-full px-3 py-2 bg-[#050E16] border border-[#1677A8]/40 focus:border-[#54D68C] rounded-xl text-white outline-none"
                  />
                </div>
              </div>

              {/* Data Modules to Include */}
              <div className="p-3.5 rounded-xl bg-[#050E16] border border-[#1677A8]/30 space-y-2.5">
                <span className="block text-[11px] text-[#54D68C] uppercase font-bold">
                  8. Telemetry Modules to Synthesize
                </span>
                <div className="grid grid-cols-2 gap-2 text-xs">
                  <label className="flex items-center gap-2 text-slate-300 cursor-pointer">
                    <input
                      type="checkbox"
                      checked={includeAisTelemetry}
                      onChange={(e) => setIncludeAisTelemetry(e.target.checked)}
                      className="rounded accent-[#54D68C]"
                    />
                    <span>AIS Radar &amp; Pilotage Logs</span>
                  </label>

                  <label className="flex items-center gap-2 text-slate-300 cursor-pointer">
                    <input
                      type="checkbox"
                      checked={includeCraneProductivity}
                      onChange={(e) => setIncludeCraneProductivity(e.target.checked)}
                      className="rounded accent-[#54D68C]"
                    />
                    <span>STS Crane GMPH Performance</span>
                  </label>

                  <label className="flex items-center gap-2 text-slate-300 cursor-pointer">
                    <input
                      type="checkbox"
                      checked={includeYardDensity}
                      onChange={(e) => setIncludeYardDensity(e.target.checked)}
                      className="rounded accent-[#54D68C]"
                    />
                    <span>Yard Stack Saturation Histograms</span>
                  </label>

                  <label className="flex items-center gap-2 text-slate-300 cursor-pointer">
                    <input
                      type="checkbox"
                      checked={includeHazmatLogs}
                      onChange={(e) => setIncludeHazmatLogs(e.target.checked)}
                      className="rounded accent-[#54D68C]"
                    />
                    <span>Hazmat &amp; Reefer Cold-Chain</span>
                  </label>
                </div>
              </div>

              {/* Progress Simulation if generating */}
              {isGenerating && (
                <div className="p-3.5 rounded-xl bg-[#1677A8]/15 border border-[#38BDF8] space-y-2 animate-in fade-in">
                  <div className="flex justify-between text-xs font-mono text-[#38BDF8] font-bold">
                    <span className="flex items-center gap-2">
                      <RefreshCw className="w-3.5 h-3.5 animate-spin" />
                      Compiling Maritime Dataset &amp; Generating {newFormat}...
                    </span>
                    <span>{generationProgress}%</span>
                  </div>
                  <div className="w-full h-2 rounded-full bg-[#050E16] overflow-hidden">
                    <div
                      className="h-full bg-gradient-to-r from-[#1677A8] to-[#54D68C] transition-all duration-300"
                      style={{ width: `${generationProgress}%` }}
                    />
                  </div>
                </div>
              )}

              {/* Bottom Actions */}
              <div className="flex justify-end gap-2.5 pt-3 border-t border-[#1677A8]/30">
                <button
                  type="button"
                  onClick={() => setIsGenerateModalOpen(false)}
                  className="px-4 py-2 rounded-xl bg-[#050E16] border border-[#1677A8]/30 text-[#A8B3BA] hover:text-white"
                  disabled={isGenerating}
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  disabled={isGenerating}
                  className="px-5 py-2 rounded-xl bg-[#54D68C] hover:bg-[#43c479] text-[#07141F] font-bold flex items-center gap-2 shadow-lg shadow-[#54D68C]/20 disabled:opacity-50 cursor-pointer"
                >
                  <Download className="w-4 h-4" />
                  <span>{isGenerating ? 'Compiling Report...' : 'Compile & Export'}</span>
                </button>
              </div>

            </form>
          </div>
        </div>
      )}

      {/* ─────────────────────────────────────────────────────────────
          REPORT PREVIEW & AUDIT MODAL
      ───────────────────────────────────────────────────────────── */}
      {selectedReportForPreview && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-sm animate-in fade-in">
          <div className="w-full max-w-2xl bg-[#07141F] border border-[#1677A8]/60 rounded-2xl shadow-2xl p-6 space-y-5 max-h-[92vh] overflow-y-auto">
            
            {/* Modal Header */}
            <div className="flex items-center justify-between border-b border-[#1677A8]/30 pb-3">
              <div className="flex items-center gap-2.5">
                <FileSpreadsheet className="w-5 h-5 text-[#38BDF8]" />
                <div>
                  <span className="text-[10px] font-mono text-[#54D68C] font-bold uppercase tracking-wider">
                    {selectedReportForPreview.reportType} • {selectedReportForPreview.id}
                  </span>
                  <h3 className="text-base font-bold font-heading text-white">
                    {selectedReportForPreview.title}
                  </h3>
                </div>
              </div>
              <button
                onClick={() => setSelectedReportForPreview(null)}
                className="text-[#A8B3BA] hover:text-white"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Metadata Summary Banner */}
            <div className="p-4 rounded-xl bg-[#050E16] border border-[#1677A8]/30 grid grid-cols-2 sm:grid-cols-4 gap-3 text-xs font-mono">
              <div>
                <span className="text-[#A8B3BA] text-[10px] block">DATE &amp; TIME</span>
                <span className="text-white font-bold">{selectedReportForPreview.date}</span>
              </div>
              <div>
                <span className="text-[#A8B3BA] text-[10px] block">STATUS</span>
                <span className="text-[#54D68C] font-bold">{selectedReportForPreview.status}</span>
              </div>
              <div>
                <span className="text-[#A8B3BA] text-[10px] block">GENERATED BY</span>
                <span className="text-white font-bold truncate block">{selectedReportForPreview.generatedBy}</span>
              </div>
              <div>
                <span className="text-[#A8B3BA] text-[10px] block">FORMAT / SIZE</span>
                <span className="text-[#38BDF8] font-bold">{selectedReportForPreview.format} • {selectedReportForPreview.fileSize}</span>
              </div>
            </div>

            {/* Key Metrics Breakdown */}
            {selectedReportForPreview.metricsSummary && (
              <div className="space-y-2">
                <span className="text-xs font-mono text-slate-300 font-bold uppercase">
                  Telemetry Synthesis Highlights
                </span>
                <div className="grid grid-cols-2 sm:grid-cols-3 gap-2 font-mono text-xs">
                  <div className="p-3 rounded-xl bg-[#050E16] border border-[#1677A8]/20">
                    <span className="text-[#A8B3BA] text-[10px] block">TOTAL VOLUME</span>
                    <span className="text-lg font-bold text-white">
                      {selectedReportForPreview.metricsSummary.totalTeu?.toLocaleString()} TEU
                    </span>
                  </div>
                  <div className="p-3 rounded-xl bg-[#050E16] border border-[#1677A8]/20">
                    <span className="text-[#A8B3BA] text-[10px] block">VESSEL CALLS</span>
                    <span className="text-lg font-bold text-white">
                      {selectedReportForPreview.metricsSummary.vesselCalls} calls
                    </span>
                  </div>
                  <div className="p-3 rounded-xl bg-[#050E16] border border-[#1677A8]/20">
                    <span className="text-[#A8B3BA] text-[10px] block">AVG QUAYSIDE GMPH</span>
                    <span className="text-lg font-bold text-[#54D68C]">
                      {selectedReportForPreview.metricsSummary.craneGmph} moves/hr
                    </span>
                  </div>
                  <div className="p-3 rounded-xl bg-[#050E16] border border-[#1677A8]/20">
                    <span className="text-[#A8B3BA] text-[10px] block">BERTH DWELL</span>
                    <span className="text-lg font-bold text-white">
                      {selectedReportForPreview.metricsSummary.avgBerthHours} hrs
                    </span>
                  </div>
                  <div className="p-3 rounded-xl bg-[#050E16] border border-[#1677A8]/20">
                    <span className="text-[#A8B3BA] text-[10px] block">YARD SATURATION</span>
                    <span className="text-lg font-bold text-amber-300">
                      {selectedReportForPreview.metricsSummary.yardDensityPercent}%
                    </span>
                  </div>
                  <div className="p-3 rounded-xl bg-[#050E16] border border-[#1677A8]/20">
                    <span className="text-[#A8B3BA] text-[10px] block">CUSTOMS PASS RATE</span>
                    <span className="text-lg font-bold text-[#54D68C]">
                      {selectedReportForPreview.metricsSummary.customsClearanceRate}%
                    </span>
                  </div>
                </div>
              </div>
            )}

            {/* Executive Summary */}
            <div className="space-y-1 text-xs">
              <span className="text-xs font-mono text-slate-300 font-bold uppercase">
                Executive Synthesis Summary
              </span>
              <p className="p-3.5 rounded-xl bg-[#050E16] border border-[#1677A8]/20 text-slate-300 leading-relaxed font-sans">
                {selectedReportForPreview.summaryText}
              </p>
            </div>

            {/* Audit Hash */}
            <div className="flex items-center justify-between text-[11px] font-mono text-[#A8B3BA] p-2.5 rounded-lg bg-[#050E16] border border-[#1677A8]/20">
              <span className="flex items-center gap-1.5">
                <ShieldCheck className="w-3.5 h-3.5 text-[#54D68C]" />
                Cryptographic Integrity Hash:
              </span>
              <span className="text-white">{selectedReportForPreview.auditHash}</span>
            </div>

            {/* Bottom Actions */}
            <div className="flex justify-between items-center pt-3 border-t border-[#1677A8]/30 font-mono text-xs">
              <button
                onClick={() => setSelectedReportForPreview(null)}
                className="px-4 py-2 rounded-xl bg-[#050E16] border border-[#1677A8]/30 text-[#A8B3BA] hover:text-white"
              >
                Close Preview
              </button>

              <div className="flex items-center gap-2">
                <button
                  onClick={() => handleDownload(selectedReportForPreview, 'CSV')}
                  className="px-3 py-2 rounded-xl bg-[#050E16] hover:bg-[#1677A8]/30 border border-[#1677A8]/40 text-[#38BDF8] flex items-center gap-1.5 cursor-pointer"
                >
                  <FileSpreadsheet className="w-3.5 h-3.5" />
                  <span>Export CSV</span>
                </button>

                <button
                  onClick={() => handleDownload(selectedReportForPreview)}
                  className="px-4 py-2 rounded-xl bg-[#54D68C] hover:bg-[#43c479] text-[#07141F] font-bold flex items-center gap-1.5 shadow-md shadow-[#54D68C]/20 cursor-pointer"
                >
                  <Download className="w-4 h-4" />
                  <span>Download {selectedReportForPreview.format}</span>
                </button>
              </div>
            </div>

          </div>
        </div>
      )}

    </div>
  );
};
