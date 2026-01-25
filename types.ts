
export type Tier = 'free' | 'paid';

export interface UserProfile {
  username: string;
  name: string;
  pfp: string;
  handle: string;
  wallet?: string;
  isPro?: boolean;
}

export interface Question {
  id: string;
  text: string;
  options: { text: string; value: string }[];
  dimension?: string;
  type?: string;
  scale?: string;
  direction?: '+' | '-';
}

export interface Assessment {
  id: string;
  name: string;
  fullName: string;
  icon: string;
  color: string;
  description: string;
  questions: Question[];
  likertScale?: boolean;
}

export interface AssessmentResult {
  mbti?: string;
  bigfive?: Record<string, number>;
  disc?: Record<string, number>;
  cliftonstrengths?: Record<string, number>;
  hogan?: Record<string, number>;
  strengths?: string[];
}

export interface Dimension {
  label: string;
  value: number; // 0-100 scale
  implication: string;
}

export interface CategoryAnalysis {
  category: string;
  result: string;
  summary: string;
  dimensions: Dimension[];
}

export interface AIReport {
  id?: string;
  title: string;
  summary: string;
  cryptoPersona: string;
  strengths: string[];
  risks: string[];
  recommendations: string[];
  tradingStyle: string;
  analysis: CategoryAnalysis[];
  hdsDerailers?: {
    name: string;
    score: number;
    description: string;
  }[];
  createdAt?: string;
}
