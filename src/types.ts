export type VesselType = 'Ultra Large Container (ULCV)' | 'Post-Panamax' | 'LNG Tanker' | 'Bulk Carrier' | 'Feeder' | 'Tug & Pilot';

export type VesselStatus = 'Underway' | 'At Anchorage' | 'Moored' | 'Berthing' | 'Pilot Assigned' | 'Customs Hold';

export interface Vessel {
  id: string;
  name: string;
  imo: string;
  mmsi: string;
  callSign: string;
  flag: string;
  flagCode: string;
  type: VesselType;
  length: number; // in meters
  beam: number; // in meters
  draft: number; // current draft in meters
  maxDraft: number;
  capacityTeu: number;
  currentTeu: number;
  speedKnots: number;
  heading: number; // degrees 0-360
  status: VesselStatus;
  destination: string;
  eta: string;
  etd: string;
  assignedBerth?: string;
  assignedCranes?: number;
  cargoDescription: string;
  hazardousContainers: number;
  reefers: number;
  coordinates: { lat: number; lng: number; x: number; y: number }; // x,y 0-100 on visual grid
  routeProgress: number; // 0-100
  pilotOnBoard: boolean;
  tugAssistRequired: number;
  origin?: string;
  distanceNm?: number;
  operationalStatus?: string;
  currentPositionDesc?: string;
  timelineStage?: 'Departed' | 'At Sea' | 'Approaching Port' | 'Docked';
}

export interface Berth {
  id: string;
  name: string;
  terminal: string;
  maxLength: number;
  maxDraft: number;
  cranesCount: number;
  currentVesselId?: string;
  status: 'Occupied' | 'Available' | 'Maintenance' | 'Reserved';
  utilizationRate: number;
  depthMeters: number;
  bollards: string;
  turnaroundEstHours: number;
  scheduledArrivals: {
    vesselName: string;
    eta: string;
    durationHours: number;
  }[];
}

export interface CraneStatus {
  id: string;
  name: string;
  berthId: string;
  status: 'Operating' | 'Idle' | 'Maintenance' | 'Repositioning';
  movesPerHour: number;
  targetMph: number;
  currentVessel?: string;
  operatingHours24h: number;
  healthScore: number;
  liftCapacityTons: number;
}

export interface YardBlock {
  id: string;
  zone: string;
  totalCapacityTeu: number;
  currentOccupancyTeu: number;
  tierHeight: number;
  reeferSlotsTotal: number;
  reeferSlotsOccupied: number;
  hazmatCount: number;
  dwellTimeAvgDays: number;
  temperatureAlerts: number;
  equipmentAssigned: string[];
}

export type AlertSeverity = 'Critical' | 'Warning' | 'Information' | 'Resolved';

export interface OperationalAlert {
  id: string;
  timestamp: string; // Time (e.g., '14:32 UTC' or '12 mins ago')
  time?: string; // Explicit time representation
  location: string; // e.g., 'Maasvlakte II - Berth M2-01'
  asset: string; // e.g., 'MV ATLANTIC STAR', 'STS Crane #02', 'Reefer Unit #48291'
  title: string;
  description: string;
  severity: 'Critical' | 'Warning' | 'Information' | 'Resolved';
  category?: 'Critical' | 'Warning' | 'Information' | 'Resolved' | 'Vessel Traffic' | 'Berth Schedule' | 'Yard Congestion' | 'Weather & Tide' | 'Customs & Hazmat' | 'Equipment';
  source: string;
  action: string; // Actionable operation or directive
  actionRequired?: string;
  acknowledged: boolean;
  resolvedAt?: string;
  resolvedBy?: string;
  auditLog?: {
    time: string;
    actor: string;
    event: string;
  }[];
}

export interface PortFacility {
  code: string;
  name: string;
  country: string;
  region: string;
  annualTeuThroughputMillion: number;
  activeVesselsCount: number;
  berthOccupancyPercent: number;
  avgTurnaroundHours: number;
  anchorageQueue: number;
  weather: {
    condition: string;
    windKnots: number;
    swellMeters: number;
    visibilityNm: number;
    tideStatus: 'High Tide (+2.4m)' | 'Ebb Tide' | 'Low Tide (-0.2m)' | 'Flood Tide';
  };
}

export type ContainerTimelineStage = 'Picked Up' | 'Port' | 'Loaded' | 'In Transit' | 'Arriving' | 'Delivered';

export interface ActivityFeedItem {
  id: string;
  timestamp: string;
  stage: ContainerTimelineStage;
  title: string;
  location: string;
  description: string;
  category: 'Milestone' | 'Customs' | 'Telemetry' | 'Terminal' | 'Vessel';
  actor?: string;
  status: 'Completed' | 'In Progress' | 'Upcoming';
  telemetryData?: {
    temperature?: string;
    humidity?: string;
    shockG?: string;
    sealStatus?: string;
    battery?: string;
    coordinates?: string;
  };
}

export interface CargoContainer {
  id: string; // e.g. "PFL-48291"
  displayId: string; // "CONTAINER #PFL-48291"
  type: string; // "40ft High Cube"
  isoCode: string; // "45G1"
  commodity: string; // "Industrial Equipment"
  weightKg: number; // 18420
  tareWeightKg: number; // 3980
  netWeightKg: number; // 14440
  maxPayloadKg: number; // 28500
  origin: string; // "Lagos"
  originFacility: string; // "Apapa Container Terminal, Lagos"
  currentLocation: string; // "Apapa Port" or "North Sea Maas Approach"
  destination: string; // "Rotterdam"
  destinationFacility: string; // "Euromax Terminal, Rotterdam"
  status: 'Picked Up' | 'Port Gate-In' | 'Loaded' | 'In Transit' | 'Arriving' | 'Delivered';
  currentStage: ContainerTimelineStage;
  lastUpdated: string; // "Today, 14:32"
  sealNumber: string; // "SEAL-CUSTOMS-NG-884920"
  sealIntact: boolean;
  carrier: string; // "PortFlow Global Ocean Line"
  vesselName: string; // "MV ATLANTIC STAR"
  vesselImo: string; // "IMO 9670573"
  stowageSlot: string; // "Bay 14 • Row 02 • Tier 86"
  bolNumber: string; // "BL-PFL-2026-98421"
  temperatureC?: number;
  humidityPercent?: number;
  shockG?: number;
  batteryPercent?: number;
  customsStatus: 'Cleared' | 'Under Inspection' | 'Pre-Cleared' | 'Pending';
  hazmatClass?: string;
  isReefer?: boolean;
  activityFeed: ActivityFeedItem[];
}

export type ReportType = 'Daily Port Activity' | 'Vessel Performance' | 'Cargo Movement' | 'Terminal Utilization' | 'Monthly Operations' | 'Customs & Hazmat' | 'Environmental & Emissions';

export type ReportStatus = 'Completed' | 'Processing' | 'Scheduled' | 'Failed';

export interface OperationalReport {
  id: string; // e.g., "REP-2026-0824-01"
  title: string;
  reportType: ReportType;
  date: string; // e.g., "Aug 24, 2026 • 06:00 UTC"
  period: string; // e.g., "2026-08-24 (24h Shift)"
  terminal: string; // e.g., "Maasvlakte II Deepwater Quay"
  vessel?: string; // e.g., "MV ATLANTIC STAR" or "All Vessels"
  status: ReportStatus;
  generatedBy: string; // e.g., "Automated VTS Engine" or "Harbor Master Dispatch"
  fileSize: string; // e.g., "4.2 MB"
  format: 'PDF' | 'CSV' | 'XLSX' | 'JSON';
  downloadCount: number;
  metricsSummary?: {
    totalTeu?: number;
    vesselCalls?: number;
    avgBerthHours?: number;
    craneGmph?: number;
    yardDensityPercent?: number;
    customsClearanceRate?: number;
  };
  summaryText?: string;
  auditHash?: string;
}

export type ViewTab = 'overview' | 'operations' | 'platform' | 'solutions' | 'vessels' | 'cargo' | 'berths' | 'yard' | 'analytics' | 'alerts' | 'reports' | 'calculator' | 'strategy' | 'sitemap' | 'architecture' | 'casestudy' | 'brand' | 'about' | 'demo';

