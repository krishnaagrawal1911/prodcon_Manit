export type Track = "pm" | "consulting";
export type Difficulty = "Beginner" | "Intermediate" | "Expert";

export interface DriveResource {
  id: string;
  name: string;
  mime: string;
  url: string;
  folderId: string;
  folderKey:
    | "ace-case-competitions"
    | "consulting-casebooks"
    | "guesstimates"
    | "industry-finance"
    | "pm-resources";
  folderName: string;
  fileType: "PDF" | "PPTX" | "MP4" | "DOC";
  tags: string[];
}

export interface RoadmapModule {
  id: string;
  title: string;
  duration: string;
  summary: string;
  topics: string[];
  deliverable: string;
  driveResourceIds: string[];
}

export interface RoadmapTier {
  level: Difficulty;
  tagline: string;
  bullets: string[];
  modules: RoadmapModule[];
}

export interface CaseStudy {
  id: string;
  slug: string;
  track: Track;
  level: Difficulty;
  badge: string;
  industry: string;
  title: string;
  subtitle: string;
  readTime: string;
  month: string;
  featured?: boolean;
  company: string;
  problemStatement: string;
  contextMetrics: { label: string; value: string }[];
  frameworkUsed: string;
  walkthroughSteps: {
    stepTitle: string;
    detail: string;
  }[];
  keyTakeaways: string[];
  driveResourceIds: string[];
}

export interface ClubEvent {
  id: string;
  track: Track | "general";
  day: string;
  month: string;
  category: string;
  title: string;
  details: string;
  venue: string;
  time: string;
}

export interface CheatSheetTerm {
  term: string;
  shortDef: string;
  example: string;
  category: string;
}

export interface QuizQuestion {
  id: string;
  question: string;
  options: string[];
  correctIndex: number;
  explanation: string;
}

export interface CompanyGroup {
  label: string;
  track: Track;
  companies: { name: string; focus: string }[];
}
