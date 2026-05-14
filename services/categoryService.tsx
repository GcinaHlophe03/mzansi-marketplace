import { apiClient } from "./apiClient";

export type CategoryResponseDto = {
  id: string;
  name: string;
};

export async function getCategories(): Promise<CategoryResponseDto[]> {
  return apiClient<CategoryResponseDto[]>("/Category", {
    method: "GET",
  });
}