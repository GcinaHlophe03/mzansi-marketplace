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

export async function getProductById(id: string): Promise<ProductResponseDto> {
  return apiClient<ProductResponseDto>(`/Product/${id}`, {
    method: "GET",
  });
}

export async function updateProduct(
  id: string,
  data: Partial<CreateProductDto>
): Promise<ProductResponseDto> {
  const auth = getStoredAuth();

  if (!auth?.token) {
    throw new Error("Not authenticated");
  }

  return apiClient<ProductResponseDto>(
    `/Product/${id}`,
    {
      method: "PUT",
      body: JSON.stringify(data),
    },
    auth.token
  );
}

export async function deleteProduct(id: string): Promise<void> {
  const auth = getStoredAuth();

  if (!auth?.token) {
    throw new Error("Not authenticated");
  }

  return apiClient<void>(
    `/Product/${id}`,
    {
      method: "DELETE",
    },
    auth.token
  );
}