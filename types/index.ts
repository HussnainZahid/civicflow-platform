export type UserRole = "citizen" | "street_representative" | "union_council_officer" | "contractor" | "mayor";

export interface User {
  id: string;
  name: string;
  email: string;
  phone: string;
  role: UserRole;
  cnic?: string;
  address?: string;
  assignedArea?: string;
  avatar?: string;
}

export type IssueCategory =
  | "garbage_collection"
  | "broken_roads"
  | "sewerage_problems"
  | "water_supply"
  | "street_lights"
  | "flooding"
  | "encroachment"
  | "illegal_dumping"
  | "open_manholes"
  | "drainage_issues"
  | "parks_maintenance"
  | "public_toilets"
  | "traffic_signals"
  | "other";

export type IssueStatus = "pending" | "in_progress" | "assigned" | "resolved" | "closed" | "rejected";

export type SeverityLevel = "low" | "medium" | "high" | "critical";

export interface Issue {
  id: string;
  trackingId: string;
  category: IssueCategory;
  description: string;
  imageUrl?: string;
  gpsCoordinates: { lat: number; lng: number };
  address: string;
  severity: SeverityLevel;
  status: IssueStatus;
  submittedBy: string;
  submittedAt: string;
  updatedAt: string;
  street: string;
  unionCouncil: string;
  ward: string;
  assignedOfficer?: string;
  assignedContractor?: string;
  comments: Comment[];
  progressPhotos: ProgressPhoto[];
  timeline: TimelineEntry[];
}

export interface Comment {
  id: string;
  author: string;
  role: UserRole;
  text: string;
  createdAt: string;
}

export interface ProgressPhoto {
  id: string;
  url: string;
  caption: string;
  uploadedAt: string;
  uploadedBy: string;
}

export interface TimelineEntry {
  id: string;
  status: IssueStatus;
  description: string;
  timestamp: string;
  updatedBy: string;
}

export interface Notification {
  id: string;
  type: "status_update" | "assignment" | "complaint" | "emergency" | "system";
  title: string;
  message: string;
  read: boolean;
  createdAt: string;
  issueId?: string;
}

export interface Street {
  id: string;
  name: string;
  unionCouncil: string;
  ward: string;
  representativeId: string;
  totalIssues: number;
  resolvedIssues: number;
}

export interface UnionCouncil {
  id: string;
  name: string;
  ward: string;
  officerId: string;
  totalStreets: number;
  totalIssues: number;
  resolvedIssues: number;
}

export interface Contractor {
  id: string;
  name: string;
  company: string;
  phone: string;
  email: string;
  assignedTasks: number;
  completedTasks: number;
  rating: number;
}

export interface ChartData {
  label: string;
  value: number;
  color?: string;
}

export interface Statistics {
  totalReports: number;
  resolvedIssues: number;
  pendingIssues: number;
  avgResolutionTime: string;
  activeContractors: number;
  citizenSatisfaction: number;
}