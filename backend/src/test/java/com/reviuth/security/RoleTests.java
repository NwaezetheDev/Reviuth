package com.reviuth.security;

import com.reviuth.model.Role;
import org.junit.jupiter.api.Test;

import static org.junit.jupiter.api.Assertions.*;

/**
 * Unit tests for Role enum and role hierarchy.
 */
class RoleTests {

    @Test
    void roleHierarchyShouldBeCorrect() {
        // OWNER > ADMIN > DEVELOPER > VIEWER
        assertTrue(Role.OWNER.getLevel() > Role.ADMIN.getLevel());
        assertTrue(Role.ADMIN.getLevel() > Role.DEVELOPER.getLevel());
        assertTrue(Role.DEVELOPER.getLevel() > Role.VIEWER.getLevel());
    }

    @Test
    void hasMinimumRoleShouldWorkCorrectly() {
        // OWNER has all roles
        assertTrue(Role.OWNER.hasMinimumRole(Role.OWNER));
        assertTrue(Role.OWNER.hasMinimumRole(Role.ADMIN));
        assertTrue(Role.OWNER.hasMinimumRole(Role.DEVELOPER));
        assertTrue(Role.OWNER.hasMinimumRole(Role.VIEWER));

        // ADMIN has ADMIN and below
        assertFalse(Role.ADMIN.hasMinimumRole(Role.OWNER));
        assertTrue(Role.ADMIN.hasMinimumRole(Role.ADMIN));
        assertTrue(Role.ADMIN.hasMinimumRole(Role.DEVELOPER));
        assertTrue(Role.ADMIN.hasMinimumRole(Role.VIEWER));

        // VIEWER only has VIEWER
        assertFalse(Role.VIEWER.hasMinimumRole(Role.OWNER));
        assertFalse(Role.VIEWER.hasMinimumRole(Role.ADMIN));
        assertFalse(Role.VIEWER.hasMinimumRole(Role.DEVELOPER));
        assertTrue(Role.VIEWER.hasMinimumRole(Role.VIEWER));
    }

    @Test
    void getAuthorityShouldReturnCorrectFormat() {
        assertEquals("ROLE_OWNER", Role.OWNER.getAuthority());
        assertEquals("ROLE_ADMIN", Role.ADMIN.getAuthority());
        assertEquals("ROLE_DEVELOPER", Role.DEVELOPER.getAuthority());
        assertEquals("ROLE_VIEWER", Role.VIEWER.getAuthority());
    }

    @Test
    void roleValuesShouldHaveUniqueNames() {
        Role[] roles = Role.values();
        for (int i = 0; i < roles.length; i++) {
            for (int j = i + 1; j < roles.length; j++) {
                assertNotEquals(roles[i].name(), roles[j].name());
                assertNotEquals(roles[i].getLevel(), roles[j].getLevel());
            }
        }
    }

    @Test
    void roleEnumShouldHaveFourValues() {
        assertEquals(4, Role.values().length);
    }
}
