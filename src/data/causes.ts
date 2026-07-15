import type { CauseCategory, MimicDefinition, PresentationModeDefinition } from '@/types/hf';

// Proposed Universal Classification of HF by Cause (Table 3)
export const HF_CAUSES: CauseCategory[] = [
  {
    id: 'ischemic',
    pathogenicGroup: 'Ischemic Cardiomyopathy',
    examples: ['Ischemic heart disease', 'Myocardial infarction', 'Coronary artery disease'],
    icon: 'heart',
    description: 'The most common cause of HF in Western high-income regions, contributing to >50% of cases.',
  },
  {
    id: 'hypertensive',
    pathogenicGroup: 'Hypertensive Cardiomyopathy',
    examples: ['Hypertensive heart disease'],
    icon: 'activity',
    description: 'Common contributor in Eastern/Central Europe (35%) and sub-Saharan Africa (32.6%).',
  },
  {
    id: 'valvular',
    pathogenicGroup: 'Valvular Cardiomyopathy',
    examples: [
      'Calcific aortic valve disease',
      'Degenerative mitral valve disease',
      'Nonrheumatic and congenital valvular diseases',
      'Rheumatic heart disease',
    ],
    icon: 'git-commit',
    description: 'Structural valve disease leading to pressure or volume overload on the ventricles.',
  },
  {
    id: 'arrhythmia',
    pathogenicGroup: 'Arrhythmia-Related Cardiomyopathy',
    examples: [
      'Atrial fibrillation (uncontrolled)',
      'Tachycardia-induced cardiomyopathy',
      'Dyssynchrony',
      'PVC-induced cardiomyopathy',
      'RV pacing–induced cardiomyopathy',
    ],
    icon: 'zap',
    description: 'Arrhythmia-driven structural and functional cardiac deterioration.',
  },
  {
    id: 'infiltrative',
    pathogenicGroup: 'Infiltrative Cardiomyopathy',
    examples: ['Cardiac amyloidosis', 'Hemochromatosis', 'Fabry disease', 'Glycogen storage disease', 'Neoplastic/cancer-related infiltration'],
    icon: 'layers',
    description: 'Infiltrative processes causing restrictive physiology. Identification enables targeted treatment beyond conventional HF therapies.',
  },
  {
    id: 'infective',
    pathogenicGroup: 'Infective Cardiomyopathy',
    examples: ['Viral myocarditis', 'Chagas disease', 'HIV', 'Lyme disease'],
    icon: 'bug',
    description: 'Infectious causes of myocardial injury. Particularly prevalent in specific geographic regions (e.g., Chagas in Latin America).',
  },
  {
    id: 'inflammatory',
    pathogenicGroup: 'Inflammatory Cardiomyopathy',
    examples: ['Autoimmune disease', 'Sarcoidosis', 'Hypersensitivity', 'Desmoplakin-related'],
    icon: 'shield',
    description: 'Immune-mediated myocardial inflammation leading to dysfunction.',
  },
  {
    id: 'toxic',
    pathogenicGroup: 'Toxic Cardiomyopathy',
    examples: ['Medication-induced cardiotoxicity', 'Alcohol', 'Cocaine', 'Amphetamine'],
    icon: 'alert-triangle',
    description: 'Exogenous substances causing direct myocardial damage. Includes chemotherapy-induced cardiotoxicity.',
  },
  {
    id: 'heritable',
    pathogenicGroup: 'Heritable Cardiomyopathy',
    examples: ['Hypertrophic cardiomyopathy', 'Dilated cardiomyopathy', 'Restrictive cardiomyopathy', 'Arrhythmogenic cardiomyopathy', 'Nondilated LV cardiomyopathy'],
    icon: 'dna',
    description: 'Genetic cardiomyopathies. Routine genetic screening has brought new understanding to the clinic.',
  },
  {
    id: 'pericardial',
    pathogenicGroup: 'Pericardial Disease',
    examples: ['Constrictive pericarditis', 'Restrictive pericarditis'],
    icon: 'circle',
    description: 'Pericardial pathology causing impaired cardiac filling.',
  },
  {
    id: 'metabolic',
    pathogenicGroup: 'Metabolic Disease & Nutritional Deficiency–Associated',
    examples: ['Obesity', 'Diabetes', 'Thyroid disease', 'Thiamine (B1) deficiency', 'Selenium deficiency', 'Inborn errors of metabolism'],
    icon: 'flask-conical',
    description: 'Metabolic and nutritional causes. Increasing prevalence globally with promising new prevention opportunities (SGLT2i, GLP-1 RA, finerenone).',
  },
  {
    id: 'pregnancy',
    pathogenicGroup: 'Pregnancy-Related Cardiomyopathy',
    examples: ['Peripartum cardiomyopathy'],
    icon: 'baby',
    description: 'HF developing during pregnancy or the postpartum period. Particularly prevalent in Africa.',
  },
  {
    id: 'stress',
    pathogenicGroup: 'Stress-Induced Cardiomyopathy',
    examples: ['Takotsubo cardiomyopathy'],
    icon: 'wind',
    description: 'Catecholamine-mediated transient ventricular dysfunction.',
  },
  {
    id: 'pulmonary',
    pathogenicGroup: 'Pulmonary/Right-Sided Heart Disease',
    examples: ['COPD', 'Interstitial lung disease', 'Pneumoconiosis (coal, silica, asbestos)', 'Pulmonary arterial hypertension'],
    icon: 'wind',
    description: 'Right-sided HF from pulmonary pathology. COPD accounts for the highest proportion of HF in South Asia (38.3%) and East Asia (34.3%).',
  },
  {
    id: 'congenital',
    pathogenicGroup: 'Congenital Cardiomyopathy',
    examples: ['Systemic right ventricular failure', 'Fontan circulation', 'Repaired tetralogy of Fallot'],
    icon: 'heart-pulse',
    description: 'HF in adults with congenital heart disease — growing population due to improved surgical outcomes.',
  },
  {
    id: 'high-output',
    pathogenicGroup: 'High-Output Mediated Cardiomyopathy',
    examples: ['Hemoglobinopathies', 'Hemolytic anemias', 'AV malformations', 'Pheochromocytoma'],
    icon: 'trending-up',
    description: 'High-output states leading to ventricular failure.',
  },
  {
    id: 'other',
    pathogenicGroup: 'Other Causes',
    examples: ['Neuromuscular disease', 'Endomyocardial fibrosis', 'Loeffler endocarditis'],
    icon: 'more-horizontal',
    description: 'Other cardiovascular and systemic disorders not fitting other categories.',
  },
  {
    id: 'idiopathic',
    pathogenicGroup: 'Idiopathic',
    examples: ['Idiopathic cardiomyopathy'],
    icon: 'help-circle',
    description: 'HF with no identifiable cause. May be reclassified as genetic/familial as new variants are discovered.',
  },
];

// HF Mimics
export const HF_MIMICS: MimicDefinition[] = [
  {
    key: 'CAD',
    label: 'Coronary Artery Disease',
    description:
      'Myocardial ischemia can serve as an HF mimic, a condition occurring jointly with HF, or a cause of DHF. ~10-15% of individuals with chronic coronary syndromes report only exertional dyspnea.',
    distinguishingFeatures:
      'Chest discomfort is the leading symptom of chronic coronary syndromes. In scenarios where CAD and HF coexist, determine the impact of both conditions on symptoms.',
    workup:
      'Clinical likelihood of obstructive CAD + 12-lead ECG + echocardiography, followed by further testing for obstructive and nonobstructive CAD. In parallel, use HF diagnostic algorithms to elucidate the contribution of HF to symptoms.',
  },
  {
    key: 'CKD',
    label: 'Chronic Kidney Disease',
    description:
      'Individuals with CKD may develop dyspnea, exertional limitations, and peripheral edema from inadequate diuresis or worsening disease, with cardiac abnormalities (LA enlargement, LVH, diastolic dysfunction) and elevated biventricular filling pressures.',
    distinguishingFeatures:
      'Symptoms result from renal failure itself and may not indicate a primary myocardial cause.',
    workup:
      'Evaluate for underlying structural or functional cardiac abnormality to distinguish CKD-related symptoms from true HF.',
  },
  {
    key: 'pregnancy',
    label: 'Pregnancy',
    description:
      'Dyspnea, exertional limitations, and peripheral edema commonly occur in the third trimester of pregnancy.',
    distinguishingFeatures:
      'Normal physiological changes of pregnancy can mimic HF symptoms.',
    workup:
      'Natriuretic peptides and echocardiography can exclude a myocardial cause. Investigation to exclude peripartum cardiomyopathy or unmasking of preexisting cardiomyopathy is crucial.',
  },
  {
    key: 'obesity',
    label: 'Obesity and Deconditioning',
    description:
      'Often accompanied by dyspnea, exertional intolerance, and peripheral edema. Reduced specificity of physical examination and falsely normal natriuretic peptides even when HFpEF is present.',
    distinguishingFeatures:
      'Concurrent obesity makes determining a myocardial cause for dyspnea challenging due to reduced exam specificity and false-normal natriuretic peptides.',
    workup:
      'Invasive exercise hemodynamics may be key to determining whether HF is present when standard noninvasive testing is inconclusive.',
  },
  {
    key: 'deconditioning',
    label: 'Deconditioning',
    description:
      'Physical deconditioning can present with exertional intolerance and dyspnea similar to HF.',
    distinguishingFeatures:
      'No underlying structural or functional cardiac abnormality. Symptoms improve with reconditioning.',
    workup:
      'Rule out cardiac causes with echocardiography and biomarkers. Cardiopulmonary exercise testing can help differentiate.',
  },
];

// Mode of Presentation
export const PRESENTATION_MODES: PresentationModeDefinition[] = [
  {
    mode: 'acute',
    label: 'Acute Presentation',
    description:
      'Cardiovascular conditions precipitating acute HF commonly include acute MI or ACS, hypertensive emergency, arrhythmias, and pulmonary embolism. Acute noncardiovascular diseases such as kidney injury, liver failure, and respiratory failure may also lead to acute HF.',
    causes: [
      'Acute myocardial infarction / acute coronary syndrome',
      'Hypertensive emergency',
      'Arrhythmias (AF, tachycardia, PVCs)',
      'Acute valvular heart disease',
      'Pulmonary embolism (acute isolated right HF)',
      'Acute kidney injury',
      'Acute liver failure',
      'Respiratory failure',
    ],
    features: [
      'May recover with timely treatment without progression to chronic HF',
      'Some may progress to chronic HF',
      'Symptoms typically resolve once the underlying cause is treated',
      'Can present as acute pulmonary edema or cardiogenic shock',
    ],
  },
  {
    mode: 'chronic',
    label: 'Chronic Presentation',
    description:
      'Subacute or indolent presentations characterized by gradual onset of symptoms evolving over weeks to months. May be mistaken for deconditioning or normal aging. Substantial numbers of patients in primary care are treated with chronic diuretic therapy without a formal diagnosis of HF.',
    causes: [
      'Progressive hypertensive heart disease',
      'Ischemic cardiomyopathy progression',
      'Valvular disease progression',
      'Genetic/inherited cardiomyopathies',
      'Infiltrative diseases (amyloidosis, sarcoidosis)',
      'Metabolic disorders (diabetes, thyroid)',
    ],
    features: [
      'Gradual onset over weeks to months',
      'Subtle signs: increasing fatigue, mild exertional dyspnea, gradual weight gain',
      'May be overlooked by both patients and clinicians',
      'Natriuretic peptide screening can improve identification in primary care',
    ],
  },
];

// Geographic variation data
export const GEOGRAPHIC_VARIATION = [
  {
    region: 'Western High-Income Regions',
    ischemicContribution: '>50%',
    topCauses: ['Ischemic heart disease', 'Hypertensive heart disease'],
    notes: 'Ischemic heart disease is the major risk factor for HF in >50% of individuals.',
  },
  {
    region: 'Eastern & Central Europe',
    ischemicContribution: '>50%',
    topCauses: ['Ischemic heart disease', 'Hypertensive heart disease (35%)', 'Alcoholic cardiomyopathy (16.4%)'],
    notes: 'Hypertension common contributor at 35%. Alcoholic cardiomyopathy is a major cause.',
  },
  {
    region: 'East Asia',
    ischemicContribution: '30-40%',
    topCauses: ['COPD (34.3%)', 'Rheumatic heart disease (34%)', 'Ischemic heart disease'],
    notes: 'COPD accounts for highest proportion. Rheumatic heart disease still prevalent.',
  },
  {
    region: 'South Asia',
    ischemicContribution: '30-40%',
    topCauses: ['COPD (38.3%)', 'Ischemic heart disease'],
    notes: 'COPD is the leading contributor to HF in South Asia.',
  },
  {
    region: 'Sub-Saharan Africa',
    ischemicContribution: '<10%',
    topCauses: ['Hypertensive heart disease (32.6%)', 'Rheumatic heart disease (14%)', 'Peripartum cardiomyopathy'],
    notes: 'Ischemic heart disease contributes to <10% of cases. Region-specific phenotypes include hypertensive heart disease and peripartum cardiomyopathy.',
  },
  {
    region: 'Latin America',
    ischemicContribution: '30-40%',
    topCauses: ['Ischemic heart disease', 'Chagas disease (Andean 7.4%, Tropical 6.5%, Southern 9.4%)'],
    notes: 'Chagas disease is a major regional cause. Near absence in other regions.',
  },
  {
    region: 'Southeast Asia',
    ischemicContribution: '30-40%',
    topCauses: ['Ischemic heart disease', 'Lean diabetic HFpEF'],
    notes: 'Region-specific phenotype: lean diabetic HFpEF. Presentations at younger age vs. high-income regions.',
  },
];