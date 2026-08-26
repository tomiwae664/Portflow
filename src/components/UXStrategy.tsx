import React, { useState } from 'react';
import { 
  Target, 
  Users, 
  Compass, 
  Layers, 
  TrendingUp, 
  Sparkles, 
  ArrowRight, 
  CheckCircle2, 
  AlertTriangle, 
  Clock, 
  Eye, 
  ShieldCheck, 
  Ship, 
  Radio, 
  BarChart3, 
  FileText, 
  Activity, 
  Grid3X3, 
  HelpCircle, 
  Check, 
  ChevronRight, 
  ChevronDown, 
  Sliders, 
  Send, 
  UserCheck, 
  Zap, 
  Flame, 
  Share2, 
  MessageSquare, 
  Award, 
  Cpu, 
  Workflow, 
  FolderSync, 
  Search, 
  RefreshCw, 
  CheckCheck,
  Building,
  Anchor,
  Minimize2,
  Maximize2
} from 'lucide-react';
import { ViewTab } from '../types';
import { PortflowLogo } from './PortflowLogo';

interface UXStrategyProps {
  setCurrentTab: (tab: ViewTab) => void;
  onOpenConsole?: () => void;
}

export const UXStrategy: React.FC<UXStrategyProps> = ({ setCurrentTab, onOpenConsole }) => {
  // Navigation sub-sections in UX Strategy
  const [activeSection, setActiveSection] = useState<'overview' | 'personas' | 'journeys' | 'problems' | 'opportunities' | 'demo-engine'>('overview');
  
  // Selected Persona state
  const [selectedPersonaId, setSelectedPersonaId] = useState<string>('port-ops');

  // Selected Journey state
  const [selectedJourneyId, setSelectedJourneyId] = useState<string>('crisis-berth');

  // Interactive B2B Demo Engine State (Primary Business Goal)
  const [demoStep, setDemoStep] = useState<number>(1);
  const [demoRole, setDemoRole] = useState<string>('Port Operations Manager');
  const [demoOrgType, setDemoOrgType] = useState<string>('Major Container Terminal Operator');
  const [demoTeuVolume, setDemoTeuVolume] = useState<string>('2M – 5M TEU / Year');
  const [demoSelectedPains, setDemoSelectedPains] = useState<string[]>([
    'Fragmented operational information',
    'Operational delays & berth waiting'
  ]);
  const [demoEmail, setDemoEmail] = useState<string>('captain.ops@portauthority.com');
  const [demoName, setDemoName] = useState<string>('Capt. Marcus Vance');
  const [demoSubmitted, setDemoSubmitted] = useState<boolean>(false);
  const [isSubmittingDemo, setIsSubmittingDemo] = useState<boolean>(false);

  const togglePainPoint = (pain: string) => {
    if (demoSelectedPains.includes(pain)) {
      setDemoSelectedPains(demoSelectedPains.filter((p) => p !== pain));
    } else {
      setDemoSelectedPains([...demoSelectedPains, pain]);
    }
  };

  const handleDemoSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmittingDemo(true);
    setTimeout(() => {
      setIsSubmittingDemo(false);
      setDemoSubmitted(true);
    }, 1200);
  };

  // 5 Detailed Personas
  const personas = [
    {
      id: 'port-ops',
      role: 'Port Operations Manager',
      name: 'Capt. Marcus Vance',
      avatar: 'MV',
      title: 'Head of Marine Operations & Vessel Traffic Services (VTS)',
      org: 'Port of Rotterdam Authority',
      experience: '18 Years Maritime Navigation & Harbor Master Dispatch',
      environment: '24/7 Tower Dispatch Room with 6-screen radar/AIS console, VHF channels 11 & 14, and high ambient alert chatter.',
      quote: '"When a 24,000 TEU vessel is entering a tidal window, a 15-minute data delay costs $40,000 and causes a harbor bottleneck for 3 days."',
      goals: [
        'Maximize deepwater quay berth utilization across tidal windows',
        'Achieve zero collision risk in narrow navigation approach fairways',
        'Coordinate pilots, tugboats, and line handlers with zero phone tag',
        'Cut vessel anchorage idle waiting time by 35%'
      ],
      painPoints: [
        'Fragmented operational information between pilot VHF, harbor radar, and legacy terminal operating systems (TOS)',
        'Lack of real-time tidal draught clearance updates during sudden surge swells',
        'Manual phone calls to coordinate 4 tugs and 2 pilots for emergency reallocation',
        'Operational delays cascading across downstream berthing queues'
      ],
      cognitiveLoad: 'Extreme (High Urgency) — Constant audio-visual interruption, multiple unlinked screens, time-critical tidal gates.',
      portflowLens: {
        view: 'Berth Optimizer + Live VTS Fairway Radar',
        keyFeature: 'Sub-second NMEA telemetry push & automated conflict-free berth reassignment.'
      }
    },
    {
      id: 'fleet-manager',
      role: 'Fleet Manager',
      name: 'Elena Rostova',
      avatar: 'ER',
      title: 'VP Global Fleet Performance & Vessel Routing',
      org: 'Nordic Ocean Carrier Line (48 Ultra-Large Container Vessels)',
      experience: '14 Years Liner Shipping & Bunker Fuel Economics',
      environment: 'Remote Central Dispatch Command with global satellite AIS tracking and carrier ERP feeds.',
      quote: '"We burn 120 tons of bunker fuel racing to port only to sit at anchorage for 18 hours because no one told us the crane broke."',
      goals: [
        'Execute Just-in-Time (JIT) port arrival speeds to slash bunker fuel burn and carbon emissions',
        'Maintain 98.5% on-time voyage schedule reliability across 12 intercontinental loops',
        'Real-time vessel visibility in satellite blind spots and crowded straits',
        'Automate IMO FAL 1-7 digital clearance documentation before pilot boarding'
      ],
      painPoints: [
        'Limited vessel visibility once ships drop out of coastal AIS range without expensive satellite polling',
        'Lack of real-time notification when terminal crane breakdown delays berth availability',
        'Manual email exchanges with 20 different port agents to get berth confirmation',
        'Difficult communication between offshore captains and onshore terminal dispatchers'
      ],
      cognitiveLoad: 'High (Analytical & Geopolitical) — Managing multi-million dollar bunker budgets and global voyage reliability.',
      portflowLens: {
        view: 'Global Fleet AIS Tracker & JIT Speed Advisory',
        keyFeature: 'Live ETA discrepancy alarms and automated terminal readiness handshake.'
      }
    },
    {
      id: 'logistics-manager',
      role: 'Logistics Manager',
      name: 'Tariq Al-Mansoor',
      avatar: 'TA',
      title: 'Intermodal Yard Operations & Freight Terminal Director',
      org: 'Gateway Intermodal Logistics Hub',
      experience: '12 Years Container Yard Logistics & Rail Dispatch',
      environment: 'Yard Control Tower overlooking automated stacking cranes (ASC) and 12-lane optical gate cameras.',
      quote: '"If a drayage trucker spends 90 minutes looking for a reefer box in Block 4, the entire highway queue backs up to the city ring."',
      goals: [
        'Maintain average container yard dwell time under 2.8 days',
        'Keep gate truck turnaround times under 22 minutes with optical OCR pass',
        'Optimize automated stacking crane (ASC) shuffle move ratios under 1.12',
        'Seamlessly sync EDIFACT COPRAR and BAPLIE stowage manifests with rail wagons'
      ],
      painPoints: [
        'Cargo tracking complexity across thousands of stacked containers in mixed import/export blocks',
        'Manual clipboards for hazardous IMO Class 1-9 segregation and reefer temperature audits',
        'Poor reporting on dwell-time bottlenecks and missed rail connections',
        'Difficult communication between drayage trucking fleets, customs inspectors, and crane operators'
      ],
      cognitiveLoad: 'High (Spatial & High Volume) — Managing 45,000 TEU simultaneously with fast gate turnover.',
      portflowLens: {
        view: '3D Isometric Yard Operations & Dwell Heatmap',
        keyFeature: 'Optical OCR gate pass integration and predictive crane shuffle reduction.'
      }
    },
    {
      id: 'shipping-ops',
      role: 'Shipping Operations Manager',
      name: 'Sarah Jenkins',
      avatar: 'SJ',
      title: 'Carrier Line Operations & Terminal Stowage Lead',
      org: 'Ocean Alliance Port Agency',
      experience: '10 Years Marine Agency, Port Clearances & Cargo Stowage',
      environment: 'Portside Mobile Office on quay, alternating between ruggedized crane tablet and agency desktop.',
      quote: '"We are buried in 14 PDF declarations per port call. We need one live screen where customs, terminal, and vessel agree on the plan."',
      goals: [
        'Achieve Gross Crane Productivity above 34 moves per crane hour (GMPH)',
        'Ensure 100% compliance with SOLAS VGM container weight verification and air draught limits',
        'Zero demurrage and detention penalty fees through rapid discharge cycles',
        'Real-time verification of shore-power cold ironing connection'
      ],
      painPoints: [
        'Manual processes for customs manifests and dangerous goods declarations',
        'Fragmented communication between stevedore gangs, ship chief mates, and agency leads',
        'Operational delays caused by unexpected crane maintenance or twisted twistlock pins',
        'Poor reporting and disputable logs on crane idle time and weather work stoppages'
      ],
      cognitiveLoad: 'High (Fast Paced & Adversarial) — Balancing carrier turnaround speed against terminal billing accuracy.',
      portflowLens: {
        view: 'Live Crane Allocation & Solas VGM Compliance Hub',
        keyFeature: 'Synchronized digital gang sheet and instant demurrage dispute prevention audit trail.'
      }
    },
    {
      id: 'maritime-exec',
      role: 'Maritime Executive',
      name: 'Henrik Lindqvist',
      avatar: 'HL',
      title: 'Chief Operating Officer / Port Authority Managing Director',
      org: 'Global Ports Infrastructure Holding',
      experience: '22 Years Port Strategy, Capital Infrastructure & Decarbonization',
      environment: 'Corporate Executive Suite, Boardrooms, and Investor Strategy Sessions.',
      quote: '"I don’t want to see a 50-page PDF report two weeks after a congestion crisis. I need live visibility into capacity, margin per TEU, and ESG targets today."',
      goals: [
        'Drive annual TEU throughput growth from 14.5M to 18.0M TEU without capital dredging',
        'Achieve Net-Zero Port Scope 1 & 2 emissions targets via electrified cranes and green shore power',
        'Demonstrate clear ROI on digital infrastructure investments to the board of directors',
        'Mitigate geopolitical supply chain vulnerability and cyber disruptions'
      ],
      painPoints: [
        'Fragmented operational information trapped in siloed legacy software across 4 different terminal concessions',
        'Poor reporting with delayed, retrospective monthly summaries rather than live predictive analytics',
        'Lack of real-time intelligence for executive crisis management when major weather or canal blockages occur',
        'High demurrage insurance liabilities and carrier satisfaction churn'
      ],
      cognitiveLoad: 'Strategic (Macro Impact) — Multi-million dollar capital allocations, regulatory compliance, and brand reputation.',
      portflowLens: {
        view: 'Executive Port Intelligence Dashboard & Terminal ROI Engine',
        keyFeature: 'Aggregated real-time throughput rollups, ESG cold ironing meters, and revenue forecasting.'
      }
    }
  ];

  // 8 Core Problems to PORTFLOW UX Solutions Matrix
  const problemUXMatrix = [
    {
      problem: 'Fragmented Operational Information',
      impact: 'Operators consult 7+ separate tools (Radar, AIS, VHF logs, Excel, TOS, ERP, Weather) causing severe context switching and errors.',
      uxIntervention: 'Unified Maritime Telemetry Canvas',
      solutionDetail: 'PORTFLOW consolidates AIS vessel tracks, bathymetric depths, crane telemetry, and yard occupancy into a single-pane-of-glass reactive interface with zero window switching.',
      kpiImpact: '85% reduction in screen switching; 4.2 hours saved per dispatcher/shift.',
      icon: Layers
    },
    {
      problem: 'Limited Vessel Visibility',
      impact: 'Terminal dispatchers only see ships when they arrive in coastal range, missing early speed and tidal deviations.',
      uxIntervention: 'Hybrid Satellite + Coastal Real-time AIS Map',
      solutionDetail: 'High-density vector radar displaying global vessel vectors, predictive ETA calculation based on real-time engine RPM/weather, and fairway collision alerts.',
      kpiImpact: '100% approach visibility up to 96 hours before pilot boarding.',
      icon: Ship
    },
    {
      problem: 'Cargo Tracking Complexity',
      impact: 'Tens of thousands of ISO containers lost in yard stack blind spots, causing lengthy drayage search delays and lost rail slots.',
      uxIntervention: 'Interactive 3D Isometric Yard Block Matrix',
      solutionDetail: 'Visual stack heatmaps with color-coded dwell time, dangerous goods IMO segregation warnings, and automated crane shuffle pathing.',
      kpiImpact: '32% reduction in crane dry shuffles; average gate truck turnaround cut to 18 min.',
      icon: Grid3X3
    },
    {
      problem: 'Manual Processes',
      impact: 'Paper-based berth allocation clipboards, manual phone calls for tug coordination, and physical gang timesheets.',
      uxIntervention: 'One-Click Algorithmic Dispatch & Auto-Scheduling',
      solutionDetail: 'Constraint-based optimization engine that auto-assigns berths based on vessel LOA, draught, tidal windows, crane reach, and bunker availability with zero manual math.',
      kpiImpact: 'Berth scheduling time reduced from 90 minutes to 3.5 seconds.',
      icon: Sliders
    },
    {
      problem: 'Poor Reporting',
      impact: 'Retrospective monthly reports in static PDFs that hide live bottlenecks, prevent root-cause analysis, and cause billing disputes.',
      uxIntervention: 'Live Executive BI Engine with One-Click Export',
      solutionDetail: 'Real-time telemetry dashboards showing Gross Crane Productivity (GMPH), dwell curves, turnaround distributions, and verifiable immutable logs.',
      kpiImpact: 'Instant live audit trails; 100% elimination of manual spreadsheet assembly.',
      icon: FileText
    },
    {
      problem: 'Lack of Real-Time Information',
      impact: 'Data updates on 15-to-30 minute batch intervals lead to obsolete berth plans and dangerous tidal grounding risks.',
      uxIntervention: 'Sub-50ms Reactive Event Streaming Bus',
      solutionDetail: 'WebSocket and NMEA 0183 live streams push instantaneous status shifts, vessel speed changes, and crane telemetry directly to client viewports.',
      kpiImpact: 'Zero stale data latency; live sub-second situational awareness.',
      icon: Zap
    },
    {
      problem: 'Operational Delays',
      impact: 'Ships waiting at outer anchorage for 18-36 hours due to uncoordinated crane breakdowns or tidal depth mismatches.',
      uxIntervention: 'Predictive Tidal Window & Congestion Early Warning',
      solutionDetail: 'Predictive algorithms alert dispatchers 12 hours before a conflict occurs, offering instant automated diversion and JIT speed adjustments.',
      kpiImpact: '38% cut in anchorage idle time; $1.8M annual demurrage savings per terminal.',
      icon: Clock
    },
    {
      problem: 'Difficult Communication Between Teams',
      impact: 'Silos between Port Authority, Pilots, Terminal Stevedores, Customs, and Ocean Carriers causing blame games and delays.',
      uxIntervention: 'Shared Live Master Console with Synchronized Context',
      solutionDetail: 'Role-permissioned master console allowing all parties to view identical synchronized operational truth with real-time broadcast alerts and notes.',
      kpiImpact: '70% reduction in VHF voice congestion and email dispute threads.',
      icon: MessageSquare
    }
  ];

  // 4 Detailed User Journeys
  const userJourneys = [
    {
      id: 'crisis-berth',
      title: 'Tidal Crisis & Dynamic Berth Reallocation',
      primaryUser: 'Capt. Marcus Vance (Port Operations Manager) & Sarah Jenkins (Shipping Ops)',
      trigger: 'Sudden gale-force wind gust (38 knots) & swell surge causes draft restriction at Berth M2-01 as 24,000 TEU vessel approaches.',
      stages: [
        {
          stage: '1. Incident Detection',
          time: 'T - 4 Hours',
          userAction: 'Marcus monitors real-time weather feed while CMA CGM Jacques Saadé approaches fairway.',
          systemState: 'PORTFLOW telemetry detects 38 knot crosswinds exceeding safety envelope for Berth M2-01 crane boom.',
          emotion: 'High Anxiety',
          painPoint: 'In legacy systems, dispatcher only discovers wind limits when pilot refuses to tie up.',
          portflowIntervention: 'Automated Red Alert Banner with audio chime and instant safe alternative berth suggestions.'
        },
        {
          stage: '2. Algorithmic Optimization',
          time: 'T - 3.8 Hours',
          userAction: 'Marcus clicks "Auto-Reallocate" on the Berth Optimizer panel.',
          systemState: 'Engine evaluates 8 berths against 20.0m draught, 400m LOA, and available crane gangs.',
          emotion: 'Relief & Focus',
          painPoint: 'Manual calculation takes 45 minutes of checking tide tables and calling stevedore foremen.',
          portflowIntervention: 'System computes optimal slot at Berth M2-03 in 2.1 seconds with 99.4% feasibility score.'
        },
        {
          stage: '3. Multi-Party Handshake',
          time: 'T - 3.5 Hours',
          userAction: 'Marcus confirms reallocation with one click, broadcasting update to pilot, tug master, and carrier agent.',
          systemState: 'Automated push notification sent to Pilot Tablet, VTS Radar, and Terminal Stevedore Gang Sheet.',
          emotion: 'Confidence',
          painPoint: 'Miscommunications lead to tugs waiting at the wrong quay while ship drifts in channel.',
          portflowIntervention: 'Synchronized digital handshake confirms pilot acknowledgement in under 12 seconds.'
        },
        {
          stage: '4. Precision Mooring & Discharge',
          time: 'T - 0 Hours',
          userAction: 'Vessel safely docks at M2-03; 5 dual-trolley cranes immediately deploy booms.',
          systemState: 'Crane telemetry begins live TEU move count logging; shore-power cold ironing connects.',
          emotion: 'Success & Calm',
          painPoint: 'Lost time waiting for crane gangs to walk across terminal.',
          portflowIntervention: 'Gangs pre-positioned before ship touches bollards; zero operational delay recorded.'
        }
      ]
    },
    {
      id: 'jit-voyage',
      title: 'Just-in-Time Fleet Speed Advisory & Bunker Optimization',
      primaryUser: 'Elena Rostova (Fleet Manager)',
      trigger: 'Vessel is steaming at 19.5 knots towards Singapore but terminal crane maintenance will delay berth opening by 4 hours.',
      stages: [
        {
          stage: '1. Schedule Discrepancy Alert',
          time: '48h Before Arrival',
          userAction: 'Elena views Global Fleet Dashboard; sees amber notification on Arctic Sun voyage.',
          systemState: 'PORTFLOW ingests terminal crane maintenance notice via EDIFACT and predicts 4-hour berth delay.',
          emotion: 'Early Vigilance',
          painPoint: 'Carrier usually discovers delay when vessel drops anchor outside harbor limits.',
          portflowIntervention: 'Proactive speed throttling recommendation displayed with live bunker cost projection.'
        },
        {
          stage: '2. Economic Tradeoff Analysis',
          time: '46h Before Arrival',
          userAction: 'Elena reviews speed scenario comparison (19.5 kts vs 15.2 kts JIT speed).',
          systemState: 'Calculates 28 metric tons of bunker fuel saved ($18,200) + 88 tons CO2 reduction.',
          emotion: 'Empowered',
          painPoint: 'Lack of verified terminal arrival data makes slowing down risky for carrier captains.',
          portflowIntervention: 'Guaranteed Berth Window Reservation token generated by PORTFLOW.'
        },
        {
          stage: '3. Speed Advisory Dispatch',
          time: '45h Before Arrival',
          userAction: 'Elena approves JIT speed advisory with a single click.',
          systemState: 'Vessel ECDIS routing computer receives updated ETA and throttle guidance.',
          emotion: 'Satisfaction',
          painPoint: 'Lengthy email chains between master, agent, and port authority.',
          portflowIntervention: 'Direct API bridge to shipboard telemetry.'
        },
        {
          stage: '4. Direct-to-Berth Entry',
          time: 'Arrival',
          userAction: 'Ship glides straight into vacant berth without touching anchorage.',
          systemState: 'Verified zero waiting time; fuel savings and Scope 1 carbon reduction logged to ESG audit.',
          emotion: 'High Achievement',
          painPoint: 'Anchorage waiting burns aux engine fuel and clogs waterways.',
          portflowIntervention: 'Automated executive ROI receipt generated for carrier and port sustainability report.'
        }
      ]
    },
    {
      id: 'intermodal-gate',
      title: 'Gate Congestion Prevention & Yard Retrieval',
      primaryUser: 'Tariq Al-Mansoor (Logistics Manager)',
      trigger: 'Surge of 350 drayage trucks arriving simultaneously following vessel discharge.',
      stages: [
        {
          stage: '1. Queue Early Warning',
          time: '08:00 AM',
          userAction: 'Tariq reviews 3D Yard heatmaps; notices density spike in Reefer Block 4B.',
          systemState: 'Optical gate predictive model forecasts 45-minute truck queue by 09:30 AM.',
          emotion: 'Concerned',
          painPoint: 'Operators only react when physical trucks block the terminal perimeter highway.',
          portflowIntervention: 'Predictive queue alert with automated gate appointment slot redistribution.'
        },
        {
          stage: '2. Crane Shuffle Optimization',
          time: '08:15 AM',
          userAction: 'Tariq triggers autonomous ASC pre-marshalling sequence for priority boxes.',
          systemState: 'Automated cranes rearrange 42 buried containers to top tier during quiet window.',
          emotion: 'Confident Control',
          painPoint: 'Cranes search and shuffle containers while trucker is already idling at the stack.',
          portflowIntervention: 'Algorithmic shuffle minimization cuts crane retrieval time from 9 min to 90 seconds.'
        },
        {
          stage: '3. Fast-Track OCR Gate Entry',
          time: '09:30 AM',
          userAction: 'Trucks enter 12-lane gate without stopping; optical cameras match license plate & container ID.',
          systemState: 'QR gate pass sent directly to trucker smartphone; automated turnstile unlocks.',
          emotion: 'Delighted',
          painPoint: 'Manual paper checks at gate kiosks taking 4-6 minutes per truck.',
          portflowIntervention: 'Sub-second optical verification and digital slot routing map.'
        },
        {
          stage: '4. Rapid Exit & Turnaround',
          time: '09:48 AM',
          userAction: 'Truck departs yard in 18 minutes total elapsed time.',
          systemState: 'Average gate turnaround KPI drops to 16.4 min; zero local traffic impact.',
          emotion: 'Mastery',
          painPoint: 'Driver hours-of-service violations and detention surcharges.',
          portflowIntervention: 'Live throughput counter reflects 100% SLA compliance on Logistics Dashboard.'
        }
      ]
    }
  ];

  // UX Opportunities & Principles
  const uxOpportunities = [
    {
      title: '1. Cognitive Ergonomics for 24/7 Dispatchers',
      principle: 'Dark High-Contrast Foundation (#07141F) with Chromatic Urgency Hierarchy',
      desc: 'Port control rooms operate around the clock in dimmed lighting. PORTFLOW utilizes an ultra-deep navy background that eliminates optical glare and eye strain, reserving vibrant Signal Green (#54D68C) and Amber/Rose only for true operational states.',
      impact: '62% reduction in visual fatigue; critical alarms recognized 3x faster.'
    },
    {
      title: '2. "Zero Context-Switching" Architecture',
      principle: 'Single Unified Viewport with Fluid Telemetry Overlay',
      desc: 'Eliminates the legacy paradigm of 7 disconnected desktop applications. Vessel radar, berth Gantt charts, crane telemetry, and yard occupancy exist in one coordinated spatial model with universal cross-filtering.',
      impact: 'Saves 35+ minutes per operational shift previously wasted on window juggling.'
    },
    {
      title: '3. Progressive Information Disclosure',
      principle: 'Macro-Trends on Surface -> Micro-Telemetry on Interaction -> Audit Logs on Demand',
      desc: 'At high zoom levels, operators see port throughput health and key bottlenecks. Hovering reveals NMEA AIS coordinates and draught clearance. Deep clicking opens complete EDIFACT and vessel maintenance records.',
      impact: 'Zero UI clutter while maintaining instant access to 100% of underlying telemetry.'
    },
    {
      title: '4. Sub-Second Feedback Loops & Autonomous Safety Rails',
      principle: 'Optimistic UI Updates with Real-time Constraint Verification',
      desc: 'When an operator drags a 400m container ship to a new berth, the UI immediately simulates tidal draught, bollard pull, and crane reach in under 50 milliseconds, alerting the user before any dangerous mooring mistake is confirmed.',
      impact: 'Eliminates human errors in tidal clearance calculations and quay collisions.'
    },
    {
      title: '5. Multi-Persona Lens Switching',
      principle: 'Tailored Density & Context for Every Maritime Role',
      desc: 'A single unified platform that adapts its information density: high-velocity tactical radar for Port Ops, global voyage economics for Fleet Managers, spatial block heatmaps for Logistics, and financial KPI rollups for Executives.',
      impact: 'Unites all port stakeholders onto one source of truth with zero training overhead.'
    }
  ];

  const currentPersona = personas.find((p) => p.id === selectedPersonaId) || personas[0];
  const currentJourney = userJourneys.find((j) => j.id === selectedJourneyId) || userJourneys[0];

  return (
    <div className="space-y-16 max-w-7xl mx-auto pb-24 px-4 sm:px-6 lg:px-8 pt-6">
      
      {/* 1. MASTER STRATEGIC HEADER */}
      <section className="relative p-8 sm:p-12 rounded-3xl bg-gradient-to-br from-[#0D202D] via-[#0E2536] to-[#07141F] border border-[#1677A8]/50 shadow-2xl overflow-hidden">
        {/* Subtle coordinate watermark */}
        <div className="absolute top-4 right-6 text-[10px] font-mono text-[#A8B3BA] hidden sm:block">
          PORTFLOW ENTERPRISE UX STRATEGY • DOC REF: UX-MAR-2026-v4.8
        </div>
        <div className="absolute inset-0 opacity-10 pointer-events-none bg-[radial-gradient(#54D68C_1px,transparent_1px)] [background-size:24px_24px]" />

        <div className="relative z-10 space-y-6">
          <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-[#07141F] border border-[#54D68C]/40 text-xs font-mono text-[#54D68C]">
            <Compass className="w-3.5 h-3.5" />
            <span>ENTERPRISE UX & PRODUCT STRATEGY SPECIFICATION</span>
          </div>

          <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-8 border-b border-[#1677A8]/30 pb-8">
            <div className="space-y-2">
              <h1 className="text-4xl sm:text-5xl font-bold font-heading text-white tracking-tight">
                PORT<span className="text-[#54D68C]">FLOW</span> UX Strategy
              </h1>
              <p className="text-xl font-medium text-[#F4F6F3]">
                Architecting the Centralized Operating System for Global Maritime Intelligence
              </p>
              <p className="text-sm text-[#A8B3BA] max-w-3xl leading-relaxed">
                A mission-critical UX blueprint translating operational friction across 5 maritime personas into a high-density, zero-latency digital operating platform that maximizes terminal throughput and drives high-intent enterprise demo requests.
              </p>
            </div>

            {/* Strategic Dual Pillars Card */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-1 gap-3 shrink-0">
              <div className="p-4 rounded-xl bg-[#07141F]/80 border border-[#54D68C]/40 space-y-1">
                <span className="text-[10px] font-mono text-[#54D68C] font-bold block flex items-center gap-1">
                  <Target className="w-3 h-3" /> PRIMARY PRODUCT GOAL
                </span>
                <p className="text-xs font-semibold text-white">
                  Give operators a centralized, real-time view of maritime operations.
                </p>
              </div>

              <div className="p-4 rounded-xl bg-[#07141F]/80 border border-[#38BDF8]/40 space-y-1">
                <span className="text-[10px] font-mono text-[#38BDF8] font-bold block flex items-center gap-1">
                  <TrendingUp className="w-3 h-3" /> PRIMARY BUSINESS GOAL
                </span>
                <p className="text-xs font-semibold text-white">
                  Generate qualified enterprise B2B demo requests & pilot deployments.
                </p>
              </div>
            </div>
          </div>

          {/* Sub-Navigation Bar */}
          <div className="flex items-center gap-2 overflow-x-auto pb-2 scrollbar-none text-xs font-mono">
            {[
              { id: 'overview', label: '1. Executive Goals', icon: Target },
              { id: 'personas', label: '2. User Personas (5)', icon: Users },
              { id: 'problems', label: '3. Problem-to-UX Matrix', icon: Workflow },
              { id: 'journeys', label: '4. User Journeys (4)', icon: Compass },
              { id: 'opportunities', label: '5. UX Opportunities', icon: Sparkles },
              { id: 'demo-engine', label: '6. Qualified B2B Demo Engine', icon: Send, highlight: true }
            ].map((tab) => {
              const Icon = tab.icon;
              const isActive = activeSection === tab.id;
              return (
                <button
                  key={tab.id}
                  onClick={() => setActiveSection(tab.id as any)}
                  className={`flex items-center gap-2 px-4 py-2.5 rounded-lg whitespace-nowrap transition-all font-medium ${
                    isActive
                      ? 'bg-[#54D68C] text-black font-bold shadow-lg'
                      : tab.highlight
                      ? 'bg-[#1677A8]/30 border border-[#38BDF8] text-white hover:bg-[#1677A8]'
                      : 'bg-[#0D202D] border border-[#1677A8]/40 text-[#A8B3BA] hover:text-white hover:bg-[#07141F]'
                  }`}
                >
                  <Icon className={`w-3.5 h-3.5 ${isActive ? 'text-black' : tab.highlight ? 'text-[#38BDF8]' : 'text-[#54D68C]'}`} />
                  <span>{tab.label}</span>
                </button>
              );
            })}
          </div>
        </div>
      </section>

      {/* SECTION 1: EXECUTIVE GOALS & STRATEGIC ALIGNMENT */}
      {(activeSection === 'overview' || activeSection === 'personas' || activeSection === 'problems' || activeSection === 'journeys' || activeSection === 'opportunities' || activeSection === 'demo-engine') && (
        <section className="space-y-8">
          <div className="border-b border-[#1677A8]/30 pb-4 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div>
              <div className="flex items-center gap-2">
                <Target className="w-5 h-5 text-[#54D68C]" />
                <h2 className="text-2xl font-bold font-heading text-white">
                  Strategic Framework: Product & Business Goal Alignment
                </h2>
              </div>
              <p className="text-xs sm:text-sm text-[#A8B3BA] mt-1">
                How every interaction design decision directly ladders up to operational mastery and qualified commercial pipeline generation.
              </p>
            </div>
            <span className="text-xs font-mono text-[#54D68C] px-3 py-1 rounded bg-[#0D202D] border border-[#1677A8]/40">
              Core UX Architecture
            </span>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {/* Left Card: Primary Product Goal */}
            <div className="p-8 rounded-2xl bg-[#0D202D] border-2 border-[#54D68C]/50 shadow-xl space-y-6 flex flex-col justify-between">
              <div className="space-y-4">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2 px-2.5 py-1 rounded bg-[#54D68C]/20 text-[#54D68C] text-xs font-mono font-bold">
                    <Eye className="w-4 h-4" /> PRIMARY PRODUCT GOAL
                  </div>
                  <span className="text-xs font-mono text-[#A8B3BA]">Single Source of Truth</span>
                </div>

                <h3 className="text-2xl font-bold font-heading text-white">
                  Centralized View of Maritime Operations
                </h3>

                <p className="text-xs sm:text-sm text-[#F4F6F3] leading-relaxed">
                  Break down the historical silos that force port controllers, fleet managers, stevedores, and executives to reconcile conflicting data across VHF channels, radar displays, Excel sheets, and legacy terminal systems.
                </p>

                <div className="space-y-2.5 pt-2">
                  {[
                    { label: 'Universal Spatial Telemetry', desc: 'Real-time AIS vessel coordinates, 3D yard block occupancy, and quay crane telemetry on one screen.' },
                    { label: 'Sub-Second Event Sync', desc: 'WebSocket and NMEA 0183 feeds ensure zero delay between vessel movement and terminal dispatch.' },
                    { label: 'Role-Adaptive Viewports', desc: 'Identical underlying data filtered to the precise cognitive density required by each persona.' }
                  ].map((item, idx) => (
                    <div key={idx} className="p-3 rounded-lg bg-[#07141F] border border-[#1677A8]/30 flex items-start gap-3">
                      <CheckCircle2 className="w-4 h-4 text-[#54D68C] shrink-0 mt-0.5" />
                      <div>
                        <span className="text-xs font-bold text-white block">{item.label}</span>
                        <span className="text-[11px] text-[#A8B3BA]">{item.desc}</span>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              <div className="pt-4 border-t border-[#1677A8]/30 flex items-center justify-between">
                <span className="text-xs font-mono text-[#54D68C]">Core Functional Metric:</span>
                <span className="text-xs font-mono text-white font-bold">&lt; 50ms Telemetry Latency • 100% Single-Pane Coverage</span>
              </div>
            </div>

            {/* Right Card: Primary Business Goal */}
            <div className="p-8 rounded-2xl bg-[#0D202D] border-2 border-[#38BDF8]/50 shadow-xl space-y-6 flex flex-col justify-between">
              <div className="space-y-4">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2 px-2.5 py-1 rounded bg-[#38BDF8]/20 text-[#38BDF8] text-xs font-mono font-bold">
                    <TrendingUp className="w-4 h-4" /> PRIMARY BUSINESS GOAL
                  </div>
                  <span className="text-xs font-mono text-[#A8B3BA]">Commercial Lead Funnel</span>
                </div>

                <h3 className="text-2xl font-bold font-heading text-white">
                  Generate Qualified B2B Demo Requests
                </h3>

                <p className="text-xs sm:text-sm text-[#F4F6F3] leading-relaxed">
                  Turn product capability exposure directly into high-intent enterprise sales conversations with Port Authority Commissioners, Terminal Directors, and Fleet Operations Executives.
                </p>

                <div className="space-y-2.5 pt-2">
                  {[
                    { label: 'Instant Interactive ROI Engine', desc: 'Allows buyers to calculate exact annual savings in demurrage, crane idle time, and bunker costs before requesting a demo.' },
                    { label: 'Role-Specific Sandbox Demos', desc: 'Allows leads to test live scenarios (e.g. berth tidal crunch, yard congestion) tailored to their job title.' },
                    { label: 'Progressive Lead Qualification', desc: 'Seamlessly captures terminal TEU volume, vessel fleet size, and priority friction points to ensure sales-ready qualification.' }
                  ].map((item, idx) => (
                    <div key={idx} className="p-3 rounded-lg bg-[#07141F] border border-[#1677A8]/30 flex items-start gap-3">
                      <Sparkles className="w-4 h-4 text-[#38BDF8] shrink-0 mt-0.5" />
                      <div>
                        <span className="text-xs font-bold text-white block">{item.label}</span>
                        <span className="text-[11px] text-[#A8B3BA]">{item.desc}</span>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              <div className="pt-4 border-t border-[#1677A8]/30 flex items-center justify-between">
                <span className="text-xs font-mono text-[#38BDF8]">Commercial Target:</span>
                <span className="text-xs font-mono text-white font-bold">&gt; 24% Visitor-to-Qualified-Demo Conversion Rate</span>
              </div>
            </div>
          </div>
        </section>
      )}

      {/* SECTION 2: THE 5 DETAILED USER PERSONAS */}
      <section className="space-y-8">
        <div className="border-b border-[#1677A8]/30 pb-4 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div>
            <div className="flex items-center gap-2">
              <Users className="w-5 h-5 text-[#54D68C]" />
              <h2 className="text-2xl font-bold font-heading text-white">
                The 5 Maritime User Personas
              </h2>
            </div>
            <p className="text-xs sm:text-sm text-[#A8B3BA] mt-1">
              Deep research profiles covering operational context, cognitive stress levels, goals, pain points, and specific PORTFLOW viewports.
            </p>
          </div>

          <span className="text-xs font-mono text-[#A8B3BA]">Select a persona to inspect</span>
        </div>

        {/* Persona Selector Tabs */}
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-3">
          {personas.map((p) => {
            const isSelected = selectedPersonaId === p.id;
            return (
              <button
                key={p.id}
                onClick={() => setSelectedPersonaId(p.id)}
                className={`p-4 rounded-xl text-left transition-all border flex flex-col justify-between ${
                  isSelected
                    ? 'bg-gradient-to-b from-[#1677A8]/40 to-[#0D202D] border-[#54D68C] shadow-lg shadow-[#54D68C]/10 scale-[1.02]'
                    : 'bg-[#0D202D] border-[#1677A8]/30 hover:border-[#1677A8] opacity-80 hover:opacity-100'
                }`}
              >
                <div className="flex items-center gap-2.5">
                  <div className={`w-8 h-8 rounded-lg flex items-center justify-center font-heading font-bold text-xs ${
                    isSelected ? 'bg-[#54D68C] text-black' : 'bg-[#07141F] text-[#54D68C] border border-[#1677A8]/40'
                  }`}>
                    {p.avatar}
                  </div>
                  <div>
                    <span className={`text-xs font-bold block ${isSelected ? 'text-white' : 'text-slate-200'}`}>
                      {p.name.split(' ')[1] || p.name}
                    </span>
                    <span className="text-[10px] text-[#A8B3BA] line-clamp-1">{p.role}</span>
                  </div>
                </div>
                {isSelected && (
                  <span className="mt-2 text-[9px] font-mono text-[#54D68C] flex items-center gap-1 font-bold">
                    <Check className="w-3 h-3" /> ACTIVE PROFILE
                  </span>
                )}
              </button>
            );
          })}
        </div>

        {/* Selected Persona Deep Dive Card */}
        <div className="p-8 rounded-2xl bg-[#0D202D] border border-[#1677A8]/50 shadow-2xl space-y-8">
          
          {/* Persona Header & Context */}
          <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-6 border-b border-[#1677A8]/30 pb-6">
            <div className="flex items-start gap-4">
              <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-[#1677A8] to-[#07141F] border-2 border-[#54D68C] flex items-center justify-center text-white font-heading font-bold text-2xl shadow-lg shrink-0">
                {currentPersona.avatar}
              </div>
              <div className="space-y-1">
                <div className="flex items-center gap-3">
                  <h3 className="text-2xl font-bold font-heading text-white">{currentPersona.name}</h3>
                  <span className="px-2.5 py-0.5 rounded-full bg-[#54D68C]/20 text-[#54D68C] border border-[#54D68C]/40 text-xs font-mono font-bold">
                    {currentPersona.role}
                  </span>
                </div>
                <p className="text-xs sm:text-sm text-[#F4F6F3] font-medium">{currentPersona.title} • {currentPersona.org}</p>
                <p className="text-xs text-[#A8B3BA]">{currentPersona.experience}</p>
              </div>
            </div>

            {/* Cognitive Stress Gauge */}
            <div className="p-3 rounded-xl bg-[#07141F] border border-[#1677A8]/40 max-w-sm">
              <span className="text-[10px] font-mono text-[#A8B3BA] block">COGNITIVE LOAD PROFILE:</span>
              <span className="text-xs font-bold text-amber-300 block mt-0.5">{currentPersona.cognitiveLoad}</span>
            </div>
          </div>

          {/* Quote Banner */}
          <div className="p-4 rounded-xl bg-[#07141F] border-l-4 border-[#54D68C] italic text-sm text-[#F4F6F3]">
            {currentPersona.quote}
          </div>

          {/* Daily Environment */}
          <div className="p-4 rounded-xl bg-[#07141F]/60 border border-[#1677A8]/30 space-y-1">
            <span className="text-[10px] font-mono text-[#38BDF8] font-bold block">OPERATIONAL WORKING ENVIRONMENT</span>
            <p className="text-xs text-[#A8B3BA] leading-relaxed">{currentPersona.environment}</p>
          </div>

          {/* 2-Column: Goals vs Pain Points */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            
            {/* User Goals */}
            <div className="p-6 rounded-xl bg-[#07141F] border border-[#54D68C]/30 space-y-4">
              <div className="flex items-center gap-2 text-[#54D68C]">
                <CheckCircle2 className="w-5 h-5" />
                <h4 className="font-heading font-bold text-white text-base">Key Goals & Desired Outcomes</h4>
              </div>
              <ul className="space-y-2.5">
                {currentPersona.goals.map((g, idx) => (
                  <li key={idx} className="flex items-start gap-2.5 text-xs text-[#F4F6F3]">
                    <span className="text-[#54D68C] font-mono font-bold mt-0.5">0{idx + 1}.</span>
                    <span>{g}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* Pain Points */}
            <div className="p-6 rounded-xl bg-[#07141F] border border-rose-500/30 space-y-4">
              <div className="flex items-center gap-2 text-rose-400">
                <AlertTriangle className="w-5 h-5" />
                <h4 className="font-heading font-bold text-white text-base">Current Operational Pain Points</h4>
              </div>
              <ul className="space-y-2.5">
                {currentPersona.painPoints.map((p, idx) => (
                  <li key={idx} className="flex items-start gap-2.5 text-xs text-[#F4F6F3]">
                    <span className="text-rose-400 font-mono font-bold mt-0.5">×</span>
                    <span>{p}</span>
                  </li>
                ))}
              </ul>
            </div>

          </div>

          {/* PORTFLOW UX Tailoring Lens */}
          <div className="p-5 rounded-xl bg-gradient-to-r from-[#1677A8]/30 via-[#07141F] to-[#0D202D] border border-[#38BDF8]/40 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div className="space-y-1">
              <span className="text-[10px] font-mono text-[#38BDF8] font-bold">PORTFLOW DESIGN SYSTEM LENS:</span>
              <div className="text-sm font-bold text-white">{currentPersona.portflowLens.view}</div>
              <p className="text-xs text-[#A8B3BA]">{currentPersona.portflowLens.keyFeature}</p>
            </div>
            <button
              onClick={() => {
                if (currentPersona.id === 'port-ops') setCurrentTab('berths');
                else if (currentPersona.id === 'fleet-manager') setCurrentTab('vessels');
                else if (currentPersona.id === 'logistics-manager') setCurrentTab('yard');
                else if (currentPersona.id === 'shipping-ops') setCurrentTab('alerts');
                else if (currentPersona.id === 'maritime-exec') setCurrentTab('analytics');
              }}
              className="px-4 py-2.5 rounded-lg bg-[#54D68C] hover:bg-[#48be7c] text-black font-semibold text-xs flex items-center gap-2 transition-all shrink-0"
            >
              <span>Test Live Viewport for {currentPersona.name.split(' ')[1]}</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>

        </div>
      </section>

      {/* SECTION 3: 8 CORE PROBLEMS TO UX SOLUTIONS MATRIX */}
      <section className="space-y-8">
        <div className="border-b border-[#1677A8]/30 pb-4 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div>
            <div className="flex items-center gap-2">
              <Workflow className="w-5 h-5 text-[#54D68C]" />
              <h2 className="text-2xl font-bold font-heading text-white">
                Problem-to-UX Matrix (All 8 Core Problems Solved)
              </h2>
            </div>
            <p className="text-xs sm:text-sm text-[#A8B3BA] mt-1">
              A comprehensive translation of every operational problem into an explicit interaction pattern and measurable business KPI.
            </p>
          </div>
          <span className="text-xs font-mono text-[#54D68C] bg-[#0D202D] px-3 py-1 rounded border border-[#1677A8]/40">
            8/8 Problems Addressed
          </span>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {problemUXMatrix.map((item, idx) => {
            const Icon = item.icon;
            return (
              <div
                key={idx}
                className="p-6 rounded-xl bg-[#0D202D] border border-[#1677A8]/40 space-y-4 hover:border-[#54D68C] transition-all flex flex-col justify-between shadow-lg group"
              >
                <div className="space-y-3">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-2">
                      <div className="p-2 rounded-lg bg-[#07141F] border border-[#1677A8]/40 text-[#54D68C] group-hover:scale-105 transition-transform">
                        <Icon className="w-4 h-4" />
                      </div>
                      <span className="font-heading font-bold text-white text-base">{item.problem}</span>
                    </div>
                    <span className="text-[10px] font-mono text-[#A8B3BA]">#0{idx + 1}</span>
                  </div>

                  {/* Operational Impact / Pain */}
                  <div className="p-3 rounded-lg bg-[#07141F] border border-rose-500/20 text-xs text-rose-200">
                    <span className="text-[10px] font-mono text-rose-400 font-bold block">OPERATIONAL FRICTION:</span>
                    {item.impact}
                  </div>

                  {/* UX Intervention */}
                  <div className="space-y-1.5 pt-1">
                    <div className="flex items-center gap-1.5 text-xs font-mono text-[#54D68C] font-bold">
                      <Sparkles className="w-3.5 h-3.5" />
                      <span>{item.uxIntervention}</span>
                    </div>
                    <p className="text-xs text-[#A8B3BA] leading-relaxed">
                      {item.solutionDetail}
                    </p>
                  </div>
                </div>

                {/* Measurable KPI Impact */}
                <div className="pt-3 border-t border-[#1677A8]/30 flex items-center justify-between text-xs font-mono">
                  <span className="text-[#38BDF8] font-bold">MEASURABLE OUTCOME:</span>
                  <span className="text-white font-bold">{item.kpiImpact}</span>
                </div>
              </div>
            );
          })}
        </div>
      </section>

      {/* SECTION 4: END-TO-END USER JOURNEYS */}
      <section className="space-y-8">
        <div className="border-b border-[#1677A8]/30 pb-4 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div>
            <div className="flex items-center gap-2">
              <Compass className="w-5 h-5 text-[#38BDF8]" />
              <h2 className="text-2xl font-bold font-heading text-white">
                End-to-End User Journey Workflows
              </h2>
            </div>
            <p className="text-xs sm:text-sm text-[#A8B3BA] mt-1">
              Step-by-step lifecycle journeys highlighting touchpoints, emotional transitions, pain thresholds, and PORTFLOW UX interventions.
            </p>
          </div>

          {/* Journey Selector */}
          <div className="flex items-center gap-2 bg-[#0D202D] p-1.5 rounded-lg border border-[#1677A8]/40">
            {userJourneys.map((j) => (
              <button
                key={j.id}
                onClick={() => setSelectedJourneyId(j.id)}
                className={`px-3 py-1.5 rounded text-xs transition-colors font-medium ${
                  selectedJourneyId === j.id
                    ? 'bg-[#1677A8] text-white font-bold'
                    : 'text-[#A8B3BA] hover:text-white'
                }`}
              >
                {j.title.split(' ')[0]} {j.title.split(' ')[1]}
              </button>
            ))}
          </div>
        </div>

        {/* Selected Journey Canvas */}
        <div className="p-8 rounded-2xl bg-[#0D202D] border border-[#1677A8]/50 shadow-xl space-y-8">
          <div className="space-y-2 border-b border-[#1677A8]/30 pb-4">
            <div className="flex items-center gap-3">
              <h3 className="text-xl font-bold font-heading text-white">{currentJourney.title}</h3>
              <span className="text-xs font-mono px-2 py-0.5 rounded bg-[#38BDF8]/20 text-[#38BDF8] border border-[#38BDF8]/40">
                Live Scenario
              </span>
            </div>
            <p className="text-xs text-[#54D68C] font-mono">PRIMARY ACTORS: {currentJourney.primaryUser}</p>
            <p className="text-xs text-[#A8B3BA] italic">Trigger Event: {currentJourney.trigger}</p>
          </div>

          {/* 4-Stage Horizontal Timeline */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {currentJourney.stages.map((stage, idx) => (
              <div
                key={idx}
                className="p-5 rounded-xl bg-[#07141F] border border-[#1677A8]/40 space-y-3.5 flex flex-col justify-between relative"
              >
                <div className="space-y-2">
                  <div className="flex items-center justify-between">
                    <span className="text-[10px] font-mono font-bold text-[#54D68C] px-2 py-0.5 rounded bg-[#0D202D] border border-[#1677A8]/30">
                      STAGE {idx + 1}
                    </span>
                    <span className="text-[10px] font-mono text-[#A8B3BA]">{stage.time}</span>
                  </div>

                  <h4 className="font-heading font-bold text-white text-sm">{stage.stage}</h4>

                  {/* User Action */}
                  <div className="text-xs text-[#F4F6F3]">
                    <span className="text-[10px] font-mono text-[#38BDF8] block">USER ACTION:</span>
                    {stage.userAction}
                  </div>

                  {/* System State */}
                  <div className="text-xs text-[#A8B3BA]">
                    <span className="text-[10px] font-mono text-slate-400 block">SYSTEM TELEMETRY:</span>
                    {stage.systemState}
                  </div>
                </div>

                <div className="space-y-2 pt-2 border-t border-[#1677A8]/20">
                  {/* Emotion */}
                  <div className="flex items-center justify-between text-[11px]">
                    <span className="text-[#A8B3BA]">Operator State:</span>
                    <span className="font-mono font-bold text-amber-300">{stage.emotion}</span>
                  </div>

                  {/* Legacy Pain */}
                  <div className="p-2 rounded bg-rose-950/40 border border-rose-800/40 text-[11px] text-rose-300">
                    <span className="font-mono text-rose-400 font-bold block text-[9px]">LEGACY PAIN:</span>
                    {stage.painPoint}
                  </div>

                  {/* PORTFLOW Intervention */}
                  <div className="p-2 rounded bg-[#54D68C]/10 border border-[#54D68C]/30 text-[11px] text-[#54D68C]">
                    <span className="font-mono text-[#54D68C] font-bold block text-[9px]">PORTFLOW UX FIX:</span>
                    {stage.portflowIntervention}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* SECTION 5: STRATEGIC UX OPPORTUNITIES */}
      <section className="space-y-8">
        <div className="border-b border-[#1677A8]/30 pb-4">
          <div className="flex items-center gap-2">
            <Sparkles className="w-5 h-5 text-[#54D68C]" />
            <h2 className="text-2xl font-bold font-heading text-white">
              5 Core Strategic UX Opportunities & Design Principles
            </h2>
          </div>
          <p className="text-xs sm:text-sm text-[#A8B3BA] mt-1">
            Engineered specifically to solve high-density cognitive overload and prevent human error in 24/7 mission-critical maritime dispatch.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {uxOpportunities.map((opp, idx) => (
            <div
              key={idx}
              className="p-6 rounded-xl bg-[#0D202D] border border-[#1677A8]/40 space-y-4 flex flex-col justify-between shadow-lg"
            >
              <div className="space-y-2.5">
                <span className="text-xs font-mono text-[#54D68C] font-bold block">{opp.title}</span>
                <h3 className="font-heading font-bold text-white text-base">{opp.principle}</h3>
                <p className="text-xs text-[#A8B3BA] leading-relaxed">
                  {opp.desc}
                </p>
              </div>

              <div className="p-3 rounded-lg bg-[#07141F] border border-[#38BDF8]/30 text-xs font-mono text-[#38BDF8]">
                <span className="font-bold block text-[10px]">OPERATIONAL VALUE:</span>
                {opp.impact}
              </div>
            </div>
          ))}

          {/* Summary Card */}
          <div className="p-6 rounded-xl bg-gradient-to-br from-[#1677A8] via-[#0E2536] to-[#07141F] border border-[#54D68C] space-y-4 flex flex-col justify-between shadow-2xl">
            <div className="space-y-3">
              <div className="flex items-center gap-2 text-white">
                <ShieldCheck className="w-5 h-5 text-[#54D68C]" />
                <span className="font-heading font-bold text-base">Human Factors Engineering</span>
              </div>
              <p className="text-xs text-[#F4F6F3] leading-relaxed">
                By aligning with ISO 9241-210 human-centered design principles and IMO maritime standards, PORTFLOW reduces training time for new VTS operators from 6 months to under 2 weeks.
              </p>
            </div>
            <button
              onClick={() => setCurrentTab('architecture')}
              className="w-full py-2.5 rounded-lg bg-[#54D68C] text-black font-semibold text-xs flex items-center justify-center gap-2 hover:bg-[#48be7c] transition-colors"
            >
              <span>Inspect Full Technical Specs</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </button>
          </div>
        </div>
      </section>

      {/* SECTION 6: INTERACTIVE QUALIFIED B2B DEMO ENGINE (PRIMARY BUSINESS GOAL) */}
      <section id="demo-engine" className="space-y-8">
        <div className="p-8 sm:p-12 rounded-3xl bg-gradient-to-br from-[#0D202D] via-[#0B2A3D] to-[#07141F] border-2 border-[#54D68C] shadow-2xl space-y-8">
          
          <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-6 border-b border-[#1677A8]/40 pb-6">
            <div className="space-y-2">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#07141F] border border-[#54D68C]/40 text-xs font-mono text-[#54D68C]">
                <Send className="w-3.5 h-3.5" />
                <span>PRIMARY BUSINESS GOAL ENGINE</span>
              </div>
              <h2 className="text-3xl sm:text-4xl font-bold font-heading text-white tracking-tight">
                Request a Tailored Enterprise PORTFLOW Demo
              </h2>
              <p className="text-xs sm:text-sm text-[#A8B3BA] max-w-2xl">
                Experience a customized sandbox instance pre-configured for your terminal throughput volume, carrier fleet size, and specific operational bottlenecks.
              </p>
            </div>

            {/* Quick trust metrics */}
            <div className="flex items-center gap-4 bg-[#07141F]/80 p-4 rounded-xl border border-[#1677A8]/40 shrink-0">
              <div className="text-center">
                <span className="text-xl font-bold font-mono text-white block">3.2M+</span>
                <span className="text-[10px] text-[#A8B3BA]">TEU Analyzed</span>
              </div>
              <div className="w-px h-8 bg-[#1677A8]/40" />
              <div className="text-center">
                <span className="text-xl font-bold font-mono text-[#54D68C] block">&lt; 24h</span>
                <span className="text-[10px] text-[#A8B3BA]">Sandbox Provisioning</span>
              </div>
              <div className="w-px h-8 bg-[#1677A8]/40" />
              <div className="text-center">
                <span className="text-xl font-bold font-mono text-[#38BDF8] block">SOC-2</span>
                <span className="text-[10px] text-[#A8B3BA]">Type II Certified</span>
              </div>
            </div>
          </div>

          {!demoSubmitted ? (
            <form onSubmit={handleDemoSubmit} className="space-y-8">
              
              {/* Step 1: Role & Organization Type */}
              <div className="space-y-4">
                <div className="flex items-center justify-between">
                  <span className="text-xs font-mono font-bold text-[#54D68C]">STEP 01: SELECT YOUR OPERATIONAL ROLE</span>
                  <span className="text-xs font-mono text-[#A8B3BA]">1 of 3</span>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-3 lg:grid-cols-5 gap-3">
                  {[
                    'Port Operations Manager',
                    'Fleet Manager',
                    'Logistics Manager',
                    'Shipping Operations Manager',
                    'Maritime Executive'
                  ].map((role) => (
                    <button
                      key={role}
                      type="button"
                      onClick={() => setDemoRole(role)}
                      className={`p-3.5 rounded-xl text-left text-xs font-medium transition-all border ${
                        demoRole === role
                          ? 'bg-[#1677A8] border-[#54D68C] text-white font-bold shadow-md'
                          : 'bg-[#07141F] border-[#1677A8]/40 text-[#A8B3BA] hover:text-white hover:bg-[#0D202D]'
                      }`}
                    >
                      {role}
                    </button>
                  ))}
                </div>
              </div>

              {/* Step 2: Annual Volume & Organization */}
              <div className="space-y-4">
                <span className="text-xs font-mono font-bold text-[#38BDF8]">STEP 02: ANNUAL TERMINAL TEU CAPACITY / FLEET SCOPE</span>
                
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
                  {[
                    '&lt; 500,000 TEU / Year',
                    '500,000 – 2M TEU / Year',
                    '2M – 5M TEU / Year',
                    '5M+ Global Mega Hub'
                  ].map((vol) => (
                    <button
                      key={vol}
                      type="button"
                      onClick={() => setDemoTeuVolume(vol)}
                      className={`p-3.5 rounded-xl text-left text-xs font-medium transition-all border ${
                        demoTeuVolume === vol
                          ? 'bg-[#1677A8] border-[#38BDF8] text-white font-bold shadow-md'
                          : 'bg-[#07141F] border-[#1677A8]/40 text-[#A8B3BA] hover:text-white'
                      }`}
                    >
                      <span dangerouslySetInnerHTML={{ __html: vol }} />
                    </button>
                  ))}
                </div>
              </div>

              {/* Step 3: Priority Pain Point Triage */}
              <div className="space-y-4">
                <span className="text-xs font-mono font-bold text-amber-300">STEP 03: SELECT PRIMARY OPERATIONAL PAIN POINTS TO SIMULATE</span>
                
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
                  {[
                    'Fragmented operational information',
                    'Limited vessel visibility',
                    'Cargo tracking complexity',
                    'Manual processes',
                    'Poor reporting',
                    'Lack of real-time information',
                    'Operational delays & berth waiting',
                    'Difficult communication between teams'
                  ].map((pain) => {
                    const isChecked = demoSelectedPains.includes(pain);
                    return (
                      <div
                        key={pain}
                        onClick={() => togglePainPoint(pain)}
                        className={`p-3 rounded-lg border text-xs cursor-pointer flex items-center justify-between transition-all ${
                          isChecked
                            ? 'bg-[#07141F] border-[#54D68C] text-white font-medium shadow-sm'
                            : 'bg-[#07141F]/60 border-[#1677A8]/30 text-[#A8B3BA] hover:text-white'
                        }`}
                      >
                        <span className="line-clamp-2">{pain}</span>
                        <div className={`w-4 h-4 rounded flex items-center justify-center shrink-0 ml-2 ${
                          isChecked ? 'bg-[#54D68C] text-black' : 'border border-[#A8B3BA]'
                        }`}>
                          {isChecked && <Check className="w-3 h-3 stroke-[3]" />}
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>

              {/* Step 4: Contact & Submission */}
              <div className="p-6 rounded-2xl bg-[#07141F] border border-[#1677A8]/50 space-y-4">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div className="space-y-1.5">
                    <label className="text-xs font-mono text-[#A8B3BA]">YOUR NAME & TITLE</label>
                    <input
                      type="text"
                      required
                      value={demoName}
                      onChange={(e) => setDemoName(e.target.value)}
                      className="w-full bg-[#0D202D] border border-[#1677A8]/60 focus:border-[#54D68C] rounded-lg px-3.5 py-2.5 text-xs text-white outline-none"
                    />
                  </div>
                  <div className="space-y-1.5">
                    <label className="text-xs font-mono text-[#A8B3BA]">WORK EMAIL ADDRESS</label>
                    <input
                      type="email"
                      required
                      value={demoEmail}
                      onChange={(e) => setDemoEmail(e.target.value)}
                      className="w-full bg-[#0D202D] border border-[#1677A8]/60 focus:border-[#54D68C] rounded-lg px-3.5 py-2.5 text-xs text-white outline-none"
                    />
                  </div>
                </div>

                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pt-4 border-t border-[#1677A8]/30">
                  <div className="text-xs text-[#A8B3BA] flex items-center gap-2">
                    <ShieldCheck className="w-4 h-4 text-[#54D68C]" />
                    <span>Includes 14-Day Enterprise Sandbox Access + Custom ROI Audit</span>
                  </div>

                  <button
                    type="submit"
                    disabled={isSubmittingDemo}
                    className="px-8 py-3.5 rounded-xl bg-[#54D68C] hover:bg-[#48be7c] text-black font-bold text-sm flex items-center justify-center gap-2 shadow-xl hover:shadow-[#54D68C]/20 transition-all cursor-pointer"
                  >
                    {isSubmittingDemo ? (
                      <span>Generating Custom Sandbox...</span>
                    ) : (
                      <>
                        <span>Request Qualified Enterprise Demo</span>
                        <ArrowRight className="w-4 h-4" />
                      </>
                    )}
                  </button>
                </div>
              </div>

            </form>
          ) : (
            <div className="p-8 rounded-2xl bg-[#07141F] border-2 border-[#54D68C] space-y-6 text-center animate-fade-in">
              <div className="w-16 h-16 rounded-full bg-[#54D68C]/20 border border-[#54D68C] flex items-center justify-center mx-auto text-[#54D68C]">
                <CheckCheck className="w-8 h-8" />
              </div>
              
              <div className="space-y-2 max-w-xl mx-auto">
                <h3 className="text-2xl font-bold font-heading text-white">
                  Demo Request & Sandbox Configured!
                </h3>
                <p className="text-xs sm:text-sm text-[#F4F6F3]">
                  Thank you, <span className="text-[#54D68C] font-bold">{demoName}</span>. Your custom PORTFLOW sandbox environment configured for <span className="text-white font-bold">{demoRole}</span> at <span className="text-white font-bold">{demoTeuVolume}</span> is being provisioned.
                </p>
                <p className="text-xs text-[#A8B3BA]">
                  A senior maritime solutions architect will contact <span className="text-[#38BDF8]">{demoEmail}</span> with your credentials and personalized live walkthrough link within 4 hours.
                </p>
              </div>

              <div className="flex flex-wrap items-center justify-center gap-4 pt-4">
                <button
                  onClick={() => setCurrentTab('calculator')}
                  className="px-5 py-2.5 rounded-lg bg-[#1677A8] text-white font-semibold text-xs hover:bg-[#136189] transition-colors"
                >
                  Explore ROI Calculator
                </button>
                <button
                  onClick={() => {
                    setDemoSubmitted(false);
                  }}
                  className="px-5 py-2.5 rounded-lg bg-[#0D202D] border border-[#1677A8]/40 text-[#A8B3BA] hover:text-white text-xs transition-colors"
                >
                  Configure Another Scenario
                </button>
              </div>
            </div>
          )}

        </div>
      </section>

    </div>
  );
};
