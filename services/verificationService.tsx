import { apiClient } from './apiClient';

export async function uploadVerificationDocument(businessId: string, documentUrl: string, token: string) {
  return apiClient<any>('/Verification/upload', {
    method: 'POST',
    body: JSON.stringify({ businessId, documentUrl }),
  }, token);
}

export async function getPendingDocuments(token: string) {
  return apiClient<any>('/Verification/pending', {}, token);
}

export async function reviewDocument(documentId: string, status: string, adminNotes: string | undefined, token: string) {
  return apiClient<any>(`/Verification/${documentId}/review`, {
    method: 'PUT',
    body: JSON.stringify({ status, adminNotes }),
  }, token);
}
