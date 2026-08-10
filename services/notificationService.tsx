import { apiClient } from './apiClient';

export async function getNotifications(token: string) {
  return apiClient<any>('/Notification', {}, token);
}

export async function getUnreadCount(token: string) {
  return apiClient<any>('/Notification/unread-count', {}, token);
}

export async function markAsRead(notificationId: string, token: string) {
  return apiClient<any>(`/Notification/${notificationId}/read`, {
    method: 'PUT',
  }, token);
}

export async function markAllAsRead(token: string) {
  return apiClient<any>('/Notification/read-all', {
    method: 'PUT',
  }, token);
}
