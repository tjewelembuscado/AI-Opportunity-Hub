export type Complexity = 'Low' | 'Medium' | 'High';
export type Recommendation = 'Pursue' | 'Pilot' | 'Refine' | 'Park';

export interface Scores {
  reach: number; // 1-10
  impact: number; // 1-10
  feasibility: number; // 1-10
}

export interface UseCase {
  id: string;
  title: string;
  description: string;
  department: string;
  painPoint: string;
  benefit: string;
  kpis: string[];
  complexity: Complexity;
  submittedBy: string;
  createdAt: any;
  updatedAt: any;
  scores?: Scores;
  recommendation?: Recommendation;
  isSeed?: boolean;
}

export type DepartmentId = 'HR' | 'IT' | 'Marketing' | 'Sales' | 'Finance' | 'Operations' | 'Customer Support';
