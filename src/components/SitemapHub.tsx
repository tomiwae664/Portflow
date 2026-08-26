import React, { useState } from 'react';
import { 
  Network, 
  Layers, 
  Compass, 
  ArrowRight, 
  ArrowDown, 
  CheckCircle2, 
  Sparkles, 
  Ship, 
  Grid3X3, 
  BarChart3, 
  Bell, 
  Settings, 
  FileText, 
  Target, 
  ExternalLink, 
  Globe, 
  Building2, 
  Briefcase, 
  PhoneCall, 
  Users, 
  Anchor, 
  Workflow, 
  ChevronRight, 
  Search, 
  Sliders, 
  Share2, 
  Terminal, 
  Cpu, 
  ShieldCheck, 
  Zap, 
  Send,
  Eye,
  Check,
  MousePointerClick,
  Info
} from 'lucide-react';
import { ViewTab } from '../types';
import { PortflowLogo } from './PortflowLogo';

interface SitemapHubProps {
  setCurrentTab: (tab: ViewTab) => void;
  onOpenConsole?: () => void;
}

export const SitemapHub: React.FC<SitemapHubProps> = ({ setCurrentTab, onOpenConsole }) => {
  const [activeTab, setActiveTab] = useState<'diagram' | 'tree' | 'navigation-model' | 'routes'>('diagram');
  const [selectedNodeId, setSelectedNodeId] = useState<string>('home');
  const [filterCategory, setFilterCategory] = useState<'all' | 'website' | 'solutions' | 'platform' | 'conversion'>('all');
  const [activeUserFlow, setActiveUserFlow] = useState<string>('carrier');

  // Node details for IA Inspector
  const nodeDetails: Record<string, {
    title: string;
    category: string;
    path: string;
    purpose: string;
    targetAudience: string;
    keyElements: string[];
    connectedTo: string[];
    linkedTab?: ViewTab;
  }> = {
    // MAIN WEBSITE
    'home': {
      title: 'Home (Landing Page)',
      category: 'Main Website',
      path: '/',
      purpose: 'Establish PORTFLOW as the unified digital operating system for global maritime operations, highlight real-time single-pane capabilities, and direct visitors to Solutions or Request Demo.',
      targetAudience: 'All Maritime Stakeholders (Port Authorities, Carriers, Terminal Directors, Executives)',
      keyElements: [
        'Live Maritime Hero Telemetry & Vessel Tracking Preview',
        'Core Value Proposition & Single-Pane Vision',
        'Interactive Terminal ROI Teaser Engine',
        'Solutions Breakdown by Maritime Role',
        'Global Port Authority Social Proof & Trust Badges',
        'Primary Enterprise B2B Demo Conversion CTA'
      ],
      connectedTo: ['solutions', 'platform', 'vessel-tracking', 'cargo-tracking', 'about', 'resources', 'request-demo', 'contact'],
      linkedTab: 'overview'
    },
    'solutions': {
      title: 'Solutions (Hub & Index)',
      category: 'Solutions Gateway',
      path: '/solutions',
      purpose: 'Categorize PORTFLOW capabilities by industry domain and user role to immediately address specific operational pain points.',
      targetAudience: 'Port Operations, Fleet Managers, Logistics Directors, Cargo Planners',
      keyElements: [
        'Domain Selector & Persona Filter',
        'Operational Friction vs PORTFLOW Outcome Matrix',
        'Customer Case Study Vignettes',
        'Direct Link to Tailored Product Sandboxes'
      ],
      connectedTo: ['sol-vessels', 'sol-cargo', 'sol-ports', 'sol-analytics', 'request-demo'],
      linkedTab: 'strategy'
    },
    'sol-vessels': {
      title: 'Solutions: Vessel Operations',
      category: 'Solutions',
      path: '/solutions/vessel-operations',
      purpose: 'Address Just-in-Time (JIT) vessel arrival, bunker fuel optimization, voyage schedule reliability, and digital pilotage coordination.',
      targetAudience: 'Fleet Managers, Ocean Carriers, Vessel Traffic Services (VTS)',
      keyElements: [
        'JIT Speed Advisory & Fuel Calculation Engine',
        'Dynamic Outer Anchorage Waiting Reduction',
        'IMO FAL 1-7 Electronic Port Clearance Workflow',
        'Direct Link to Live Vessel Tracking Module'
      ],
      connectedTo: ['plat-vessels', 'request-demo', 'resources'],
      linkedTab: 'vessels'
    },
    'sol-cargo': {
      title: 'Solutions: Cargo & Container Management',
      category: 'Solutions',
      path: '/solutions/cargo-container-management',
      purpose: 'Eliminate yard dwell bottlenecks, optimize automated crane shuffle pathing, and streamline drayage gate turnover.',
      targetAudience: 'Logistics Managers, Intermodal Rail Dispatchers, Terminal Yard Foremen',
      keyElements: [
        '3D Isometric Container Block Matrix',
        'SOLAS VGM Container Weight Verification',
        'Hazardous IMO Class 1-9 Segregation Engine',
        'Optical OCR Fast-Track Gate Turnstile Integration'
      ],
      connectedTo: ['plat-containers', 'request-demo', 'resources'],
      linkedTab: 'yard'
    },
    'sol-ports': {
      title: 'Solutions: Port Operations',
      category: 'Solutions',
      path: '/solutions/port-operations',
      purpose: 'Maximize deepwater quay berth utilization, coordinate tugs/pilots seamlessly, and prevent tidal groundings.',
      targetAudience: 'Port Operations Managers, Harbor Masters, Quay Stevedores',
      keyElements: [
        'Algorithmic Conflict-Free Berth Scheduler',
        'Live Bathymetric Draught Envelope Calculation',
        'Crane Gang & Shore-Power Cold Ironing Dispatch',
        'Direct Link to Berth Optimizer Module'
      ],
      connectedTo: ['plat-dashboard', 'plat-alerts', 'request-demo'],
      linkedTab: 'berths'
    },
    'sol-analytics': {
      title: 'Solutions: Analytics & Intelligence',
      category: 'Solutions',
      path: '/solutions/analytics-intelligence',
      purpose: 'Provide executive BI, real-time throughput metrics, demurrage liability audit trails, and ESG sustainability reporting.',
      targetAudience: 'Maritime Executives, Port Authority Board Members, CFOs',
      keyElements: [
        'Live Gross Crane Moves Per Hour (GMPH) Benchmarking',
        'Predictive TEU Throughput & Yard Dwell Curves',
        'Scope 1 & 2 Decarbonization Cold-Ironing Meters',
        'Demurrage & Detention Dispute Resolution Audit'
      ],
      connectedTo: ['plat-analytics', 'plat-reports', 'request-demo'],
      linkedTab: 'analytics'
    },

    // PLATFORM SECTION
    'platform': {
      title: 'Platform (Overview & Architecture)',
      category: 'Platform Gateway',
      path: '/platform',
      purpose: 'Present the underlying technology architecture, security compliance, sub-50ms reactive data bus, and enterprise integration capabilities.',
      targetAudience: 'Enterprise IT Architects, CTOs, Port CIOs, Operations Leadership',
      keyElements: [
        'Architecture Overview (NMEA 0183, AIS, WebSocket, Cloud Run)',
        'Role-Based Access Control (RBAC) & Security Hardening',
        'EDIFACT/BAPLIE Legacy TOS Connector Suite',
        'Interactive Platform Feature Selector'
      ],
      connectedTo: ['plat-dashboard', 'plat-vessels', 'plat-containers', 'plat-analytics', 'plat-alerts', 'plat-reports', 'plat-settings'],
      linkedTab: 'architecture'
    },
    'plat-overview': {
      title: 'Platform Overview',
      category: 'Product Platform',
      path: '/app/overview',
      purpose: 'High-level operational hub summarizing all active berths, fairway AIS targets, yard capacity, and environmental status.',
      targetAudience: 'All Daily Operational Users',
      keyElements: ['Summary KPI Strip', 'Live Global Port Selector', 'System Status Telemetry'],
      connectedTo: ['plat-dashboard', 'plat-vessels', 'plat-containers', 'plat-alerts'],
      linkedTab: 'overview'
    },
    'plat-dashboard': {
      title: 'Dashboard (Command Center)',
      category: 'Product Platform',
      path: '/app/dashboard',
      purpose: 'The central operational cockpit unifying live AIS radar, berth Gantt scheduling, crane allocations, and urgent alerts.',
      targetAudience: 'Port Operations Managers, Duty Dispatchers, VTS Controllers',
      keyElements: ['Real-Time Berth Optimizer', 'Quay Crane Allocation Matrix', 'Tidal Gate Simulation'],
      connectedTo: ['plat-vessels', 'plat-containers', 'plat-alerts'],
      linkedTab: 'berths'
    },
    'plat-vessels': {
      title: 'Vessels (Vessel Tracking)',
      category: 'Product Platform',
      path: '/app/vessels',
      purpose: 'Global satellite and coastal AIS tracking with fairway approach vectors, speed telemetry, and collision warning boundaries.',
      targetAudience: 'Fleet Managers, Pilots, Harbor Master Dispatchers',
      keyElements: ['High-Density AIS Radar', 'Vessel ETA Discrepancy Filter', 'Direct Pilotage Comms Channel'],
      connectedTo: ['plat-dashboard', 'plat-alerts'],
      linkedTab: 'vessels'
    },
    'plat-containers': {
      title: 'Containers (Cargo Tracking)',
      category: 'Product Platform',
      path: '/app/containers',
      purpose: 'Interactive 3D isometric yard block visualizer for container tracking, dwell analysis, and crane move optimization.',
      targetAudience: 'Logistics Managers, Yard Supervisors, Drayage Dispatchers',
      keyElements: ['3D Stack Visualizer', 'Dwell Heatmap', 'SOLAS VGM Weight Matrix', 'Gate OCR Turnstile Log'],
      connectedTo: ['plat-dashboard', 'plat-reports'],
      linkedTab: 'yard'
    },
    'plat-analytics': {
      title: 'Analytics & BI',
      category: 'Product Platform',
      path: '/app/analytics',
      purpose: 'Macro terminal operational intelligence, productivity benchmarking, turnaround distributions, and ESG emissions meters.',
      targetAudience: 'Port Executives, Terminal Planners, Financial Controllers',
      keyElements: ['Crane Moves/Hour Benchmarking', 'Turnaround Hours Histogram', 'Cold-Ironing Green Power Meter'],
      connectedTo: ['plat-reports', 'plat-overview'],
      linkedTab: 'analytics'
    },
    'plat-alerts': {
      title: 'Alerts & Incidents',
      category: 'Product Platform',
      path: '/app/alerts',
      purpose: 'Real-time operational exception stream (severe weather, tidal draught risks, crane breakdowns, customs holds).',
      targetAudience: 'All Active Operators & Shift Supervisors',
      keyElements: ['Severity-Classified Alert Feed', 'One-Click Resolution Protocol', 'Broadcast Notification Dispatch'],
      connectedTo: ['plat-dashboard', 'plat-vessels'],
      linkedTab: 'alerts'
    },
    'plat-reports': {
      title: 'Reports & Compliance',
      category: 'Product Platform',
      path: '/app/reports',
      purpose: 'Automated generation and export of immutable maritime audit logs, EDIFACT manifests, demurrage invoices, and ESG compliance files.',
      targetAudience: 'Compliance Officers, Shipping Agents, Financial Auditors',
      keyElements: ['EDIFACT/BAPLIE Exporter', 'Demurrage Calculation Audit Sheet', 'IMO Decarbonization Reports'],
      connectedTo: ['plat-analytics', 'plat-settings'],
      linkedTab: 'analytics'
    },
    'plat-settings': {
      title: 'Settings & Administration',
      category: 'Product Platform',
      path: '/app/settings',
      purpose: 'Manage terminal geometry, NMEA AIS receiver baud rates, user role permissions (RBAC), and webhook integrations.',
      targetAudience: 'Terminal System Administrators, IT Leads',
      keyElements: ['Hardware Telemetry Feeds', 'Role & Permission Controls', 'API Webhook Subscriptions'],
      connectedTo: ['plat-overview'],
      linkedTab: 'architecture'
    },

    // DIRECT MARKETING & CONVERSION PAGES
    'vessel-tracking': {
      title: 'Vessel Tracking (Feature Landing)',
      category: 'Main Website',
      path: '/vessel-tracking',
      purpose: 'Public SEO-optimized feature page highlighting PORTFLOW’s sub-second satellite + coastal AIS engine and JIT speed advisory.',
      targetAudience: 'Carrier Alliances, Fleet Directors searching for JIT tracking',
      keyElements: ['Live Radar Telemetry Demo', 'Satellite Coverage Map', 'Bunker Savings Benchmark', 'CTA to Live Sandbox'],
      connectedTo: ['plat-vessels', 'request-demo'],
      linkedTab: 'vessels'
    },
    'cargo-tracking': {
      title: 'Cargo Tracking (Feature Landing)',
      category: 'Main Website',
      path: '/cargo-tracking',
      purpose: 'Public feature page demonstrating 3D yard tracking, container OCR gate speed, and demurrage avoidance.',
      targetAudience: 'Freight Forwarders, Intermodal Rail Planners, Terminal Operators',
      keyElements: ['3D Yard Explorer Preview', 'OCR Gate Speed Video', 'Customs Integration Badges', 'CTA to Demo'],
      connectedTo: ['plat-containers', 'request-demo'],
      linkedTab: 'yard'
    },
    'about': {
      title: 'About PORTFLOW',
      category: 'Main Website',
      path: '/about',
      purpose: 'Establish maritime industry heritage, company vision for connected global trade, leadership team, and global office locations.',
      targetAudience: 'Prospective Enterprise Clients, Investors, Industry Analysts',
      keyElements: ['Maritime Operating System Mission', 'Executive Leadership Profiles', 'Global Port Deployments Map', 'ESG & Sustainability Commitment'],
      connectedTo: ['contact', 'resources', 'request-demo'],
      linkedTab: 'casestudy'
    },
    'resources': {
      title: 'Resources Hub',
      category: 'Main Website',
      path: '/resources',
      purpose: 'Centralized knowledge base with developer docs, EDIFACT format specifications, maritime whitepapers, and the Terminal ROI calculator.',
      targetAudience: 'Terminal Engineers, Supply Chain Analysts, Prospective Buyers',
      keyElements: ['Interactive Terminal ROI Calculator', 'API & EDI Documentation', 'Port Decarbonization Whitepapers', 'Customer Case Studies'],
      connectedTo: ['calculator', 'architecture', 'casestudy', 'request-demo'],
      linkedTab: 'calculator'
    },
    'request-demo': {
      title: 'Request Demo (Primary Conversion)',
      category: 'Conversion Engine',
      path: '/request-demo',
      purpose: 'The primary B2B lead generation engine. Qualifies enterprise leads by role, TEU volume, and operational pain points to book tailored sessions.',
      targetAudience: 'High-Intent Enterprise Buyers & Port Commissioners',
      keyElements: [
        'Multi-Step Role & Volume Scoping',
        'Personalized Feature Sandbox Selector',
        'Instant ROI Estimate Summary',
        'Direct Meeting Booking Calendar'
      ],
      connectedTo: ['home', 'contact'],
      linkedTab: 'strategy'
    },
    'contact': {
      title: 'Contact & Support',
      category: 'Main Website',
      path: '/contact',
      purpose: 'Direct contact channels for global enterprise sales, 24/7 mission-critical emergency support desks, and regional port offices.',
      targetAudience: 'Existing Clients, Emergency Operations Desks, Enterprise Procurement',
      keyElements: ['Global Port Desk Directory (Rotterdam, Singapore, LA, Dubai)', '24/7 NOC Emergency Hotline', 'Inquiry Form'],
      connectedTo: ['home', 'request-demo'],
      linkedTab: 'overview'
    }
  };

  const selectedNode = nodeDetails[selectedNodeId] || nodeDetails['home'];

  // User Flows for IA
  const userFlows = [
    {
      id: 'carrier',
      name: 'Ocean Carrier Fleet Manager Flow',
      persona: 'Elena Rostova (Carrier VP)',
      intent: 'Discover JIT arrival capabilities, calculate bunker fuel savings, and book a customized enterprise pilot.',
      path: ['home', 'solutions', 'sol-vessels', 'plat-vessels', 'resources', 'request-demo'],
      primaryGoal: 'Validate JIT Speed Advisory -> Book Demo'
    },
    {
      id: 'port-ops',
      name: 'Port Operations Manager Flow',
      persona: 'Capt. Marcus Vance (Harbor Master)',
      intent: 'Solve berth tidal conflicts, evaluate conflict-free scheduling engine, and inspect live radar telemetry.',
      path: ['home', 'sol-ports', 'plat-dashboard', 'plat-alerts', 'request-demo'],
      primaryGoal: 'Verify Berth Optimization -> Request Live Trial'
    },
    {
      id: 'logistics',
      name: 'Intermodal Logistics Director Flow',
      persona: 'Tariq Al-Mansoor (Yard Director)',
      intent: 'Cut gate truck dwell time, review 3D yard container visibility, and test automated crane shuffle reduction.',
      path: ['home', 'cargo-tracking', 'sol-cargo', 'plat-containers', 'resources', 'request-demo'],
      primaryGoal: 'Inspect 3D Yard Engine -> Request Demo'
    },
    {
      id: 'exec',
      name: 'Maritime Executive / CFO Flow',
      persona: 'Henrik Lindqvist (Port Authority Managing Director)',
      intent: 'Quantify financial ROI on digital infrastructure, examine ESG cold-ironing tracking, and initiate RFP.',
      path: ['home', 'resources', 'sol-analytics', 'plat-analytics', 'about', 'request-demo'],
      primaryGoal: 'Calculate Terminal ROI -> Book Executive Demo'
    }
  ];

  const currentFlow = userFlows.find((f) => f.id === activeUserFlow) || userFlows[0];

  return (
    <div className="space-y-12 max-w-7xl mx-auto pb-24 px-4 sm:px-6 lg:px-8 pt-6">
      
      {/* 1. SITEMAP MASTER HEADER */}
      <section className="relative p-8 sm:p-12 rounded-3xl bg-gradient-to-br from-[#0D202D] via-[#0E2536] to-[#07141F] border border-[#1677A8]/50 shadow-2xl overflow-hidden">
        <div className="absolute top-4 right-6 text-[10px] font-mono text-[#A8B3BA] hidden sm:block">
          INFORMATION ARCHITECTURE • SITEMAP SPECIFICATION v3.2
        </div>
        <div className="absolute inset-0 opacity-10 pointer-events-none bg-[radial-gradient(#54D68C_1px,transparent_1px)] [background-size:24px_24px]" />

        <div className="relative z-10 space-y-6">
          <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-[#07141F] border border-[#54D68C]/40 text-xs font-mono text-[#54D68C]">
            <Network className="w-3.5 h-3.5" />
            <span>PORTFLOW SITEMAP & INFORMATION ARCHITECTURE</span>
          </div>

          <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-8 border-b border-[#1677A8]/30 pb-8">
            <div className="space-y-2">
              <h1 className="text-4xl sm:text-5xl font-bold font-heading text-white tracking-tight">
                System Sitemap & IA Diagram
              </h1>
              <p className="text-xl font-medium text-[#F4F6F3]">
                Dual-Layer Architecture: Enterprise B2B Marketing Site + Mission-Critical Operating Platform
              </p>
              <p className="text-sm text-[#A8B3BA] max-w-3xl leading-relaxed">
                Structured hierarchy connecting public marketing funnels, domain solutions, and deep product platform workspaces. Designed to ensure effortless B2B enterprise navigation while delivering the density required for 24/7 port operations.
              </p>
            </div>

            {/* Quick Stats Summary */}
            <div className="grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-2 gap-3 shrink-0">
              <div className="p-3 rounded-xl bg-[#07141F] border border-[#1677A8]/40 text-center">
                <span className="text-[10px] font-mono text-[#A8B3BA] block">TOTAL ROUTES</span>
                <span className="text-xl font-bold text-white font-mono">22</span>
              </div>
              <div className="p-3 rounded-xl bg-[#07141F] border border-[#54D68C]/40 text-center">
                <span className="text-[10px] font-mono text-[#54D68C] block">SOLUTIONS</span>
                <span className="text-xl font-bold text-white font-mono">4</span>
              </div>
              <div className="p-3 rounded-xl bg-[#07141F] border border-[#38BDF8]/40 text-center">
                <span className="text-[10px] font-mono text-[#38BDF8] block">PLATFORM APPS</span>
                <span className="text-xl font-bold text-white font-mono">8</span>
              </div>
              <div className="p-3 rounded-xl bg-[#07141F] border border-amber-400/40 text-center">
                <span className="text-[10px] font-mono text-amber-400 block">PRIMARY CONVERSION</span>
                <span className="text-xs font-bold text-white font-mono mt-1 block">Request Demo</span>
              </div>
            </div>
          </div>

          {/* Sub-Tabs */}
          <div className="flex items-center gap-2 overflow-x-auto pb-2 scrollbar-none text-xs font-mono">
            {[
              { id: 'diagram', label: '1. Visual IA Architecture Diagram', icon: Workflow },
              { id: 'tree', label: '2. Complete Hierarchical Sitemap', icon: Network },
              { id: 'navigation-model', label: '3. Dual Navigation Framework', icon: Sliders },
              { id: 'routes', label: '4. Persona User Flows & Pathways', icon: Compass }
            ].map((tab) => {
              const Icon = tab.icon;
              const isActive = activeTab === tab.id;
              return (
                <button
                  key={tab.id}
                  onClick={() => setActiveTab(tab.id as any)}
                  className={`flex items-center gap-2 px-4 py-2.5 rounded-lg whitespace-nowrap transition-all font-medium ${
                    isActive
                      ? 'bg-[#54D68C] text-black font-bold shadow-lg'
                      : 'bg-[#0D202D] border border-[#1677A8]/40 text-[#A8B3BA] hover:text-white hover:bg-[#07141F]'
                  }`}
                >
                  <Icon className={`w-3.5 h-3.5 ${isActive ? 'text-black' : 'text-[#54D68C]'}`} />
                  <span>{tab.label}</span>
                </button>
              );
            })}
          </div>
        </div>
      </section>

      {/* VIEW 1: VISUAL IA ARCHITECTURE DIAGRAM */}
      {activeTab === 'diagram' && (
        <section className="space-y-8">
          <div className="border-b border-[#1677A8]/30 pb-4 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div>
              <div className="flex items-center gap-2">
                <Workflow className="w-5 h-5 text-[#54D68C]" />
                <h2 className="text-2xl font-bold font-heading text-white">
                  Interactive Information Architecture Diagram
                </h2>
              </div>
              <p className="text-xs sm:text-sm text-[#A8B3BA] mt-1">
                Click any page node to inspect its operational role, target audience, connected endpoints, and jump into the live platform viewport.
              </p>
            </div>

            {/* Filter Pill Selector */}
            <div className="flex items-center gap-1.5 p-1 rounded-lg bg-[#07141F] border border-[#1677A8]/40 text-xs font-mono">
              {[
                { id: 'all', label: 'All Tiers' },
                { id: 'website', label: 'Main Website' },
                { id: 'solutions', label: 'Solutions' },
                { id: 'platform', label: 'Platform' },
                { id: 'conversion', label: 'Conversion' }
              ].map((filter) => (
                <button
                  key={filter.id}
                  onClick={() => setFilterCategory(filter.id as any)}
                  className={`px-2.5 py-1 rounded transition-colors ${
                    filterCategory === filter.id
                      ? 'bg-[#1677A8] text-white font-bold'
                      : 'text-[#A8B3BA] hover:text-white'
                  }`}
                >
                  {filter.label}
                </button>
              ))}
            </div>
          </div>

          {/* DIAGRAM CANVAS */}
          <div className="p-8 rounded-2xl bg-[#07141F] border border-[#1677A8]/50 shadow-2xl space-y-12 overflow-x-auto">
            
            {/* TIER 1: GLOBAL HEADER & MARKETING ROOT */}
            <div className="space-y-4">
              <div className="flex items-center gap-2 text-xs font-mono text-[#54D68C] font-bold">
                <Globe className="w-4 h-4" />
                <span>TIER 1: PUBLIC ENTERPRISE WEB ROOT (B2B MARKETING LAYER)</span>
              </div>

              <div className="flex flex-wrap items-center justify-center gap-4">
                {/* Home Node */}
                <button
                  onClick={() => setSelectedNodeId('home')}
                  className={`p-4 rounded-xl border-2 transition-all flex flex-col items-center gap-1 min-w-[200px] ${
                    selectedNodeId === 'home'
                      ? 'bg-[#0D202D] border-[#54D68C] shadow-lg shadow-[#54D68C]/20 scale-105'
                      : 'bg-[#0D202D] border-[#1677A8]/40 hover:border-[#1677A8]'
                  }`}
                >
                  <PortflowLogo variant="monogram" size="sm" />
                  <span className="font-heading font-bold text-white text-sm mt-1">PORTFLOW Home</span>
                  <span className="text-[10px] font-mono text-[#54D68C]">portflow.io /</span>
                </button>
              </div>

              {/* Connecting Pipe */}
              <div className="flex justify-center">
                <div className="w-0.5 h-6 bg-[#1677A8]/50 flex items-center justify-center">
                  <ArrowDown className="w-3 h-3 text-[#1677A8]" />
                </div>
              </div>
            </div>

            {/* TIER 2: PRIMARY NAVIGATION BREADTH */}
            <div className="space-y-4">
              <div className="flex items-center gap-2 text-xs font-mono text-[#38BDF8] font-bold">
                <Layers className="w-4 h-4" />
                <span>TIER 2: MAIN GLOBAL NAVIGATION (8 HIGH-LEVEL DESTINATIONS)</span>
              </div>

              <div className="grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-8 gap-3">
                {[
                  { id: 'solutions', label: 'Solutions', sub: '4 Domain Hubs', icon: Target, tier: 'solutions', color: 'border-[#54D68C]' },
                  { id: 'platform', label: 'Platform', sub: '8 App Modules', icon: Cpu, tier: 'platform', color: 'border-[#38BDF8]' },
                  { id: 'vessel-tracking', label: 'Vessel Tracking', sub: 'AIS Radar', icon: Ship, tier: 'website', color: 'border-[#1677A8]' },
                  { id: 'cargo-tracking', label: 'Cargo Tracking', sub: '3D Yard', icon: Grid3X3, tier: 'website', color: 'border-[#1677A8]' },
                  { id: 'about', label: 'About', sub: 'Vision & Team', icon: Building2, tier: 'website', color: 'border-slate-700' },
                  { id: 'resources', label: 'Resources', sub: 'ROI & Docs', icon: FileText, tier: 'website', color: 'border-slate-700' },
                  { id: 'request-demo', label: 'Request Demo', sub: 'B2B Funnel', icon: Send, tier: 'conversion', color: 'border-amber-400 bg-amber-950/20' },
                  { id: 'contact', label: 'Contact', sub: 'Global NOC', icon: PhoneCall, tier: 'website', color: 'border-slate-700' }
                ].map((node) => {
                  const Icon = node.icon;
                  const isSelected = selectedNodeId === node.id;
                  const isDimmed = filterCategory !== 'all' && filterCategory !== node.tier;

                  return (
                    <button
                      key={node.id}
                      onClick={() => setSelectedNodeId(node.id)}
                      className={`p-3 rounded-xl border text-left transition-all flex flex-col justify-between ${
                        node.color
                      } ${
                        isSelected
                          ? 'bg-[#0D202D] ring-2 ring-[#54D68C] scale-105 shadow-lg'
                          : 'bg-[#0D202D]/80 hover:bg-[#0D202D]'
                      } ${isDimmed ? 'opacity-30' : 'opacity-100'}`}
                    >
                      <div className="flex items-center justify-between mb-2">
                        <Icon className="w-4 h-4 text-white" />
                        <span className="text-[9px] font-mono text-[#A8B3BA]">/{node.id}</span>
                      </div>
                      <div>
                        <span className="text-xs font-bold text-white block truncate">{node.label}</span>
                        <span className="text-[10px] text-[#A8B3BA]">{node.sub}</span>
                      </div>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* TIER 3: DEEP DOMAIN NODES (SOLUTIONS & PLATFORM BRANCHES) */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 pt-4 border-t border-[#1677A8]/30">
              
              {/* Left Branch: 4 SOLUTIONS HUB */}
              <div className="space-y-4 p-5 rounded-2xl bg-[#0D202D]/60 border border-[#54D68C]/30">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <Target className="w-4 h-4 text-[#54D68C]" />
                    <span className="text-xs font-mono font-bold text-white">SOLUTIONS (ROLE-BASED DOMAINS)</span>
                  </div>
                  <button
                    onClick={() => setSelectedNodeId('solutions')}
                    className="text-[10px] font-mono text-[#54D68C] hover:underline"
                  >
                    Inspect Hub
                  </button>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  {[
                    { id: 'sol-vessels', label: 'Vessel Operations', sub: 'JIT Arrival & Pilotage', icon: Ship },
                    { id: 'sol-cargo', label: 'Cargo & Container Mgmt', sub: '3D Stacks & OCR Gates', icon: Grid3X3 },
                    { id: 'sol-ports', label: 'Port Operations', sub: 'Berth Scheduling & Cranes', icon: Anchor },
                    { id: 'sol-analytics', label: 'Analytics & Intelligence', sub: 'Executive BI & ESG Meters', icon: BarChart3 }
                  ].map((s) => {
                    const Icon = s.icon;
                    const isSelected = selectedNodeId === s.id;
                    return (
                      <button
                        key={s.id}
                        onClick={() => setSelectedNodeId(s.id)}
                        className={`p-3.5 rounded-xl border text-left transition-all ${
                          isSelected
                            ? 'bg-[#0D202D] border-[#54D68C] ring-1 ring-[#54D68C] shadow-md'
                            : 'bg-[#07141F] border-[#1677A8]/30 hover:border-[#54D68C]/60'
                        }`}
                      >
                        <div className="flex items-center gap-2 mb-1">
                          <Icon className="w-3.5 h-3.5 text-[#54D68C]" />
                          <span className="text-xs font-bold text-white">{s.label}</span>
                        </div>
                        <span className="text-[10px] text-[#A8B3BA] block">{s.sub}</span>
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Right Branch: 8 PRODUCT PLATFORM MODULES */}
              <div className="space-y-4 p-5 rounded-2xl bg-[#0D202D]/60 border border-[#38BDF8]/30">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <Cpu className="w-4 h-4 text-[#38BDF8]" />
                    <span className="text-xs font-mono font-bold text-white">PLATFORM (8 OPERATIONAL APPS)</span>
                  </div>
                  <button
                    onClick={() => setSelectedNodeId('platform')}
                    className="text-[10px] font-mono text-[#38BDF8] hover:underline"
                  >
                    Inspect Architecture
                  </button>
                </div>

                <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
                  {[
                    { id: 'plat-overview', label: 'Overview', icon: Globe },
                    { id: 'plat-dashboard', label: 'Dashboard', icon: Layers },
                    { id: 'plat-vessels', label: 'Vessels', icon: Ship },
                    { id: 'plat-containers', label: 'Containers', icon: Grid3X3 },
                    { id: 'plat-analytics', label: 'Analytics', icon: BarChart3 },
                    { id: 'plat-alerts', label: 'Alerts', icon: Bell },
                    { id: 'plat-reports', label: 'Reports', icon: FileText },
                    { id: 'plat-settings', label: 'Settings', icon: Settings }
                  ].map((p) => {
                    const Icon = p.icon;
                    const isSelected = selectedNodeId === p.id;
                    return (
                      <button
                        key={p.id}
                        onClick={() => setSelectedNodeId(p.id)}
                        className={`p-2.5 rounded-lg border text-left transition-all ${
                          isSelected
                            ? 'bg-[#0D202D] border-[#38BDF8] ring-1 ring-[#38BDF8] shadow-md'
                            : 'bg-[#07141F] border-[#1677A8]/30 hover:border-[#38BDF8]/60'
                        }`}
                      >
                        <Icon className="w-3.5 h-3.5 text-[#38BDF8] mb-1" />
                        <span className="text-xs font-bold text-white block truncate">{p.label}</span>
                        <span className="text-[9px] font-mono text-[#A8B3BA]">/app/{p.id.replace('plat-', '')}</span>
                      </button>
                    );
                  })}
                </div>
              </div>

            </div>

          </div>

          {/* SELECTED NODE INSPECTOR PANEL */}
          <div className="p-8 rounded-2xl bg-[#0D202D] border-2 border-[#54D68C]/60 shadow-2xl space-y-6">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-[#1677A8]/30 pb-4">
              <div className="space-y-1">
                <div className="flex items-center gap-2">
                  <span className="px-2.5 py-0.5 rounded-full bg-[#54D68C]/20 text-[#54D68C] border border-[#54D68C]/40 text-xs font-mono font-bold">
                    {selectedNode.category}
                  </span>
                  <span className="text-xs font-mono text-[#A8B3BA]">{selectedNode.path}</span>
                </div>
                <h3 className="text-2xl font-bold font-heading text-white">{selectedNode.title}</h3>
              </div>

              {selectedNode.linkedTab && (
                <button
                  onClick={() => setCurrentTab(selectedNode.linkedTab!)}
                  className="px-4 py-2.5 rounded-lg bg-[#54D68C] hover:bg-[#48be7c] text-black font-semibold text-xs flex items-center gap-2 transition-all shrink-0"
                >
                  <Eye className="w-4 h-4" />
                  <span>Launch Live Viewport ({selectedNode.linkedTab})</span>
                  <ArrowRight className="w-4 h-4" />
                </button>
              )}
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 text-xs">
              <div className="space-y-3">
                <div className="p-4 rounded-xl bg-[#07141F] border border-[#1677A8]/30 space-y-1">
                  <span className="text-[10px] font-mono text-[#38BDF8] font-bold block">STRATEGIC PURPOSE</span>
                  <p className="text-xs text-[#F4F6F3] leading-relaxed">{selectedNode.purpose}</p>
                </div>

                <div className="p-4 rounded-xl bg-[#07141F] border border-[#1677A8]/30 space-y-1">
                  <span className="text-[10px] font-mono text-[#54D68C] font-bold block">TARGET AUDIENCE / BUYER PERSONAS</span>
                  <p className="text-xs text-white font-medium">{selectedNode.targetAudience}</p>
                </div>
              </div>

              <div className="p-4 rounded-xl bg-[#07141F] border border-[#1677A8]/30 space-y-3">
                <span className="text-[10px] font-mono text-amber-300 font-bold block">KEY PAGE ELEMENTS & FUNCTIONALITY</span>
                <ul className="space-y-1.5">
                  {selectedNode.keyElements.map((el, idx) => (
                    <li key={idx} className="flex items-start gap-2 text-slate-200">
                      <CheckCircle2 className="w-3.5 h-3.5 text-[#54D68C] shrink-0 mt-0.5" />
                      <span>{el}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            {/* Connected Routing Links */}
            <div className="pt-4 border-t border-[#1677A8]/30 flex flex-wrap items-center gap-2">
              <span className="text-xs font-mono text-[#A8B3BA]">Connected Endpoints:</span>
              {selectedNode.connectedTo.map((connId) => {
                const target = nodeDetails[connId];
                if (!target) return null;
                return (
                  <button
                    key={connId}
                    onClick={() => setSelectedNodeId(connId)}
                    className="px-2.5 py-1 rounded bg-[#07141F] hover:bg-[#1677A8]/40 border border-[#1677A8]/40 text-[11px] font-mono text-white flex items-center gap-1 transition-colors"
                  >
                    <span>{target.title.split('(')[0].trim()}</span>
                    <ChevronRight className="w-3 h-3 text-[#54D68C]" />
                  </button>
                );
              })}
            </div>
          </div>
        </section>
      )}

      {/* VIEW 2: COMPLETE HIERARCHICAL SITEMAP TREE */}
      {activeTab === 'tree' && (
        <section className="space-y-8">
          <div className="border-b border-[#1677A8]/30 pb-4 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div>
              <div className="flex items-center gap-2">
                <Network className="w-5 h-5 text-[#54D68C]" />
                <h2 className="text-2xl font-bold font-heading text-white">
                  Complete Hierarchical Sitemap Specification
                </h2>
              </div>
              <p className="text-xs sm:text-sm text-[#A8B3BA] mt-1">
                Full structured breakdown matching the exact website taxonomy: Main Website, Solutions, and Product Platform.
              </p>
            </div>
            <span className="text-xs font-mono text-[#54D68C] bg-[#0D202D] px-3 py-1 rounded border border-[#1677A8]/40">
              Taxonomy Structure
            </span>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            
            {/* 1. MAIN WEBSITE TREE */}
            <div className="p-6 rounded-2xl bg-[#0D202D] border border-[#1677A8]/40 space-y-6">
              <div className="flex items-center gap-2 border-b border-[#1677A8]/30 pb-3">
                <Globe className="w-5 h-5 text-[#54D68C]" />
                <div>
                  <h3 className="font-heading font-bold text-white text-base">MAIN WEBSITE</h3>
                  <span className="text-[10px] font-mono text-[#A8B3BA]">Public Enterprise Domain</span>
                </div>
              </div>

              <div className="space-y-3 font-mono text-xs">
                {[
                  { name: 'Home', path: '/', action: 'overview', desc: 'Unified operating system landing' },
                  { name: 'Solutions', path: '/solutions', action: 'strategy', desc: 'Industry domain directory' },
                  { name: 'Platform', path: '/platform', action: 'architecture', desc: 'Architecture & capabilities' },
                  { name: 'Vessel Tracking', path: '/vessel-tracking', action: 'vessels', desc: 'Satellite AIS feature landing' },
                  { name: 'Cargo Tracking', path: '/cargo-tracking', action: 'yard', desc: '3D Yard & OCR gates' },
                  { name: 'About', path: '/about', action: 'casestudy', desc: 'Mission, team & global footprint' },
                  { name: 'Resources', path: '/resources', action: 'calculator', desc: 'Terminal ROI engine & whitepapers' },
                  { name: 'Request Demo', path: '/request-demo', action: 'strategy', desc: 'B2B qualification funnel', highlight: true },
                  { name: 'Contact', path: '/contact', action: 'overview', desc: '24/7 Global NOC & desks' }
                ].map((item, idx) => (
                  <div
                    key={idx}
                    onClick={() => setCurrentTab(item.action as ViewTab)}
                    className={`p-3 rounded-lg border cursor-pointer transition-all ${
                      item.highlight
                        ? 'bg-amber-950/20 border-amber-400/50 hover:bg-amber-900/30'
                        : 'bg-[#07141F] border-[#1677A8]/30 hover:border-[#54D68C]'
                    }`}
                  >
                    <div className="flex items-center justify-between">
                      <span className={`font-bold ${item.highlight ? 'text-amber-300' : 'text-white'}`}>
                        {item.name}
                      </span>
                      <span className="text-[10px] text-[#A8B3BA]">{item.path}</span>
                    </div>
                    <p className="text-[11px] font-sans text-[#A8B3BA] mt-1">{item.desc}</p>
                  </div>
                ))}
              </div>
            </div>

            {/* 2. SOLUTIONS TREE */}
            <div className="p-6 rounded-2xl bg-[#0D202D] border border-[#54D68C]/40 space-y-6">
              <div className="flex items-center gap-2 border-b border-[#1677A8]/30 pb-3">
                <Target className="w-5 h-5 text-[#54D68C]" />
                <div>
                  <h3 className="font-heading font-bold text-white text-base">SOLUTIONS</h3>
                  <span className="text-[10px] font-mono text-[#54D68C]">Role & Domain Hubs</span>
                </div>
              </div>

              <div className="space-y-4 text-xs">
                {[
                  {
                    title: 'Vessel Operations',
                    path: '/solutions/vessel-operations',
                    persona: 'Fleet Managers & Carriers',
                    action: 'vessels',
                    highlights: ['Just-in-Time (JIT) speed advisory', 'Bunker fuel & emissions reduction', 'Anchorage waiting elimination']
                  },
                  {
                    title: 'Cargo & Container Management',
                    path: '/solutions/cargo-container-management',
                    persona: 'Logistics & Yard Directors',
                    action: 'yard',
                    highlights: ['3D Isometric container heatmaps', 'SOLAS VGM verified weight logs', 'Optical OCR fast-track gates']
                  },
                  {
                    title: 'Port Operations',
                    path: '/solutions/port-operations',
                    persona: 'Port Ops & Harbor Masters',
                    action: 'berths',
                    highlights: ['Algorithmic berth scheduler', 'Bathymetric tidal draught protection', 'Crane gang & cold-ironing sync']
                  },
                  {
                    title: 'Analytics & Intelligence',
                    path: '/solutions/analytics-intelligence',
                    persona: 'Maritime Executives & CFOs',
                    action: 'analytics',
                    highlights: ['Gross crane moves/hr benchmarking', 'Demurrage dispute resolution logs', 'Net-Zero Scope 1-2 green meters']
                  }
                ].map((sol, idx) => (
                  <div
                    key={idx}
                    onClick={() => setCurrentTab(sol.action as ViewTab)}
                    className="p-4 rounded-xl bg-[#07141F] border border-[#1677A8]/30 hover:border-[#54D68C] transition-all cursor-pointer space-y-2.5 group"
                  >
                    <div className="flex items-center justify-between">
                      <h4 className="font-bold text-white group-hover:text-[#54D68C] transition-colors">{sol.title}</h4>
                      <span className="text-[9px] font-mono px-1.5 py-0.5 rounded bg-[#1677A8]/30 text-[#38BDF8]">
                        {sol.persona}
                      </span>
                    </div>
                    <span className="text-[10px] font-mono text-[#A8B3BA] block">{sol.path}</span>
                    <ul className="space-y-1 pt-1 border-t border-[#1677A8]/20">
                      {sol.highlights.map((h, hIdx) => (
                        <li key={hIdx} className="text-[11px] text-[#A8B3BA] flex items-center gap-1.5">
                          <span className="w-1 h-1 rounded-full bg-[#54D68C]" />
                          <span>{h}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                ))}
              </div>
            </div>

            {/* 3. PLATFORM TREE */}
            <div className="p-6 rounded-2xl bg-[#0D202D] border border-[#38BDF8]/40 space-y-6">
              <div className="flex items-center gap-2 border-b border-[#1677A8]/30 pb-3">
                <Cpu className="w-5 h-5 text-[#38BDF8]" />
                <div>
                  <h3 className="font-heading font-bold text-white text-base">PLATFORM</h3>
                  <span className="text-[10px] font-mono text-[#38BDF8]">Operating System Modules</span>
                </div>
              </div>

              <div className="space-y-3 font-mono text-xs">
                {[
                  { name: 'Platform Overview', path: '/app/overview', action: 'overview', icon: Globe },
                  { name: 'Dashboard', path: '/app/dashboard', action: 'berths', icon: Layers },
                  { name: 'Vessels', path: '/app/vessels', action: 'vessels', icon: Ship },
                  { name: 'Containers', path: '/app/containers', action: 'yard', icon: Grid3X3 },
                  { name: 'Analytics', path: '/app/analytics', action: 'analytics', icon: BarChart3 },
                  { name: 'Alerts', path: '/app/alerts', action: 'alerts', icon: Bell },
                  { name: 'Reports', path: '/app/reports', action: 'analytics', icon: FileText },
                  { name: 'Settings', path: '/app/settings', action: 'architecture', icon: Settings }
                ].map((plat, idx) => {
                  const Icon = plat.icon;
                  return (
                    <div
                      key={idx}
                      onClick={() => setCurrentTab(plat.action as ViewTab)}
                      className="p-3 rounded-lg bg-[#07141F] border border-[#1677A8]/30 hover:border-[#38BDF8] transition-all cursor-pointer flex items-center justify-between group"
                    >
                      <div className="flex items-center gap-2.5">
                        <Icon className="w-4 h-4 text-[#38BDF8] group-hover:scale-110 transition-transform" />
                        <div>
                          <span className="font-bold text-white block">{plat.name}</span>
                          <span className="text-[10px] text-[#A8B3BA]">{plat.path}</span>
                        </div>
                      </div>
                      <ChevronRight className="w-4 h-4 text-[#1677A8] group-hover:text-[#38BDF8] transition-colors" />
                    </div>
                  );
                })}
              </div>
            </div>

          </div>
        </section>
      )}

      {/* VIEW 3: DUAL NAVIGATION ARCHITECTURE FRAMEWORK */}
      {activeTab === 'navigation-model' && (
        <section className="space-y-8">
          <div className="border-b border-[#1677A8]/30 pb-4 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div>
              <div className="flex items-center gap-2">
                <Sliders className="w-5 h-5 text-[#54D68C]" />
                <h2 className="text-2xl font-bold font-heading text-white">
                  Dual-Layer Navigation Architecture
                </h2>
              </div>
              <p className="text-xs sm:text-sm text-[#A8B3BA] mt-1">
                How PORTFLOW balances consumer-grade clarity for B2B website buyers with mission-critical density for 24/7 terminal dispatchers.
              </p>
            </div>
            <span className="text-xs font-mono text-[#54D68C] bg-[#0D202D] px-3 py-1 rounded border border-[#1677A8]/40">
              Interaction Design Model
            </span>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            
            {/* Layer A: Public Marketing Navigation */}
            <div className="p-8 rounded-2xl bg-[#0D202D] border border-[#1677A8]/50 space-y-6">
              <div className="space-y-2">
                <div className="inline-flex items-center gap-2 px-2.5 py-1 rounded bg-[#1677A8]/20 text-[#38BDF8] text-xs font-mono font-bold">
                  <Globe className="w-3.5 h-3.5" /> LAYER 1: PUBLIC B2B MARKETING NAVIGATION
                </div>
                <h3 className="text-xl font-bold font-heading text-white">
                  High-Conversion Macro Discovery
                </h3>
                <p className="text-xs text-[#A8B3BA] leading-relaxed">
                  Engineered for corporate executives, procurement leads, and supply chain analysts evaluating digital port infrastructure.
                </p>
              </div>

              <div className="space-y-3 pt-2">
                {[
                  {
                    title: 'Frictionless Dropdown Mega-Menus',
                    desc: 'Solutions menu neatly groups content by user role (Carrier, Port Ops, Logistics) so visitors self-select their exact pain point in 1 click.'
                  },
                  {
                    title: 'Persistent Primary Conversion CTA',
                    desc: 'High-contrast "Request Demo" button remains anchored in the top right, with secondary access to the interactive ROI Engine.'
                  },
                  {
                    title: 'Zero-Jargon Semantic Hierarchy',
                    desc: 'Clear, legible typography pairing (Space Grotesk + Inter) with generous whitespace and accessibility ratings passing WCAG AA.'
                  }
                ].map((item, idx) => (
                  <div key={idx} className="p-4 rounded-xl bg-[#07141F] border border-[#1677A8]/30 space-y-1">
                    <span className="text-xs font-bold text-white flex items-center gap-2">
                      <CheckCircle2 className="w-3.5 h-3.5 text-[#54D68C]" />
                      {item.title}
                    </span>
                    <p className="text-xs text-[#A8B3BA] leading-relaxed">{item.desc}</p>
                  </div>
                ))}
              </div>
            </div>

            {/* Layer B: Product Platform Workspace Navigation */}
            <div className="p-8 rounded-2xl bg-[#0D202D] border border-[#54D68C]/50 space-y-6">
              <div className="space-y-2">
                <div className="inline-flex items-center gap-2 px-2.5 py-1 rounded bg-[#54D68C]/20 text-[#54D68C] text-xs font-mono font-bold">
                  <Cpu className="w-3.5 h-3.5" /> LAYER 2: PRODUCT PLATFORM WORKSPACE
                </div>
                <h3 className="text-xl font-bold font-heading text-white">
                  High-Density Real-Time Telemetry
                </h3>
                <p className="text-xs text-[#A8B3BA] leading-relaxed">
                  Engineered for 24/7 port dispatchers, pilots, and yard managers operating in darkened multi-monitor command rooms.
                </p>
              </div>

              <div className="space-y-3 pt-2">
                {[
                  {
                    title: 'Sub-Second Tab Switching (<50ms)',
                    desc: 'Zero page reloads. Instant state preservation across Berth Gantt charts, AIS radar plots, and 3D container yards.'
                  },
                  {
                    title: 'Chromatic Severity Badges',
                    desc: 'Live pulsing alert counters on the "Alerts" tab notifying dispatchers of tidal depth drops and crane faults immediately.'
                  },
                  {
                    title: 'Direct Terminal Switcher',
                    desc: 'Instant global port selector in the top bar allowing multi-terminal operators to toggle between Rotterdam, Singapore, and Los Angeles.'
                  }
                ].map((item, idx) => (
                  <div key={idx} className="p-4 rounded-xl bg-[#07141F] border border-[#1677A8]/30 space-y-1">
                    <span className="text-xs font-bold text-white flex items-center gap-2">
                      <Zap className="w-3.5 h-3.5 text-[#54D68C]" />
                      {item.title}
                    </span>
                    <p className="text-xs text-[#A8B3BA] leading-relaxed">{item.desc}</p>
                  </div>
                ))}
              </div>
            </div>

          </div>
        </section>
      )}

      {/* VIEW 4: PERSONA USER FLOWS & CONVERSION PATHWAYS */}
      {activeTab === 'routes' && (
        <section className="space-y-8">
          <div className="border-b border-[#1677A8]/30 pb-4 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div>
              <div className="flex items-center gap-2">
                <Compass className="w-5 h-5 text-[#54D68C]" />
                <h2 className="text-2xl font-bold font-heading text-white">
                  Persona-Driven User Flows & Conversion Pathways
                </h2>
              </div>
              <p className="text-xs sm:text-sm text-[#A8B3BA] mt-1">
                Visualizing how different target users navigate from the public website through solution validation to enterprise demo booking.
              </p>
            </div>

            {/* Persona Flow Tabs */}
            <div className="flex items-center gap-2 overflow-x-auto scrollbar-none">
              {userFlows.map((flow) => (
                <button
                  key={flow.id}
                  onClick={() => setActiveUserFlow(flow.id)}
                  className={`px-3 py-1.5 rounded-lg text-xs font-mono transition-all ${
                    activeUserFlow === flow.id
                      ? 'bg-[#54D68C] text-black font-bold'
                      : 'bg-[#0D202D] border border-[#1677A8]/40 text-[#A8B3BA] hover:text-white'
                  }`}
                >
                  {flow.name.split(' ')[0]} Flow
                </button>
              ))}
            </div>
          </div>

          {/* ACTIVE USER FLOW CARD */}
          <div className="p-8 rounded-2xl bg-[#0D202D] border border-[#1677A8]/50 shadow-2xl space-y-6">
            <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4 border-b border-[#1677A8]/30 pb-4">
              <div>
                <span className="text-[10px] font-mono text-[#54D68C] font-bold block">ACTIVE USER JOURNEY PATHWAY</span>
                <h3 className="text-xl font-bold font-heading text-white">{currentFlow.name}</h3>
                <span className="text-xs text-[#A8B3BA]">{currentFlow.persona}</span>
              </div>
              <div className="p-3 rounded-xl bg-[#07141F] border border-[#54D68C]/40">
                <span className="text-[10px] font-mono text-[#A8B3BA] block">PRIMARY CONVERSION GOAL:</span>
                <span className="text-xs font-bold text-[#54D68C]">{currentFlow.primaryGoal}</span>
              </div>
            </div>

            <p className="text-xs text-[#F4F6F3] leading-relaxed max-w-3xl">
              <strong className="text-white">Intent: </strong>{currentFlow.intent}
            </p>

            {/* Step-by-Step Flow Nodes */}
            <div className="space-y-4">
              <span className="text-xs font-mono text-[#38BDF8] font-bold block">NAVIGATION NODE SEQUENCE:</span>
              
              <div className="flex flex-col md:flex-row md:items-center gap-3 overflow-x-auto pb-4">
                {currentFlow.path.map((nodeKey, stepIdx) => {
                  const node = nodeDetails[nodeKey];
                  if (!node) return null;
                  const isLast = stepIdx === currentFlow.path.length - 1;

                  return (
                    <React.Fragment key={nodeKey}>
                      <div className={`p-4 rounded-xl border flex flex-col justify-between min-w-[200px] shrink-0 ${
                        isLast 
                          ? 'bg-amber-950/30 border-amber-400 text-amber-300' 
                          : 'bg-[#07141F] border-[#1677A8]/40 text-white'
                      }`}>
                        <div className="flex items-center justify-between mb-2">
                          <span className="text-[10px] font-mono opacity-60">STEP 0{stepIdx + 1}</span>
                          <span className="text-[9px] font-mono px-1.5 py-0.5 rounded bg-[#1677A8]/30">
                            {node.path}
                          </span>
                        </div>
                        <span className="text-xs font-bold block mb-1">{node.title.split('(')[0]}</span>
                        <span className="text-[10px] text-[#A8B3BA] line-clamp-2">{node.purpose}</span>
                      </div>

                      {!isLast && (
                        <div className="hidden md:flex items-center justify-center shrink-0">
                          <ArrowRight className="w-4 h-4 text-[#54D68C]" />
                        </div>
                      )}
                    </React.Fragment>
                  );
                })}
              </div>
            </div>

            <div className="pt-4 border-t border-[#1677A8]/30 flex items-center justify-between">
              <span className="text-xs font-mono text-[#A8B3BA]">Test this conversion funnel:</span>
              <button
                onClick={() => setCurrentTab('strategy')}
                className="px-4 py-2 rounded-lg bg-[#54D68C] hover:bg-[#48be7c] text-black font-bold text-xs flex items-center gap-1.5 transition-all"
              >
                <span>Launch Interactive B2B Demo Engine</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </button>
            </div>
          </div>
        </section>
      )}

      {/* 5. MASTER IA SUMMARY FOOTER CARD */}
      <section className="p-8 rounded-2xl bg-gradient-to-r from-[#0D202D] via-[#0E2536] to-[#07141F] border border-[#1677A8]/40 flex flex-col md:flex-row md:items-center justify-between gap-6">
        <div className="space-y-2 max-w-2xl">
          <div className="flex items-center gap-2 text-xs font-mono text-[#54D68C] font-bold">
            <CheckCircle2 className="w-4 h-4" />
            <span>PORTFLOW SITEMAP ARCHITECTURE COMPLETE</span>
          </div>
          <h3 className="text-xl font-bold font-heading text-white">
            Ready to Explore the Live Operating System?
          </h3>
          <p className="text-xs text-[#A8B3BA] leading-relaxed">
            Jump directly into any of the 8 product modules or test the live B2B Demo Engine to see the information architecture in action.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-3">
          <button
            onClick={() => setCurrentTab('berths')}
            className="px-4 py-2.5 rounded-lg bg-[#1677A8] hover:bg-[#135f86] text-white font-medium text-xs flex items-center gap-2 transition-all"
          >
            <Anchor className="w-4 h-4" />
            <span>Open Berth Optimizer</span>
          </button>

          <button
            onClick={() => setCurrentTab('strategy')}
            className="px-4 py-2.5 rounded-lg bg-[#54D68C] hover:bg-[#48be7c] text-black font-bold text-xs flex items-center gap-2 transition-all shadow-lg"
          >
            <Send className="w-4 h-4" />
            <span>Open B2B Demo Engine</span>
          </button>
        </div>
      </section>

    </div>
  );
};
