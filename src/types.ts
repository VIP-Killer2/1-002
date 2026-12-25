
export type UserRole =
  | 'OWNER'
  | 'ADMIN'
  | 'LEADERSHIP'
  | 'EMPLOYEE'
  | 'CANDIDATE';

export type ApplicationStatus =
  | 'PENDING'
  | 'APPROVED'
  | 'REJECTED'
  | 'NEEDS_INFO';

export interface UserProfile {
  id: string;
  telegramId: string;
  telegramUsername: string;
  displayName: string;
  avatarUrl: string | null;
  role: UserRole;
  rankId: string | null;
  isActive: boolean;
  createdAt: string;
}

export interface EmployeeRank {
  id: string;
  name: string;
  level: number;
}

export interface EmployeeApplication {
  id: string;
  telegramId: string;
  telegramUsername: string;
  characterName: string;
  age: number;
  experience: string;
  reason: string;
  status: ApplicationStatus;
  createdAt: string;
}

export interface PortalNews {
  id: string;
  title: string;
  content: string;
  authorId: string;
  createdAt: string;
}

export interface PortalDocument {
  id: string;
  title: string;
  category: 'CONSTITUTION' | 'STATUTE' | 'CODE' | 'RULES';
  content: string;
  updatedAt: string;
}

export interface EmployeeReport {
  id: string;
  employeeId: string;
  title: string;
  description: string;
  status: 'PENDING' | 'APPROVED' | 'REJECTED';
  createdAt: string;
}
