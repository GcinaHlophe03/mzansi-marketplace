import { apiClient } from "./apiClient";
import { getStoredAuth } from "./authService";

export type CreateBusinessDto = {
  name: string;
  description: string;
};

export type BusinessResponseDto = {
  id: string;
  name: string;
  description: string;
  ownerId: string;
};

export async function createBusiness(
  data: CreateBusinessDto
): Promise<BusinessResponseDto> {
  const auth = getStoredAuth();

  if (!auth?.token) {
    throw new Error("Not authenticated");
  }

  return apiClient<BusinessResponseDto>(
    "/Business",
    {
      method: "POST",
      body: JSON.stringify(data),
    },
    auth.token
  );
}

export async function getBusinesses(): Promise<BusinessResponseDto[]> {
  return apiClient<BusinessResponseDto[]>("/Business", {
    method: "GET",
  });
}

export async function getBusinessById(id: string): Promise<BusinessResponseDto> {
  return apiClient<BusinessResponseDto>(`/Business/${id}`, {
    method: "GET",
  });
}