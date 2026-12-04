import React, { useState, useMemo } from 'react';
import { 
  Calendar as CalendarIcon, 
  ChevronLeft, 
  ChevronRight, 
  X, 
  Stethoscope, 
  Sparkles, 
  Layers, 
  Clock, 
  AlertCircle, 
  ExternalLink,
  ShieldAlert,
  CalendarCheck,
  CheckCircle2,
  FileText
} from 'lucide-react';
import { Assessment } from '../../types/assessment';
import { getBackendAssetUrl } from '../../api/client';
import { useLanguage } from '../../context/LanguageContext';

interface ScanCalendarModalProps {
  isOpen: boolean;
  onClose: () => void;
  assessments: Assessment[];
  onSelectAssessment: (assessment: Assessment) => void;
  onRequestReview?: (assessment: Assessment) => void;
}

export const ScanCalendarModal: React.FC<ScanCalendarModalProps> = ({
  isOpen,
  onClose,
  assessments,
  onSelectAssessment,
  onRequestReview
}) => {
  const { language } = useLanguage();
  const isUrdu = language === 'ur';

  const [currentDate, setCurrentDate] = useState(() => new Date());
  const [selectedDateStr, setSelectedDateStr] = useState<string>(() => {
    const today = new Date();
    return today.toISOString().split('T')[0];
  });

  // Group assessments by YYYY-MM-DD
  const scansByDate = useMemo(() => {
    const map = new Map<string, Assessment[]>();
    assessments.forEach((item) => {
      if (!item.created_at) return;
      try {
        const dateKey = new Date(item.created_at).toISOString().split('T')[0];
        if (!map.has(dateKey)) {
          map.set(dateKey, []);
        }
        map.get(dateKey)!.push(item);
      } catch (e) {
        // ignore invalid date
      }
    });
    return map;
  }, [assessments]);

  // Calendar calculations
  const year = currentDate.getFullYear();
  const month = currentDate.getMonth();

  const daysInMonth = useMemo(() => {
    return new Date(year, month + 1, 0).getDate();
  }, [year, month]);

  const firstDayOfWeek = useMemo(() => {
    return new Date(year, month, 1).getDay(); // 0 = Sun
  }, [year, month]);

  const monthName = currentDate.toLocaleString('default', { month: 'long', year: 'numeric' });

  // Monthly stats
  const monthlyStats = useMemo(() => {
    let skinCount = 0;
    let hairCount = 0;
    let bothDaysCount = 0;
    let totalInMonth = 0;

    for (let day = 1; day <= daysInMonth; day++) {
      const dateKey = `${year}-${String(month + 1).padStart(2, '0')}-${String(day).padStart(2, '0')}`;
      const dayScans = scansByDate.get(dateKey) || [];
      if (dayScans.length > 0) {
        totalInMonth += dayScans.length;
        const hasSkin = dayScans.some((s) => s.type === 'skin');
        const hasHair = dayScans.some((s) => s.type === 'hair');
        if (hasSkin && hasHair) bothDaysCount++;
        dayScans.forEach((s) => {
          if (s.type === 'skin') skinCount++;
          if (s.type === 'hair') hairCount++;
        });
      }
    }

    return { skinCount, hairCount, bothDaysCount, totalInMonth };
  }, [daysInMonth, year, month, scansByDate]);

  const selectedScans = useMemo(() => {
    return scansByDate.get(selectedDateStr) || [];
  }, [selectedDateStr, scansByDate]);

  const handlePrevMonth = () => {
    setCurrentDate(new Date(year, month - 1, 1));
  };

  const handleNextMonth = () => {
    setCurrentDate(new Date(year, month + 1, 1));
  };

  const handleToday = () => {
    const today = new Date();
    setCurrentDate(today);
    setSelectedDateStr(today.toISOString().split('T')[0]);
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 overflow-y-auto bg-slate-950/70 backdrop-blur-md flex items-center justify-center p-3 sm:p-5">
      <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-3xl max-w-4xl w-full shadow-2xl overflow-hidden flex flex-col max-h-[92vh] animate-scaleUp">
        
        {/* Header */}
        <div className="bg-gradient-to-r from-sky-700 via-indigo-800 to-purple-800 text-white px-6 py-5 flex items-center justify-between shadow-md relative overflow-hidden">
          <div className="flex items-center space-x-3.5 relative z-10">
            <div className="w-11 h-11 rounded-2xl bg-white/20 backdrop-blur-md flex items-center justify-center text-white shadow-inner">
              <CalendarIcon className="w-6 h-6" />
            </div>
            <div>
              <div className="flex items-center space-x-2">
                <h2 className="text-xl font-black tracking-tight">
                  {isUrdu ? 'اسکین ٹائم لائن کیلنڈر' : 'Scan Timeline Calendar'}
                </h2>
                <span className="text-[10px] uppercase font-bold tracking-widest px-2 py-0.5 rounded-full bg-white/20 text-white border border-white/30">
                  {isUrdu ? 'ہسٹری' : 'Clinical History'}
                </span>
              </div>
              <p className="text-xs text-sky-100 font-medium">
                {isUrdu ? 'اپنے تمام جلد اور بالوں کے اسکینز کی تاریخ اور مکمل تفصیلات دیکھیں' : 'Track your skin, hair, and combined scan dates with comprehensive telemetry'}
              </p>
            </div>
          </div>

          <div className="flex items-center space-x-2 relative z-10">
            <button
              onClick={handleToday}
              className="px-3 py-1.5 rounded-xl bg-white/20 hover:bg-white/30 text-white text-xs font-bold transition-all"
            >
              {isUrdu ? 'آج' : 'Today'}
            </button>
            <button
              onClick={onClose}
              className="p-2 rounded-xl bg-white/10 hover:bg-white/20 text-white transition-colors"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          {/* Decorative ambient background */}
          <div className="absolute right-0 top-0 w-64 h-64 bg-purple-500/20 rounded-full blur-3xl pointer-events-none" />
        </div>

        {/* Monthly Metrics Summary Bar */}
        <div className="bg-slate-50 dark:bg-slate-800/60 dark:bg-slate-800/60 border-b border-slate-200 dark:border-slate-800 px-6 py-3.5 grid grid-cols-2 sm:grid-cols-4 gap-3 text-xs">
          <div className="flex items-center space-x-2.5">
            <div className="w-8 h-8 rounded-lg bg-sky-100 dark:bg-sky-950 text-sky-600 dark:text-sky-400 flex items-center justify-center font-bold">
              <CalendarCheck className="w-4 h-4" />
            </div>
            <div>
              <p className="text-[10px] text-slate-500 dark:text-slate-400 font-medium uppercase tracking-wider">{isUrdu ? 'اس ماہ کل اسکینز' : 'Total Scans'}</p>
              <p className="text-sm font-black text-slate-900 dark:text-white">{monthlyStats.totalInMonth}</p>
            </div>
          </div>

          <div className="flex items-center space-x-2.5">
            <div className="w-8 h-8 rounded-lg bg-emerald-100 dark:bg-emerald-950 text-emerald-600 dark:text-emerald-400 flex items-center justify-center font-bold">
              <Stethoscope className="w-4 h-4" />
            </div>
            <div>
              <p className="text-[10px] text-slate-500 dark:text-slate-400 font-medium uppercase tracking-wider">{isUrdu ? 'جلد کے اسکینز' : 'Skin Scans'}</p>
              <p className="text-sm font-black text-emerald-600 dark:text-emerald-400">{monthlyStats.skinCount}</p>
            </div>
          </div>

          <div className="flex items-center space-x-2.5">
            <div className="w-8 h-8 rounded-lg bg-purple-100 dark:bg-purple-950 text-purple-600 dark:text-purple-400 flex items-center justify-center font-bold">
              <Sparkles className="w-4 h-4" />
            </div>
            <div>
              <p className="text-[10px] text-slate-500 dark:text-slate-400 font-medium uppercase tracking-wider">{isUrdu ? 'بالوں کے اسکینز' : 'Hair Scans'}</p>
              <p className="text-sm font-black text-purple-600 dark:text-purple-400">{monthlyStats.hairCount}</p>
            </div>
          </div>

          <div className="flex items-center space-x-2.5">
            <div className="w-8 h-8 rounded-lg bg-amber-100 dark:bg-amber-950 text-amber-600 dark:text-amber-400 flex items-center justify-center font-bold">
              <Layers className="w-4 h-4" />
            </div>
            <div>
              <p className="text-[10px] text-slate-500 dark:text-slate-400 font-medium uppercase tracking-wider">{isUrdu ? 'دونوں (Skin + Hair)' : 'Both on Same Day'}</p>
              <p className="text-sm font-black text-amber-600 dark:text-amber-400">{monthlyStats.bothDaysCount} days</p>
            </div>
          </div>
        </div>

        {/* Modal Main Body */}
        <div className="flex-1 overflow-y-auto p-4 sm:p-6 grid grid-cols-1 lg:grid-cols-12 gap-6 bg-white dark:bg-slate-900">
          
          {/* Calendar Grid Column */}
          <div className="lg:col-span-7 space-y-4">
            
            {/* Month Selector */}
            <div className="flex items-center justify-between pb-2">
              <h3 className="text-base font-extrabold text-slate-900 dark:text-white flex items-center space-x-2">
                <span>{monthName}</span>
              </h3>
              <div className="flex items-center space-x-1.5">
                <button
                  onClick={handlePrevMonth}
                  className="p-1.5 rounded-lg border border-slate-200 dark:border-slate-700 hover:bg-slate-100 dark:hover:bg-slate-800 text-slate-700 dark:text-slate-200 transition-colors"
                >
                  <ChevronLeft className="w-4 h-4" />
                </button>
                <button
                  onClick={handleNextMonth}
                  className="p-1.5 rounded-lg border border-slate-200 dark:border-slate-700 hover:bg-slate-100 dark:hover:bg-slate-800 text-slate-700 dark:text-slate-200 transition-colors"
                >
                  <ChevronRight className="w-4 h-4" />
                </button>
              </div>
            </div>

            {/* Weekday headers */}
            <div className="grid grid-cols-7 gap-1.5 text-center text-[11px] font-black uppercase text-slate-400 dark:text-slate-500">
              <span>Sun</span>
              <span>Mon</span>
              <span>Tue</span>
              <span>Wed</span>
              <span>Thu</span>
              <span>Fri</span>
              <span>Sat</span>
            </div>

            {/* Days Grid */}
            <div className="grid grid-cols-7 gap-1.5">
              {/* Empty padding cells */}
              {Array.from({ length: firstDayOfWeek }).map((_, i) => (
                <div key={`empty-${i}`} className="min-h-[58px] rounded-xl bg-slate-50/50 dark:bg-slate-800/20" />
              ))}

              {/* Month Days */}
              {Array.from({ length: daysInMonth }).map((_, i) => {
                const dayNum = i + 1;
                const dateKey = `${year}-${String(month + 1).padStart(2, '0')}-${String(dayNum).padStart(2, '0')}`;
                const dayScans = scansByDate.get(dateKey) || [];
                const isSelected = selectedDateStr === dateKey;
                const isToday = new Date().toISOString().split('T')[0] === dateKey;

                const hasSkin = dayScans.some((s) => s.type === 'skin');
                const hasHair = dayScans.some((s) => s.type === 'hair');
                const hasBoth = hasSkin && hasHair;

                return (
                  <button
                    key={dateKey}
                    onClick={() => setSelectedDateStr(dateKey)}
                    className={`min-h-[64px] sm:min-h-[72px] p-1.5 rounded-xl border text-left flex flex-col justify-between transition-all duration-200 relative group ${
                      isSelected
                        ? 'border-sky-500 bg-sky-50/80 dark:bg-sky-950/40 shadow-md ring-2 ring-sky-500/30'
                        : dayScans.length > 0
                        ? 'border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800/90 hover:border-sky-300 dark:hover:border-sky-600'
                        : 'border-slate-100 dark:border-slate-800/80 bg-white dark:bg-slate-900/50 hover:bg-slate-50 dark:hover:bg-slate-800/40 text-slate-500'
                    }`}
                  >
                    <div className="flex items-center justify-between">
                      <span className={`text-xs font-bold ${
                        isSelected 
                          ? 'text-sky-700 dark:text-sky-300 font-black' 
                          : isToday 
                          ? 'w-5 h-5 rounded-full bg-sky-600 text-white flex items-center justify-center text-[10px]' 
                          : 'text-slate-700 dark:text-slate-300'
                      }`}>
                        {dayNum}
                      </span>
                      {dayScans.length > 0 && (
                        <span className="text-[9px] font-black px-1 rounded bg-slate-100 dark:bg-slate-700 text-slate-600 dark:text-slate-300">
                          {dayScans.length}
                        </span>
                      )}
                    </div>

                    {/* Scan indicator badges inside day cell */}
                    {dayScans.length > 0 && (
                      <div className="mt-1 space-y-0.5 w-full">
                        {hasBoth ? (
                          <div className="w-full text-[9px] font-black px-1 py-0.5 rounded bg-gradient-to-r from-emerald-500 via-purple-500 to-indigo-500 text-white truncate text-center shadow-xs">
                            🌟 {isUrdu ? 'دونوں' : 'Both'}
                          </div>
                        ) : hasSkin ? (
                          <div className="w-full text-[9px] font-bold px-1 py-0.5 rounded bg-emerald-100 dark:bg-emerald-950/70 text-emerald-800 dark:text-emerald-300 border border-emerald-300 dark:border-emerald-800/50 truncate flex items-center space-x-0.5">
                            <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 shrink-0" />
                            <span className="truncate">{isUrdu ? 'جلد' : 'Skin'}</span>
                          </div>
                        ) : (
                          <div className="w-full text-[9px] font-bold px-1 py-0.5 rounded bg-purple-100 dark:bg-purple-950/70 text-purple-800 dark:text-purple-300 border border-purple-300 dark:border-purple-800/50 truncate flex items-center space-x-0.5">
                            <span className="w-1.5 h-1.5 rounded-full bg-purple-500 shrink-0" />
                            <span className="truncate">{isUrdu ? 'بال' : 'Hair'}</span>
                          </div>
                        )}
                      </div>
                    )}
                  </button>
                );
              })}
            </div>

            {/* Legend */}
            <div className="flex flex-wrap items-center gap-3 pt-2 text-[11px] text-slate-500 dark:text-slate-400">
              <span className="font-bold text-slate-700 dark:text-slate-300">{isUrdu ? 'علامات:' : 'Legend:'}</span>
              <div className="flex items-center space-x-1">
                <span className="w-2.5 h-2.5 rounded-full bg-emerald-500" />
                <span>{isUrdu ? 'جلد کا اسکین' : 'Skin Scan'}</span>
              </div>
              <div className="flex items-center space-x-1">
                <span className="w-2.5 h-2.5 rounded-full bg-purple-500" />
                <span>{isUrdu ? 'بالوں کا اسکین' : 'Hair Scan'}</span>
              </div>
              <div className="flex items-center space-x-1">
                <span className="w-2.5 h-2.5 rounded-full bg-gradient-to-r from-emerald-500 to-purple-500" />
                <span>{isUrdu ? 'دونوں اسکینز (ایک دن)' : 'Both (Skin + Hair)'}</span>
              </div>
            </div>
          </div>

          {/* Selected Date Scans List Column */}
          <div className="lg:col-span-5 border-t lg:border-t-0 lg:border-l border-slate-200 dark:border-slate-800 pt-4 lg:pt-0 lg:pl-6 flex flex-col">
            <div className="pb-3 border-b border-slate-100 dark:border-slate-800 flex items-center justify-between">
              <div>
                <span className="text-[10px] uppercase font-bold tracking-wider text-slate-400 dark:text-slate-500 block">
                  {isUrdu ? 'منتخب شدہ تاریخ' : 'Selected Date'}
                </span>
                <h4 className="text-sm font-extrabold text-slate-900 dark:text-white">
                  {new Date(`${selectedDateStr}T12:00:00`).toLocaleDateString(undefined, { 
                    weekday: 'short', 
                    year: 'numeric', 
                    month: 'short', 
                    day: 'numeric' 
                  })}
                </h4>
              </div>
              <span className={`px-2 py-0.5 rounded-full text-xs font-bold ${
                selectedScans.length > 0 
                  ? 'bg-sky-100 dark:bg-sky-950 text-sky-700 dark:text-sky-300 border border-sky-200 dark:border-sky-800' 
                  : 'bg-slate-100 dark:bg-slate-800 text-slate-500'
              }`}>
                {selectedScans.length} {selectedScans.length === 1 ? 'scan' : 'scans'}
              </span>
            </div>

            {/* List of Scans */}
            <div className="flex-1 overflow-y-auto py-3 space-y-3 max-h-[480px]">
              {selectedScans.length === 0 ? (
                <div className="text-center py-12 px-4 space-y-3">
                  <div className="w-12 h-12 rounded-2xl bg-slate-100 dark:bg-slate-800 flex items-center justify-center text-slate-400 mx-auto">
                    <CalendarIcon className="w-6 h-6" />
                  </div>
                  <div>
                    <p className="text-xs font-bold text-slate-700 dark:text-slate-300">
                      {isUrdu ? 'اس تاریخ کو کوئی اسکین ریکارڈ نہیں ہوا' : 'No scans performed on this day'}
                    </p>
                    <p className="text-[11px] text-slate-400 mt-1 max-w-xs mx-auto">
                      {isUrdu ? 'اوپر کیلنڈر میں ہائی لائٹ شدہ تاریخوں پر کلک کریں جن پر سبز یا بنفشی نشان موجود ہے' : 'Select any highlighted date with an indicator dot to view historical scan results.'}
                    </p>
                  </div>
                </div>
              ) : (
                selectedScans.map((scan) => {
                  const isSkin = scan.type === 'skin';
                  const scanTime = scan.created_at ? new Date(scan.created_at).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }) : '';
                  const conditionName = scan.prediction?.condition_name || scan.prediction?.diagnosis || (isSkin ? 'Skin Assessment' : 'Scalp Assessment');
                  const riskLevel = scan.prediction?.risk_level || scan.prediction?.severity || 'Normal';
                  const confidence = scan.prediction?.confidence ? Math.round(scan.prediction.confidence * 100) : null;
                  const thumb = getBackendAssetUrl(scan.thumbnail_url || scan.image_url || '');

                  return (
                    <div 
                      key={scan.id}
                      className="bg-slate-50 dark:bg-slate-800/60 dark:bg-slate-800/80 border border-slate-200 dark:border-slate-700/80 rounded-2xl p-3.5 space-y-3 hover:border-sky-400 dark:hover:border-sky-600 transition-all shadow-xs"
                    >
                      <div className="flex items-start justify-between">
                        <div className="flex items-center space-x-2.5">
                          <span className={`px-2 py-0.5 rounded-lg text-[10px] font-black uppercase tracking-wider flex items-center space-x-1 ${
                            isSkin 
                              ? 'bg-emerald-100 dark:bg-emerald-950 text-emerald-800 dark:text-emerald-300' 
                              : 'bg-purple-100 dark:bg-purple-950 text-purple-800 dark:text-purple-300'
                          }`}>
                            {isSkin ? <Stethoscope className="w-3 h-3" /> : <Sparkles className="w-3 h-3" />}
                            <span>{isSkin ? (isUrdu ? 'جلد کا اسکین' : 'Skin Lesion') : (isUrdu ? 'بالوں کا اسکین' : 'Hair & Scalp')}</span>
                          </span>
                          <span className="text-[11px] text-slate-400 font-medium flex items-center space-x-1">
                            <Clock className="w-3 h-3" />
                            <span>{scanTime}</span>
                          </span>
                        </div>

                        <span className={`text-[10px] font-bold px-1.5 py-0.5 rounded border ${
                          riskLevel === 'High' || riskLevel === 'high'
                            ? 'bg-rose-50 dark:bg-rose-950 text-rose-700 dark:text-rose-300 border-rose-200 dark:border-rose-800'
                            : riskLevel === 'Moderate' || riskLevel === 'Medium'
                            ? 'bg-amber-50 dark:bg-amber-950 text-amber-700 dark:text-amber-300 border-amber-200 dark:border-amber-800'
                            : 'bg-emerald-50 dark:bg-emerald-950 text-emerald-700 dark:text-emerald-300 border-emerald-200 dark:border-emerald-800'
                        }`}>
                          {riskLevel} Risk
                        </span>
                      </div>

                      <div className="flex items-center space-x-3">
                        {thumb && (
                          <img 
                            src={getBackendAssetUrl(thumb)} 
                            alt="Scan Thumbnail"
                            className="w-14 h-14 rounded-xl object-cover border border-slate-200 dark:border-slate-700 shadow-xs shrink-0 bg-slate-100 dark:bg-slate-700"
                            onError={(e) => {
                              // fallback on image error
                              (e.target as HTMLElement).style.display = 'none';
                            }}
                          />
                        )}
                        <div className="flex-1 min-w-0">
                          <h5 className="text-xs font-bold text-slate-900 dark:text-white truncate">
                            {conditionName}
                          </h5>
                          {confidence !== null && (
                            <p className="text-[11px] text-slate-500 dark:text-slate-400 mt-0.5">
                              Model Confidence: <span className="font-bold text-slate-700 dark:text-slate-300">{confidence}%</span>
                            </p>
                          )}
                          <p className="text-[10px] text-slate-400 dark:text-slate-500 font-mono mt-0.5 truncate">
                            ID: {scan.id.slice(0, 10)}...
                          </p>
                        </div>
                      </div>

                      {/* Action buttons */}
                      <div className="pt-2 border-t border-slate-200/60 dark:border-slate-700/60 flex items-center justify-between gap-2">
                        <button
                          onClick={() => {
                            onSelectAssessment(scan);
                            onClose();
                          }}
                          className="flex-1 py-1.5 px-3 rounded-xl bg-sky-600 hover:bg-sky-700 text-white text-xs font-bold transition-colors flex items-center justify-center space-x-1.5 shadow-sm"
                        >
                          <FileText className="w-3.5 h-3.5" />
                          <span>{isUrdu ? 'مکمل رپورٹ دیکھیں' : 'View Full Report'}</span>
                        </button>

                        {onRequestReview && (
                          <button
                            onClick={() => {
                              onRequestReview(scan);
                              onClose();
                            }}
                            className="py-1.5 px-3 rounded-xl border border-amber-300 dark:border-amber-700/80 bg-amber-50 dark:bg-amber-950/40 hover:bg-amber-100 dark:hover:bg-amber-900/40 text-amber-900 dark:text-amber-200 text-xs font-bold transition-colors flex items-center space-x-1"
                            title="Request doctor review"
                          >
                            <Stethoscope className="w-3.5 h-3.5 text-amber-600" />
                            <span className="hidden sm:inline">{isUrdu ? 'ڈاکٹر ریویو' : 'Review'}</span>
                          </button>
                        )}
                      </div>
                    </div>
                  );
                })
              )}
            </div>
          </div>

        </div>

      </div>
    </div>
  );
};
