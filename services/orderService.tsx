import { apiClient } from './apiClient';

export async function getMyOrders(token: string) {
  return apiClient<any>('/Order/my-orders', {}, token);
}

export async function getOrderById(orderId: string, token: string) {
  return apiClient<any>(`/Order/${orderId}`, {}, token);
}

export async function getBusinessOrders(businessId: string, token: string) {
  return apiClient<any>(`/Order/business/${businessId}`, {}, token);
}

export async function updateOrderStatus(orderId: string, status: string, token: string) {
  return apiClient<any>(`/Order/${orderId}/status`, {
    method: 'PUT',
    body: JSON.stringify({ status }),
  }, token);
}

export async function updateTracking(orderId: string, data: {
  trackingNumber: string;
  courierName: string;
  status: string;
  estimatedDeliveryDate?: string;
}, token: string) {
  return apiClient<any>(`/OrderTracking/${orderId}`, {
    method: 'PUT',
    body: JSON.stringify(data),
  }, token);
}

export async function getTrackingStatus(orderId: string, token: string) {
  return apiClient<any>(`/OrderTracking/${orderId}`, {}, token);
}

export async function createOrder(data: {
  businessId: string;
  items: { productId: string; quantity: number }[];
}, token?: string) {
  return apiClient<any>('/Order', {
    method: 'POST',
    body: JSON.stringify(data),
  }, token);
}
