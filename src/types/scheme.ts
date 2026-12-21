export type Language = 'en' | 'kn';

export type AppView =
  | 'checker'
  | 'guides'
  | 'report'
  | 'about'
  | 'contact'
  | 'disclaimer'
  | 'privacy'
  | 'terms';

export type EducationLevel = 'pre_matric' | 'puc' | 'diploma' | 'ug' | 'pg';

export type SocialCategory = 'sc' | 'st' | 'obc' | 'minority' | 'general';

export type IncomeBracket = 'below_1' | '1_to_2.5' | '2.5_to_5' | '5_to_8' | 'above_8';

export type Gender = 'male' | 'female' | 'other';

export type ResidentialStatus = 'day_scholar' | 'hosteller';

export type Domicile = 'karnataka' | 'other';

export type MarksBand = 'any' | 'below_60' | '60_to_79' | '80_plus';

export type ParentOccupation = 'general' | 'construction_worker' | 'labour_welfare';

export type PortalType =
  | 'Karnataka SSP'
  | 'National Portal (NSP)'
  | 'Seva Sindhu / Welfare';

export type ApplicationStatus =
  | 'saved'
  | 'otr_done'
  | 'applied'
  | 'attested'
  | 'disbursed';

export type SortOrder = 'benefit' | 'deadline' | 'saved';

export interface UserProfile {
  educationLevel: EducationLevel;
  category: SocialCategory;
  incomeBracket: IncomeBracket;
  gender: Gender;
  residentialStatus: ResidentialStatus;
  domicile: Domicile;
  previousMarksBand: MarksBand;
  hasDisabilityPwD: boolean;
  parentOccupation: ParentOccupation;
}

export interface LocalizedText {
  en: string;
  kn: string;
}

export interface RequiredDocument {
  id: string;
  label: LocalizedText;
}

export interface EligibilityRules {
  educationLevels: EducationLevel[];
  categories: SocialCategory[];
  maxIncomeLakhs: number | null; // null means no income ceiling
  genders: Gender[];
  residentialStatus: ResidentialStatus[];
  domicileRequired: 'karnataka' | 'all';
  minMarksPercent?: number; // e.g., 60 or 80
  requiresPwD?: boolean;
  requiresOccupation?: Exclude<ParentOccupation, 'general'>;
}

export interface Scheme {
  id: string;
  title: LocalizedText;
  shortDescription: LocalizedText;
  department: LocalizedText;
  portalType: PortalType;
  benefitAmount: LocalizedText;
  hostellerBenefitAmount?: LocalizedText;
  annualEstimateInr: number;
  hostellerAnnualEstimateInr?: number;
  deadline: LocalizedText;
  deadlineIso: string | null; // YYYY-MM-DD or null for rolling
  officialUrl: string;
  rules: EligibilityRules;
  additionalCondition?: LocalizedText;
  stackingNote?: LocalizedText;
  requiredDocuments: RequiredDocument[];
}

export interface MatchReason {
  key:
    | 'education'
    | 'category'
    | 'income'
    | 'gender'
    | 'residential'
    | 'domicile'
    | 'marks'
    | 'pwd'
    | 'occupation';
  label: LocalizedText;
}

export interface DeadlineUrgency {
  daysRemaining: number | null;
  isClosingSoon: boolean; // <= 30 days and >= 0
  isExpired: boolean;
}

export interface SchemeEvaluation {
  scheme: Scheme;
  isMatched: boolean;
  matchReasons: MatchReason[];
  mismatchReasons: MatchReason[];
  effectiveBenefitText: LocalizedText;
  effectiveAnnualEstimateInr: number;
  urgency: DeadlineUrgency;
}

export interface DemoPreset {
  id: string;
  label: LocalizedText;
  profile: UserProfile;
}

export interface SummaryStats {
  matchedCount: number;
  totalCount: number;
  maxAnnualSupportInr: number;
  closingSoonCount: number;
  portalCounts: Record<'All' | PortalType, number>;
}
