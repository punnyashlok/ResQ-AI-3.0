export interface DamageZone {
  id: string;
  code: string;
  name: string;
  coordinates: string;
  gridRef: string;
  severityScore: number; // 0-100
  buildingDamagePercent: number;
  roadAccessPercent: number;
  survivorsDetected: number;
  priorityRank: number; // 1 = highest
  status: 'CRITICAL' | 'HIGH' | 'MODERATE' | 'STABLE';
  description: string;
  image: string;
  overlayData: {
    floodLevelMeters?: number;
    debrisDensity?: 'SEVERE' | 'MODERATE' | 'LOW';
    bridgeStatus?: 'COLLAPSED' | 'IMPASSABLE' | 'SINGLE_LANE' | 'OPERATIONAL';
    powerGridStatus?: 'OFFLINE' | 'DEGRADED' | 'OPERATIONAL';
    uavSensor: string;
    lastUpdated: string;
  };
}

export interface PipelineStep {
  id: string;
  number: string;
  title: string;
  subtitle: string;
  description: string;
  technicalDetails: string;
  inputFormat: string;
  outputFormat: string;
  processingTimeMs: number;
  imageMode: 'RAW' | 'DETECTED' | 'SEGMENTED' | 'CLASSIFIED' | 'PRIORITIZED';
  sampleImage: string;
}

export interface MissionTimelineEvent {
  id: string;
  time: string;
  title: string;
  phase: string;
  status: 'COMPLETED' | 'IN_PROGRESS' | 'PENDING';
  details: string;
  telemetryMetric?: string;
}

export interface TechSpec {
  id: string;
  category: 'COMPUTER VISION' | 'SEMANTIC SEGMENTATION' | 'GEOSPATIAL AI' | 'BACKEND INFERENCE' | 'COMMAND INTERFACE';
  title: string;
  tagline: string;
  description: string;
  keyFeatures: string[];
  specs: { label: string; value: string }[];
  framework: string;
}

export interface ImpactPillar {
  title: string;
  headline: string;
  description: string;
  keyOutcome: string;
  metric: string;
  metricLabel: string;
  image: string;
}

export interface AIBriefingRequest {
  incidentName: string;
  disasterType: string;
  affectedSector: string;
  severity: string;
  roadAccess: string;
  survivorsDetected: string;
}

export interface AIBriefingResponse {
  success: boolean;
  source: string;
  briefing: string;
  metrics: {
    confidence: number;
    urgencyScore: number;
    recommendedUnits: string[];
  };
}
