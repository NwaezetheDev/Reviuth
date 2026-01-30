/**
 * Authentication Types
 * 
 * Type definitions for authentication and authorization
 */

import { User, Session } from "@supabase/supabase-js";

// Role hierarchy: OWNER > ADMIN > DEVELOPER > VIEWER
export type UserRole = "OWNER" | "ADMIN" | "DEVELOPER" | "VIEWER";

export interface AuthUser extends User {
  role?: UserRole;
}

export interface AuthState {
  user: AuthUser | null;
  session: Session | null;
  role: UserRole | null;
  isLoading: boolean;
  isAuthenticated: boolean;
}

export interface SignUpCredentials {
  email: string;
  password: string;
  fullName?: string;
}

export interface SignInCredentials {
  email: string;
  password: string;
}

export interface AuthError {
  message: string;
  code?: string;
}

export interface AuthResponse {
  success: boolean;
  error?: AuthError;
  user?: AuthUser;
  session?: Session;
}

// Role permission levels for easy comparison
export const ROLE_LEVELS: Record<UserRole, number> = {
  OWNER: 4,
  ADMIN: 3,
  DEVELOPER: 2,
  VIEWER: 1,
};

/**
 * Check if a user has at least the required role level
 */
export function hasMinimumRole(
  userRole: UserRole | null | undefined,
  requiredRole: UserRole
): boolean {
  if (!userRole) return false;
  return ROLE_LEVELS[userRole] >= ROLE_LEVELS[requiredRole];
}

/**
 * Check if a user has exactly the specified role
 */
export function hasExactRole(
  userRole: UserRole | null | undefined,
  requiredRole: UserRole
): boolean {
  return userRole === requiredRole;
}

/**
 * Check if a user has any of the specified roles
 */
export function hasAnyRole(
  userRole: UserRole | null | undefined,
  allowedRoles: UserRole[]
): boolean {
  if (!userRole) return false;
  return allowedRoles.includes(userRole);
}
