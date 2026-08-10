import { apiClient } from "./apiClient";
import { getStoredAuth } from "./authService";
import type { ApiResponse } from "@/types/api";

export type CheckoutResult = {
  checkoutUrl: string;
  paymentReference: string;
};

export type PaymentStatus = {
  reference: string;
  status: "pending" | "successful" | "failed" | string;
  amount: number;
  currency: string;
  completedAt?: string;
};

export type SubscriptionTier = {
  name: "Basic" | "Intermediate" | "Premium";
  priceZAR: number;
  features: string[];
};

export async function getSubscriptionTiers(): Promise<SubscriptionTier[]> {
  const response = await apiClient<ApiResponse<SubscriptionTier[]>>(
    "/Subscription/tiers",
    { method: "GET" }
  );
  return response.data;
}

export async function getBusinessSubscription(businessId: string): Promise<any | null> {
  const auth = getStoredAuth();
  const response = await apiClient<ApiResponse<any>>(
    `/Subscription/business/${businessId}`,
    { method: "GET" },
    auth?.token
  );
  return response.data;
}

export async function subscribeToTier(businessId: string, tier: string, paymentReference?: string): Promise<any> {
  const auth = getStoredAuth();
  if (!auth?.token) throw new Error("Not authenticated");

  const response = await apiClient<ApiResponse<any>>(
    "/Subscription/subscribe",
    {
      method: "POST",
      body: JSON.stringify({ businessId, tier, paymentReference })
    },
    auth.token
  );
  return response.data;
}

export async function checkoutSubscription(
  businessId: string,
  tier: string,
  successUrl?: string,
  cancelUrl?: string
): Promise<CheckoutResult> {
  const auth = getStoredAuth();
  if (!auth?.token) throw new Error("Not authenticated");

  const response = await apiClient<ApiResponse<CheckoutResult>>(
    "/Payment/checkout/subscription",
    {
      method: "POST",
      body: JSON.stringify({
        businessId,
        tier,
        successUrl: successUrl || `${window.location.origin}/dashboard/billing?success=true`,
        cancelUrl: cancelUrl || `${window.location.origin}/dashboard/billing?cancelled=true`
      })
    },
    auth.token
  );
  return response.data;
}

export async function checkPaymentStatus(reference: string): Promise<PaymentStatus> {
  const auth = getStoredAuth();
  if (!auth?.token) throw new Error("Not authenticated");

  const response = await apiClient<ApiResponse<PaymentStatus>>(
    `/Payment/status/${reference}`,
    { method: "GET" },
    auth.token
  );
  return response.data;
}
