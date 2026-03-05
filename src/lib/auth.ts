import type {
  LoginFormValues,
  RegisterFormValues,
} from '../schemas/authSchema';
import apiClient from './apiClient';

export type AuthResponse = {
  success: boolean;
  data: {
    accessToken: string;
    user: {
      id: string;
      name: string;
      email: string;
      created_at: string;
    };
  };
};

export type RefreshResponse = {
  success: boolean;
  data: {
    accessToken: string;
    user: {
      id: string;
      name: string;
      email: string;
      created_at: string;
    };
  };
};

export const loginRequest = async (
  data: LoginFormValues
): Promise<AuthResponse> => {
  const payload = { email: data.email, password: data.password };
  const res = await apiClient.post<AuthResponse>('/auth/login', payload);
  return res.data;
};

export const registerRequest = async (
  data: RegisterFormValues
): Promise<AuthResponse> => {
  const payload = {
    name: data.name,
    email: data.email,
    password: data.password,
  };
  const res = await apiClient.post<AuthResponse>('/auth/register', payload);
  return res.data;
};

export const refreshAccessToken = async (): Promise<RefreshResponse> => {
  const res = await apiClient.post<RefreshResponse>('/auth/refresh');
  return res.data;
};

export const logoutRequest = async (): Promise<void> => {
  await apiClient.post('/auth/logout');
};
