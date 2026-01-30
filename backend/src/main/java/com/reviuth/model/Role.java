package com.reviuth.model;

/**
 * User roles for RBAC (Role-Based Access Control).
 * 
 * Role hierarchy (highest to lowest):
 * - OWNER: Full access, can manage billing and delete projects
 * - ADMIN: Can manage team members and API keys
 * - DEVELOPER: Can view data and manage integrations
 * - VIEWER: Read-only access to dashboards
 */
public enum Role {
    OWNER(4),
    ADMIN(3),
    DEVELOPER(2),
    VIEWER(1);

    private final int level;

    Role(int level) {
        this.level = level;
    }

    public int getLevel() {
        return level;
    }

    /**
     * Check if this role has at least the permission level of another role.
     */
    public boolean hasMinimumRole(Role requiredRole) {
        return this.level >= requiredRole.level;
    }

    /**
     * Get the Spring Security authority name for this role.
     */
    public String getAuthority() {
        return "ROLE_" + this.name();
    }
}
