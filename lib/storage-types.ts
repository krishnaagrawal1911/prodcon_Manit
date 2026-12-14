export interface ClubApplication {
  id: string;
  name: string;
  email: string;
  scholarNo: string;
  branch: string;
  year: string;
  track: string;
  note: string;
  createdAt: string;
}

export interface EventRegistration {
  id: string;
  eventId: string;
  eventTitle: string;
  name: string;
  scholarNo: string;
  branch: string;
  year: string;
  email: string;
  createdAt: string;
}

export interface CaseSolutionSubmission {
  id: string;
  caseId: string;
  caseTitle: string;
  author: string;
  branch: string;
  year: string;
  approach: string;
  deckUrl?: string;
  createdAt: string;
}

export interface ProdConDatabase {
  clubApplications: ClubApplication[];
  eventRegistrations: EventRegistration[];
  caseSolutions: CaseSolutionSubmission[];
}

export const MANIT_BRANCHES = [
  "Computer Science & Engineering (CSE)",
  "Electronics & Communication (ECE)",
  "Electrical Engineering (EE)",
  "Mechanical Engineering (ME)",
  "Civil Engineering (CE)",
  "Chemical Engineering (CHE)",
  "Metallurgical & Materials (MME)",
  "Mathematics & Data Science (MDS)",
  "Architecture & Planning (B.Arch / B.Plan)",
  "MBA / M.Tech / Other",
];

export const MANIT_YEARS = [
  "1st Year",
  "2nd Year",
  "3rd Year",
  "4th Year",
  "5th Year (Dual / B.Arch)",
  "Postgraduate (MBA / M.Tech)",
];
