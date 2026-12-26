import api from './api';
import type {
  Complaint,
  CreateComplaintDto,
} from '../types/complaint';

export const createComplaint = async (
  data: CreateComplaintDto,
): Promise<Complaint> => {
  const response = await api.post<Complaint>(
    '/complaints',
    data,
  );

  return response.data;
};

export const getMyComplaints = async (): Promise<Complaint[]> => {
  const response = await api.get<Complaint[]>(
    '/complaints/my-complaints',
  );

  return response.data;
};