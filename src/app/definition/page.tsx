'use client';

import { Tabs, TabsList, TabsTrigger, TabsContent } from '@/components/ui/Tabs';
import { Alert } from '@/components/ui/Alert';
import { Card, CardHeader, CardTitle, CardContent } from '@/components/ui/Card';
import { STAGE_DEFINITIONS, STAGE_ORDER, EF_PHENOTYPES, EF_PHENOTYPE_ORDER } from '@/data/hfData';
import type { HFStage } from '@/types/hf';

function StageCard({ stage }: { stage: HFStage }) {
  const def = STAGE_DEFINITIONS[stage];
  return (
    <div className={`rounded-lg border p-5 ${def.borderColor} ${def.bgColor}`}>
      <div className="flex items-center gap-3 mb-3">
        <span className="flex items-center justify-center w-10 h-10 rounded-full bg-white shadow-sm font-bold text-lg" style={{ color: def.color }}>
          {stage}
        </span>
        <div>
          <h3 className="font-bold text-gray-900 text-base">{def.label}</h3>
          <p className={`text-xs font-medium ${def.textColor}`}>{def.shortLabel}</p>
        </div>
      </div>
      <p className="text-sm text-gray-700 mb-3">{def.definition}</p>
      <div className="mt-3">
        <p className="text-xs font-semibold text-gray-500 uppercase mb-1.5">Key Features</p>
        <ul className="list-disc list-inside text-xs text-gray-600 space-y-0.5">
          {def.examples.map((ex, i) => (
            <li key={i}>{ex}</li>
          ))}
        </ul>
      </div>
    </div>
  );
}

function StagesTab() {
  return (
    <div className="space-y-6">
      <Alert variant="info" title="HF Staging System">
        HF progresses in stages from those at risk (Stage A) to those with structural heart disease
        (pre-HF or Stage B), those with symptomatic HF (Stage C), and those with advanced disease
        (Stage D). Once a diagnosis of symptomatic HF is established, individuals are generally
        considered to have the diagnosis permanently, even if the clinical condition improves.
      </Alert>

      <div className="space-y-4">
        {STAGE_ORDER.map((stage) => (
          <StageCard key={stage} stage={stage} />
        ))}
      </div>

      <Alert variant="warning" title="Permanence of Diagnosis">
        The progression from Stage A to D was initially proposed to be unidirectional — after
        evolving to clinical HF, there is no return to preclinical stages. Emphasis should be
        placed on predicting and preventing HF. However, the staging system also includes HF
        &ldquo;remission&rdquo; with GDMT and risk factor modification.
      </Alert>
    </div>
  );
}

function EFPhenotypeCard({ phenotype }: { phenotype: 'HFrEF' | 'HFpEF' | 'HFimpEF' }) {
  const def = EF_PHENOTYPES[phenotype];
  return (
    <div className={`rounded-lg border p-5 border-gray-200 ${def.bgColor}`}>
      <div className="flex items-center gap-3 mb-3">
        <span className="flex items-center justify-center px-3 py-1.5 rounded-lg bg-white shadow-sm font-bold text-sm" style={{ color: def.color }}>
          {def.label}
        </span>
        <div>
          <h3 className="font-bold text-gray-900 text-base">{def.fullLabel}</h3>
        </div>
      </div>
      <p className="text-sm text-gray-700 mb-3">{def.description}</p>
      <div className="mt-3 rounded-md bg-white/60 p-3">
        <p className="text-xs font-semibold text-gray-500 uppercase mb-1">LVEF Range</p>
        <p className="text-sm font-mono text-gray-800">{def.lvefRange}</p>
      </div>
      <div className="mt-3 rounded-md bg-white/60 p-3">
        <p className="text-xs font-semibold text-gray-500 uppercase mb-1">Clinical Note</p>
        <p className="text-xs text-gray-600">{def.clinicalNote}</p>
      </div>
    </div>
  );
}

function PhenotypesTab() {
  return (
    <div className="space-y-6">
      <Alert variant="info" title="Simplified EF Classification">
        The Second Universal Definition moves away from specific LVEF cutoffs and simplifies
        the classification to clinically actionable groups: HFrEF, HFpEF, and HFimpEF.
        The lower limit of normal LVEF is ≈53% for women and 52% for men. An LVEF &lt;50%
        is unlikely to reflect normal function, regardless of sex, age, or ethnicity.
      </Alert>

      <div className="space-y-4">
        {EF_PHENOTYPE_ORDER.map((pheno) => (
          <EFPhenotypeCard key={pheno} phenotype={pheno} />
        ))}
      </div>
    </div>
  );
}

function DiagnosisTab() {
  return (
    <div className="space-y-6">
      <Card>
        <CardHeader>
          <CardTitle>HF Syndrome Definition</CardTitle>
          <p className="text-sm text-gray-500">
            Heart failure is a clinical syndrome with diverse causes characterized by the presence
            of typical symptoms, physical examination signs, and laboratory or imaging abnormalities.
          </p>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            <div>
              <h4 className="text-sm font-semibold text-gray-900 mb-2">Symptoms & Signs</h4>
              <div className="grid sm:grid-cols-2 gap-2">
                {[
                  'Dyspnea on exertion',
                  'Orthopnea',
                  'Jugular venous distention',
                  'Rales',
                  'S3 gallop',
                  'Abdominal and leg swelling',
                ].map((s) => (
                  <div key={s} className="flex items-center gap-2 text-sm text-gray-700">
                    <span className="w-1.5 h-1.5 rounded-full bg-red-500" />
                    {s}
                  </div>
                ))}
              </div>
            </div>

            <div>
              <h4 className="text-sm font-semibold text-gray-900 mb-2">Confirmatory Evidence</h4>
              <div className="grid sm:grid-cols-2 gap-2">
                {[
                  'Elevated natriuretic peptides (BNP / NT-proBNP)',
                  'Imaging evidence of pulmonary congestion (lung US, CXR, echo, CT)',
                  'Elevated intracardiac filling pressures',
                  'Structural or functional cardiac abnormality on imaging',
                ].map((s) => (
                  <div key={s} className="flex items-center gap-2 text-sm text-gray-700">
                    <span className="w-1.5 h-1.5 rounded-full bg-blue-500" />
                    {s}
                  </div>
                ))}
              </div>
            </div>
          </div>
        </CardContent>
      </Card>

      <Alert variant="warning" title="Important Caveat">
        HF is defined by the accumulation of suggestive features in a comprehensive assessment
        rather than by a single diagnostic test. A substantial proportion of individuals with
        HFpEF have normal natriuretic peptide levels despite unequivocal invasive hemodynamic
        evidence of HF (e.g., elevation of ventricular filling pressure at rest or exercise).
      </Alert>

      <Alert variant="info" title="Imaging Is Essential">
        When HF is suspected, imaging is important to evaluate for structural or functional
        cardiac abnormalities that may inform the cause of HF and help guide treatment.
        Advanced imaging (CMR, PET) allows earlier and more accurate disease detection.
      </Alert>
    </div>
  );
}

export default function DefinitionPage() {
  return (
    <div className="mx-auto max-w-4xl px-4 py-6 sm:py-10">
      <div className="mb-6">
        <h1 className="text-2xl font-bold text-gray-900 sm:text-3xl">Definition & Staging</h1>
        <p className="mt-2 text-sm text-gray-600">
          The 2026 Second Universal Definition of Heart Failure — syndrome definition,
          staging system, and EF-based phenotypes.
        </p>
      </div>

      <Tabs defaultValue="stages">
        <TabsList>
          <TabsTrigger value="stages">HF Stages (0–D)</TabsTrigger>
          <TabsTrigger value="phenotypes">EF Phenotypes</TabsTrigger>
          <TabsTrigger value="diagnosis">Syndrome Definition</TabsTrigger>
        </TabsList>

        <TabsContent value="stages">
          <StagesTab />
        </TabsContent>

        <TabsContent value="phenotypes">
          <PhenotypesTab />
        </TabsContent>

        <TabsContent value="diagnosis">
          <DiagnosisTab />
        </TabsContent>
      </Tabs>
    </div>
  );
}