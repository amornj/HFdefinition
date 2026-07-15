'use client';

import { Tabs, TabsList, TabsTrigger, TabsContent } from '@/components/ui/Tabs';
import { Alert } from '@/components/ui/Alert';
import { STAGE_DEFINITIONS, STAGE_ORDER, EF_PHENOTYPES, EF_PHENOTYPE_ORDER } from '@/data/hfData';
import { HF_CAUSES, HF_MIMICS, PRESENTATION_MODES, GEOGRAPHIC_VARIATION } from '@/data/causes';

function StagesReferenceTab() {
  return (
    <div className="space-y-4">
      <p className="text-sm text-gray-600">Stages in the development and progression of HF (Table 1).</p>
      <div className="overflow-x-auto -mx-4 sm:mx-0">
        <div className="inline-block min-w-full align-middle px-4 sm:px-0">
          <table className="min-w-[800px] w-full text-sm border-collapse">
            <thead>
              <tr className="border-b-2 border-gray-200">
                <th className="py-3 px-3 text-left font-semibold text-gray-900">Stage</th>
                <th className="py-3 px-3 text-left font-semibold text-gray-900">Label</th>
                <th className="py-3 px-3 text-left font-semibold text-gray-900">Definition</th>
                <th className="py-3 px-3 text-left font-semibold text-gray-900">Examples</th>
              </tr>
            </thead>
            <tbody>
              {STAGE_ORDER.map((stage) => {
                const def = STAGE_DEFINITIONS[stage];
                return (
                  <tr key={stage} className={`border-b border-gray-100 ${def.bgColor}`}>
                    <td className="py-3 px-3 font-bold">
                      <span className="inline-flex items-center justify-center w-8 h-8 rounded-full bg-white shadow-sm" style={{ color: def.color }}>
                        {stage}
                      </span>
                    </td>
                    <td className="py-3 px-3 font-medium text-gray-900">{def.label}</td>
                    <td className="py-3 px-3 text-gray-700 max-w-xs text-xs">{def.definition}</td>
                    <td className="py-3 px-3 text-xs text-gray-600">
                      <ul className="list-disc list-inside space-y-0.5">
                        {def.examples.slice(0, 4).map((ex, i) => (
                          <li key={i}>{ex}</li>
                        ))}
                        {def.examples.length > 4 && (
                          <li className="text-gray-400">+{def.examples.length - 4} more</li>
                        )}
                      </ul>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}

function PhenotypesReferenceTab() {
  return (
    <div className="space-y-4">
      <p className="text-sm text-gray-600">Classification of HF according to LVEF.</p>
      <div className="overflow-x-auto -mx-4 sm:mx-0">
        <div className="inline-block min-w-full align-middle px-4 sm:px-0">
          <table className="min-w-[800px] w-full text-sm border-collapse">
            <thead>
              <tr className="border-b-2 border-gray-200">
                <th className="py-3 px-3 text-left font-semibold text-gray-900">Phenotype</th>
                <th className="py-3 px-3 text-left font-semibold text-gray-900">Full Name</th>
                <th className="py-3 px-3 text-left font-semibold text-gray-900">LVEF Range</th>
                <th className="py-3 px-3 text-left font-semibold text-gray-900">Description</th>
              </tr>
            </thead>
            <tbody>
              {EF_PHENOTYPE_ORDER.map((key) => {
                const def = EF_PHENOTYPES[key];
                return (
                  <tr key={key} className={`border-b border-gray-100 ${def.bgColor}`}>
                    <td className="py-3 px-3 font-bold" style={{ color: def.color }}>{def.label}</td>
                    <td className="py-3 px-3 font-medium text-gray-900 text-xs">{def.fullLabel}</td>
                    <td className="py-3 px-3 font-mono text-xs text-gray-700">{def.lvefRange}</td>
                    <td className="py-3 px-3 text-xs text-gray-700 max-w-xs">{def.description}</td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}

function CausesReferenceTab() {
  return (
    <div className="space-y-4">
      <p className="text-sm text-gray-600">Proposed Universal Classification of HF by Cause (Table 3).</p>
      <div className="overflow-x-auto -mx-4 sm:mx-0">
        <div className="inline-block min-w-full align-middle px-4 sm:px-0">
          <table className="min-w-[700px] w-full text-sm border-collapse">
            <thead>
              <tr className="border-b-2 border-gray-200">
                <th className="py-3 px-3 text-left font-semibold text-gray-900">Pathogenic Group</th>
                <th className="py-3 px-3 text-left font-semibold text-gray-900">Specific Examples</th>
              </tr>
            </thead>
            <tbody>
              {HF_CAUSES.map((cause) => (
                <tr key={cause.id} className="border-b border-gray-100 hover:bg-gray-50">
                  <td className="py-3 px-3 font-medium text-gray-900 align-top">{cause.pathogenicGroup}</td>
                  <td className="py-3 px-3 text-xs text-gray-700">
                    <div className="flex flex-wrap gap-1">
                      {cause.examples.map((ex) => (
                        <span key={ex} className="inline-flex items-center rounded bg-gray-100 px-1.5 py-0.5 text-xs text-gray-700">
                          {ex}
                        </span>
                      ))}
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}

function MimicsReferenceTab() {
  return (
    <div className="space-y-4">
      <p className="text-sm text-gray-600">Conditions that mimic HF but are not pathophysiologically dependent on neurohumoral activation from the myocardium.</p>
      <div className="overflow-x-auto -mx-4 sm:mx-0">
        <div className="inline-block min-w-full align-middle px-4 sm:px-0">
          <table className="min-w-[800px] w-full text-sm border-collapse">
            <thead>
              <tr className="border-b-2 border-gray-200">
                <th className="py-3 px-3 text-left font-semibold text-gray-900">Condition</th>
                <th className="py-3 px-3 text-left font-semibold text-gray-900">Description</th>
                <th className="py-3 px-3 text-left font-semibold text-gray-900">Workup</th>
              </tr>
            </thead>
            <tbody>
              {HF_MIMICS.map((mimic) => (
                <tr key={mimic.key} className="border-b border-gray-100 hover:bg-gray-50">
                  <td className="py-3 px-3 font-medium text-gray-900 align-top whitespace-nowrap">{mimic.label}</td>
                  <td className="py-3 px-3 text-xs text-gray-700 max-w-sm">{mimic.description}</td>
                  <td className="py-3 px-3 text-xs text-gray-700 max-w-xs">{mimic.workup}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}

function PresentationReferenceTab() {
  return (
    <div className="space-y-4">
      <p className="text-sm text-gray-600">Mode of HF presentation.</p>
      {PRESENTATION_MODES.map((mode) => (
        <div key={mode.mode} className="rounded-lg border border-gray-200 bg-white p-4">
          <h4 className="text-base font-semibold text-gray-900 mb-2">{mode.label}</h4>
          <p className="text-sm text-gray-600 mb-3">{mode.description}</p>
          <div className="grid sm:grid-cols-2 gap-3">
            <div>
              <p className="text-xs font-semibold text-gray-500 uppercase mb-1">Causes</p>
              <ul className="list-disc list-inside text-xs text-gray-700 space-y-0.5">
                {mode.causes.map((c, i) => (
                  <li key={i}>{c}</li>
                ))}
              </ul>
            </div>
            <div>
              <p className="text-xs font-semibold text-gray-500 uppercase mb-1">Features</p>
              <ul className="list-disc list-inside text-xs text-gray-700 space-y-0.5">
                {mode.features.map((f, i) => (
                  <li key={i}>{f}</li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      ))}
    </div>
  );
}

function GeographicReferenceTab() {
  return (
    <div className="space-y-4">
      <p className="text-sm text-gray-600">Geographic variation in HF causes.</p>
      <div className="overflow-x-auto -mx-4 sm:mx-0">
        <div className="inline-block min-w-full align-middle px-4 sm:px-0">
          <table className="min-w-[800px] w-full text-sm border-collapse">
            <thead>
              <tr className="border-b-2 border-gray-200">
                <th className="py-3 px-3 text-left font-semibold text-gray-900">Region</th>
                <th className="py-3 px-3 text-left font-semibold text-gray-900">Ischemic %</th>
                <th className="py-3 px-3 text-left font-semibold text-gray-900">Top Causes</th>
                <th className="py-3 px-3 text-left font-semibold text-gray-900">Notes</th>
              </tr>
            </thead>
            <tbody>
              {GEOGRAPHIC_VARIATION.map((region) => (
                <tr key={region.region} className="border-b border-gray-100 hover:bg-gray-50">
                  <td className="py-3 px-3 font-medium text-gray-900">{region.region}</td>
                  <td className="py-3 px-3">
                    <span className="inline-flex items-center rounded-full bg-blue-100 px-2 py-0.5 text-xs font-semibold text-blue-800">
                      {region.ischemicContribution}
                    </span>
                  </td>
                  <td className="py-3 px-3 text-xs text-gray-700">
                    <ul className="space-y-0.5">
                      {region.topCauses.map((c, i) => (
                        <li key={i}>{c}</li>
                      ))}
                    </ul>
                  </td>
                  <td className="py-3 px-3 text-xs text-gray-600 max-w-xs">{region.notes}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}

export default function ReferencePage() {
  return (
    <div className="mx-auto max-w-6xl px-4 py-6 sm:py-10">
      <div className="mb-6">
        <h1 className="text-2xl font-bold text-gray-900 sm:text-3xl">Quick Reference</h1>
        <p className="mt-2 text-sm text-gray-600">
          Key tables from the 2026 AHA/ACC/ESC/WHF Second Universal Definition of Heart Failure.
        </p>
      </div>

      <Tabs defaultValue="stages">
        <TabsList>
          <TabsTrigger value="stages">Stages</TabsTrigger>
          <TabsTrigger value="phenotypes">EF Phenotypes</TabsTrigger>
          <TabsTrigger value="causes">Causes</TabsTrigger>
          <TabsTrigger value="mimics">Mimics</TabsTrigger>
          <TabsTrigger value="presentation">Presentation</TabsTrigger>
          <TabsTrigger value="geographic">Geographic</TabsTrigger>
        </TabsList>

        <TabsContent value="stages">
          <StagesReferenceTab />
        </TabsContent>
        <TabsContent value="phenotypes">
          <PhenotypesReferenceTab />
        </TabsContent>
        <TabsContent value="causes">
          <CausesReferenceTab />
        </TabsContent>
        <TabsContent value="mimics">
          <MimicsReferenceTab />
        </TabsContent>
        <TabsContent value="presentation">
          <PresentationReferenceTab />
        </TabsContent>
        <TabsContent value="geographic">
          <GeographicReferenceTab />
        </TabsContent>
      </Tabs>
    </div>
  );
}