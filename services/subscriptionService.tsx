import { apiClient } from './apiClient';

export async function getCurrentSubscription(businessId: string, token: string) {
  return apiClient<any>(`/Subscription/business/${businessId}`, {}, token);
}

export async function subscribe(data: { businessId: string; tier: string }, token: string) {
  return apiClient<any>('/Subscription/subscribe', {
    method: 'POST',
    body: JSON.stringify(data),
  }, token);
}

export async function upgradeSubscription(data: { businessId: string; newTier: string }, token: string) {
  return apiClient<any>('/Subscription/upgrade', {
    method: 'PUT',
    body: JSON.stringify(data),
  }, token);
}

export async function cancelSubscription(subscriptionId: string, token: string) {
  return apiClient<any>(`/Subscription/${subscriptionId}/cancel`, {
    method: 'PUT',
  }, token);
}

export async function getSubscriptionHistory(businessId: string, token: string) {
  return apiClient<any>(`/Subscription/business/${businessId}/history`, {}, token);
}
