'use client';

import { Alert } from '@/components/ui/Alert';
import { Card, CardHeader, CardTitle, CardContent } from '@/components/ui/Card';
import { TRAJECTORY_DEFINITIONS, TRAJECTORY_ORDER } from '@/data/hfData';
import type { HFTrajectory } from '@/types/hf';

function TrajectoryCard({ trajectory }: { trajectory: HFTrajectory }) {
  const def = TRAJECTORY_DEFINITIONS[trajectory];
  return (
    <div className={`rounded-lg border border-gray-200 p-5 ${def.bgColor}`}>
      <div className="flex items-center gap-3 mb-3">
        <span
          className="flex items-center justify-center w-8 h-8 rounded-full text-white font-bold text-sm"
          style={{ backgroundColor: def.color }}
        >
          {trajectory === 'improvement' ? '↑' :
           trajectory === 'remission' ? '◆' :
           trajectory === 'recovery' ? '✓' :
           trajectory === 'worsening' ? '↓' :
           trajectory === 'decompensated' ? '⚠' :
           '■'}
        </span>
        <h3 className="font-bold text-gray-900 text-base">{def.label}</h3>
      </div>
      <p className="text-sm text-gray-700 mb-4">{def.description}</p>

      <div className="grid sm:grid-cols-2 gap-3">
        <div className="rounded-md bg-white/60 p-3">
          <p className="text-xs font-semibold text-gray-500 uppercase mb-1.5">Defining Criteria</p>
          <ul className="list-disc list-inside text-xs text-gray-700 space-y-0.5">
            {def.criteria.map((c, i) => (
              <li key={i}>{c}</li>
            ))}
          </ul>
        </div>
        <div className="rounded-md bg-white/60 p-3">
          <p className="text-xs font-semibold text-gray-500 uppercase mb-1.5">Clinical Implication</p>
          <p className="text-xs text-gray-700">{def.clinicalImplication}</p>
        </div>
      </div>
    </div>
  );
}

export default function TrajectoriesPage() {
  return (
    <div className="mx-auto max-w-4xl px-4 py-6 sm:py-10">
      <div className="mb-6">
        <h1 className="text-2xl font-bold text-gray-900 sm:text-3xl">Trajectories of HF</h1>
        <p className="mt-2 text-sm text-gray-600">
          HF is a dynamic clinical syndrome with changing clinical trajectory over time.
          The Second Universal Definition introduces a holistic framework encompassing
          improvement, remission, and recovery — and defines worsening HF and decompensated HF.
        </p>
      </div>

      <Alert variant="info" title="Dynamic Nature of HF">
        Optimal HF therapy may induce substantial improvement in cardiac function over time.
        However, an exclusively LVEF-based definition insufficiently reflects the broader HF
        phenotype given the intrinsic variability of LVEF measurement and the frequent persistence
        of structural abnormalities, biomarker elevation, or residual symptoms. A more holistic,
        HF-oriented framework encompassing improvement, remission, and recovery may better
        characterize these trajectories.
      </Alert>

      <div className="mt-6 space-y-4">
        {TRAJECTORY_ORDER.map((traj) => (
          <TrajectoryCard key={traj} trajectory={traj} />
        ))}
      </div>

      <Card className="mt-6">
        <CardHeader>
          <CardTitle className="text-base">Key Distinctions</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-3 text-sm text-gray-700">
            <div className="flex gap-3">
              <span className="font-semibold text-gray-900 whitespace-nowrap">Improvement vs. Remission:</span>
              <span>Improvement = LVEF improves but structural/clinical abnormalities persist. Remission = normalized LVEF with minimal symptoms and stable biomarkers.</span>
            </div>
            <div className="flex gap-3">
              <span className="font-semibold text-gray-900 whitespace-nowrap">Remission vs. Recovery:</span>
              <span>Remission acknowledges persistent vulnerability to relapse. Recovery = sustained normalization over extended follow-up. Only a minority reach recovery.</span>
            </div>
            <div className="flex gap-3">
              <span className="font-semibold text-gray-900 whitespace-nowrap">Worsening vs. Decompensated:</span>
              <span>Worsening HF = progressive deterioration event. DHF = need for treatment intensification/escalation. DHF can occur at any time, not limited to worsening HF.</span>
            </div>
            <div className="flex gap-3">
              <span className="font-semibold text-gray-900 whitespace-nowrap">&ldquo;Stable HF&rdquo; is a misnomer:</span>
              <span>Individuals with HF always have residual risk for worsening symptoms, hospitalization, or sudden cardiac death. The term &ldquo;stable HF&rdquo; is misleading.</span>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}