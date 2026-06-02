export interface SurveyAnswers {
  companyName: string;
  role: string;
  roleOther: string;
  retailSegment: string;
  segmentOther: string;
  offlinePoints: string;
  annualTurnover: string;
  salesModel: string;
  geography: string;
  geographyDetail: string;
  developmentPlans: string;
  selectedTasks: string[];
  tasksOther: Record<string, string>;
  presentationInterests: string[];
  interestsOther: string;
  externalDataInterests: string[];
  contactName: string;
  contactMethod: string;
  contactValue: string;
}

export interface MatrixRow {
  block: string;
  task: string;
  scenario: string;
  priority: string;
  solutionStatus: string;
  marketPractice: string;
}

export interface SolutionStatus {
  label: string;
  score: number;
}

export interface ProductScore {
  name: string;
  score: number;
  description: string;
  effect: string;
  action: string;
}

export interface ReadinessResult {
  totalScore: number;
  level: string;
  levelColor: string;
  dimensions: {
    clarity: number;
    solutions: number;
    scale: number;
    interests: number;
  };
  explanations: {
    clarity: string;
    solutions: string;
    scale: string;
    externalData: string;
  };
}

export interface CommercialResult {
  score: number;
  level: string;
}
