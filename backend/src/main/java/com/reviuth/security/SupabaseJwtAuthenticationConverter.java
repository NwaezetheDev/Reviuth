package com.reviuth.security;

import com.reviuth.model.Role;
import com.reviuth.model.UserRole;
import com.reviuth.repository.UserRoleRepository;
import org.springframework.core.convert.converter.Converter;
import org.springframework.security.authentication.AbstractAuthenticationToken;
import org.springframework.security.core.GrantedAuthority;
import org.springframework.security.core.authority.SimpleGrantedAuthority;
import org.springframework.security.oauth2.jwt.Jwt;
import org.springframework.security.oauth2.server.resource.authentication.JwtAuthenticationToken;
import org.springframework.stereotype.Component;

import java.util.ArrayList;
import java.util.Collection;
import java.util.Optional;
import java.util.UUID;

/**
 * Converts Supabase JWT tokens into Spring Security authentication objects.
 * 
 * This converter:
 * 1. Extracts the user ID from the JWT 'sub' claim
 * 2. Looks up the user's role from the database
 * 3. Creates appropriate Spring Security authorities
 * 
 * Security note: The role is fetched from our database, not from the JWT,
 * to prevent users from elevating their own privileges by modifying tokens.
 */
@Component
public class SupabaseJwtAuthenticationConverter 
    implements Converter<Jwt, AbstractAuthenticationToken> {

    private final UserRoleRepository userRoleRepository;

    public SupabaseJwtAuthenticationConverter(UserRoleRepository userRoleRepository) {
        this.userRoleRepository = userRoleRepository;
    }

    @Override
    public AbstractAuthenticationToken convert(Jwt jwt) {
        Collection<GrantedAuthority> authorities = extractAuthorities(jwt);
        return new JwtAuthenticationToken(jwt, authorities, jwt.getSubject());
    }

    /**
     * Extract authorities from the JWT and database.
     */
    private Collection<GrantedAuthority> extractAuthorities(Jwt jwt) {
        Collection<GrantedAuthority> authorities = new ArrayList<>();

        // Add base authenticated user authority
        authorities.add(new SimpleGrantedAuthority("ROLE_USER"));

        // Get user ID from JWT subject claim
        String subject = jwt.getSubject();
        if (subject != null) {
            try {
                UUID userId = UUID.fromString(subject);
                
                // Look up role from database
                Optional<UserRole> userRole = userRoleRepository.findByUserId(userId);
                
                if (userRole.isPresent()) {
                    Role role = userRole.get().getRole();
                    authorities.add(new SimpleGrantedAuthority(role.getAuthority()));
                    
                    // Add hierarchical roles (if ADMIN, also has DEVELOPER and VIEWER)
                    addHierarchicalRoles(authorities, role);
                } else {
                    // Default to VIEWER if no role found
                    authorities.add(new SimpleGrantedAuthority(Role.VIEWER.getAuthority()));
                }
            } catch (IllegalArgumentException e) {
                // Invalid UUID, use default role
                authorities.add(new SimpleGrantedAuthority(Role.VIEWER.getAuthority()));
            }
        }

        // Extract any additional roles from JWT claims (if Supabase provides them)
        extractClaimRoles(jwt, authorities);

        return authorities;
    }

    /**
     * Add hierarchical roles based on the user's primary role.
     * Higher roles automatically have permissions of lower roles.
     */
    private void addHierarchicalRoles(Collection<GrantedAuthority> authorities, Role role) {
        switch (role) {
            case OWNER:
                authorities.add(new SimpleGrantedAuthority(Role.ADMIN.getAuthority()));
                // Fall through
            case ADMIN:
                authorities.add(new SimpleGrantedAuthority(Role.DEVELOPER.getAuthority()));
                // Fall through
            case DEVELOPER:
                authorities.add(new SimpleGrantedAuthority(Role.VIEWER.getAuthority()));
                break;
            case VIEWER:
                // Already the lowest level
                break;
        }
    }

    /**
     * Extract roles from JWT claims if Supabase provides them.
     * This is a fallback for custom claims in the JWT.
     */
    private void extractClaimRoles(Jwt jwt, Collection<GrantedAuthority> authorities) {
        // Check for app_metadata.role claim (Supabase custom claim)
        Object appMetadata = jwt.getClaim("app_metadata");
        if (appMetadata instanceof java.util.Map) {
            @SuppressWarnings("unchecked")
            java.util.Map<String, Object> metadata = (java.util.Map<String, Object>) appMetadata;
            Object roleValue = metadata.get("role");
            if (roleValue instanceof String) {
                try {
                    Role claimRole = Role.valueOf(((String) roleValue).toUpperCase());
                    authorities.add(new SimpleGrantedAuthority(claimRole.getAuthority()));
                } catch (IllegalArgumentException ignored) {
                    // Invalid role in claim, ignore
                }
            }
        }

        // Check for user_role claim (alternative custom claim)
        String userRole = jwt.getClaimAsString("user_role");
        if (userRole != null) {
            try {
                Role claimRole = Role.valueOf(userRole.toUpperCase());
                authorities.add(new SimpleGrantedAuthority(claimRole.getAuthority()));
            } catch (IllegalArgumentException ignored) {
                // Invalid role in claim, ignore
            }
        }
    }
}
