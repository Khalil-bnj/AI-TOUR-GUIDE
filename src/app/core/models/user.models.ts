import { StrapiAttributes } from './strapi.models';

// ---- Enums ----

export enum UserRole {
  Guest      = 'guest',
  Traveler   = 'traveler',
  Guide      = 'guide',
  Admin      = 'admin',
}

// ---- Interfaces ----

export interface UserAttributes extends StrapiAttributes {
  username: string;
  email: string;
  provider: string;
  confirmed: boolean;
  blocked: boolean;
  role: UserRole;
  firstName?: string;
  lastName?: string;
  avatar?: string;
}

export interface AuthUser {
  id: number;
  username: string;
  email: string;
  role: UserRole;
  firstName?: string;
  lastName?: string;
  avatar?: string;
}

export interface LoginPayload {
  identifier: string;
  password: string;
}

export interface RegisterPayload {
  username: string;
  email: string;
  password: string;
}

export interface AuthResponse {
  jwt: string;
  user: AuthUser;
}
