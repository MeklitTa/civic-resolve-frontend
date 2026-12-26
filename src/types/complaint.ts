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