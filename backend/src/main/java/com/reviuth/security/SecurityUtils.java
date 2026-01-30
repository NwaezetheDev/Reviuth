package com.reviuth.security;

import com.reviuth.model.Role;
import org.springframework.security.core.Authentication;
import org.springframework.security.core.context.SecurityContextHolder;
import org.springframework.security.oauth2.jwt.Jwt;
import org.springframework.stereotype.Component;

import java.util.Optional;
import java.util.UUID;

/**
 * Utility class for accessing security context information.
 */
@Component
public class SecurityUtils {

    /**
     * Get the current authenticated user's ID.
     */
    public static Optional<UUID> getCurrentUserId() {
        return getCurrentJwt()
            .map(Jwt::getSubject)
            .map(subject -> {
                try {
                    return UUID.fromString(subject);
                } catch (IllegalArgumentException e) {
                    return null;
                }
            });
    }

    /**
     * Get the current authenticated user's email.
     */
    public static Optional<String> getCurrentUserEmail() {
        return getCurrentJwt()
            .map(jwt -> jwt.getClaimAsString("email"));
    }

    /**
     * Get the current JWT token.
     */
    public static Optional<Jwt> getCurrentJwt() {
        Authentication authentication = SecurityContextHolder.getContext().getAuthentication();
        if (authentication != null && authentication.getPrincipal() instanceof Jwt) {
            return Optional.of((Jwt) authentication.getPrincipal());
        }
        return Optional.empty();
    }

    /**
     * Check if the current user has the specified role.
     */
    public static boolean hasRole(Role role) {
        Authentication authentication = SecurityContextHolder.getContext().getAuthentication();
        if (authentication == null) {
            return false;
        }
        return authentication.getAuthorities().stream()
            .anyMatch(authority -> authority.getAuthority().equals(role.getAuthority()));
    }

    /**
     * Check if the current user has at least the specified role level.
     */
    public static boolean hasMinimumRole(Role requiredRole) {
        Authentication authentication = SecurityContextHolder.getContext().getAuthentication();
        if (authentication == null) {
            return false;
        }

        for (Role role : Role.values()) {
            if (role.hasMinimumRole(requiredRole)) {
                String authority = role.getAuthority();
                boolean hasAuthority = authentication.getAuthorities().stream()
                    .anyMatch(a -> a.getAuthority().equals(authority));
                if (hasAuthority) {
                    return true;
                }
            }
        }
        return false;
    }

    /**
     * Check if there is an authenticated user.
     */
    public static boolean isAuthenticated() {
        Authentication authentication = SecurityContextHolder.getContext().getAuthentication();
        return authentication != null && authentication.isAuthenticated();
    }
}
