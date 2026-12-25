export type UserRole =
  | 'CITIZEN'
  | 'COMPLAINT_OFFICER'
  | 'DEPARTMENT_STAFF'
  | 'ADMIN';

export interface User {
  id: string;
  email: string;
  role: UserRole;
  fullName?: string;
}

export interface LoginDto {
  email: string;
  password: string;
}

export interface LoginResponse {
  accessToken: string;
  user: User;
}

export interface BackendLoginResponse {
  access_token: string;
}

export interface BackendProfileResponse {
  userId: string;
  email: string;
  role: UserRole;
}