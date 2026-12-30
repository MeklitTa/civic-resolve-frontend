
import api from './api';

import type {
  PaginatedComplaintsResponse,
  ComplaintStatus,
} from '../types/complaint';

export interface GetComplaintsParams {
  page?: number;
  limit?: number;
  status?: ComplaintStatus;
  departmentId?: string;
}

export const getOfficerComplaints = async (
  params: GetComplaintsParams = {},
): Promise<PaginatedComplaintsResponse> => {
  const response = await api.get<PaginatedComplaintsResponse>(
    '/complaints',
    {
      params,
    },
  );

  return response.data;
};


export interface Department {
  id: string;
  name: string;
}

export const getDepartments = async (): Promise<Department[]> => {
  const response = await api.get<Department[]>('/departments');
  return response.data;
};