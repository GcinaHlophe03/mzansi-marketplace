import { apiClient } from "./apiClient";
import { getStoredAuth } from "./authService";
import type { ApiResponse } from "@/types/api";

export interface BookingResponseDto {
  id: string;
  userId: string;
  userName?: string;
  productId: string;
  productName?: string;
  businessName?: string;
  bookingDate: string;
  status: "Pending" | "Confirmed" | "Completed" | "Cancelled" | string;
  notes?: string;
  createdAt: string;
}

export interface CreateBookingDto {
  productId: string;
  bookingDate: string;
  notes?: string;
}

export interface UpdateBookingDto {
  status: string;
  notes?: string;
}

export async function getBookings(): Promise<BookingResponseDto[]> {
  const auth = getStoredAuth();
  if (!auth?.token) return [];

  const response = await apiClient<ApiResponse<BookingResponseDto[]>>(
    "/Booking",
    { method: "GET" },
    auth.token
  );
  return response.data || [];
}

export async function getBookingById(id: string): Promise<BookingResponseDto | null> {
  const auth = getStoredAuth();
  if (!auth?.token) return null;

  const response = await apiClient<ApiResponse<BookingResponseDto>>(
    `/Booking/${id}`,
    { method: "GET" },
    auth.token
  );
  return response.data || null;
}

export async function createBooking(dto: CreateBookingDto): Promise<BookingResponseDto> {
  const auth = getStoredAuth();
  if (!auth?.token) throw new Error("Not authenticated");

  const response = await apiClient<ApiResponse<BookingResponseDto>>(
    "/Booking",
    {
      method: "POST",
      body: JSON.stringify(dto),
    },
    auth.token
  );

  if (!response.success) {
    throw new Error(response.message || "Failed to create booking");
  }

  return response.data;
}

export async function updateBooking(id: string, dto: UpdateBookingDto): Promise<BookingResponseDto> {
  const auth = getStoredAuth();
  if (!auth?.token) throw new Error("Not authenticated");

  const response = await apiClient<ApiResponse<BookingResponseDto>>(
    `/Booking/${id}`,
    {
      method: "PUT",
      body: JSON.stringify(dto),
    },
    auth.token
  );

  return response.data;
}

export async function deleteBooking(id: string): Promise<boolean> {
  const auth = getStoredAuth();
  if (!auth?.token) throw new Error("Not authenticated");

  const response = await apiClient<ApiResponse<boolean>>(
    `/Booking/${id}`,
    { method: "DELETE" },
    auth.token
  );
  return response.success;
}
