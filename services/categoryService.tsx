import { apiClient } from "./apiClient";
import type { ApiResponse } from "@/types/api";

export type CategoryResponseDto = {
  id: string;
  name: string;
};

export async function getCategories(): Promise<CategoryResponseDto[]> {
  const response = await apiClient<ApiResponse<CategoryResponseDto[]>>("/Category", {
    method: "GET",
  });
  return response?.data || [];
}