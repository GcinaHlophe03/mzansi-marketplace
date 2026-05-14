import { apiClient } from "./apiClient";
import { getStoredAuth } from "./authService";

export type CreateProductDto = {
  name: string;
  description: string;
  price: number;
  businessId: string;
  categoryId: string;
};

export type ProductResponseDto = {
  id: string;
  name: string;
  description: string;
  price: number;
  businessId: string;
  categoryId: string;
};

export async function createProduct(
  data: CreateProductDto
): Promise<ProductResponseDto> {
  const auth = getStoredAuth();

  if (!auth?.token) {
    throw new Error("Not authenticated");
  }

  return apiClient<ProductResponseDto>(
    "/Product",
    {
      method: "POST",
      body: JSON.stringify(data),
    },
    auth.token
  );
}

export async function getProducts(): Promise<ProductResponseDto[]> {
  return apiClient<ProductResponseDto[]>("/Product", {
    method: "GET",
  });
}