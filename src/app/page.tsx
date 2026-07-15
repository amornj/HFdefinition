import Link from 'next/link';
import { BookOpen, Activity, TrendingUp, ArrowRight, HeartPulse, Layers, Globe } from 'lucide-react';

export default function HomePage() {
  return (
    <div className="min-h-screen">
      {/* Hero */}
      <section className="bg-gradient-to-br from-red-600 to-red-800 text-white">
        <div className="max-w-4xl mx-auto px-4 py-16 sm:py-24">
          <div className="flex items-center gap-2 text-red-200 text-sm font-medium mb-4">
            <HeartPulse className="w-4 h-4" />
            <span>2026 AHA/ACC/ESC/WHF Consensus Document</span>
          </div>
          <h1 className="text-4xl sm:text-5xl font-bold mb-4 leading-tight">
            Second Universal Definition<br />of Heart Failure
          </h1>
          <p className="text-xl text-red-100 mb-8 max-w-2xl">
            Interactive reference implementing the 2026 consensus document — staging,
            EF phenotypes, universal cause classification, trajectories, and HF mimics.
          </p>
          <Link
            href="/definition"
            className="inline-flex items-center gap-2 px-6 py-3 bg-white text-red-700 font-semibold rounded-lg hover:bg-red-50 transition-colors text-lg"
          >
            Explore Definition
            <ArrowRight className="w-5 h-5" />
          </Link>
        </div>
      </section>

      {/* Action Cards */}
      <section className="max-w-4xl mx-auto px-4 -mt-8">
        <div className="grid sm:grid-cols-3 gap-4">
          <Link href="/definition" className="block bg-white rounded-xl shadow-lg border border-gray-100 p-6 hover:shadow-xl transition-shadow">
            <div className="w-12 h-12 bg-blue-100 rounded-lg flex items-center justify-center mb-4">
              <BookOpen className="w-6 h-6 text-blue-600" />
            </div>
            <h2 className="font-bold text-gray-900 text-lg mb-2">Definition & Staging</h2>
            <p className="text-gray-600 text-sm">
              HF syndrome definition, stages 0–D, and EF-based phenotypes
              (HFrEF, HFpEF, HFimpEF) — moving away from rigid cutoffs.
            </p>
          </Link>

          <Link href="/causes" className="block bg-white rounded-xl shadow-lg border border-gray-100 p-6 hover:shadow-xl transition-shadow">
            <div className="w-12 h-12 bg-green-100 rounded-lg flex items-center justify-center mb-4">
              <Activity className="w-6 h-6 text-green-600" />
            </div>
            <h2 className="font-bold text-gray-900 text-lg mb-2">Universal Cause Classification</h2>
            <p className="text-gray-600 text-sm">
              18 pathogenic groups from ischemic to idiopathic — with geographic
              variation data and HF mimics.
            </p>
          </Link>

          <Link href="/trajectories" className="block bg-white rounded-xl shadow-lg border border-gray-100 p-6 hover:shadow-xl transition-shadow">
            <div className="w-12 h-12 bg-purple-100 rounded-lg flex items-center justify-center mb-4">
              <TrendingUp className="w-6 h-6 text-purple-600" />
            </div>
            <h2 className="font-bold text-gray-900 text-lg mb-2">Trajectories of HF</h2>
            <p className="text-gray-600 text-sm">
              Improvement, remission, recovery, worsening HF, decompensated HF,
              and refractory HF — the dynamic nature of the disease.
            </p>
          </Link>
        </div>
      </section>

      {/* Key Changes */}
      <section className="max-w-4xl mx-auto px-4 py-16">
        <h2 className="text-2xl font-bold text-gray-900 text-center mb-10">
          What&apos;s New in the 2026 Update
        </h2>
        <div className="grid sm:grid-cols-2 gap-6">
          <div className="flex gap-4">
            <div className="w-10 h-10 bg-gray-100 rounded-lg flex items-center justify-center flex-shrink-0">
              <span className="font-bold text-gray-600 text-xs">EF</span>
            </div>
            <div>
              <h3 className="font-semibold text-gray-900 mb-1">Simplified EF Classification</h3>
              <p className="text-gray-600 text-sm">
                Moves away from specific LVEF cutoffs — groups HF into reduced,
                preserved, and improved EF categories for clinical actionability.
              </p>
            </div>
          </div>
          <div className="flex gap-4">
            <div className="w-10 h-10 bg-gray-100 rounded-lg flex items-center justify-center flex-shrink-0">
              <Layers className="w-5 h-5 text-gray-600" />
            </div>
            <div>
              <h3 className="font-semibold text-gray-900 mb-1">Universal Cause Classification</h3>
              <p className="text-gray-600 text-sm">
                18 pathogenic groups standardizing HF cause reporting — from
                ischemic to idiopathic, independent of LVEF.
              </p>
            </div>
          </div>
          <div className="flex gap-4">
            <div className="w-10 h-10 bg-gray-100 rounded-lg flex items-center justify-center flex-shrink-0">
              <TrendingUp className="w-5 h-5 text-gray-600" />
            </div>
            <div>
              <h3 className="font-semibold text-gray-900 mb-1">HF Trajectories</h3>
              <p className="text-gray-600 text-sm">
                Improvement, remission, and recovery — recognizing the dynamic
                nature of HF beyond static LVEF categorization.
              </p>
            </div>
          </div>
          <div className="flex gap-4">
            <div className="w-10 h-10 bg-gray-100 rounded-lg flex items-center justify-center flex-shrink-0">
              <Globe className="w-5 h-5 text-gray-600" />
            </div>
            <div>
              <h3 className="font-semibold text-gray-900 mb-1">Geographic Variation</h3>
              <p className="text-gray-600 text-sm">
                Acknowledges global differences in HF causes — from ischemic
                dominance in high-income regions to Chagas in Latin America.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Disclaimer */}
      <section className="bg-gray-50 border-t border-gray-200">
        <div className="max-w-4xl mx-auto px-4 py-8 text-center">
          <p className="text-sm text-gray-500">
            This tool is for clinical education and reference only and does not store
            patient health information. It is not a substitute for clinical judgment.
            Always refer to the full 2026 AHA/ACC/ESC/WHF Expert Consensus Document
            for complete recommendations.
          </p>
        </div>
      </section>
    </div>
  );
}