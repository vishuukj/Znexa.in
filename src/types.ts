export type TrackCategory =
  | 'web-design'
  | 'ai-data-python'
  | 'systems-core'
  | 'mobile-cloud';

export interface WeekSyllabus {
  week: number;
  title: string;
  level: string;
  hours: string;
  summary: string;
  learn: string[];
  submit: string[];
  reviewNotes: string;
  stretchGoal: string;
}

export interface InternshipTrack {
  id: string;
  slug: string;
  shortName: string;
  name: string;
  category: TrackCategory;
  categoryLabel: string;
  tags: string[];
  tagline: string;
  description: string;
  projectName: string;
  projectSummary: string;
  bestIf: string;
  fitBullets: string[];
  resumeBullets: string[];
  isAI?: boolean;
  popular?: boolean;
  openingsLabel: string;
  weeks: WeekSyllabus[];
}

export interface FaqItem {
  id: string;
  question: string;
  answer: string;
  category: 'Program' | 'Certificates' | 'Placement';
}

export interface WorkPost {
  id: string;
  initials: string;
  name: string;
  college: string;
  city: string;
  weekApproved: number;
  track: string;
  highlight: string;
  postUrl: string;
  accentBg: string;
}

export interface VerificationRecord {
  id: string;
  type: 'certificate' | 'offer';
  name: string;
  track: string;
  college: string;
  issueDate: string;
  duration: string;
  milestonesApproved: string;
  status: 'Verified' | 'Active' | 'Completed with Honors';
  stipendEligible: boolean;
  lorIncluded: boolean;
}

export interface ApplicationRecord {
  email: string;
  fullName: string;
  college: string;
  graduationYear: string;
  githubOrLinkedin: string;
  domainSlug: string;
  trackName: string;
  quizScore: number;
  quizTotal: number;
  submittedAt: string;
  offerId: string;
  certificateId: string;
  status: 'Under Review' | 'Shortlisted' | 'In Progress' | 'Completed';
  milestones: {
    week: number;
    title: string;
    status: 'approved' | 'submitted' | 'pending';
    repoUrl?: string;
    linkedinUrl?: string;
    feedback?: string;
  }[];
}
