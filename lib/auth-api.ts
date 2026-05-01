import apiClient from "./api-client";
import type { AuthUser } from "./auth-store";

export interface LoginCredentials {
  username: string;
  password: string;
}

export interface AuthTokens {
  accessToken: string;
  refreshToken: string;
}

export interface LoginResponse extends AuthTokens {
  user: AuthUser;
}

export interface RegisterCredentials {
  username: string;
  password: string;
  firstName: string;
  lastName: string;
}

export interface RegisterResponse extends AuthTokens {
  user: AuthUser & { firstName: string; lastName: string };
}


export async function login(credentials: LoginCredentials): Promise<LoginResponse> {
  const { data } = await apiClient.post<LoginResponse>("/auth/login", credentials);
  return data;
}

export async function logout(): Promise<void> {
  await apiClient.post("/auth/logout");
}

export async function refreshToken(token: string): Promise<AuthTokens> {
  const { data } = await apiClient.post<AuthTokens>("/auth/refresh", {
    refreshToken: token,
  });
  return data;
}

export async function register(credentials: RegisterCredentials): Promise<RegisterResponse> {
  const { data } = await apiClient.post<RegisterResponse>("/auth/register", credentials);
  return data;
}

export async function forgotPassword(email: string): Promise<{ ok: boolean }> {
  const { data } = await apiClient.post<{ ok: boolean }>("/auth/forgot-password", { email });
  return data;
}

export async function resetPassword(token: string, password: string): Promise<{ ok: boolean }> {
  const { data } = await apiClient.post<{ ok: boolean }>("/auth/reset-password", { token, password });
  return data;
}

export interface UpdateProfilePayload {
  firstName?: string;
  lastName?: string;
  email?: string;
}

export async function getMe(): Promise<AuthUser> {
  const { data } = await apiClient.get<AuthUser>("/auth/me");
  return data;
}

export async function updateProfile(dto: UpdateProfilePayload): Promise<AuthUser> {
  const { data } = await apiClient.patch<AuthUser>("/auth/profile", dto);
  return data;
}

export async function changePassword(currentPassword: string, newPassword: string): Promise<{ ok: boolean }> {
  const { data } = await apiClient.post<{ ok: boolean }>("/auth/change-password", { currentPassword, newPassword });
  return data;
}
