package com.reviuth.repository;

import com.reviuth.model.UserRole;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import java.util.Optional;
import java.util.UUID;

/**
 * Repository for user role management.
 */
@Repository
public interface UserRoleRepository extends JpaRepository<UserRole, UUID> {

    /**
     * Find a user's role by their Supabase user ID.
     */
    Optional<UserRole> findByUserId(UUID userId);

    /**
     * Check if a user has a role assigned.
     */
    boolean existsByUserId(UUID userId);
}
