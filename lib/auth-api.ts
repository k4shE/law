import apiClient from "./api-client";

export interface LoginCredentials {
  username: string;
  password: string;
}

export interface AuthTokens {
  accessToken: string;
  refreshToken: string;
}

export interface LoginResponse extends AuthTokens {
  user: {
    id: string;
    username: string;
    fullName: string;
    role: string;
    organizationId: string | null;
  };
}

export interface RegisterCredentials {
  username: string;
  password: string;
  firstName: string;
  lastName: string;
}

export interface RegisterResponse extends AuthTokens {
  user: {
    id: string;
    username: string;
    fullName: string;
    role: string;
    organizationId: string | null;
  };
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