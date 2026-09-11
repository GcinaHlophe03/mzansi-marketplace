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
  tags?: string;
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
  tags?: string;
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
  rating?: number;
  reviewCount?: number;
  isFeatured?: boolean;
  tags?: string;
  latitude?: number;
  longitude?: number;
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

export type SearchBusinessesParams = {
  query?: string;
  categoryId?: string;
  subcategoryId?: string;
  tag?: string;
  province?: string;
  city?: string;
  featuredOnly?: boolean;
  verifiedOnly?: boolean;
  minRating?: number;
  sortBy?: string;
  page?: number;
  pageSize?: number;
};

export async function searchBusinesses(
  params: SearchBusinessesParams
): Promise<BusinessResponseDto[]> {
  const queryParams = new URLSearchParams();
  
  if (params.query) queryParams.append('query', params.query);
  if (params.categoryId) queryParams.append('categoryId', params.categoryId);
  if (params.subcategoryId) queryParams.append('subcategoryId', params.subcategoryId);
  if (params.tag) queryParams.append('tag', params.tag);
  if (params.province) queryParams.append('province', params.province);
  if (params.city) queryParams.append('city', params.city);
  if (params.featuredOnly) queryParams.append('featuredOnly', 'true');
  if (params.verifiedOnly) queryParams.append('verifiedOnly', 'true');
  if (params.minRating) queryParams.append('minRating', params.minRating.toString());
  if (params.sortBy) queryParams.append('sortBy', params.sortBy);
  if (params.page) queryParams.append('page', params.page.toString());
  if (params.pageSize) queryParams.append('pageSize', params.pageSize.toString());

  const queryString = queryParams.toString();
  const endpoint = queryString ? `/Business/search?${queryString}` : '/Business/search';

  try {
    const response = await apiClient<any>(endpoint, {
      method: "GET",
    });
    
    // Handle both wrapped PagedResult and raw arrays
    if (response && response.items) {
      return response.items;
    }
    return Array.isArray(response) ? response : [];
  } catch (error) {
    console.error("Search API error:", error);
    return [];
  }
}