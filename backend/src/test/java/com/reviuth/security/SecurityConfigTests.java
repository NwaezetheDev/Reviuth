package com.reviuth.security;

import com.reviuth.model.Role;
import com.reviuth.model.UserRole;
import com.reviuth.repository.UserRoleRepository;
import org.junit.jupiter.api.BeforeEach;
import org.junit.jupiter.api.Test;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.boot.test.autoconfigure.web.servlet.AutoConfigureMockMvc;
import org.springframework.boot.test.context.SpringBootTest;
import org.springframework.boot.test.mock.mockito.MockBean;
import org.springframework.security.core.authority.SimpleGrantedAuthority;
import org.springframework.security.oauth2.jwt.Jwt;
import org.springframework.security.oauth2.jwt.JwtDecoder;
import org.springframework.test.context.ActiveProfiles;
import org.springframework.test.web.servlet.MockMvc;

import java.time.Instant;
import java.util.Map;
import java.util.Optional;
import java.util.UUID;

import static org.mockito.ArgumentMatchers.any;
import static org.mockito.Mockito.when;
import static org.springframework.test.web.servlet.request.MockMvcRequestBuilders.get;
import static org.springframework.test.web.servlet.result.MockMvcResultMatchers.status;

/**
 * Security configuration tests.
 * Tests JWT authentication and role-based access control.
 */
@SpringBootTest
@AutoConfigureMockMvc
@ActiveProfiles("test")
class SecurityConfigTests {

    @Autowired
    private MockMvc mockMvc;

    @MockBean
    private JwtDecoder jwtDecoder;

    @MockBean
    private UserRoleRepository userRoleRepository;

    private static final UUID TEST_USER_ID = UUID.randomUUID();

    @BeforeEach
    void setUp() {
        // Default mock for user role lookup
        when(userRoleRepository.findByUserId(any(UUID.class)))
            .thenReturn(Optional.empty());
    }

    @Test
    void publicEndpointsShouldBeAccessible() throws Exception {
        mockMvc.perform(get("/api/health"))
            .andExpect(status().isOk());
    }

    @Test
    void protectedEndpointsShouldRequireAuth() throws Exception {
        mockMvc.perform(get("/api/v1/users/me"))
            .andExpect(status().isUnauthorized());
    }

    @Test
    void authenticatedUserShouldAccessProtectedEndpoints() throws Exception {
        // Create a mock JWT
        Jwt jwt = createMockJwt(TEST_USER_ID);
        when(jwtDecoder.decode(any())).thenReturn(jwt);

        mockMvc.perform(get("/api/v1/users/me")
                .header("Authorization", "Bearer test-token"))
            .andExpect(status().isOk());
    }

    @Test
    void adminEndpointsShouldRequireAdminRole() throws Exception {
        // Create a mock JWT for a VIEWER user
        Jwt jwt = createMockJwt(TEST_USER_ID);
        when(jwtDecoder.decode(any())).thenReturn(jwt);
        
        UserRole viewerRole = UserRole.builder()
            .userId(TEST_USER_ID)
            .role(Role.VIEWER)
            .build();
        when(userRoleRepository.findByUserId(TEST_USER_ID))
            .thenReturn(Optional.of(viewerRole));

        // VIEWER should not access admin endpoints
        mockMvc.perform(get("/api/v1/users/" + UUID.randomUUID() + "/role")
                .header("Authorization", "Bearer test-token"))
            .andExpect(status().isForbidden());
    }

    @Test
    void adminUserShouldAccessAdminEndpoints() throws Exception {
        // Create a mock JWT for an ADMIN user
        Jwt jwt = createMockJwt(TEST_USER_ID);
        when(jwtDecoder.decode(any())).thenReturn(jwt);
        
        UserRole adminRole = UserRole.builder()
            .userId(TEST_USER_ID)
            .role(Role.ADMIN)
            .build();
        when(userRoleRepository.findByUserId(TEST_USER_ID))
            .thenReturn(Optional.of(adminRole));

        // ADMIN should access admin endpoints
        mockMvc.perform(get("/api/v1/users/" + UUID.randomUUID() + "/role")
                .header("Authorization", "Bearer test-token"))
            .andExpect(status().isOk());
    }

    private Jwt createMockJwt(UUID userId) {
        return Jwt.withTokenValue("test-token")
            .header("alg", "RS256")
            .subject(userId.toString())
            .claim("email", "test@example.com")
            .claim("user_metadata", Map.of("full_name", "Test User"))
            .issuedAt(Instant.now())
            .expiresAt(Instant.now().plusSeconds(3600))
            .build();
    }
}
