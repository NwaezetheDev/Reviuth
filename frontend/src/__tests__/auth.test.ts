/**
 * Authentication Tests
 * 
 * Unit tests for auth utilities and role checking functions.
 */

import {
  hasMinimumRole,
  hasExactRole,
  hasAnyRole,
  ROLE_LEVELS,
  type UserRole,
} from "@/lib/auth/types";

describe("Auth Types - Role Checking", () => {
  describe("ROLE_LEVELS", () => {
    it("should have correct hierarchy", () => {
      expect(ROLE_LEVELS.OWNER).toBeGreaterThan(ROLE_LEVELS.ADMIN);
      expect(ROLE_LEVELS.ADMIN).toBeGreaterThan(ROLE_LEVELS.DEVELOPER);
      expect(ROLE_LEVELS.DEVELOPER).toBeGreaterThan(ROLE_LEVELS.VIEWER);
    });
  });

  describe("hasMinimumRole", () => {
    it("should return true when user has exact role", () => {
      expect(hasMinimumRole("ADMIN", "ADMIN")).toBe(true);
    });

    it("should return true when user has higher role", () => {
      expect(hasMinimumRole("OWNER", "ADMIN")).toBe(true);
      expect(hasMinimumRole("ADMIN", "DEVELOPER")).toBe(true);
      expect(hasMinimumRole("OWNER", "VIEWER")).toBe(true);
    });

    it("should return false when user has lower role", () => {
      expect(hasMinimumRole("VIEWER", "ADMIN")).toBe(false);
      expect(hasMinimumRole("DEVELOPER", "ADMIN")).toBe(false);
    });

    it("should return false for null or undefined role", () => {
      expect(hasMinimumRole(null, "VIEWER")).toBe(false);
      expect(hasMinimumRole(undefined, "VIEWER")).toBe(false);
    });
  });

  describe("hasExactRole", () => {
    it("should return true only for exact match", () => {
      expect(hasExactRole("ADMIN", "ADMIN")).toBe(true);
      expect(hasExactRole("OWNER", "ADMIN")).toBe(false);
      expect(hasExactRole("DEVELOPER", "ADMIN")).toBe(false);
    });

    it("should return false for null or undefined", () => {
      expect(hasExactRole(null, "ADMIN")).toBe(false);
      expect(hasExactRole(undefined, "ADMIN")).toBe(false);
    });
  });

  describe("hasAnyRole", () => {
    it("should return true when user has one of the allowed roles", () => {
      expect(hasAnyRole("ADMIN", ["ADMIN", "OWNER"])).toBe(true);
      expect(hasAnyRole("VIEWER", ["VIEWER", "DEVELOPER"])).toBe(true);
    });

    it("should return false when user role is not in allowed list", () => {
      expect(hasAnyRole("VIEWER", ["ADMIN", "OWNER"])).toBe(false);
    });

    it("should return false for null or undefined", () => {
      expect(hasAnyRole(null, ["ADMIN", "OWNER"])).toBe(false);
      expect(hasAnyRole(undefined, ["ADMIN", "OWNER"])).toBe(false);
    });
  });
});

describe("Auth - Input Validation", () => {
  const isValidEmail = (email: string) => {
    return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
  };

  describe("Email Validation", () => {
    it("should accept valid email addresses", () => {
      expect(isValidEmail("user@example.com")).toBe(true);
      expect(isValidEmail("user.name@domain.co.uk")).toBe(true);
      expect(isValidEmail("user+tag@example.org")).toBe(true);
    });

    it("should reject invalid email addresses", () => {
      expect(isValidEmail("")).toBe(false);
      expect(isValidEmail("invalid")).toBe(false);
      expect(isValidEmail("@domain.com")).toBe(false);
      expect(isValidEmail("user@")).toBe(false);
      expect(isValidEmail("user @domain.com")).toBe(false);
    });
  });

  describe("Password Strength", () => {
    const getPasswordStrength = (password: string) => {
      let strength = 0;
      if (password.length >= 8) strength++;
      if (/[A-Z]/.test(password)) strength++;
      if (/[a-z]/.test(password)) strength++;
      if (/[0-9]/.test(password)) strength++;
      if (/[^A-Za-z0-9]/.test(password)) strength++;
      return strength;
    };

    it("should return 0 for empty password", () => {
      expect(getPasswordStrength("")).toBe(0);
    });

    it("should return low score for weak password", () => {
      expect(getPasswordStrength("abc")).toBeLessThan(3);
    });

    it("should return high score for strong password", () => {
      expect(getPasswordStrength("MyP@ssw0rd!")).toBe(5);
    });

    it("should increase score with length", () => {
      expect(getPasswordStrength("abcdefgh")).toBeGreaterThan(
        getPasswordStrength("abc")
      );
    });
  });
});
