package com.portfolio.repository;

import com.portfolio.entity.Profile;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import java.util.Optional;

@Repository
public interface ProfileRepository extends JpaRepository<Profile, Long> {
    Optional<Profile> findByUserId(Long userId);
    Optional<Profile> findByPortfolioSlug(String portfolioSlug);
    boolean existsByPortfolioSlug(String portfolioSlug);
    boolean existsByPortfolioSlugAndUserIdNot(String portfolioSlug, Long userId);
}
