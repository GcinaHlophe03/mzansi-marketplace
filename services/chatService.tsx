import { apiClient } from "./apiClient";
import { getStoredAuth } from "./authService";
import type { ApiResponse } from "@/types/api";

export type ConversationDto = {
  id: string;
  businessId: string;
  businessName?: string;
  userId: string;
  lastMessage?: string;
  lastMessageAt?: string;
  unreadCount?: number;
};

export type MessageDto = {
  id: string;
  conversationId: string;
  senderId: string;
  content: string;
  createdAt: string;
  isRead: boolean;
};

export type SendMessageDto = {
  conversationId?: string;
  businessId?: string;
  content: string;
};

export async function getMyConversations(): Promise<ConversationDto[]> {
  const auth = getStoredAuth();
  if (!auth?.token) throw new Error("Not authenticated");

  const response = await apiClient<ApiResponse<ConversationDto[]>>(
    "/Message/conversations",
    { method: "GET" },
    auth.token
  );
  return response.data;
}

export async function getConversationMessages(conversationId: string): Promise<MessageDto[]> {
  const auth = getStoredAuth();
  if (!auth?.token) throw new Error("Not authenticated");

  const response = await apiClient<ApiResponse<MessageDto[]>>(
    `/Message/conversation/${conversationId}`,
    { method: "GET" },
    auth.token
  );
  return response.data;
}

export async function sendMessage(data: SendMessageDto): Promise<MessageDto> {
  const auth = getStoredAuth();
  if (!auth?.token) throw new Error("Not authenticated");

  const response = await apiClient<ApiResponse<MessageDto>>(
    "/Message",
    { method: "POST", body: JSON.stringify(data) },
    auth.token
  );
  return response.data;
}

export async function startConversation(businessId: string, message: string): Promise<ConversationDto> {
  const auth = getStoredAuth();
  if (!auth?.token) throw new Error("Not authenticated");

  const response = await apiClient<ApiResponse<ConversationDto>>(
    "/Message/start",
    { method: "POST", body: JSON.stringify({ businessId, content: message }) },
    auth.token
  );
  return response.data;
}
