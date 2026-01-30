package com.reviuth.controller;

import com.reviuth.security.CurrentUser;
import org.springframework.http.ResponseEntity;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.security.oauth2.jwt.Jwt;
import org.springframework.web.bind.annotation.*;

import java.time.Instant;
import java.util.List;
import java.util.Map;
import java.util.UUID;

/**
 * Controller for API key management.
 * Demonstrates role-based access control.
 */
@RestController
@RequestMapping("/api/v1/keys")
public class ApiKeyController {

    /**
     * List all API keys for the current project.
     * Requires: DEVELOPER or higher
     */
    @GetMapping
    @PreAuthorize("hasRole('DEVELOPER')")
    public ResponseEntity<Map<String, Object>> listApiKeys(@CurrentUser Jwt jwt) {
        // Placeholder response - implement actual key listing from database
        return ResponseEntity.ok(Map.of(
            "keys", List.of(
                Map.of(
                    "id", UUID.randomUUID().toString(),
                    "name", "Production Key",
                    "prefix", "rev_prod_",
                    "createdAt", Instant.now().minusSeconds(86400 * 30).toString(),
                    "lastUsed", Instant.now().minusSeconds(3600).toString()
                ),
                Map.of(
                    "id", UUID.randomUUID().toString(),
                    "name", "Development Key",
                    "prefix", "rev_dev_",
                    "createdAt", Instant.now().minusSeconds(86400 * 7).toString(),
                    "lastUsed", Instant.now().minusSeconds(60).toString()
                )
            ),
            "total", 2
        ));
    }

    /**
     * Create a new API key.
     * Requires: ADMIN or higher
     */
    @PostMapping
    @PreAuthorize("hasRole('ADMIN')")
    public ResponseEntity<Map<String, Object>> createApiKey(
            @CurrentUser Jwt jwt,
            @RequestBody Map<String, String> request) {
        
        String name = request.getOrDefault("name", "New API Key");
        String environment = request.getOrDefault("environment", "development");

        // Placeholder - implement actual key generation
        String keyId = UUID.randomUUID().toString();
        String keyValue = "rev_" + environment.substring(0, 3) + "_" + 
            UUID.randomUUID().toString().replace("-", "");

        return ResponseEntity.ok(Map.of(
            "id", keyId,
            "name", name,
            "environment", environment,
            "key", keyValue,
            "createdAt", Instant.now().toString(),
            "message", "API key created. Store it securely - it won't be shown again."
        ));
    }

    /**
     * Rotate an API key.
     * Requires: ADMIN or higher
     */
    @PostMapping("/{keyId}/rotate")
    @PreAuthorize("hasRole('ADMIN')")
    public ResponseEntity<Map<String, Object>> rotateApiKey(
            @PathVariable String keyId,
            @CurrentUser Jwt jwt) {
        
        // Placeholder - implement actual key rotation
        String newKeyValue = "rev_rot_" + UUID.randomUUID().toString().replace("-", "");

        return ResponseEntity.ok(Map.of(
            "id", keyId,
            "key", newKeyValue,
            "rotatedAt", Instant.now().toString(),
            "message", "API key rotated. Update your applications with the new key."
        ));
    }

    /**
     * Delete an API key.
     * Requires: OWNER only (destructive action)
     */
    @DeleteMapping("/{keyId}")
    @PreAuthorize("hasRole('OWNER')")
    public ResponseEntity<Map<String, Object>> deleteApiKey(
            @PathVariable String keyId,
            @CurrentUser Jwt jwt) {
        
        // Placeholder - implement actual key deletion
        return ResponseEntity.ok(Map.of(
            "id", keyId,
            "deletedAt", Instant.now().toString(),
            "message", "API key deleted permanently."
        ));
    }
}
