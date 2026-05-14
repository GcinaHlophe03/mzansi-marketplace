import { apiClient } from "./apiClient";
import type { AuthResponseDto, LoginDto, RegisterDto } from "@/types/Auth";

export async function loginUser(data: LoginDto): Promise<AuthResponseDto> {
  return apiClient<AuthResponseDto>("/Auth/login", {
    method: "POST",
    body: JSON.stringify(data),
  });
}

export async function registerUser(data: RegisterDto): Promise<AuthResponseDto> {
  return apiClient<AuthResponseDto>("/Auth/register", {
    method: "POST",
    body: JSON.stringify(data),
  });
}

export function saveAuth(auth: AuthResponseDto) {
  localStorage.setItem("token", auth.token);
  localStorage.setItem("role", auth.role);
  localStorage.setItem("userId", auth.userId);
  localStorage.setItem("username", auth.username);
  localStorage.setItem("email", auth.email);
}

export function clearAuth() {
  localStorage.removeItem("token");
  localStorage.removeItem("role");
  localStorage.removeItem("userId");
  localStorage.removeItem("username");
  localStorage.removeItem("email");
}

export function getStoredAuth() {
  if (typeof window === "undefined") return null;

  const token = localStorage.getItem("token");
  const role = localStorage.getItem("role");
  const userId = localStorage.getItem("userId");
  const username = localStorage.getItem("username");
  const email = localStorage.getItem("email");

  if (!token || !role || !userId || !username || !email) return null;

  return { token, role, userId, username, email };
}