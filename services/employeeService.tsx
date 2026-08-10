import { apiClient } from './apiClient';

export async function inviteEmployee(data: { businessId: string; email: string; role: string }, token: string) {
  return apiClient<any>('/Employee/invite', {
    method: 'POST',
    body: JSON.stringify(data),
  }, token);
}

export async function getEmployees(businessId: string, token: string) {
  return apiClient<any>(`/Employee/business/${businessId}`, {}, token);
}

export async function updateEmployeeRole(employeeId: string, role: string, permissions: string[], token: string) {
  return apiClient<any>(`/Employee/${employeeId}/role`, {
    method: 'PUT',
    body: JSON.stringify({ role, permissions }),
  }, token);
}

export async function removeEmployee(employeeId: string, token: string) {
  return apiClient<any>(`/Employee/${employeeId}`, {
    method: 'DELETE',
  }, token);
}
