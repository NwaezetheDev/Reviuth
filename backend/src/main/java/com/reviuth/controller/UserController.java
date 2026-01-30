package com.reviuth.controller;

import com.reviuth.model.Role;
import com.reviuth.model.UserRole;
import com.reviuth.repository.UserRoleRepository;
import com.reviuth.security.CurrentUser;
import org.springframework.http.ResponseEntity;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.security.oauth2.jwt.Jwt;
import org.springframework.web.bind.annotation.*;

import java.util.Map;
import java.util.Optional;
import java.util.UUID;

/**
 * Controller for user-related API endpoints.
 * All endpoints require authentication.
 */
@RestController
@RequestMapping("/api/v1/users")
public class UserController {

    private final UserRoleRepository userRoleRepository;

    public UserController(UserRoleRepository userRoleRepository) {
        this.userRoleRepository = userRoleRepository;
    }

    /**
     * Get current user's profile.
     * Requires: Any authenticated user
     */
    @GetMapping("/me")
    public ResponseEntity<Map<String, Object>> getCurrentUser(@CurrentUser Jwt jwt) {
        String userId = jwt.getSubject();
        String email = jwt.getClaimAsString("email");
        
        // Get user's role
        Role role = getUserRole(userId);

        return ResponseEntity.ok(Map.of(
            "id", userId,
            "email", email != null ? email : "",
            "role", role.name(),
            "metadata", jwt.getClaim("user_metadata") != null 
                ? jwt.getClaim("user_metadata") 
                : Map.of()
        ));
    }

    /**
     * Get a user's role.
     * Requires: ADMIN or higher
     */
    @GetMapping("/{userId}/role")
    @PreAuthorize("hasRole('ADMIN')")
    public ResponseEntity<Map<String, Object>> getUserRoleById(@PathVariable UUID userId) {
        Optional<UserRole> userRole = userRoleRepository.findByUserId(userId);
        
        if (userRole.isEmpty()) {
            return ResponseEntity.ok(Map.of(
                "userId", userId.toString(),
                "role", Role.VIEWER.name(),
                "assigned", false
            ));
        }

        return ResponseEntity.ok(Map.of(
            "userId", userId.toString(),
            "role", userRole.get().getRole().name(),
            "assigned", true,
            "createdAt", userRole.get().getCreatedAt().toString()
        ));
    }

    /**
     * Update a user's role.
     * Requires: OWNER only
     */
    @PutMapping("/{userId}/role")
    @PreAuthorize("hasRole('OWNER')")
    public ResponseEntity<Map<String, Object>> updateUserRole(
            @PathVariable UUID userId,
            @RequestBody Map<String, String> request) {
        
        String roleStr = request.get("role");
        if (roleStr == null) {
            return ResponseEntity.badRequest().body(Map.of(
                "error", "Role is required"
            ));
        }

        Role newRole;
        try {
            newRole = Role.valueOf(roleStr.toUpperCase());
        } catch (IllegalArgumentException e) {
            return ResponseEntity.badRequest().body(Map.of(
                "error", "Invalid role: " + roleStr
            ));
        }

        Optional<UserRole> existingRole = userRoleRepository.findByUserId(userId);
        
        UserRole userRole;
        if (existingRole.isPresent()) {
            userRole = existingRole.get();
            userRole.setRole(newRole);
        } else {
            userRole = UserRole.builder()
                .userId(userId)
                .role(newRole)
                .build();
        }

        userRoleRepository.save(userRole);

        return ResponseEntity.ok(Map.of(
            "userId", userId.toString(),
            "role", newRole.name(),
            "message", "Role updated successfully"
        ));
    }

    /**
     * Helper method to get user's role from database.
     */
    private Role getUserRole(String userIdStr) {
        try {
            UUID userId = UUID.fromString(userIdStr);
            return userRoleRepository.findByUserId(userId)
                .map(UserRole::getRole)
                .orElse(Role.VIEWER);
        } catch (IllegalArgumentException e) {
            return Role.VIEWER;
        }
    }
}
