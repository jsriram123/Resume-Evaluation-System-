export interface User {
  id: string;
  fullName: string;
  email: string;
  contactNumber: string;
  role: 'student' | 'admin';
  createdAt: Date;
}

export interface JobDescription {
  roleTitle: string;
  mustHaveSkills: string[];
  goodToHaveSkills: string[];
  qualifications: string[];
  rawText: string;
}

export interface ResumeAnalysis {
  id: string;
  userId: string;
  studentName: string;
  studentEmail: string;
  resumeFile: File | null;
  resumeText: string;
  jobDescription: JobDescription;
  relevanceScore: number;
  verdict: 'High' | 'Medium' | 'Low';
  missingSkills: string[];
  missingProjects: string[];
  missingCertifications: string[];
  improvementSuggestions: string[];
  feedbackMessage: string;
  createdAt: Date;
}

export interface AdminFilters {
  jobRole: string;
  minScore: number;
  maxScore: number;
  location: string;
  verdict: string;
}

export interface AuthContextType {
  user: User | null;
  login: (email: string, password: string) => Promise<boolean>;
  signup: (userData: Omit<User, 'id' | 'createdAt'> & { password: string }) => Promise<boolean>;
  logout: () => void;
  isLoading: boolean;
}