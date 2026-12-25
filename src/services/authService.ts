import api from './api';

import type {
  LoginDto,
  LoginResponse,
  BackendLoginResponse,
  BackendProfileResponse,
} from '../types/auth';

export const loginUser = async (
  credentials: LoginDto,
): Promise<LoginResponse> => {

  // Step 1: Authenticate with the backend
  const loginResponse = await api.post<BackendLoginResponse>(
    '/auth/login',
    credentials,
  );

  const token = loginResponse.data.access_token;

  // Step 2: Temporarily save token so Axios can attach it
  localStorage.setItem('accessToken', token);

  try {
    // Step 3: Retrieve authenticated user information
    const profileResponse = await api.get<BackendProfileResponse>(
      '/auth/profile',
    );

    const profile = profileResponse.data;

    // Step 4: Return a consistent frontend response
    return {
      accessToken: token,
      user: {
        id: profile.userId,
        email: profile.email,
        role: profile.role,
      },
    };

  } catch (error) {
    // Remove token if profile retrieval fails
    localStorage.removeItem('accessToken');
    throw error;
  }
};