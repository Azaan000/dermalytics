import React, { useState } from 'react';
import { 
  Activity, 
  Sparkles, 
  Clock, 
  User as UserIcon, 
  ShieldCheck, 
  LogOut, 
  Bell, 
  Menu, 
  X,
  Stethoscope,
  LayoutDashboard,
  TrendingUp,
  Languages,
  MapPin,
  ClipboardList,
  FileText,
  Users,
  Calendar,
  Sun,
  Moon
} from 'lucide-react';
import { useAuth } from '../../context/AuthContext';
import { useLanguage } from '../../context/LanguageContext';
import { useTheme } from '../../context/ThemeContext';

interface HeaderProps {
  currentTab: string;
  setCurrentTab: (tab: string) => void;
  onOpenAuth: () => void;
  onOpenCalendar?: () => void;
}

export const Header: React.FC<HeaderProps> = ({ currentTab, setCurrentTab, onOpenAuth, onOpenCalendar }) => {
  const { user, isAuthenticated, logout, loginDemo } = useAuth();
  const { language, toggleLanguage, t } = useLanguage();
  const { isDark, toggleTheme } = useTheme();
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  const isDoctor = !!(user?.is_doctor || user?.role === 'doctor');

  // ── DOCTOR HEADER (clinical dark theme) ──────────────────────────────────
  if (isDoctor) {
    return (
      <header className="sticky top-0 z-40 bg-slate-900 border-b border-slate-700/80 shadow-xl backdrop-blur-md">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16">

            {/* Clinical Brand */}
            <div className="flex items-center space-x-3 cursor-pointer group" onClick={() => setCurrentTab('doctor-portal')}>
              <div className="w-10 h-10 rounded-xl bg-gradient-to-tr from-emerald-500 to-teal-400 flex items-center justify-center text-white shadow-lg shadow-emerald-500/30 group-hover:scale-105 transition-transform">
                <Stethoscope className="w-6 h-6" />
              </div>
              <div>
                <div className="flex items-center space-x-2">
                  <span className="text-lg font-black tracking-tight text-white font-sans">Dermalytics</span>
                  <span className="text-[10px] uppercase font-bold tracking-widest px-2 py-0.5 rounded-full bg-emerald-500/20 text-emerald-300 border border-emerald-500/40 shadow-[0_0_10px_rgba(16,185,129,0.25)]">
                    Clinical
                  </span>
                </div>
                <p className="text-[11px] text-slate-400 font-medium">Clinician Assessment Workspace</p>
              </div>
            </div>

            {/* Doctor Nav */}
            <nav className="hidden md:flex items-center space-x-2 bg-slate-800/80 p-1 rounded-2xl border border-slate-700/80 shadow-inner">
              <button
                onClick={() => setCurrentTab('doctor-portal')}
                className={`px-3.5 py-1.5 rounded-xl text-xs font-bold transition-all flex items-center space-x-1.5 ${
                  currentTab === 'doctor-portal'
                    ? 'bg-gradient-to-r from-emerald-500 to-teal-500 text-white shadow-[0_0_15px_rgba(16,185,129,0.4)] scale-[1.02]'
                    : 'text-slate-300 hover:text-white hover:bg-slate-700/70'
                }`}
              >
                <ClipboardList className="w-4 h-4" />
                <span>Review Queue</span>
              </button>
              <button
                onClick={() => setCurrentTab('doctors')}
                className={`px-3.5 py-1.5 rounded-xl text-xs font-bold transition-all flex items-center space-x-1.5 ${
                  currentTab === 'doctors'
                    ? 'bg-gradient-to-r from-emerald-500 to-teal-500 text-white shadow-[0_0_15px_rgba(16,185,129,0.4)] scale-[1.02]'
                    : 'text-slate-300 hover:text-white hover:bg-slate-700/70'
                }`}
              >
                <Users className="w-4 h-4" />
                <span>Specialist Directory</span>
              </button>

              {onOpenCalendar && (
                <button
                  onClick={onOpenCalendar}
                  className="px-3.5 py-1.5 rounded-xl text-xs font-bold transition-all flex items-center space-x-1.5 text-indigo-300 hover:text-white hover:bg-indigo-900/40 border border-indigo-500/30 hover:shadow-[0_0_15px_rgba(99,102,241,0.3)]"
                  title="Open Scan Timeline Calendar"
                >
                  <Calendar className="w-4 h-4 text-indigo-400" />
                  <span>Scan Calendar</span>
                </button>
              )}
            </nav>

            {/* Doctor Identity + Theme + Logout */}
            <div className="hidden md:flex items-center space-x-3">
              {/* Theme Toggle */}
              <button
                onClick={toggleTheme}
                className="p-2 rounded-xl bg-slate-800 hover:bg-slate-700 text-amber-300 border border-slate-700 transition-all hover:shadow-[0_0_12px_rgba(251,191,36,0.3)]"
                title={isDark ? 'Switch to Light Theme' : 'Switch to Dark Theme'}
              >
                {isDark ? <Sun className="w-4 h-4 text-amber-400" /> : <Moon className="w-4 h-4 text-slate-400" />}
              </button>

              <div className="flex items-center space-x-2.5 bg-slate-800 px-3.5 py-2 rounded-xl border border-slate-700">
                <div className="w-8 h-8 rounded-lg bg-gradient-to-tr from-emerald-500 to-teal-400 flex items-center justify-center text-white font-black text-sm shadow-xs">
                  {(user?.first_name?.[0] || 'D')}
                </div>
                <div>
                  <p className="text-xs font-bold text-white leading-tight">{user?.first_name} {user?.last_name}</p>
                  <p className="text-[10px] text-emerald-400 font-semibold">PMDC-Verified Clinician</p>
                </div>
              </div>

              <button
                onClick={logout}
                className="flex items-center space-x-1.5 px-3 py-2 rounded-xl bg-slate-800 hover:bg-rose-900/30 border border-slate-700 hover:border-rose-700/40 text-slate-400 hover:text-rose-400 text-xs font-semibold transition-all"
              >
                <LogOut className="w-4 h-4" />
                <span>Sign Out</span>
              </button>
            </div>

            {/* Mobile burger */}
            <div className="md:hidden flex items-center space-x-2">
              <button
                onClick={toggleTheme}
                className="p-2 rounded-lg bg-slate-800 text-amber-400 border border-slate-700"
              >
                {isDark ? <Sun className="w-4 h-4" /> : <Moon className="w-4 h-4" />}
              </button>
              <button
                onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
                className="p-2 rounded-lg text-slate-300 hover:bg-slate-800"
              >
                {isMobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
              </button>
            </div>
          </div>
        </div>

        {/* Mobile Doctor Menu */}
        {isMobileMenuOpen && (
          <div className="md:hidden border-t border-slate-700 bg-slate-900 px-4 py-3 space-y-2">
            <button onClick={() => { setCurrentTab('doctor-portal'); setIsMobileMenuOpen(false); }}
              className="w-full text-left px-3 py-2 rounded-lg text-sm font-semibold text-slate-300 hover:bg-slate-800 flex items-center space-x-2">
              <ClipboardList className="w-4 h-4 text-emerald-400" /><span>Review Queue</span>
            </button>
            <button onClick={() => { setCurrentTab('doctors'); setIsMobileMenuOpen(false); }}
              className="w-full text-left px-3 py-2 rounded-lg text-sm font-semibold text-slate-300 hover:bg-slate-800 flex items-center space-x-2">
              <Users className="w-4 h-4 text-emerald-400" /><span>Specialist Directory</span>
            </button>
            {onOpenCalendar && (
              <button onClick={() => { onOpenCalendar(); setIsMobileMenuOpen(false); }}
                className="w-full text-left px-3 py-2 rounded-lg text-sm font-semibold text-indigo-300 hover:bg-slate-800 flex items-center space-x-2">
                <Calendar className="w-4 h-4 text-indigo-400" /><span>Scan Timeline Calendar</span>
              </button>
            )}
            <div className="pt-2 border-t border-slate-700">
              <button onClick={() => { logout(); setIsMobileMenuOpen(false); }}
                className="w-full bg-rose-900/30 text-rose-400 py-2 rounded-xl text-sm font-semibold flex items-center justify-center space-x-2">
                <LogOut className="w-4 h-4" /><span>Sign Out</span>
              </button>
            </div>
          </div>
        )}
      </header>
    );
  }

  // ── PATIENT / DEFAULT HEADER ─────────────────────────────────────────────
  return (
    <header className="sticky top-0 z-40 bg-white/95 dark:bg-slate-900/95 backdrop-blur-md border-b border-slate-200 dark:border-slate-800 shadow-sm transition-colors duration-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          
          {/* Logo & Platform Brand */}
          <div 
            className="flex items-center space-x-3 cursor-pointer group"
            onClick={() => setCurrentTab('landing')}
          >
            <div className="w-10 h-10 rounded-xl bg-gradient-to-tr from-sky-600 to-teal-500 flex items-center justify-center text-white shadow-lg shadow-sky-500/25 group-hover:scale-105 transition-transform">
              <Activity className="w-6 h-6" />
            </div>
            <div>
              <div className="flex items-center space-x-1.5">
                <span className="text-xl font-black tracking-tight text-slate-900 dark:text-white font-sans">
                  Dermalytics
                </span>
                <span className="text-[10px] uppercase font-bold tracking-widest px-1.5 py-0.5 rounded-full bg-sky-100 dark:bg-sky-950 text-sky-700 dark:text-sky-300 border border-sky-200 dark:border-sky-800 shadow-xs">
                  AI-XAI
                </span>
              </div>
              <p className={`text-[11px] font-medium text-slate-500 dark:text-slate-400 hidden xl:block ${language === 'ur' ? 'font-urdu' : ''}`}>
                {t('nav.brandSubtitle')}
              </p>
            </div>
          </div>

          {/* Desktop Navigation Tabs (Streamlined, Spaced, No Wrapping) */}
          <nav className="hidden lg:flex items-center space-x-1 bg-slate-100/90 dark:bg-slate-800/90 p-1 rounded-2xl border border-slate-200/90 dark:border-slate-700 shadow-inner">
            <button
              onClick={() => setCurrentTab('dashboard')}
              className={`px-3 py-1.5 rounded-xl text-xs font-bold transition-all flex items-center space-x-1.5 whitespace-nowrap ${
                currentTab === 'dashboard'
                  ? 'bg-gradient-to-r from-sky-600 to-teal-600 text-white shadow-sm shadow-sky-600/30 font-extrabold'
                  : 'text-slate-600 dark:text-slate-300 hover:text-slate-900 dark:hover:text-white hover:bg-white/70 dark:hover:bg-slate-700/60'
              } ${language === 'ur' ? 'font-urdu' : ''}`}
            >
              <LayoutDashboard className="w-3.5 h-3.5" />
              <span>{t('nav.dashboard')}</span>
            </button>

            <button
              onClick={() => setCurrentTab('skin-analysis')}
              className={`px-3 py-1.5 rounded-xl text-xs font-bold transition-all flex items-center space-x-1.5 whitespace-nowrap ${
                currentTab === 'skin-analysis'
                  ? 'bg-gradient-to-r from-sky-600 to-teal-600 text-white shadow-sm shadow-sky-600/30 font-extrabold'
                  : 'text-slate-600 dark:text-slate-300 hover:text-slate-900 dark:hover:text-white hover:bg-white/70 dark:hover:bg-slate-700/60'
              } ${language === 'ur' ? 'font-urdu' : ''}`}
            >
              <Stethoscope className="w-3.5 h-3.5 text-sky-500 dark:text-sky-400" />
              <span>{t('nav.skinAnalysis')}</span>
            </button>

            <button
              onClick={() => setCurrentTab('hair-analysis')}
              className={`px-3 py-1.5 rounded-xl text-xs font-bold transition-all flex items-center space-x-1.5 whitespace-nowrap ${
                currentTab === 'hair-analysis'
                  ? 'bg-gradient-to-r from-teal-500 to-emerald-600 text-white shadow-sm shadow-teal-600/30 font-extrabold'
                  : 'text-slate-600 dark:text-slate-300 hover:text-slate-900 dark:hover:text-white hover:bg-white/70 dark:hover:bg-slate-700/60'
              } ${language === 'ur' ? 'font-urdu' : ''}`}
            >
              <Sparkles className="w-3.5 h-3.5 text-teal-500 dark:text-teal-400" />
              <span>{t('nav.hairAnalysis')}</span>
            </button>

            <button
              onClick={() => setCurrentTab('history')}
              className={`px-3 py-1.5 rounded-xl text-xs font-bold transition-all flex items-center space-x-1.5 whitespace-nowrap ${
                currentTab === 'history'
                  ? 'bg-gradient-to-r from-sky-600 to-teal-600 text-white shadow-sm shadow-sky-600/30 font-extrabold'
                  : 'text-slate-600 dark:text-slate-300 hover:text-slate-900 dark:hover:text-white hover:bg-white/70 dark:hover:bg-slate-700/60'
              } ${language === 'ur' ? 'font-urdu' : ''}`}
            >
              <Clock className="w-3.5 h-3.5" />
              <span>{t('nav.history')}</span>
            </button>

            {/* Calendar Pill */}
            {onOpenCalendar && (
              <button
                onClick={onOpenCalendar}
                className="px-3 py-1.5 rounded-xl text-xs font-bold transition-all flex items-center space-x-1.5 whitespace-nowrap text-indigo-700 dark:text-indigo-300 bg-indigo-50 dark:bg-indigo-950/60 hover:bg-indigo-100 dark:hover:bg-indigo-900/60 border border-indigo-200/80 dark:border-indigo-800/60"
                title="Open Scan Timeline Calendar"
              >
                <Calendar className="w-3.5 h-3.5 text-indigo-600 dark:text-indigo-400" />
                <span>{t('nav.calendar', 'Calendar')}</span>
              </button>
            )}

            <button
              onClick={() => setCurrentTab('progress')}
              className={`px-3 py-1.5 rounded-xl text-xs font-bold transition-all flex items-center space-x-1.5 whitespace-nowrap ${
                currentTab === 'progress'
                  ? 'bg-gradient-to-r from-emerald-500 to-teal-600 text-white shadow-sm shadow-emerald-600/30 font-extrabold'
                  : 'text-slate-600 dark:text-slate-300 hover:text-slate-900 dark:hover:text-white hover:bg-white/70 dark:hover:bg-slate-700/60'
              } ${language === 'ur' ? 'font-urdu' : ''}`}
            >
              <TrendingUp className="w-3.5 h-3.5 text-emerald-500 dark:text-emerald-400" />
              <span>{t('nav.progress')}</span>
            </button>

            <button
              onClick={() => setCurrentTab('doctors')}
              className={`px-3 py-1.5 rounded-xl text-xs font-bold transition-all flex items-center space-x-1.5 whitespace-nowrap ${
                currentTab === 'doctors'
                  ? 'bg-gradient-to-r from-sky-600 to-teal-600 text-white shadow-sm shadow-sky-600/30 font-extrabold'
                  : 'text-slate-600 dark:text-slate-300 hover:text-slate-900 dark:hover:text-white hover:bg-white/70 dark:hover:bg-slate-700/60'
              } ${language === 'ur' ? 'font-urdu' : ''}`}
            >
              <MapPin className="w-3.5 h-3.5 text-sky-500 dark:text-sky-400" />
              <span>{t('nav.doctors', 'Specialists')}</span>
            </button>

            {/* Clinician Portal trigger only for doctor users */}
            {(user?.is_doctor || user?.role === 'doctor') && (
              <button
                onClick={() => setCurrentTab('doctor-portal')}
                className={`px-3 py-1.5 rounded-xl text-xs font-bold transition-all flex items-center space-x-1.5 whitespace-nowrap ${
                  currentTab === 'doctor-portal'
                    ? 'bg-gradient-to-r from-emerald-600 to-teal-600 text-white shadow-sm shadow-emerald-600/30 font-extrabold'
                    : 'text-emerald-700 dark:text-emerald-300 hover:bg-emerald-50 dark:hover:bg-emerald-950/40 border border-emerald-200/80 dark:border-emerald-800/60'
                } ${language === 'ur' ? 'font-urdu' : ''}`}
              >
                <Stethoscope className="w-3.5 h-3.5 text-emerald-600" />
                <span>Doctor Portal</span>
              </button>
            )}

            {user?.is_admin && (
              <button
                onClick={() => setCurrentTab('admin')}
                className={`px-3 py-1.5 rounded-xl text-xs font-bold transition-all flex items-center space-x-1.5 whitespace-nowrap ${
                  currentTab === 'admin'
                    ? 'bg-gradient-to-r from-indigo-600 to-purple-600 text-white shadow-sm shadow-indigo-600/30 font-extrabold'
                    : 'text-slate-600 dark:text-slate-300 hover:text-slate-900 dark:hover:text-white hover:bg-white/70 dark:hover:bg-slate-700/60'
                } ${language === 'ur' ? 'font-urdu' : ''}`}
              >
                <ShieldCheck className="w-3.5 h-3.5 text-indigo-500" />
                <span>{t('nav.admin')}</span>
              </button>
            )}
          </nav>

          {/* Right Action Area */}
          <div className="hidden md:flex items-center space-x-2.5">
            
            {/* Dark Theme Switcher Button */}
            <button
              onClick={toggleTheme}
              className="p-2 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 hover:bg-slate-100 dark:hover:bg-slate-700 text-slate-700 dark:text-amber-300 transition-all shadow-xs hover:shadow-[0_0_12px_rgba(251,191,36,0.35)]"
              title={isDark ? 'Switch to Light Theme' : 'Switch to Dark Theme'}
            >
              {isDark ? <Sun className="w-4 h-4 text-amber-400" /> : <Moon className="w-4 h-4 text-slate-600" />}
            </button>

            {/* Bilingual Switcher Toggle Pill */}
            <button
              onClick={toggleLanguage}
              className="flex items-center space-x-1.5 px-3 py-1.5 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 hover:bg-slate-100 dark:hover:bg-slate-700 text-xs font-bold text-slate-700 dark:text-slate-200 transition-all shadow-xs group"
              title={language === 'en' ? 'اردو میں تبدیل کریں (Switch to Urdu)' : 'Switch to English'}
            >
              <Languages className="w-4 h-4 text-sky-600 dark:text-sky-400 group-hover:rotate-12 transition-transform" />
              <span className={language === 'en' ? 'text-sky-700 dark:text-sky-300 font-extrabold' : 'text-slate-400 font-normal'}>EN</span>
              <span className="text-slate-300 dark:text-slate-600">/</span>
              <span className={`text-sm ${language === 'ur' ? 'text-sky-700 dark:text-sky-300 font-black font-urdu' : 'text-slate-400 font-normal font-urdu'}`}>اردو</span>
            </button>

            {isAuthenticated ? (
              <div className="flex items-center space-x-2">
                <button
                  onClick={() => setCurrentTab('profile')}
                  className={`flex items-center space-x-2 px-3 py-1.5 rounded-xl border text-xs font-medium transition-all ${
                    currentTab === 'profile'
                      ? 'bg-sky-50 dark:bg-sky-950 border-sky-300 dark:border-sky-800 text-sky-800 dark:text-sky-200 shadow-[0_0_10px_rgba(14,165,233,0.25)]'
                      : 'bg-white dark:bg-slate-800 border-slate-200 dark:border-slate-700 text-slate-700 dark:text-slate-200 hover:bg-slate-50 dark:hover:bg-slate-700'
                  }`}
                >
                  <div className="w-6 h-6 rounded-full bg-sky-100 dark:bg-sky-900 text-sky-700 dark:text-sky-300 flex items-center justify-center font-bold text-[10px]">
                    {user?.first_name ? user.first_name[0] : 'U'}
                  </div>
                  <span>{user?.first_name || user?.username}</span>
                  {user?.is_admin && (
                    <span className="text-[10px] bg-indigo-100 dark:bg-indigo-950 text-indigo-700 dark:text-indigo-300 px-1.5 py-0.5 rounded font-bold">
                      Admin
                    </span>
                  )}
                  {(user?.is_doctor || user?.role === 'doctor') && (
                    <span className="text-[10px] bg-emerald-100 dark:bg-emerald-950 text-emerald-800 dark:text-emerald-300 px-1.5 py-0.5 rounded font-bold">
                      Doctor
                    </span>
                  )}
                </button>

                <button
                  onClick={logout}
                  title={t('auth.signOut')}
                  className="p-2 text-slate-400 hover:text-rose-600 hover:bg-rose-50 dark:hover:bg-rose-950/40 rounded-xl transition-all"
                >
                  <LogOut className="w-4 h-4" />
                </button>
              </div>
            ) : (
              <div className="flex items-center space-x-1.5">
                <button
                  onClick={() => loginDemo('patient')}
                  className={`text-xs font-medium text-slate-600 dark:text-slate-300 hover:text-slate-900 dark:hover:text-white px-2 py-1.5 rounded-lg hover:bg-slate-100 dark:hover:bg-slate-800 transition-all ${language === 'ur' ? 'font-urdu' : ''}`}
                >
                  {t('auth.demoPatient')}
                </button>
                <button
                  onClick={() => loginDemo('doctor')}
                  className={`text-xs font-bold text-emerald-700 dark:text-emerald-300 hover:text-emerald-800 px-2.5 py-1.5 rounded-lg hover:bg-emerald-50 dark:hover:bg-emerald-950/40 border border-emerald-300 dark:border-emerald-800 bg-emerald-50/50 dark:bg-emerald-950/20 transition-all flex items-center space-x-1 ${language === 'ur' ? 'font-urdu' : ''}`}
                >
                  <Stethoscope className="w-3.5 h-3.5" />
                  <span>{t('auth.demoDoctor', 'Demo Doctor')}</span>
                </button>
                <button
                  onClick={onOpenAuth}
                  className={`text-xs font-bold bg-gradient-to-r from-sky-600 to-teal-600 hover:from-sky-700 hover:to-teal-700 text-white px-3.5 py-1.5 rounded-xl shadow-md shadow-sky-600/30 hover:shadow-[0_0_15px_rgba(14,165,233,0.4)] transition-all ${language === 'ur' ? 'font-urdu' : ''}`}
                >
                  {t('auth.signIn')}
                </button>
              </div>
            )}
          </div>

          {/* Mobile menu triggers */}
          <div className="flex md:hidden items-center space-x-2">
            <button
              onClick={toggleTheme}
              className="p-1.5 rounded-lg bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-amber-300"
              title="Toggle theme"
            >
              {isDark ? <Sun className="w-4 h-4" /> : <Moon className="w-4 h-4" />}
            </button>
            <button
              onClick={toggleLanguage}
              className="p-1.5 text-xs font-bold rounded-lg bg-slate-100 dark:bg-slate-800 text-sky-700 dark:text-sky-300 flex items-center space-x-1"
            >
              <span>{language === 'en' ? 'EN' : 'اردو'}</span>
            </button>
            <button
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              className="p-2 rounded-lg text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800"
            >
              {isMobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>

        </div>
      </div>

      {/* Mobile Drawer Menu */}
      {isMobileMenuOpen && (
        <div className="md:hidden border-t border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 px-4 pt-3 pb-5 space-y-2">
          <button
            onClick={() => { setCurrentTab('dashboard'); setIsMobileMenuOpen(false); }}
            className={`w-full text-left px-3 py-2 rounded-lg text-sm font-semibold text-slate-700 dark:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-800 flex items-center space-x-2 ${language === 'ur' ? 'font-urdu' : ''}`}
          >
            <LayoutDashboard className="w-4 h-4 text-sky-600" />
            <span>{t('nav.dashboard')}</span>
          </button>
          <button
            onClick={() => { setCurrentTab('skin-analysis'); setIsMobileMenuOpen(false); }}
            className={`w-full text-left px-3 py-2 rounded-lg text-sm font-semibold text-slate-700 dark:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-800 flex items-center space-x-2 ${language === 'ur' ? 'font-urdu' : ''}`}
          >
            <Stethoscope className="w-4 h-4 text-sky-600" />
            <span>{t('nav.skinAnalysis')}</span>
          </button>
          <button
            onClick={() => { setCurrentTab('hair-analysis'); setIsMobileMenuOpen(false); }}
            className={`w-full text-left px-3 py-2 rounded-lg text-sm font-semibold text-slate-700 dark:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-800 flex items-center space-x-2 ${language === 'ur' ? 'font-urdu' : ''}`}
          >
            <Sparkles className="w-4 h-4 text-teal-600" />
            <span>{t('nav.hairAnalysis')}</span>
          </button>
          <button
            onClick={() => { setCurrentTab('history'); setIsMobileMenuOpen(false); }}
            className={`w-full text-left px-3 py-2 rounded-lg text-sm font-semibold text-slate-700 dark:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-800 flex items-center space-x-2 ${language === 'ur' ? 'font-urdu' : ''}`}
          >
            <Clock className="w-4 h-4 text-slate-600" />
            <span>{t('nav.history')}</span>
          </button>
          {onOpenCalendar && (
            <button
              onClick={() => { onOpenCalendar(); setIsMobileMenuOpen(false); }}
              className={`w-full text-left px-3 py-2 rounded-lg text-sm font-bold text-indigo-600 dark:text-indigo-400 bg-indigo-50/70 dark:bg-indigo-950/40 hover:bg-indigo-100 dark:hover:bg-indigo-900/40 flex items-center space-x-2 ${language === 'ur' ? 'font-urdu' : ''}`}
            >
              <Calendar className="w-4 h-4 text-indigo-600 dark:text-indigo-400" />
              <span>{language === 'ur' ? 'اسکین ٹائم لائن کیلنڈر' : 'Scan Timeline Calendar'}</span>
            </button>
          )}
          <button
            onClick={() => { setCurrentTab('progress'); setIsMobileMenuOpen(false); }}
            className={`w-full text-left px-3 py-2 rounded-lg text-sm font-semibold text-slate-700 dark:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-800 flex items-center space-x-2 ${language === 'ur' ? 'font-urdu' : ''}`}
          >
            <TrendingUp className="w-4 h-4 text-emerald-600" />
            <span>{t('nav.progress')}</span>
          </button>
          <button
            onClick={() => { setCurrentTab('doctors'); setIsMobileMenuOpen(false); }}
            className={`w-full text-left px-3 py-2 rounded-lg text-sm font-semibold text-slate-700 dark:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-800 flex items-center space-x-2 ${language === 'ur' ? 'font-urdu' : ''}`}
          >
            <MapPin className="w-4 h-4 text-sky-600" />
            <span>{t('nav.doctors', 'Find Specialists')}</span>
          </button>
          {(user?.is_doctor || user?.role === 'doctor') && (
            <button
              onClick={() => { setCurrentTab('doctor-portal'); setIsMobileMenuOpen(false); }}
              className={`w-full text-left px-3 py-2 rounded-lg text-sm font-semibold text-emerald-700 bg-emerald-50 hover:bg-emerald-100 flex items-center space-x-2 ${language === 'ur' ? 'font-urdu' : ''}`}
            >
              <Stethoscope className="w-4 h-4" />
              <span>{t('nav.doctorPortal', 'Doctor Portal')}</span>
            </button>
          )}
          <button
            onClick={() => { setCurrentTab('profile'); setIsMobileMenuOpen(false); }}
            className={`w-full text-left px-3 py-2 rounded-lg text-sm font-semibold text-slate-700 dark:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-800 flex items-center space-x-2 ${language === 'ur' ? 'font-urdu' : ''}`}
          >
            <UserIcon className="w-4 h-4 text-slate-600" />
            <span>{t('nav.profile')}</span>
          </button>
          {user?.is_admin && (
            <button
              onClick={() => { setCurrentTab('admin'); setIsMobileMenuOpen(false); }}
              className={`w-full text-left px-3 py-2 rounded-lg text-sm font-semibold text-indigo-700 hover:bg-indigo-50 flex items-center space-x-2 ${language === 'ur' ? 'font-urdu' : ''}`}
            >
              <ShieldCheck className="w-4 h-4 text-indigo-600" />
              <span>{t('nav.admin')}</span>
            </button>
          )}
          <div className="pt-3 border-t border-slate-100 dark:border-slate-800 flex flex-col space-y-2">
            {!isAuthenticated ? (
              <button
                onClick={() => { onOpenAuth(); setIsMobileMenuOpen(false); }}
                className="w-full bg-gradient-to-r from-sky-600 to-teal-600 text-white py-2 rounded-xl text-sm font-bold shadow-sm"
              >
                {t('auth.signIn')}
              </button>
            ) : (
              <button
                onClick={() => { logout(); setIsMobileMenuOpen(false); }}
                className="w-full bg-rose-50 dark:bg-rose-950/40 text-rose-700 dark:text-rose-300 py-2 rounded-xl text-sm font-semibold"
              >
                {t('auth.signOut')}
              </button>
            )}
          </div>
        </div>
      )}
    </header>
  );
};
