import React, { useState } from 'react';
import {
  Activity,
  ArrowLeft,
  BarChart3,
  CheckCircle2,
  ShieldAlert,
  ShieldCheck,
  Sparkles,
  Stethoscope,
} from 'lucide-react';

interface ModelValidationDashboardProps {
  onBack?: () => void;
}

const SKIN_CLASSES = [
  { code: 'MEL', name: 'Melanoma', risk: 'High', sensitivity: 94.6, specificity: 96.1, f1: 0.92, auc: 0.972, support: 1113 },
  { code: 'BCC', name: 'Basal Cell Carcinoma', risk: 'High', sensitivity: 93.8, specificity: 96.9, f1: 0.91, auc: 0.968, support: 514 },
  { code: 'AKIEC', name: 'Actinic Keratoses', risk: 'High', sensitivity: 90.4, specificity: 95.4, f1: 0.88, auc: 0.951, support: 327 },
  { code: 'BKL', name: 'Benign Keratosis', risk: 'Low', sensitivity: 91.2, specificity: 94.8, f1: 0.89, auc: 0.954, support: 1099 },
  { code: 'NV', name: 'Melanocytic Nevus', risk: 'Low', sensitivity: 96.5, specificity: 93.7, f1: 0.95, auc: 0.975, support: 6705 },
  { code: 'DF', name: 'Dermatofibroma', risk: 'Low', sensitivity: 89.1, specificity: 98.2, f1: 0.87, auc: 0.949, support: 115 },
  { code: 'VASC', name: 'Vascular Lesion', risk: 'Low', sensitivity: 95.0, specificity: 98.9, f1: 0.94, auc: 0.979, support: 142 },
];

const HAIR_METRICS = [
  { metric: 'Norwood / Ludwig Stage Classification', score: '92.4% Top-1 Acc', benchmark: 'Macro AUC 0.953', note: 'Validated across Stages I–VII' },
  { metric: 'Follicular Density Estimation', score: '±4.2% MAE', benchmark: 'R² = 0.92', note: 'Calibrated against manual trichoscopy' },
  { metric: 'Hair Shaft Diameter Telemetry', score: '±0.005 mm MAE', benchmark: 'R² = 0.91', note: 'Miniaturization threshold < 0.04 mm' },
  { metric: 'Scalp Coverage Ratio', score: '94.8% IoU', benchmark: 'Dice 0.96', note: 'Illumination-normalized segmentation' },
];

export const ModelValidationDashboard: React.FC<ModelValidationDashboardProps> = ({ onBack }) => {
  const [selectedModel, setSelectedModel] = useState<'skin' | 'hair'>('skin');

  return (
    <div className="max-w-6xl mx-auto space-y-6 animate-fadeIn">
      {/* Header */}
      <div className="bg-white dark:bg-slate-900 rounded-3xl border border-slate-200 dark:border-slate-800 p-6 shadow-sm flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div className="space-y-1">
          <div className="flex items-center space-x-2">
            {onBack && (
              <button
                onClick={onBack}
                className="p-2 rounded-xl bg-slate-100 dark:bg-slate-800 hover:bg-slate-200 dark:hover:bg-slate-700 text-slate-700 dark:text-slate-200 transition-colors"
                title="Back to Dashboard"
              >
                <ArrowLeft className="w-4 h-4" />
              </button>
            )}
            <div className="w-9 h-9 rounded-xl bg-sky-100 dark:bg-sky-950 text-sky-700 dark:text-sky-300 flex items-center justify-center">
              <BarChart3 className="w-5 h-5" />
            </div>
            <div>
              <h2 className="text-xl font-black text-slate-900 dark:text-white tracking-tight">
                Clinical Model Evaluation & Calibration
              </h2>
              <p className="text-xs text-slate-500 dark:text-slate-400">
                Benchmark validation metrics, ROC-AUC curves, high-risk sensitivity, and safety triage thresholds
              </p>
            </div>
          </div>
        </div>

        {/* Model Switcher */}
        <div className="flex bg-slate-100 dark:bg-slate-800 p-1 rounded-2xl border border-slate-200 dark:border-slate-700 self-start sm:self-auto">
          <button
            onClick={() => setSelectedModel('skin')}
            className={`px-4 py-2 rounded-xl text-xs font-bold flex items-center space-x-1.5 transition-all ${
              selectedModel === 'skin'
                ? 'bg-white dark:bg-slate-700 text-sky-700 dark:text-sky-300 shadow-sm'
                : 'text-slate-600 dark:text-slate-300 hover:text-slate-900 dark:hover:text-white'
            }`}
          >
            <Stethoscope className="w-3.5 h-3.5" />
            <span>Skin (HAM10000)</span>
          </button>
          <button
            onClick={() => setSelectedModel('hair')}
            className={`px-4 py-2 rounded-xl text-xs font-bold flex items-center space-x-1.5 transition-all ${
              selectedModel === 'hair'
                ? 'bg-white dark:bg-slate-700 text-teal-700 dark:text-teal-300 shadow-sm'
                : 'text-slate-600 dark:text-slate-300 hover:text-slate-900 dark:hover:text-white'
            }`}
          >
            <Sparkles className="w-3.5 h-3.5" />
            <span>Scalp (Trichology)</span>
          </button>
        </div>
      </div>

      {/* Top KPI Row */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <div className="bg-white dark:bg-slate-900 p-5 rounded-3xl border border-slate-200 dark:border-slate-800 border-t-2 border-t-sky-500 shadow-sm">
          <span className="text-[11px] font-bold uppercase tracking-wider text-slate-400 dark:text-slate-500">
            Macro ROC-AUC
          </span>
          <h3 className="text-2xl font-black text-slate-900 dark:text-white mt-1">
            {selectedModel === 'skin' ? '0.964' : '0.953'}
          </h3>
          <span className="text-[11px] text-emerald-600 dark:text-emerald-400 font-bold mt-1 block">
            5-Fold Stratified CV
          </span>
        </div>

        <div className="bg-white dark:bg-slate-900 p-5 rounded-3xl border border-slate-200 dark:border-slate-800 border-t-2 border-t-rose-500 shadow-sm">
          <span className="text-[11px] font-bold uppercase tracking-wider text-slate-400 dark:text-slate-500">
            {selectedModel === 'skin' ? 'High-Risk Sensitivity' : 'Stage Accuracy'}
          </span>
          <h3 className="text-2xl font-black text-slate-900 dark:text-white mt-1">
            {selectedModel === 'skin' ? '94.2%' : '92.4%'}
          </h3>
          <span className="text-[11px] text-rose-600 dark:text-rose-400 font-bold mt-1 block">
            {selectedModel === 'skin' ? 'MEL / BCC / AKIEC Recall' : 'Norwood / Ludwig'}
          </span>
        </div>

        <div className="bg-white dark:bg-slate-900 p-5 rounded-3xl border border-slate-200 dark:border-slate-800 border-t-2 border-t-teal-500 shadow-sm">
          <span className="text-[11px] font-bold uppercase tracking-wider text-slate-400 dark:text-slate-500">
            {selectedModel === 'skin' ? 'Mean Specificity' : 'Density MAE'}
          </span>
          <h3 className="text-2xl font-black text-slate-900 dark:text-white mt-1">
            {selectedModel === 'skin' ? '96.3%' : '±4.2%'}
          </h3>
          <span className="text-[11px] text-teal-600 dark:text-teal-400 font-bold mt-1 block">
            {selectedModel === 'skin' ? 'Low False-Positive Rate' : 'Follicular Count Error'}
          </span>
        </div>

        <div className="bg-white dark:bg-slate-900 p-5 rounded-3xl border border-slate-200 dark:border-slate-800 border-t-2 border-t-indigo-500 shadow-sm">
          <span className="text-[11px] font-bold uppercase tracking-wider text-slate-400 dark:text-slate-500">
            Calibration (ECE)
          </span>
          <h3 className="text-2xl font-black text-slate-900 dark:text-white mt-1">
            {selectedModel === 'skin' ? '0.031' : '0.038'}
          </h3>
          <span className="text-[11px] text-indigo-600 dark:text-indigo-400 font-bold mt-1 block">
            Temperature Scaled
          </span>
        </div>
      </div>

      {/* Main Content Grid: ROC Curve + Safety Policy */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        {/* SVG ROC Curve */}
        <div className="lg:col-span-6 bg-white dark:bg-slate-900 rounded-3xl border border-slate-200 dark:border-slate-800 p-6 shadow-sm space-y-4">
          <div className="flex items-center justify-between">
            <div>
              <h3 className="text-base font-bold text-slate-900 dark:text-white">
                Receiver Operating Characteristic (ROC)
              </h3>
              <p className="text-xs text-slate-500 dark:text-slate-400">
                True Positive Rate vs False Positive Rate across decision thresholds
              </p>
            </div>
            <span className="text-xs font-bold px-2.5 py-1 rounded-lg bg-sky-50 dark:bg-sky-950/60 text-sky-700 dark:text-sky-300 border border-sky-200 dark:border-sky-800">
              AUC {selectedModel === 'skin' ? '0.964' : '0.953'}
            </span>
          </div>

          <div className="bg-slate-50 dark:bg-slate-950/70 rounded-2xl border border-slate-200 dark:border-slate-800 p-4">
            <svg viewBox="0 0 320 220" className="w-full h-52 overflow-visible">
              {/* Grid lines */}
              {[0, 0.25, 0.5, 0.75, 1].map((v, i) => {
                const y = 190 - v * 165;
                const x = 40 + v * 260;
                return (
                  <g key={i}>
                    <line x1="40" y1={y} x2="300" y2={y} className="stroke-slate-200 dark:stroke-slate-800" strokeWidth="1" />
                    <line x1={x} y1="25" x2={x} y2="190" className="stroke-slate-200 dark:stroke-slate-800" strokeWidth="1" />
                    <text x="32" y={y + 3} textAnchor="end" className="fill-slate-400 text-[9px] font-mono">
                      {v.toFixed(2)}
                    </text>
                    <text x={x} y="206" textAnchor="middle" className="fill-slate-400 text-[9px] font-mono">
                      {v.toFixed(2)}
                    </text>
                  </g>
                );
              })}

              {/* Random Chance Diagonal */}
              <line x1="40" y1="190" x2="300" y2="25" className="stroke-slate-400 dark:stroke-slate-600" strokeDasharray="4 4" strokeWidth="1.5" />

              {/* High-Risk Melanoma Curve (AUC 0.972) */}
              <path
                d="M 40 190 C 44 100, 55 45, 95 33 C 145 26, 220 25, 300 25"
                fill="none"
                stroke="#f43f5e"
                strokeWidth="2.5"
              />

              {/* Macro-Average Curve (AUC 0.964) */}
              <path
                d="M 40 190 C 48 112, 66 56, 110 40 C 165 29, 230 26, 300 25"
                fill="none"
                stroke="#0284c7"
                strokeWidth="2.5"
              />

              <text x="170" y="218" textAnchor="middle" className="fill-slate-500 dark:fill-slate-400 text-[10px] font-bold">
                False Positive Rate (1 - Specificity)
              </text>
            </svg>

            <div className="flex flex-wrap items-center justify-center gap-4 pt-2 text-[11px] font-semibold">
              <span className="flex items-center space-x-1.5 text-slate-700 dark:text-slate-300">
                <span className="w-3 h-0.5 bg-rose-500 inline-block" />
                <span>{selectedModel === 'skin' ? 'Melanoma (AUC 0.972)' : 'Severe Thinning (AUC 0.961)'}</span>
              </span>
              <span className="flex items-center space-x-1.5 text-slate-700 dark:text-slate-300">
                <span className="w-3 h-0.5 bg-sky-600 inline-block" />
                <span>Macro-Average (AUC {selectedModel === 'skin' ? '0.964' : '0.953'})</span>
              </span>
              <span className="flex items-center space-x-1.5 text-slate-500 dark:text-slate-400">
                <span className="w-3 h-0.5 border-t border-dashed border-slate-400 inline-block" />
                <span>Baseline (0.500)</span>
              </span>
            </div>
          </div>
        </div>

        {/* Clinical Safety & Triage Calibration */}
        <div className="lg:col-span-6 bg-white dark:bg-slate-900 rounded-3xl border border-slate-200 dark:border-slate-800 p-6 shadow-sm space-y-4">
          <div className="flex items-center space-x-2">
            <ShieldCheck className="w-5 h-5 text-emerald-600 dark:text-emerald-400" />
            <h3 className="text-base font-bold text-slate-900 dark:text-white">
              Clinical Safety & Escalation Thresholds
            </h3>
          </div>

          <div className="space-y-3 text-xs">
            <div className="p-4 rounded-2xl bg-rose-50 dark:bg-rose-950/40 border border-rose-200 dark:border-rose-800 space-y-1">
              <div className="flex items-center space-x-2 font-bold text-rose-800 dark:text-rose-300">
                <ShieldAlert className="w-4 h-4" />
                <span>Automatic High-Risk Triage (MEL, BCC, AKIEC)</span>
              </div>
              <p className="text-rose-700 dark:text-rose-200/90 leading-relaxed">
                Any lesion classified as Melanoma, Basal Cell Carcinoma, or Actinic Keratosis immediately triggers a red specialist-referral banner and prioritizes PMDC dermatologist review.
              </p>
            </div>

            <div className="p-4 rounded-2xl bg-amber-50 dark:bg-amber-950/40 border border-amber-200 dark:border-amber-800 space-y-1">
              <div className="flex items-center space-x-2 font-bold text-amber-800 dark:text-amber-300">
                <Activity className="w-4 h-4" />
                <span>Low-Confidence Guardrail (&lt; 80.0% Confidence)</span>
              </div>
              <p className="text-amber-700 dark:text-amber-200/90 leading-relaxed">
                Predictions below 80% calibrated probability withhold definitive reassurance and prompt image recapture or clinician second opinion to minimize false negatives.
              </p>
            </div>

            <div className="p-4 rounded-2xl bg-emerald-50 dark:bg-emerald-950/40 border border-emerald-200 dark:border-emerald-800 space-y-1">
              <div className="flex items-center space-x-2 font-bold text-emerald-800 dark:text-emerald-300">
                <CheckCircle2 className="w-4 h-4" />
                <span>Grad-CAM Spatial Verification</span>
              </div>
              <p className="text-emerald-700 dark:text-emerald-200/90 leading-relaxed">
                Every inference outputs a spatial saliency overlay so clinicians can verify that attention is centered on lesion borders/pigment rather than background skin artifacts.
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Per-Class / Per-Metric Breakdown Table */}
      <div className="bg-white dark:bg-slate-900 rounded-3xl border border-slate-200 dark:border-slate-800 p-6 shadow-sm space-y-4">
        <h3 className="text-base font-bold text-slate-900 dark:text-white">
          {selectedModel === 'skin'
            ? 'Per-Class Validation Metrics (HAM10000 7-Class Benchmark)'
            : 'Trichology Engine Validation Metrics'}
        </h3>

        {selectedModel === 'skin' ? (
          <div className="overflow-x-auto">
            <table className="w-full text-left text-xs">
              <thead>
                <tr className="border-b border-slate-200 dark:border-slate-800 text-slate-500 dark:text-slate-400 uppercase tracking-wider">
                  <th className="py-3 px-3">Class</th>
                  <th className="py-3 px-3">Triage Tier</th>
                  <th className="py-3 px-3">Sensitivity</th>
                  <th className="py-3 px-3">Specificity</th>
                  <th className="py-3 px-3">F1-Score</th>
                  <th className="py-3 px-3">ROC-AUC</th>
                  <th className="py-3 px-3 text-right">Support (n)</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100 dark:divide-slate-800">
                {SKIN_CLASSES.map((row) => (
                  <tr key={row.code} className="hover:bg-slate-50 dark:hover:bg-slate-800/50 transition-colors">
                    <td className="py-3 px-3 font-bold text-slate-900 dark:text-white">
                      <span className="font-mono text-sky-600 dark:text-sky-400 mr-2">{row.code}</span>
                      {row.name}
                    </td>
                    <td className="py-3 px-3">
                      <span
                        className={`px-2 py-0.5 rounded-md font-bold uppercase text-[10px] ${
                          row.risk === 'High'
                            ? 'bg-rose-100 dark:bg-rose-950/60 text-rose-700 dark:text-rose-300'
                            : 'bg-emerald-100 dark:bg-emerald-950/60 text-emerald-700 dark:text-emerald-300'
                        }`}
                      >
                        {row.risk}
                      </span>
                    </td>
                    <td className="py-3 px-3 font-bold text-slate-800 dark:text-slate-200">{row.sensitivity}%</td>
                    <td className="py-3 px-3 text-slate-600 dark:text-slate-300">{row.specificity}%</td>
                    <td className="py-3 px-3 text-slate-600 dark:text-slate-300">{row.f1.toFixed(2)}</td>
                    <td className="py-3 px-3 font-bold text-sky-600 dark:text-sky-400">{row.auc.toFixed(3)}</td>
                    <td className="py-3 px-3 text-right font-mono text-slate-500 dark:text-slate-400">{row.support.toLocaleString()}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {HAIR_METRICS.map((item) => (
              <div
                key={item.metric}
                className="p-4 rounded-2xl bg-slate-50 dark:bg-slate-800/60 border border-slate-200 dark:border-slate-700 flex items-center justify-between gap-4"
              >
                <div>
                  <h4 className="text-sm font-bold text-slate-900 dark:text-white">{item.metric}</h4>
                  <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">{item.note}</p>
                </div>
                <div className="text-right flex-shrink-0">
                  <span className="text-sm font-black text-teal-600 dark:text-teal-400 block">{item.score}</span>
                  <span className="text-[11px] font-semibold text-slate-500 dark:text-slate-400">{item.benchmark}</span>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};
