import { apiClient } from './apiClient';

export async function getAdminStats(token: string) {
  return apiClient<any>('/Admin/stats', {}, token);
}

export async function getAdminUsers(token: string) {
  return apiClient<any>('/Admin/users', {}, token);
}

export async function getAdminBusinesses(token: string) {
  return apiClient<any>('/Admin/businesses', {}, token);
}

export async function getSubscriptionBreakdown(token: string) {
  return apiClient<any>('/Admin/subscriptions', {}, token);
}

export async function verifyBusiness(businessId: string, approved: boolean, reason?: string, token?: string) {
  return apiClient<any>(`/Admin/businesses/${businessId}/verify`, {
    method: 'PUT',
    body: JSON.stringify({ approved, reason }),
  }, token);
}

export async function getAdminReviews(token: string) {
  return apiClient<any>('/Review', {}, token);
}

export async function deleteReview(reviewId: string, token: string) {
  return apiClient<any>(`/Review/${reviewId}`, { method: 'DELETE' }, token);
}
