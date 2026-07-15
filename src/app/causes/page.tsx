'use client';

import { Tabs, TabsList, TabsTrigger, TabsContent } from '@/components/ui/Tabs';
import { Alert } from '@/components/ui/Alert';
import { Card, CardHeader, CardTitle, CardContent } from '@/components/ui/Card';
import { HF_CAUSES, HF_MIMICS, PRESENTATION_MODES, GEOGRAPHIC_VARIATION } from '@/data/causes';
import {
  Heart,
  Activity,
  GitCommit,
  Zap,
  Layers,
  Bug,
  Shield,
  AlertTriangle,
  Dna,
  Circle,
  FlaskConical,
  Baby,
  Wind,
  HeartPulse,
  TrendingUp,
  MoreHorizontal,
  HelpCircle,
} from 'lucide-react';

const iconMap: Record<string, React.ComponentType<{ className?: string }>> = {
  heart: Heart,
  activity: Activity,
  'git-commit': GitCommit,
  zap: Zap,
  layers: Layers,
  bug: Bug,
  shield: Shield,
  'alert-triangle': AlertTriangle,
  dna: Dna,
  circle: Circle,
  'flask-conical': FlaskConical,
  baby: Baby,
  wind: Wind,
  'heart-pulse': HeartPulse,
  'trending-up': TrendingUp,
  'more-horizontal': MoreHorizontal,
  'help-circle': HelpCircle,
};

function CausesTab() {
  return (
    <div className="space-y-6">
      <Alert variant="info" title="Universal Classification of HF by Cause">
        The importance of making every effort to diagnose and define the specific cause of HF
        is emphasized. The simplistic &ldquo;ischemic vs. nonischemic&rdquo; categorization omits
        many causes and does not acknowledge the impact of identifying specific causes on treatment.
        This universal classification aims to facilitate standardized reporting in clinical and
        research settings. The pathogenic classification is independent of LVEF.
      </Alert>

      <div className="grid gap-4 sm:grid-cols-2">
        {HF_CAUSES.map((cause) => {
          const Icon = iconMap[cause.icon] ?? HelpCircle;
          return (
            <div key={cause.id} className="rounded-lg border border-gray-200 bg-white p-5 shadow-sm">
              <div className="flex items-start gap-3 mb-3">
                <div className="w-10 h-10 bg-gray-100 rounded-lg flex items-center justify-center flex-shrink-0">
                  <Icon className="w-5 h-5 text-gray-600" />
                </div>
                <div className="flex-1">
                  <h3 className="font-bold text-gray-900 text-sm">{cause.pathogenicGroup}</h3>
                  <p className="text-xs text-gray-500 mt-0.5">{cause.description}</p>
                </div>
              </div>
              <div className="mt-3">
                <p className="text-xs font-semibold text-gray-500 uppercase mb-1.5">Specific Examples</p>
                <div className="flex flex-wrap gap-1.5">
                  {cause.examples.map((ex) => (
                    <span
                      key={ex}
                      className="inline-flex items-center rounded-md bg-gray-100 px-2 py-0.5 text-xs font-medium text-gray-700"
                    >
                      {ex}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          );
        })}
      </div>

      <Alert variant="warning" title="Reclassification Note">
        With advancements in deep phenotyping, specific examples may be reclassified with better
        understanding of underlying pathogenic processes. For instance, some forms of idiopathic
        cardiomyopathy may be reclassified as genetic/familial cardiomyopathy as underlying genetic
        variants are discovered. The list represents common examples and is not exhaustive.
      </Alert>
    </div>
  );
}

function MimicsTab() {
  return (
    <div className="space-y-6">
      <Alert variant="warning" title="HF Mimics">
        HF mimics are conditions that are not consistent with an HF diagnosis and are not
        pathophysiologically dependent on neurohumoral activation originating from the myocardium.
        Distinguishing these from true HF syndromes requires vigilance and a holistic approach.
      </Alert>

      <div className="space-y-4">
        {HF_MIMICS.map((mimic) => (
          <Card key={mimic.key}>
            <CardHeader>
              <CardTitle className="text-base">{mimic.label}</CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-sm text-gray-700 mb-3">{mimic.description}</p>
              <div className="grid sm:grid-cols-2 gap-3">
                <div className="rounded-md bg-amber-50 border border-amber-200 p-3">
                  <p className="text-xs font-semibold text-amber-800 uppercase mb-1">Distinguishing Features</p>
                  <p className="text-xs text-amber-900">{mimic.distinguishingFeatures}</p>
                </div>
                <div className="rounded-md bg-blue-50 border border-blue-200 p-3">
                  <p className="text-xs font-semibold text-blue-800 uppercase mb-1">Workup</p>
                  <p className="text-xs text-blue-900">{mimic.workup}</p>
                </div>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  );
}

function PresentationTab() {
  return (
    <div className="space-y-6">
      <p className="text-sm text-gray-600">
        HF can present acutely or as a chronic, indolent process. Understanding the mode of
        presentation guides diagnostic and therapeutic strategy.
      </p>

      {PRESENTATION_MODES.map((mode) => (
        <Card key={mode.mode}>
          <CardHeader>
            <CardTitle className="text-base">{mode.label}</CardTitle>
            <p className="text-sm text-gray-500">{mode.description}</p>
          </CardHeader>
          <CardContent>
            <div className="grid sm:grid-cols-2 gap-4">
              <div>
                <p className="text-xs font-semibold text-gray-500 uppercase mb-2">Causes / Triggers</p>
                <ul className="list-disc list-inside text-xs text-gray-700 space-y-1">
                  {mode.causes.map((cause, i) => (
                    <li key={i}>{cause}</li>
                  ))}
                </ul>
              </div>
              <div>
                <p className="text-xs font-semibold text-gray-500 uppercase mb-2">Key Features</p>
                <ul className="list-disc list-inside text-xs text-gray-700 space-y-1">
                  {mode.features.map((feature, i) => (
                    <li key={i}>{feature}</li>
                  ))}
                </ul>
              </div>
            </div>
          </CardContent>
        </Card>
      ))}
    </div>
  );
}

function GeographicTab() {
  return (
    <div className="space-y-6">
      <Alert variant="info" title="Geographic Variation in HF Causes">
        The spectrum of CVD leading to HF differs significantly between high-income and
        low-to-middle-income countries. Understanding geographic variation is essential for
        interpreting clinical trial generalizability and providing optimal care worldwide.
      </Alert>

      <div className="overflow-x-auto -mx-4 sm:mx-0">
        <div className="inline-block min-w-full align-middle px-4 sm:px-0">
          <table className="min-w-[800px] w-full text-sm border-collapse">
            <thead>
              <tr className="border-b-2 border-gray-200">
                <th className="py-3 px-3 text-left font-semibold text-gray-900">Region</th>
                <th className="py-3 px-3 text-left font-semibold text-gray-900">Ischemic Contribution</th>
                <th className="py-3 px-3 text-left font-semibold text-gray-900">Top Causes</th>
                <th className="py-3 px-3 text-left font-semibold text-gray-900">Notes</th>
              </tr>
            </thead>
            <tbody>
              {GEOGRAPHIC_VARIATION.map((region) => (
                <tr key={region.region} className="border-b border-gray-100 hover:bg-gray-50">
                  <td className="py-3 px-3 font-medium text-gray-900">{region.region}</td>
                  <td className="py-3 px-3">
                    <span className="inline-flex items-center rounded-full bg-blue-100 px-2.5 py-0.5 text-xs font-semibold text-blue-800">
                      {region.ischemicContribution}
                    </span>
                  </td>
                  <td className="py-3 px-3">
                    <ul className="text-xs text-gray-700 space-y-0.5">
                      {region.topCauses.map((cause, i) => (
                        <li key={i}>{cause}</li>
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

export default function CausesPage() {
  return (
    <div className="mx-auto max-w-4xl px-4 py-6 sm:py-10">
      <div className="mb-6">
        <h1 className="text-2xl font-bold text-gray-900 sm:text-3xl">Causes & Mimics</h1>
        <p className="mt-2 text-sm text-gray-600">
          Universal classification of HF by cause, HF mimics, mode of presentation,
          and geographic variation.
        </p>
      </div>

      <Tabs defaultValue="causes">
        <TabsList>
          <TabsTrigger value="causes">Universal Causes</TabsTrigger>
          <TabsTrigger value="mimics">HF Mimics</TabsTrigger>
          <TabsTrigger value="presentation">Presentation</TabsTrigger>
          <TabsTrigger value="geographic">Geographic Variation</TabsTrigger>
        </TabsList>

        <TabsContent value="causes">
          <CausesTab />
        </TabsContent>

        <TabsContent value="mimics">
          <MimicsTab />
        </TabsContent>

        <TabsContent value="presentation">
          <PresentationTab />
        </TabsContent>

        <TabsContent value="geographic">
          <GeographicTab />
        </TabsContent>
      </Tabs>
    </div>
  );
}