export type ComplaintStatus =
  | 'PENDING'
  | 'ASSIGNED'
  | 'IN_PROGRESS'
  | 'RESOLVED'
  | 'REJECTED';

export type UrgencyLevel =
  | 'LOW'
  | 'MEDIUM'
  | 'HIGH'
  | 'CRITICAL';

export interface CreateComplaintDto {
  title: string;
  description: string;
  category: string;
  location: string;
}

export interface Complaint {
  id: string;
  complaintNumber: string;
  title: string;
  description: string;
  category: string;
  location: string;
  status: ComplaintStatus;
  aiUrgency: UrgencyLevel | null;
  aiConfidence?: number | null;
  createdAt: string;
  updatedAt: string;
}



export interface OfficerComplaint extends Complaint {
  aiPredictedAt: string | null;

  severityScore: number | null;
  publicImpactScore: number | null;
  safetyRiskScore: number | null;
  priorityScore: number | null;

  officerUrgency: UrgencyLevel | null;
  officerReviewNote: string | null;
  reviewedAt: string | null;

  citizen: {
    id: string;
    fullName: string;
    email: string;
  };

  assignedDepartment: {
    id: string;
    name: string;
  } | null;
}

export interface PaginatedComplaintsResponse {
  data: OfficerComplaint[];
  total: number;
  page: number;
  limit: number;
  totalPages: number;
}
