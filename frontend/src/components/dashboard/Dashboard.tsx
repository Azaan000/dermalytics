import React from 'react';
import { 
  Activity, 
  Stethoscope, 
  Sparkles, 
  Clock, 
  AlertCircle, 
  TrendingUp, 
  ArrowRight,
  ShieldCheck,
  Camera,
  MapPin,
  Calendar,
  Layers,
  ChevronRight,
  BarChart3
} from 'lucide-react';
import { Assessment } from '../../types/assessment';
import { useAuth } from '../../context/AuthContext';
import { getBackendAssetUrl } from '../../api/client';

interface DashboardProps {
  onNavigate: (tab: string) => void;
  recentAssessments: Assessment[];
  onSelectAssessment: (assessment: Assessment) => void;
  onOpenCalendar?: () => void;
}

export const Dashboard: React.FC<DashboardProps> = ({
  onNavigate,
  recentAssessments,
  onSelectAssessment,
  onOpenCalendar
}) => {
  const { user } = useAuth();

  const skinCount = recentAssessments.filter(a => a.type === 'skin').length;
  const hairCount = recentAssessments.filter(a => a.type === 'hair').length;
  const highRiskCount = recentAssessments.filter(a => (a.prediction?.risk_level === 'high' || a.prediction?.severity === 'High')).length;

  return (
    <div className="max-w-6xl mx-auto space-y-8 animate-fadeIn">
      
      {/* Patient Welcome Hero */}
      <div className="bg-gradient-to-r from-slate-900 via-sky-950 to-slate-900 dark:from-slate-950 dark:via-sky-950/80 dark:to-slate-950 rounded-3xl p-6 sm:p-8 text-white shadow-2xl relative overflow-hidden border border-sky-800/40">
        <div className="relative z-10 max-w-3xl space-y-3">
          <div className="inline-flex items-center space-x-2 bg-sky-500/10 backdrop-blur-md px-3.5 py-1 rounded-full text-xs font-semibold text-sky-300 border border-sky-400/20 shadow-xs">
            <Activity className="w-3.5 h-3.5 text-sky-400" />
            <span>AI Clinical Telemetry & Grad-CAM Explainability</span>
          </div>
          <h1 className="text-2xl sm:text-3xl font-black tracking-tight text-white">
            Welcome back, {user?.first_name || user?.username || 'Patient'}
          </h1>
          <p className="text-xs sm:text-sm text-slate-300 leading-relaxed max-w-2xl">
            Monitor skin lesion changes and track scalp hair density progression over time using clinical deep learning models.
          </p>

          {/* Glowing Ergonomic Quick Actions Grid */}
          <div className="pt-4 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3.5">
            
            {/* 1. Skin Analysis Button */}
            <button
              onClick={() => onNavigate('skin-analysis')}
              className="group relative text-left p-3.5 rounded-2xl bg-gradient-to-br from-sky-600 to-sky-700 hover:from-sky-500 hover:to-sky-600 text-white border border-sky-400/40 shadow-[0_0_20px_rgba(14,165,233,0.35)] hover:shadow-[0_0_30px_rgba(14,165,233,0.6)] hover:scale-[1.02] transition-all duration-300 flex flex-col justify-between"
            >
              <div className="flex items-center justify-between">
                <div className="w-9 h-9 rounded-xl bg-white/20 backdrop-blur-md flex items-center justify-center text-white shadow-inner">
                  <Stethoscope className="w-5 h-5 text-sky-100" />
                </div>
                <ChevronRight className="w-4 h-4 text-sky-200 group-hover:translate-x-1 transition-transform" />
              </div>
              <div className="mt-2.5">
                <span className="text-xs font-black block tracking-wide">Analyze Skin Lesion</span>
                <span className="text-[10px] text-sky-100 font-medium opacity-90 block">HAM10000 7-Class AI</span>
              </div>
            </button>

            {/* 2. Hair Analysis Button */}
            <button
              onClick={() => onNavigate('hair-analysis')}
              className="group relative text-left p-3.5 rounded-2xl bg-gradient-to-br from-teal-600 to-emerald-700 hover:from-teal-500 hover:to-emerald-600 text-white border border-teal-400/40 shadow-[0_0_20px_rgba(20,184,166,0.35)] hover:shadow-[0_0_30px_rgba(20,184,166,0.6)] hover:scale-[1.02] transition-all duration-300 flex flex-col justify-between"
            >
              <div className="flex items-center justify-between">
                <div className="w-9 h-9 rounded-xl bg-white/20 backdrop-blur-md flex items-center justify-center text-white shadow-inner">
                  <Sparkles className="w-5 h-5 text-teal-100" />
                </div>
                <ChevronRight className="w-4 h-4 text-teal-200 group-hover:translate-x-1 transition-transform" />
              </div>
              <div className="mt-2.5">
                <span className="text-xs font-black block tracking-wide">Analyze Hair & Scalp</span>
                <span className="text-[10px] text-teal-100 font-medium opacity-90 block">Trichology Telemetry</span>
              </div>
            </button>

            {/* 3. Scan Calendar & Timeline Button */}
            <button
              onClick={() => onOpenCalendar ? onOpenCalendar() : onNavigate('history')}
              className="group relative text-left p-3.5 rounded-2xl bg-gradient-to-br from-indigo-600 to-purple-700 hover:from-indigo-500 hover:to-purple-600 text-white border border-indigo-400/40 shadow-[0_0_20px_rgba(99,102,241,0.35)] hover:shadow-[0_0_30px_rgba(99,102,241,0.6)] hover:scale-[1.02] transition-all duration-300 flex flex-col justify-between"
            >
              <div className="flex items-center justify-between">
                <div className="w-9 h-9 rounded-xl bg-white/20 backdrop-blur-md flex items-center justify-center text-white shadow-inner">
                  <Calendar className="w-5 h-5 text-indigo-100" />
                </div>
                <span className="text-[9px] uppercase font-bold tracking-wider px-1.5 py-0.5 rounded-full bg-white/20 text-white">
                  Timeline
                </span>
              </div>
              <div className="mt-2.5">
                <span className="text-xs font-black block tracking-wide">Scan Calendar</span>
                <span className="text-[10px] text-indigo-100 font-medium opacity-90 block">Skin, Hair & Both Dates</span>
              </div>
            </button>

            {/* 4. Specialist Reviews & Directory Button */}
            <button
              onClick={() => onNavigate('doctors')}
              className="group relative text-left p-3.5 rounded-2xl bg-gradient-to-br from-amber-600 to-orange-700 hover:from-amber-500 hover:to-orange-600 text-white border border-amber-400/40 shadow-[0_0_20px_rgba(245,158,11,0.35)] hover:shadow-[0_0_30px_rgba(245,158,11,0.6)] hover:scale-[1.02] transition-all duration-300 flex flex-col justify-between"
            >
              <div className="flex items-center justify-between">
                <div className="w-9 h-9 rounded-xl bg-white/20 backdrop-blur-md flex items-center justify-center text-white shadow-inner">
                  <MapPin className="w-5 h-5 text-amber-100" />
                </div>
                <ChevronRight className="w-4 h-4 text-amber-200 group-hover:translate-x-1 transition-transform" />
              </div>
              <div className="mt-2.5">
                <span className="text-xs font-black block tracking-wide">Specialist Reviews</span>
                <span className="text-[10px] text-amber-100 font-medium opacity-90 block">PMDC-Verified Doctors</span>
              </div>
            </button>

          </div>
        </div>

        {/* Ambient background decoration */}
        <div className="absolute -right-12 -bottom-12 w-64 h-64 rounded-full bg-sky-500/20 blur-3xl pointer-events-none" />
        <div className="absolute right-20 top-6 opacity-10 hidden md:block">
          <Activity className="w-48 h-48 text-white" />
        </div>
      </div>

      {/* KPI Stats Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
        
        <div className="bg-white dark:bg-slate-900 p-5 rounded-3xl border border-slate-200 dark:border-slate-800 border-t-2 border-t-sky-400 dark:border-t-sky-500 shadow-sm hover:shadow-[0_0_24px_rgba(14,165,233,0.22)] hover:border-sky-300 dark:hover:border-sky-700 flex items-center justify-between transition-all cursor-default">
          <div>
            <span className="text-[11px] font-bold uppercase tracking-wider text-slate-400 dark:text-slate-500">Total Scans</span>
            <h3 className="text-2xl font-black text-slate-900 dark:text-white mt-1">{recentAssessments.length}</h3>
            <span className="text-[10px] text-emerald-600 dark:text-emerald-400 font-bold flex items-center space-x-1 mt-0.5">
              <TrendingUp className="w-3 h-3" />
              <span>Profile Active</span>
            </span>
          </div>
          <div className="w-12 h-12 rounded-2xl bg-sky-50 dark:bg-sky-950 text-sky-600 dark:text-sky-400 flex items-center justify-center font-bold">
            <Activity className="w-6 h-6" />
          </div>
        </div>

        <div className="bg-white dark:bg-slate-900 p-5 rounded-3xl border border-slate-200 dark:border-slate-800 border-t-2 border-t-indigo-400 dark:border-t-indigo-500 shadow-sm hover:shadow-[0_0_24px_rgba(99,102,241,0.22)] hover:border-indigo-300 dark:hover:border-indigo-700 flex items-center justify-between transition-all cursor-default">
          <div>
            <span className="text-[11px] font-bold uppercase tracking-wider text-slate-400 dark:text-slate-500">Skin Lesions</span>
            <h3 className="text-2xl font-black text-slate-900 dark:text-white mt-1">{skinCount}</h3>
            <span className="text-[10px] text-slate-500 dark:text-slate-400 font-medium mt-0.5 block">HAM10000 7-Class</span>
          </div>
          <div className="w-12 h-12 rounded-2xl bg-indigo-50 dark:bg-indigo-950 text-indigo-600 dark:text-indigo-400 flex items-center justify-center font-bold">
            <Stethoscope className="w-6 h-6" />
          </div>
        </div>

        <div className="bg-white dark:bg-slate-900 p-5 rounded-3xl border border-slate-200 dark:border-slate-800 border-t-2 border-t-teal-400 dark:border-t-teal-500 shadow-sm hover:shadow-[0_0_24px_rgba(20,184,166,0.22)] hover:border-teal-300 dark:hover:border-teal-700 flex items-center justify-between transition-all cursor-default">
          <div>
            <span className="text-[11px] font-bold uppercase tracking-wider text-slate-400 dark:text-slate-500">Scalp Assessments</span>
            <h3 className="text-2xl font-black text-slate-900 dark:text-white mt-1">{hairCount}</h3>
            <span className="text-[10px] text-teal-600 dark:text-teal-400 font-medium mt-0.5 block">Trichology Telemetry</span>
          </div>
          <div className="w-12 h-12 rounded-2xl bg-teal-50 dark:bg-teal-950 text-teal-600 dark:text-teal-400 flex items-center justify-center font-bold">
            <Sparkles className="w-6 h-6" />
          </div>
        </div>

        <div className="bg-white dark:bg-slate-900 p-5 rounded-3xl border border-slate-200 dark:border-slate-800 border-t-2 border-t-rose-400 dark:border-t-rose-500 shadow-sm hover:shadow-[0_0_24px_rgba(244,63,94,0.22)] hover:border-rose-300 dark:hover:border-rose-700 flex items-center justify-between transition-all cursor-default">
          <div>
            <span className="text-[11px] font-bold uppercase tracking-wider text-slate-400 dark:text-slate-500">Triage Flags</span>
            <h3 className="text-2xl font-black text-slate-900 dark:text-white mt-1">{highRiskCount}</h3>
            <span className={`text-[10px] font-bold mt-0.5 block ${highRiskCount > 0 ? 'text-rose-600 dark:text-rose-400' : 'text-slate-400 dark:text-slate-500'}`}>
              {highRiskCount > 0 ? 'Requires Specialist Review' : 'All Clear'}
            </span>
          </div>
          <div className="w-12 h-12 rounded-2xl bg-rose-50 dark:bg-rose-950 text-rose-600 dark:text-rose-400 flex items-center justify-center font-bold">
            <AlertCircle className="w-6 h-6" />
          </div>
        </div>

      </div>

      {/* Quick Launch & Recent Assessments Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        
        {/* Left Col: Recent Assessments */}
        <div className="lg:col-span-8 bg-white dark:bg-slate-900 rounded-3xl border border-slate-200 dark:border-slate-800 p-6 shadow-sm space-y-4 transition-colors">
          <div className="flex items-center justify-between pb-3 border-b border-slate-100 dark:border-slate-800">
            <div className="flex items-center space-x-2">
              <Clock className="w-5 h-5 text-sky-600 dark:text-sky-400" />
              <h3 className="text-base font-bold text-slate-900 dark:text-white">Recent Health Scans</h3>
            </div>
            <div className="flex items-center space-x-2">
              {onOpenCalendar && (
                <button
                  onClick={onOpenCalendar}
                  className="text-xs font-bold text-indigo-600 dark:text-indigo-400 hover:text-indigo-700 flex items-center space-x-1 px-2.5 py-1 rounded-lg bg-indigo-50 dark:bg-indigo-950/60 transition-colors"
                >
                  <Calendar className="w-3.5 h-3.5" />
                  <span>Calendar View</span>
                </button>
              )}
              <button
                onClick={() => onNavigate('history')}
                className="text-xs font-bold text-sky-600 dark:text-sky-400 hover:text-sky-800 flex items-center space-x-1"
              >
                <span>View All</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </button>
            </div>
          </div>

          {recentAssessments.length === 0 ? (
            <div className="py-12 text-center space-y-2">
              <Camera className="w-10 h-10 text-slate-300 dark:text-slate-600 mx-auto" />
              <p className="text-xs text-slate-500 dark:text-slate-400">No assessments performed yet.</p>
              <button
                onClick={() => onNavigate('skin-analysis')}
                className="text-xs font-bold text-sky-600 dark:text-sky-400 hover:underline pt-2 block mx-auto"
              >
                Start your first scan →
              </button>
            </div>
          ) : (
            <div className="space-y-3">
              {recentAssessments.slice(0, 4).map((a) => {
                const condition = a.type === 'skin' ? (a.prediction?.class || a.prediction?.condition_name) : (a.prediction?.thinning_stage || a.prediction?.condition_name);
                const isSkin = a.type === 'skin';
                const thumb = a.thumbnail_url || a.thumbnail || a.image_url;
                const riskLevel = a.prediction?.risk_level || a.prediction?.severity || 'Low';

                return (
                  <div
                    key={a.id}
                    onClick={() => onSelectAssessment(a)}
                    className="p-3.5 rounded-2xl border border-slate-100 dark:border-slate-800 hover:border-sky-300 dark:hover:border-sky-700 bg-slate-50/60 dark:bg-slate-800/40 hover:bg-white dark:hover:bg-slate-800 transition-all cursor-pointer flex items-center justify-between group shadow-2xs"
                  >
                    <div className="flex items-center space-x-3.5 min-w-0">
                      {thumb ? (
                        <img
                          src={getBackendAssetUrl(thumb)}
                          alt="Scan"
                          className="w-12 h-12 rounded-xl object-cover border border-slate-200 dark:border-slate-700 flex-shrink-0 bg-slate-100 dark:bg-slate-800"
                          onError={(e) => {
                            (e.target as HTMLElement).style.display = 'none';
                          }}
                        />
                      ) : (
                        <div className="w-12 h-12 rounded-xl bg-sky-100 dark:bg-sky-950 flex items-center justify-center text-sky-600 flex-shrink-0">
                          {isSkin ? <Stethoscope className="w-6 h-6" /> : <Sparkles className="w-6 h-6" />}
                        </div>
                      )}
                      <div className="min-w-0">
                        <h4 className="text-xs font-bold text-slate-900 dark:text-white truncate group-hover:text-sky-600 dark:group-hover:text-sky-400 transition-colors">
                          {condition || (isSkin ? 'Skin Lesion Scan' : 'Scalp Scan')}
                        </h4>
                        <p className="text-[11px] text-slate-500 dark:text-slate-400 mt-0.5">
                          {isSkin ? 'Skin Lesion' : 'Scalp Trichoscopy'} • {new Date(a.created_at).toLocaleDateString([], { month: 'short', day: 'numeric', year: 'numeric' })}
                        </p>
                      </div>
                    </div>

                    <div className="text-right flex items-center space-x-3">
                      <span className={`text-[10px] font-bold px-2.5 py-0.5 rounded-full uppercase border ${
                        riskLevel === 'High' || riskLevel === 'high'
                          ? 'bg-rose-50 dark:bg-rose-950/70 text-rose-700 dark:text-rose-300 border-rose-200 dark:border-rose-800'
                          : riskLevel === 'Moderate' || riskLevel === 'Medium'
                          ? 'bg-amber-50 dark:bg-amber-950/70 text-amber-700 dark:text-amber-300 border-amber-200 dark:border-amber-800'
                          : 'bg-emerald-50 dark:bg-emerald-950/70 text-emerald-700 dark:text-emerald-300 border-emerald-200 dark:border-emerald-800'
                      }`}>
                        {riskLevel}
                      </span>
                      <ArrowRight className="w-4 h-4 text-slate-400 group-hover:translate-x-1 group-hover:text-sky-600 transition-all" />
                    </div>
                  </div>
                );
              })}
            </div>
          )}
        </div>

        {/* Right Col: Guidelines & Self-Monitoring Tips */}
        <div className="lg:col-span-4 space-y-4">
          <div className="bg-sky-50/70 dark:bg-slate-900/90 border border-sky-100 dark:border-slate-800 rounded-3xl p-6 space-y-4 transition-colors">
            <div className="flex items-center space-x-2">
              <ShieldCheck className="w-5 h-5 text-sky-700 dark:text-sky-400" />
              <h4 className="text-xs font-bold uppercase tracking-wider text-sky-900 dark:text-sky-200">
                Self-Monitoring Guide
              </h4>
            </div>

            <div className="space-y-3 text-xs text-slate-700 dark:text-slate-300">
              <div className="p-3 bg-white dark:bg-slate-800 rounded-2xl border border-sky-100 dark:border-slate-700 space-y-1">
                <span className="font-bold text-sky-950 dark:text-sky-200 block">Skin: The ABCDE Rule</span>
                <p className="text-[11px] text-slate-600 dark:text-slate-400">
                  Track <strong>A</strong>symmetry, <strong>B</strong>order irregularities, <strong>C</strong>olor variation, <strong>D</strong>iameter &gt;6mm, and <strong>E</strong>volution.
                </p>
              </div>

              <div className="p-3 bg-white dark:bg-slate-800 rounded-2xl border border-sky-100 dark:border-slate-700 space-y-1">
                <span className="font-bold text-sky-950 dark:text-sky-200 block">Scalp: Consistent Lighting</span>
                <p className="text-[11px] text-slate-600 dark:text-slate-400">
                  Capture scalp scans in uniform natural light with hair parted consistently to track monthly density changes.
                </p>
              </div>
            </div>
          </div>

          {/* Doctor Locator & Second Opinion Quick Card */}
          <div className="bg-gradient-to-br from-teal-50 to-sky-50 dark:from-slate-900 dark:to-slate-900/90 border border-teal-200/80 dark:border-teal-900/50 rounded-3xl p-6 space-y-3">
            <div className="flex items-center space-x-2">
              <MapPin className="w-5 h-5 text-teal-700 dark:text-teal-400" />
              <h4 className="text-xs font-bold uppercase tracking-wider text-teal-900 dark:text-teal-200">
                Pakistani Specialists
              </h4>
            </div>
            <p className="text-xs text-slate-600 dark:text-slate-400 leading-relaxed">
              Find PMDC-registered dermatologists across Clifton, Gulshan, PECHS, Lahore & Islamabad. Request second opinions on your scans.
            </p>
            <button
              onClick={() => onNavigate('doctors')}
              className="w-full py-2.5 px-3 bg-teal-600 hover:bg-teal-700 text-white rounded-xl text-xs font-bold shadow-md shadow-teal-600/20 hover:shadow-[0_0_15px_rgba(20,184,166,0.4)] transition flex items-center justify-center space-x-1.5"
            >
              <Stethoscope className="w-4 h-4" />
              <span>Find Nearby Specialists</span>
            </button>
          </div>

          {/* Clinical Validation & ROC-AUC Quick Card */}
          <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-3xl p-5 space-y-3 shadow-sm">
            <div className="flex items-center justify-between">
              <div className="flex items-center space-x-2">
                <BarChart3 className="w-5 h-5 text-sky-600 dark:text-sky-400" />
                <h4 className="text-xs font-bold uppercase tracking-wider text-slate-900 dark:text-white">
                  Model Validation
                </h4>
              </div>
              <span className="text-[10px] font-bold px-2 py-0.5 rounded-full bg-emerald-50 dark:bg-emerald-950/60 text-emerald-700 dark:text-emerald-300 border border-emerald-200 dark:border-emerald-800">
                AUC 0.964
              </span>
            </div>
            <p className="text-xs text-slate-500 dark:text-slate-400 leading-relaxed">
              Inspect ROC-AUC curves, high-risk melanoma/BCC sensitivity, calibration error, and clinical safety thresholds.
            </p>
            <button
              onClick={() => onNavigate('validation')}
              className="w-full py-2 px-3 bg-slate-100 dark:bg-slate-800 hover:bg-slate-200 dark:hover:bg-slate-700 text-slate-800 dark:text-slate-100 rounded-xl text-xs font-bold border border-slate-200 dark:border-slate-700 transition flex items-center justify-center space-x-1.5"
            >
              <BarChart3 className="w-3.5 h-3.5 text-sky-600 dark:text-sky-400" />
              <span>View ROC-AUC &amp; Metrics</span>
            </button>
          </div>
        </div>

      </div>

    </div>
  );
};
