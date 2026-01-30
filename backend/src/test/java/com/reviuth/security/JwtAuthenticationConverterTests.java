package com.reviuth.security;

import com.reviuth.model.Role;
import com.reviuth.model.UserRole;
import com.reviuth.repository.UserRoleRepository;
import org.junit.jupiter.api.BeforeEach;
import org.junit.jupiter.api.Test;
import org.junit.jupiter.api.extension.ExtendWith;
import org.mockito.Mock;
import org.mockito.junit.jupiter.MockitoExtension;
import org.springframework.security.authentication.AbstractAuthenticationToken;
import org.springframework.security.core.GrantedAuthority;
import org.springframework.security.oauth2.jwt.Jwt;

import java.time.Instant;
import java.util.Collection;
import java.util.Map;
import java.util.Optional;
import java.util.UUID;

import static org.junit.jupiter.api.Assertions.*;
import static org.mockito.Mockito.when;

/**
 * Unit tests for SupabaseJwtAuthenticationConverter.
 */
@ExtendWith(MockitoExtension.class)
class JwtAuthenticationConverterTests {

    @Mock
    private UserRoleRepository userRoleRepository;

    private SupabaseJwtAuthenticationConverter converter;

    @BeforeEach
    void setUp() {
        converter = new SupabaseJwtAuthenticationConverter(userRoleRepository);
    }

    @Test
    void shouldConvertJwtWithNoRoleToViewer() {
        UUID userId = UUID.randomUUID();
        Jwt jwt = createJwt(userId);

        when(userRoleRepository.findByUserId(userId)).thenReturn(Optional.empty());

        AbstractAuthenticationToken token = converter.convert(jwt);

        assertNotNull(token);
        assertTrue(hasAuthority(token.getAuthorities(), "ROLE_USER"));
        assertTrue(hasAuthority(token.getAuthorities(), "ROLE_VIEWER"));
        assertFalse(hasAuthority(token.getAuthorities(), "ROLE_ADMIN"));
    }

    @Test
    void shouldConvertJwtWithAdminRole() {
        UUID userId = UUID.randomUUID();
        Jwt jwt = createJwt(userId);

        UserRole adminRole = UserRole.builder()
            .userId(userId)
            .role(Role.ADMIN)
            .build();
        when(userRoleRepository.findByUserId(userId)).thenReturn(Optional.of(adminRole));

        AbstractAuthenticationToken token = converter.convert(jwt);

        assertNotNull(token);
        assertTrue(hasAuthority(token.getAuthorities(), "ROLE_USER"));
        assertTrue(hasAuthority(token.getAuthorities(), "ROLE_ADMIN"));
        // Admin should also have hierarchical roles
        assertTrue(hasAuthority(token.getAuthorities(), "ROLE_DEVELOPER"));
        assertTrue(hasAuthority(token.getAuthorities(), "ROLE_VIEWER"));
        // But not OWNER
        assertFalse(hasAuthority(token.getAuthorities(), "ROLE_OWNER"));
    }

    @Test
    void shouldConvertJwtWithOwnerRole() {
        UUID userId = UUID.randomUUID();
        Jwt jwt = createJwt(userId);

        UserRole ownerRole = UserRole.builder()
            .userId(userId)
            .role(Role.OWNER)
            .build();
        when(userRoleRepository.findByUserId(userId)).thenReturn(Optional.of(ownerRole));

        AbstractAuthenticationToken token = converter.convert(jwt);

        assertNotNull(token);
        // Owner should have all roles
        assertTrue(hasAuthority(token.getAuthorities(), "ROLE_OWNER"));
        assertTrue(hasAuthority(token.getAuthorities(), "ROLE_ADMIN"));
        assertTrue(hasAuthority(token.getAuthorities(), "ROLE_DEVELOPER"));
        assertTrue(hasAuthority(token.getAuthorities(), "ROLE_VIEWER"));
    }

    @Test
    void shouldHandleInvalidUserIdGracefully() {
        Jwt jwt = Jwt.withTokenValue("test-token")
            .header("alg", "RS256")
            .subject("not-a-uuid")
            .issuedAt(Instant.now())
            .expiresAt(Instant.now().plusSeconds(3600))
            .build();

        AbstractAuthenticationToken token = converter.convert(jwt);

        assertNotNull(token);
        assertTrue(hasAuthority(token.getAuthorities(), "ROLE_VIEWER"));
    }

    @Test
    void shouldExtractRoleFromAppMetadataClaim() {
        UUID userId = UUID.randomUUID();
        Jwt jwt = Jwt.withTokenValue("test-token")
            .header("alg", "RS256")
            .subject(userId.toString())
            .claim("app_metadata", Map.of("role", "DEVELOPER"))
            .issuedAt(Instant.now())
            .expiresAt(Instant.now().plusSeconds(3600))
            .build();

        when(userRoleRepository.findByUserId(userId)).thenReturn(Optional.empty());

        AbstractAuthenticationToken token = converter.convert(jwt);

        // Should have DEVELOPER from app_metadata
        assertTrue(hasAuthority(token.getAuthorities(), "ROLE_DEVELOPER"));
    }

    private Jwt createJwt(UUID userId) {
        return Jwt.withTokenValue("test-token")
            .header("alg", "RS256")
            .subject(userId.toString())
            .claim("email", "test@example.com")
            .issuedAt(Instant.now())
            .expiresAt(Instant.now().plusSeconds(3600))
            .build();
    }

    private boolean hasAuthority(Collection<? extends GrantedAuthority> authorities, String authority) {
        return authorities.stream()
            .anyMatch(a -> a.getAuthority().equals(authority));
    }
}
