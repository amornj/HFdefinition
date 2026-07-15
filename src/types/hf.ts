// Heart Failure types based on the Second Universal Definition (2026)

export type HFStage = '0' | 'A' | 'B' | 'C' | 'D';
export type EFPhenotype = 'HFrEF' | 'HFpEF' | 'HFimpEF';
export type HFTrajectory = 'improvement' | 'remission' | 'recovery' | 'worsening' | 'decompensated' | 'refractory';
export type PresentationMode = 'acute' | 'chronic';
export type HFMimic = 'CAD' | 'CKD' | 'pregnancy' | 'obesity' | 'deconditioning';

export interface StageDefinition {
  stage: HFStage;
  label: string;
  shortLabel: string;
  definition: string;
  examples: string[];
  color: string;
  bgColor: string;
  borderColor: string;
  textColor: string;
}

export interface EFPhenotypeDefinition {
  key: EFPhenotype;
  label: string;
  fullLabel: string;
  description: string;
  lvefRange: string;
  clinicalNote: string;
  color: string;
  bgColor: string;
  textColor: string;
}

export interface CauseCategory {
  id: string;
  pathogenicGroup: string;
  examples: string[];
  icon: string;
  description: string;
}

export interface TrajectoryDefinition {
  key: HFTrajectory;
  label: string;
  description: string;
  criteria: string[];
  clinicalImplication: string;
  color: string;
  bgColor: string;
}

export interface MimicDefinition {
  key: HFMimic;
  label: string;
  description: string;
  distinguishingFeatures: string;
  workup: string;
}

export interface PresentationModeDefinition {
  mode: PresentationMode;
  label: string;
  description: string;
  causes: string[];
  features: string[];
}