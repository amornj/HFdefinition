import type {
  HFStage,
  StageDefinition,
  EFPhenotype,
  EFPhenotypeDefinition,
  HFTrajectory,
  TrajectoryDefinition,
} from '@/types/hf';

export const STAGE_DEFINITIONS: Record<HFStage, StageDefinition> = {
  '0': {
    stage: '0',
    label: 'No Risk Factors',
    shortLabel: 'Stage 0',
    definition:
      'Individuals without current or prior symptoms or signs of HF and without risk factors for HF.',
    examples: ['No hypertension', 'No diabetes', 'No obesity', 'No family history of cardiomyopathy'],
    color: '#6b7280',
    bgColor: 'bg-gray-50',
    borderColor: 'border-gray-200',
    textColor: 'text-gray-700',
  },
  A: {
    stage: 'A',
    label: 'At Risk for HF',
    shortLabel: 'Stage A — At Risk',
    definition:
      'Individuals at risk for HF but without current or prior symptoms or signs of HF and without structural cardiac changes or elevated biomarkers of heart disease.',
    examples: [
      'Hypertension',
      'Atherosclerotic cardiovascular disease',
      'Congenital heart disease',
      'Diabetes',
      'Obesity',
      'Exposure to cardiotoxins',
      'Family history of cardiomyopathy',
      'Genetic carriers at risk for cardiomyopathy',
    ],
    color: '#3b82f6',
    bgColor: 'bg-blue-50',
    borderColor: 'border-blue-200',
    textColor: 'text-blue-800',
  },
  B: {
    stage: 'B',
    label: 'Pre-HF',
    shortLabel: 'Stage B — Pre-HF',
    definition:
      'Individuals without current or prior symptoms or signs of HF with evidence of structural abnormalities, abnormal cardiac function, or elevated biomarkers.',
    examples: [
      'Left ventricular hypertrophy',
      'Cardiac chamber enlargement',
      'Ventricular wall motion abnormality',
      'Myocardial tissue abnormality (edema, scar/fibrosis by CMR)',
      'Valvular heart disease',
      'Reduced LV or RV systolic function',
      'Evidence of increased filling pressures',
      'Abnormal diastolic function',
      'Elevated natriuretic peptide levels',
      'Elevated cardiac troponin levels',
    ],
    color: '#f59e0b',
    bgColor: 'bg-amber-50',
    borderColor: 'border-amber-200',
    textColor: 'text-amber-800',
  },
  C: {
    stage: 'C',
    label: 'HF (Symptomatic)',
    shortLabel: 'Stage C — Symptomatic HF',
    definition:
      'Individuals with current or prior symptoms or signs of HF caused by a structural or functional cardiac abnormality.',
    examples: [
      'Dyspnea on exertion',
      'Orthopnea',
      'Jugular venous distention',
      'Rales',
      'S3 gallop',
      'Abdominal and leg swelling',
      'Elevated natriuretic peptides (BNP/NT-proBNP)',
      'Imaging evidence of pulmonary congestion',
    ],
    color: '#ef4444',
    bgColor: 'bg-red-50',
    borderColor: 'border-red-200',
    textColor: 'text-red-800',
  },
  D: {
    stage: 'D',
    label: 'Advanced HF',
    shortLabel: 'Stage D — Advanced HF',
    definition:
      'Severe symptoms or signs of HF at rest or with minimal exertion, recurrent hospitalizations despite GDMT, refractory or intolerant to GDMT, requiring advanced therapies.',
    examples: [
      'Symptoms at rest or with minimal exertion',
      'Recurrent hospitalizations despite GDMT',
      'Refractory or intolerant to GDMT',
      'Need for inotropic support',
      'Consideration for cardiac transplantation',
      'Mechanical circulatory support',
      'Palliative care',
    ],
    color: '#7f1d1d',
    bgColor: 'bg-red-950',
    borderColor: 'border-red-900',
    textColor: 'text-red-200',
  },
};

export const STAGE_ORDER: HFStage[] = ['0', 'A', 'B', 'C', 'D'];

export const EF_PHENOTYPES: Record<EFPhenotype, EFPhenotypeDefinition> = {
  HFrEF: {
    key: 'HFrEF',
    label: 'HFrEF',
    fullLabel: 'HF with Reduced Ejection Fraction',
    description:
      'Heart failure with reduced ejection fraction. LVEF is below the lower limit of normal (≈53% for women, 52% for men), and an LVEF <50% is unlikely to reflect normal function regardless of sex, age, or ethnicity.',
    lvefRange: 'LVEF < 50%',
    clinicalNote:
      'Moving away from specific cutoffs — the exact LVEF threshold classifying reduced EF may not be identical in every case, accounting for differences by sex, age, and ethnicity.',
    color: '#dc2626',
    bgColor: 'bg-red-50',
    textColor: 'text-red-800',
  },
  HFpEF: {
    key: 'HFpEF',
    label: 'HFpEF',
    fullLabel: 'HF with Preserved Ejection Fraction',
    description:
      'Heart failure with preserved ejection fraction. LVEF is at or above the lower limit of normal. A substantial proportion of HFpEF patients have normal natriuretic peptide levels despite invasive hemodynamic evidence of HF.',
    lvefRange: 'LVEF ≥ 50% (or ≥ 53% women / ≥ 52% men)',
    clinicalNote:
      'HF with higher LVEFs should be called HFpEF. Diagnosis may require invasive exercise hemodynamics when natriuretic peptides are normal.',
    color: '#2563eb',
    bgColor: 'bg-blue-50',
    textColor: 'text-blue-800',
  },
  HFimpEF: {
    key: 'HFimpEF',
    label: 'HFimpEF',
    fullLabel: 'HF with Improved Ejection Fraction',
    description:
      'HF with previously reduced LVEF that has now increased/normalized. Defined by antecedent HF with reduced EF and a subsequent ≥10-point increase in LVEF to a new LVEF >40%.',
    lvefRange: 'Previous LVEF <50%, now LVEF >40% with ≥10-point improvement',
    clinicalNote:
      'Improvement in LVEF alone does not signify disease resolution. Patients remain at risk for recurrent LV dysfunction and require continued GDMT and surveillance.',
    color: '#16a34a',
    bgColor: 'bg-green-50',
    textColor: 'text-green-800',
  },
};

export const EF_PHENOTYPE_ORDER: EFPhenotype[] = ['HFrEF', 'HFpEF', 'HFimpEF'];

export const TRAJECTORY_DEFINITIONS: Record<HFTrajectory, TrajectoryDefinition> = {
  improvement: {
    key: 'improvement',
    label: 'Improvement',
    description:
      'LVEF improvement despite ongoing structural or clinical abnormalities. The dynamic nature of HF is best illustrated by patients whose EF improves with therapy.',
    criteria: [
      'Antecedent HF with reduced EF',
      '≥10-point increase in LVEF',
      'New LVEF >40%',
      'Ongoing structural or clinical abnormalities may persist',
    ],
    clinicalImplication:
      'Patients with HFimpEF remain susceptible to recurrent LV dysfunction. Continued GDMT and longitudinal surveillance are essential.',
    color: '#16a34a',
    bgColor: 'bg-green-50',
  },
  remission: {
    key: 'remission',
    label: 'Remission',
    description:
      'Normalized LVEF with minimal symptoms and stable biomarker profiles while acknowledging persistent vulnerability to relapse. Distinct from "stable HF" because individuals always have residual risk.',
    criteria: [
      'Normalized LVEF',
      'Minimal symptoms (NYHA Class I)',
      'Stable biomarker profiles',
      'Persistent vulnerability to relapse',
    ],
    clinicalImplication:
      'A state of HF in remission indicates stable but not definitive recovery. Not the same as "stable HF" — residual risk always exists.',
    color: '#22c55e',
    bgColor: 'bg-green-50',
  },
  recovery: {
    key: 'recovery',
    label: 'Recovery',
    description:
      'Sustained normalization of cardiac structure, function, biomarkers, and symptoms over extended follow-up. Only a minority of patients reach this state.',
    criteria: [
      'Sustained normalization of cardiac structure',
      'Sustained normalization of cardiac function',
      'Sustained normalization of biomarkers',
      'Sustained normalization of symptoms',
      'Extended follow-up required to confirm',
    ],
    clinicalImplication:
      'Recovery is the most favorable trajectory but requires extended follow-up to confirm. Even in recovery, clinical vigilance should be maintained.',
    color: '#15803d',
    bgColor: 'bg-green-50',
  },
  worsening: {
    key: 'worsening',
    label: 'Worsening HF',
    description:
      'A pivotal event in HF progression characterized by progressive deterioration in symptoms, signs, and quality of life in individuals with a prior diagnosis of HF. Excludes new-onset HF and worsening from unrelated precipitating events.',
    criteria: [
      'Prior diagnosis of HF (excludes new-onset)',
      'Progressive deterioration in symptoms and signs',
      'Deterioration of quality of life',
      'Not attributed to unrelated precipitating events (ACS, infections, poor adherence)',
    ],
    clinicalImplication:
      'Worsening HF is associated with unfavorable clinical prognosis. May involve exacerbation of dyspnea, peripheral edema, malignant arrhythmias, diminished exercise capacity, elevated pulmonary pressures, impaired ventricular function, and increased biomarkers.',
    color: '#f59e0b',
    bgColor: 'bg-amber-50',
  },
  decompensated: {
    key: 'decompensated',
    label: 'Decompensated HF (DHF)',
    description:
      'A condition defined by the need for escalated care or rescue therapy. Can occur at any time in the HF disease course, not limited to worsening HF. Characterized by the necessity for treatment intensification.',
    criteria: [
      'Need for escalated care or rescue therapy',
      'Treatment intensification required (increased diuretic dose, combination diuretic therapy, GDMT initiation)',
      'Can occur at any time in disease course',
      'Not limited to those with worsening HF',
    ],
    clinicalImplication:
      'DHF may present as gradual deterioration over days to weeks (chronic HF) or as acute pulmonary edema or cardiogenic shock. More severe cases may require escalation of medical therapy, resynchronization therapy, valvular interventions, MCS, or heart transplantation.',
    color: '#ea580c',
    bgColor: 'bg-orange-50',
  },
  refractory: {
    key: 'refractory',
    label: 'Refractory HF (Stage D)',
    description:
      'Individuals with recurrent hospitalizations who continue to decline despite escalation in therapy. Assessed for advanced therapies including MCS, cardiac transplantation, and palliative care.',
    criteria: [
      'Recurrent hospitalizations',
      'Continued decline despite escalation in therapy',
      'Severe symptoms or signs at rest or with minimal exertion',
      'Refractory or intolerant to GDMT',
    ],
    clinicalImplication:
      'Assess for advanced therapies: mechanical circulatory support, cardiac transplantation, and palliative care.',
    color: '#7f1d1d',
    bgColor: 'bg-red-950',
  },
};

export const TRAJECTORY_ORDER: HFTrajectory[] = [
  'improvement',
  'remission',
  'recovery',
  'worsening',
  'decompensated',
  'refractory',
];