import { apiClient } from "./apiClient";
import { getStoredAuth } from "./authService";
import type { ApiResponse } from "@/types/api";

export type ReviewDto = {
  id: string;
  userId: string;
  businessId: string;
  rating: number;
  comment: string;
  createdAt: string;
  userName?: string;
};

export type CreateReviewDto = {
  businessId: string;
  rating: number;
  comment: string;
};

export async function getBusinessReviews(businessId: string): Promise<ReviewDto[]> {
  const response = await apiClient<ApiResponse<ReviewDto[]>>(
    `/Review/business/${businessId}`,
    { method: "GET" }
  );
  return response.data;
}

export async function createReview(data: CreateReviewDto): Promise<ReviewDto> {
  const auth = getStoredAuth();
  if (!auth?.token) throw new Error("Not authenticated");

  const response = await apiClient<ApiResponse<ReviewDto>>(
    "/Review",
    { method: "POST", body: JSON.stringify(data) },
    auth.token
  );
  return response.data;
}

export async function deleteReview(reviewId: string): Promise<void> {
  const auth = getStoredAuth();
  if (!auth?.token) throw new Error("Not authenticated");

  await apiClient<void>(
    `/Review/${reviewId}`,
    { method: "DELETE" },
    auth.token
  );
}
