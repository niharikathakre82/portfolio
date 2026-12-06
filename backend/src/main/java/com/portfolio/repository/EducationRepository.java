package com.portfolio.repository;

import com.portfolio.entity.Education;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import java.util.List;
import java.util.Optional;

@Repository
public interface EducationRepository extends JpaRepository<Education, Long> {
    List<Education> findByUserIdOrderByStartYearDesc(Long userId);
    Optional<Education> findByIdAndUserId(Long id, Long userId);
    long countByUserId(Long userId);
    void deleteByIdAndUserId(Long id, Long userId);
}
