import { apiClient } from "./apiClient";
import { getStoredAuth } from "./authService";
import type { ApiResponse } from "@/types/api";
import type { BusinessResponseDto } from "./businessService";

export async function getFavorites(): Promise<BusinessResponseDto[]> {
  const auth = getStoredAuth();
  if (!auth?.token) throw new Error("Not authenticated");

  const response = await apiClient<ApiResponse<BusinessResponseDto[]>>(
    "/Favorite",
    { method: "GET" },
    auth.token
  );
  return response.data;
}

export async function addFavorite(businessId: string): Promise<void> {
  const auth = getStoredAuth();
  if (!auth?.token) throw new Error("Not authenticated");

  await apiClient<ApiResponse<void>>(
    "/Favorite",
    { method: "POST", body: JSON.stringify({ businessId }) },
    auth.token
  );
}

export async function removeFavorite(businessId: string): Promise<void> {
  const auth = getStoredAuth();
  if (!auth?.token) throw new Error("Not authenticated");

  await apiClient<ApiResponse<void>>(
    `/Favorite/${businessId}`,
    { method: "DELETE" },
    auth.token
  );
}

export async function isFavorite(businessId: string): Promise<boolean> {
  try {
    const favorites = await getFavorites();
    return favorites.some(b => b.id === businessId);
  } catch {
    return false;
  }
}
