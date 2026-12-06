package com.portfolio.service;

import com.portfolio.dto.request.AchievementRequest;
import com.portfolio.entity.Achievement;
import com.portfolio.entity.User;
import com.portfolio.exception.ResourceNotFoundException;
import com.portfolio.repository.AchievementRepository;
import com.portfolio.repository.UserRepository;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.util.List;

@Service
public class AchievementService {

    private final AchievementRepository achievementRepository;
    private final UserRepository userRepository;

    public AchievementService(AchievementRepository achievementRepository, UserRepository userRepository) {
        this.achievementRepository = achievementRepository;
        this.userRepository = userRepository;
    }

    @Transactional(readOnly = true)
    public List<Achievement> getAchievementsByUserId(Long userId) {
        return achievementRepository.findByUserIdOrderByAchievementDateDesc(userId);
    }

    @Transactional
    public Achievement addAchievement(Long userId, AchievementRequest request) {
        User user = userRepository.findById(userId)
                .orElseThrow(() -> new ResourceNotFoundException("User not found"));

        Achievement achievement = new Achievement();
        achievement.setUser(user);
        achievement.setTitle(request.getTitle().trim());
        achievement.setDescription(request.getDescription());
        achievement.setOrganization(request.getOrganization());
        achievement.setAchievementDate(request.getAchievementDate());
        achievement.setCertificateUrl(request.getCertificateUrl());

        return achievementRepository.save(achievement);
    }

    @Transactional
    public Achievement updateAchievement(Long userId, Long id, AchievementRequest request) {
        Achievement achievement = achievementRepository.findByIdAndUserId(id, userId)
                .orElseThrow(() -> new ResourceNotFoundException("Achievement not found with id: " + id));

        achievement.setTitle(request.getTitle().trim());
        achievement.setDescription(request.getDescription());
        achievement.setOrganization(request.getOrganization());
        achievement.setAchievementDate(request.getAchievementDate());
        achievement.setCertificateUrl(request.getCertificateUrl());

        return achievementRepository.save(achievement);
    }

    @Transactional
    public void deleteAchievement(Long userId, Long id) {
        Achievement achievement = achievementRepository.findByIdAndUserId(id, userId)
                .orElseThrow(() -> new ResourceNotFoundException("Achievement not found with id: " + id));
        achievementRepository.delete(achievement);
    }
}
