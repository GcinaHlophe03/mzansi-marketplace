import { apiClient } from "./apiClient";
import { getStoredAuth } from "./authService";
import type { ApiResponse } from "@/types/api";

export type CreateBusinessDto = {
  name: string;
  description: string;
  address: string;
  city: string;
  province: string;
  phone: string;
  email: string;
  websiteUrl?: string;
  instagramUrl?: string;
  facebookUrl?: string;
  categoryId: string;
  cipcRegistrationNumber?: string;
  subscriptionTier?: string;
  bannerUrl?: string;
  bannerImageUrl?: string;
  logoUrl?: string;
  operatingHours?: string;
};

export type UpdateBusinessDto = {
  name: string;
  description: string;
  address: string;
  city: string;
  province: string;
  phone: string;
  email: string;
  websiteUrl?: string;
  instagramUrl?: string;
  facebookUrl?: string;
  categoryId?: string;
  bannerImageUrl?: string;
  bannerUrl?: string;
  themeColor?: string;
  logoUrl?: string;
  operatingHours?: string;
};

export type BusinessResponseDto = {
  id: string;
  name: string;
  description: string;
  ownerId: string;
  address: string;
  city: string;
  province: string;
  phoneNumber?: string;
  phone?: string;
  email?: string;
  websiteUrl?: string;
  instagramUrl?: string;
  facebookUrl?: string;
  categoryId?: string;
  subscriptionTier?: string;
  isVerified?: boolean;
  cipcRegistrationNumber?: string;
  verificationStatus?: string;
  bannerImageUrl?: string;
  bannerUrl?: string;
  themeColor?: string;
  logoUrl?: string;
  operatingHours?: string;
};

export async function createBusiness(
  data: CreateBusinessDto
): Promise<BusinessResponseDto> {
  const auth = getStoredAuth();

  if (!auth?.token) {
    throw new Error("Not authenticated");
  }

  const response =
    await apiClient<ApiResponse<BusinessResponseDto>>(
      "/Business",
      {
        method: "POST",
        body: JSON.stringify(data),
      },
      auth.token
    );

  return response.data;
}

export async function getBusinesses(): Promise<BusinessResponseDto[]> {
  const response =
    await apiClient<ApiResponse<BusinessResponseDto[]>>(
      "/Business",
      {
        method: "GET",
      }
    );

  return response.data;
}

export async function getBusinessById(
  id: string
): Promise<BusinessResponseDto> {

  const response =
    await apiClient<ApiResponse<BusinessResponseDto>>(
      `/Business/${id}`,
      {
        method: "GET",
      }
    );

  return response.data;
}

export async function updateBusiness(
  id: string,
  data: UpdateBusinessDto
): Promise<BusinessResponseDto> {
  const auth = getStoredAuth();
  if (!auth?.token) {
    throw new Error("Not authenticated");
  }

  const response = await apiClient<ApiResponse<BusinessResponseDto>>(
    `/Business/${id}`,
    {
      method: "PUT",
      body: JSON.stringify(data),
    },
    auth.token
  );

  return response.data;
}