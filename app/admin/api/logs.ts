import { apiClient } from './client';

export interface AuditEntry {
  id: string;
  adminId: number;
  action: string;
  details: string;
  ipAddress: string;
  timestamp: string;
}

export interface LogsResponse {
  content: AuditEntry[];
  totalElements: number;
  totalPages: number;
  size: number;
  number: number;
}

export const logsApi = {
  getLogs: (params: {
    action?: string;
    userId?: number;
    startDate?: string;
    endDate?: string;
    search?: string;
    page?: number;
    size?: number;
  }) => {
    const queryParams = new URLSearchParams();
    if (params.action) queryParams.append('action', params.action);
    if (params.userId) queryParams.append('userId', String(params.userId));
    if (params.startDate) queryParams.append('startDate', params.startDate);
    if (params.endDate) queryParams.append('endDate', params.endDate);
    if (params.search) queryParams.append('search', params.search);
    if (params.page !== undefined) queryParams.append('page', String(params.page));
    if (params.size !== undefined) queryParams.append('size', String(params.size));
    const url = `/api/logs${queryParams.toString() ? `?${queryParams.toString()}` : ''}`;
    return apiClient.get<LogsResponse>(url);
  },
};