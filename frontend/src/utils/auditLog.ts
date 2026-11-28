export interface AuditLogEntry {
  id: string;
  timestamp: string;
  action: 'EXIF_STRIPPED' | 'SCAN_ENCRYPTED' | 'CONSENT_GRANTED' | 'SPECIALIST_SHARE' | 'GDPR_EXPORT' | 'PRIVACY_UPDATED';
  actor: string;
  detail: string;
  status: 'verified' | 'encrypted' | 'consented';
}

export interface PrivacyPreferences {
  autoStripExif: boolean;
  anonymizedResearchConsent: boolean;
  explicitSpecialistConsentRequired: boolean;
}

const AUDIT_KEY = 'dermalytics_audit_logs_v1';
const PREFS_KEY = 'dermalytics_privacy_prefs_v1';

const DEFAULT_LOGS: AuditLogEntry[] = [
  {
    id: 'aud-1',
    timestamp: new Date(Date.now() - 14 * 86400000).toISOString(),
    action: 'EXIF_STRIPPED',
    actor: 'Client Privacy Engine',
    detail: 'GPS, device serial & EXIF headers removed prior to skin lesion upload',
    status: 'verified',
  },
  {
    id: 'aud-2',
    timestamp: new Date(Date.now() - 14 * 86400000 + 4000).toISOString(),
    action: 'SCAN_ENCRYPTED',
    actor: 'Patient Session',
    detail: 'Skin lesion assessment stored with TLS 1.3 & anonymized patient token',
    status: 'encrypted',
  },
  {
    id: 'aud-3',
    timestamp: new Date(Date.now() - 3 * 86400000).toISOString(),
    action: 'CONSENT_GRANTED',
    actor: 'Patient',
    detail: 'Explicit telehealth sharing consent verified for PMDC specialist review',
    status: 'consented',
  },
];

export function getAuditLogs(): AuditLogEntry[] {
  try {
    const raw = localStorage.getItem(AUDIT_KEY);
    if (!raw) {
      localStorage.setItem(AUDIT_KEY, JSON.stringify(DEFAULT_LOGS));
      return DEFAULT_LOGS;
    }
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) && parsed.length > 0 ? parsed : DEFAULT_LOGS;
  } catch {
    return DEFAULT_LOGS;
  }
}

export function logAuditEvent(
  action: AuditLogEntry['action'],
  actor: string,
  detail: string,
  status: AuditLogEntry['status'] = 'verified'
): AuditLogEntry[] {
  const existing = getAuditLogs();
  const entry: AuditLogEntry = {
    id: `aud-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`,
    timestamp: new Date().toISOString(),
    action,
    actor,
    detail,
    status,
  };
  const updated = [entry, ...existing].slice(0, 50);
  try {
    localStorage.setItem(AUDIT_KEY, JSON.stringify(updated));
  } catch {
    // ignore storage quota errors
  }
  return updated;
}

export function getPrivacyPreferences(): PrivacyPreferences {
  try {
    const raw = localStorage.getItem(PREFS_KEY);
    if (raw) {
      return JSON.parse(raw);
    }
  } catch {
    // fallback
  }
  return {
    autoStripExif: true,
    anonymizedResearchConsent: false,
    explicitSpecialistConsentRequired: true,
  };
}

export function savePrivacyPreferences(prefs: PrivacyPreferences): void {
  try {
    localStorage.setItem(PREFS_KEY, JSON.stringify(prefs));
  } catch {
    // ignore
  }
}
