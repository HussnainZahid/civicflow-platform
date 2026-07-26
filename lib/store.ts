// Centralized data store for the application
import { User, UserRole } from "./auth";

export interface Issue {
  id: string;
  trackingId: string;
  category: string;
  description: string;
  gpsCoordinates: { lat: number; lng: number };
  address: string;
  severity: "low" | "medium" | "high" | "critical";
  status: "pending" | "in_progress" | "assigned" | "resolved" | "closed";
  submittedBy: string;
  submittedByUserId: string;
  submittedAt: string;
  updatedAt: string;
  street: string;
  unionCouncil: string;
  ward: string;
  city: string;
  assignedOfficer?: string;
  assignedContractor?: string;
}

export interface Notification {
  id: string;
  userId: string;
  type: "status_update" | "assignment" | "complaint" | "emergency" | "system";
  title: string;
  message: string;
  read: boolean;
  createdAt: string;
  issueId?: string;
}

export interface City {
  id: string;
  name: string;
  province: string;
  isActive: boolean;
  launchedAt: string;
  totalUsers: number;
  totalIssues: number;
}

// Default cities
export const defaultCities: City[] = [
  {
    id: "bwp-001",
    name: "Bahawalpur",
    province: "Punjab",
    isActive: true,
    launchedAt: "2024-01-01",
    totalUsers: 1247,
    totalIssues: 892,
  },
  {
    id: "lhr-001",
    name: "Lahore",
    province: "Punjab",
    isActive: false,
    launchedAt: "",
    totalUsers: 0,
    totalIssues: 0,
  },
  {
    id: "khi-001",
    name: "Karachi",
    province: "Sindh",
    isActive: false,
    launchedAt: "",
    totalUsers: 0,
    totalIssues: 0,
  },
  {
    id: "isl-001",
    name: "Islamabad",
    province: "ICT",
    isActive: false,
    launchedAt: "",
    totalUsers: 0,
    totalIssues: 0,
  },
];

// Sample issues for demo
export const sampleIssues: Issue[] = [
  {
    id: "ISS001",
    trackingId: "CF-2024-001",
    category: "garbage_collection",
    description: "Large pile of garbage accumulated near the main road intersection.",
    gpsCoordinates: { lat: 29.3956, lng: 71.6914 },
    address: "Circular Road, Near Chowk Bazaar, Bahawalpur",
    severity: "high",
    status: "in_progress",
    submittedBy: "Ahmed Khan",
    submittedByUserId: "demo-user-1",
    submittedAt: "2024-01-15T10:30:00Z",
    updatedAt: "2024-01-16T14:00:00Z",
    street: "Circular Road",
    unionCouncil: "UC-5 Model Town",
    ward: "Ward 12",
    city: "Bahawalpur",
    assignedOfficer: "Fatima Zahra",
    assignedContractor: "Clean City Services",
  },
  {
    id: "ISS002",
    trackingId: "CF-2024-002",
    category: "broken_roads",
    description: "Major pothole on the main road causing accidents.",
    gpsCoordinates: { lat: 29.3980, lng: 71.6850 },
    address: "Farid Gate Road, Bahawalpur",
    severity: "critical",
    status: "pending",
    submittedBy: "Sara Malik",
    submittedByUserId: "demo-user-2",
    submittedAt: "2024-01-16T08:00:00Z",
    updatedAt: "2024-01-16T08:00:00Z",
    street: "Farid Gate Road",
    unionCouncil: "UC-3 Farid Town",
    ward: "Ward 8",
    city: "Bahawalpur",
  },
];

export const roleLabels: Record<UserRole, string> = {
  citizen: "Citizen",
  street_representative: "Street Representative",
  union_council_officer: "Union Council Officer",
  contractor: "Contractor",
  mayor: "Mayor",
  admin: "Administrator",
};

export const roleColors: Record<UserRole, string> = {
  citizen: "bg-blue-100 text-blue-800",
  street_representative: "bg-purple-100 text-purple-800",
  union_council_officer: "bg-indigo-100 text-indigo-800",
  contractor: "bg-amber-100 text-amber-800",
  mayor: "bg-emerald-100 text-emerald-800",
  admin: "bg-red-100 text-red-800",
};