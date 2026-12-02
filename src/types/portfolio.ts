export type SkillCategoryName =
  | 'Programming'
  | 'AI/ML'
  | 'Data Science'
  | 'Tools'
  | 'Databases';

export type ProjectCategoryName =
  | 'Machine Learning'
  | 'Computer Vision'
  | 'NLP'
  | 'Generative AI'
  | 'Data Analytics';

export interface FirestoreAuditFields {
  published: boolean;
  authorUid: string;
  createdAt?: unknown;
  updatedAt?: unknown;
}

export interface PortfolioProfileData extends FirestoreAuditFields {
  id: string;
  fullName: string;
  primaryRole: string;
  animatedRoles: string[];
  headlineBio: string;
  location: string;
  availabilityLabel: string;
  emailAddress: string;
  githubUrl: string;
  linkedinUrl: string;
  resumeUrl: string;
  heroImageUrl: string;
  aboutHeading: string;
  aboutParagraphs: string[];
  interests: string[];
  seeded: boolean;
}

export interface SkillCategoryItem extends FirestoreAuditFields {
  id: string;
  category: SkillCategoryName;
  summary: string;
  items: string[];
  displayOrder: number;
}

export interface ProjectItem extends FirestoreAuditFields {
  id: string;
  title: string;
  category: ProjectCategoryName;
  description: string;
  problemStatement: string;
  contribution: string;
  technologies: string[];
  imageUrl: string;
  githubUrl: string;
  liveDemoUrl: string;
  completionDate: string;
}

export interface InternshipItem extends FirestoreAuditFields {
  id: string;
  role: string;
  organization: string;
  period: string;
  type: string;
  summary: string;
  technologies: string[];
  highlights: string[];
  displayOrder: number;
}

export interface CertificationItem extends FirestoreAuditFields {
  id: string;
  name: string;
  issuer: string;
  completionDate: string;
  assetUrl: string;
  assetType: 'none' | 'image' | 'pdf';
  verificationUrl: string;
}

export interface CourseItem extends FirestoreAuditFields {
  id: string;
  name: string;
  provider: string;
  completionDate: string;
  certificateUrl: string;
}

export interface AchievementItem extends FirestoreAuditFields {
  id: string;
  title: string;
  issuer: string;
  date: string;
  description: string;
}

export interface EducationItem extends FirestoreAuditFields {
  id: string;
  degree: string;
  specialization: string;
  institution: string;
  location: string;
  expectedGraduation: string;
  coursework: string[];
}
