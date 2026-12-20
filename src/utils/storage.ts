import { ApplicationRecord, VerificationRecord } from '../types';
import { SEED_VERIFICATION_RECORDS } from '../data/content';

const APPS_KEY = 'znexa-applications-v1';
const SESSION_KEY = 'znexa-session-email';

export function getStoredApplications(): ApplicationRecord[] {
  try {
    const raw = localStorage.getItem(APPS_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

export function saveApplication(app: ApplicationRecord): void {
  const existing = getStoredApplications().filter(
    (a) => a.email.toLowerCase() !== app.email.toLowerCase()
  );
  existing.unshift(app);
  try {
    localStorage.setItem(APPS_KEY, JSON.stringify(existing));
  } catch {
    // ignore storage errors
  }
}

export function findApplicationByEmail(email: string): ApplicationRecord | undefined {
  const normalized = email.trim().toLowerCase();
  if (!normalized) return undefined;
  return getStoredApplications().find((a) => a.email.toLowerCase() === normalized);
}

export function setSessionEmail(email: string | null): void {
  try {
    if (email) {
      localStorage.setItem(SESSION_KEY, email.trim().toLowerCase());
    } else {
      localStorage.removeItem(SESSION_KEY);
    }
  } catch {
    // ignore
  }
}

export function getSessionEmail(): string | null {
  try {
    return localStorage.getItem(SESSION_KEY);
  } catch {
    return null;
  }
}

export function verifyCredentialId(rawInput: string): VerificationRecord | null {
  const trimmed = rawInput.trim();
  if (!trimmed) return null;

  // Allow pasting a verification URL containing ?id=...
  let query = trimmed;
  if (trimmed.includes('id=')) {
    const match = trimmed.match(/id=([^&]+)/i);
    if (match?.[1]) query = decodeURIComponent(match[1]);
  }
  const normalized = query.toUpperCase();

  const seedHit = SEED_VERIFICATION_RECORDS.find((r) => r.id.toUpperCase() === normalized);
  if (seedHit) return seedHit;

  const apps = getStoredApplications();
  for (const app of apps) {
    const approvedCount = app.milestones.filter((m) => m.status === 'approved').length;
    if (app.offerId.toUpperCase() === normalized) {
      return {
        id: app.offerId,
        type: 'offer',
        name: app.fullName,
        track: app.trackName,
        college: app.college,
        issueDate: new Date(app.submittedAt).toLocaleDateString('en-US', {
          month: 'long',
          day: 'numeric',
          year: 'numeric',
        }),
        duration: '4 Weeks · Remote',
        milestonesApproved: `${approvedCount} / 4 Milestones Approved`,
        status: app.status === 'Completed' ? 'Completed with Honors' : 'Active',
        stipendEligible: approvedCount === 4,
        lorIncluded: approvedCount >= 3,
      };
    }
    if (app.certificateId.toUpperCase() === normalized && approvedCount >= 3) {
      return {
        id: app.certificateId,
        type: 'certificate',
        name: app.fullName,
        track: app.trackName,
        college: app.college,
        issueDate: new Date(app.submittedAt).toLocaleDateString('en-US', {
          month: 'long',
          day: 'numeric',
          year: 'numeric',
        }),
        duration: '4 Weeks · Remote',
        milestonesApproved: `${approvedCount} / 4 Milestones Approved`,
        status: approvedCount === 4 ? 'Completed with Honors' : 'Verified',
        stipendEligible: approvedCount === 4,
        lorIncluded: approvedCount >= 3,
      };
    }
  }
  return null;
}

export function generateId(prefix: string, code: string): string {
  const chars = 'ABCDEFGHJKLMNPQRSTUVWXYZ23456789';
  let suffix = '';
  for (let i = 0; i < 4; i++) {
    suffix += chars[Math.floor(Math.random() * chars.length)];
  }
  return `${prefix}-${code}-${suffix}`;
}
