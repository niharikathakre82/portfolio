package com.portfolio.service;

import com.portfolio.dto.response.DashboardResponse;
import com.portfolio.dto.response.ProfileResponse;
import com.portfolio.entity.Profile;
import com.portfolio.repository.*;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

@Service
public class DashboardService {

    private final ProfileRepository profileRepository;
    private final EducationRepository educationRepository;
    private final SkillRepository skillRepository;
    private final ProjectRepository projectRepository;
    private final AchievementRepository achievementRepository;

    public DashboardService(ProfileRepository profileRepository,
                            EducationRepository educationRepository,
                            SkillRepository skillRepository,
                            ProjectRepository projectRepository,
                            AchievementRepository achievementRepository) {
        this.profileRepository = profileRepository;
        this.educationRepository = educationRepository;
        this.skillRepository = skillRepository;
        this.projectRepository = projectRepository;
        this.achievementRepository = achievementRepository;
    }

    @Transactional(readOnly = true)
    public DashboardResponse getDashboardData(Long userId) {
        Profile profile = profileRepository.findByUserId(userId).orElse(null);
        long educationCount = educationRepository.countByUserId(userId);
        long skillCount = skillRepository.countByUserId(userId);
        long projectCount = projectRepository.countByUserId(userId);
        long achievementCount = achievementRepository.countByUserId(userId);

        int completion = 0;
        if (profile != null) {
            if (profile.getFullName() != null && !profile.getFullName().isBlank()) completion += 10;
            if (profile.getHeadline() != null && !profile.getHeadline().isBlank()) completion += 10;
            if (profile.getBio() != null && !profile.getBio().isBlank()) completion += 15;
            if ((profile.getLocation() != null && !profile.getLocation().isBlank()) ||
                (profile.getPhone() != null && !profile.getPhone().isBlank())) completion += 10;
            if (profile.getProfilePhoto() != null && !profile.getProfilePhoto().isBlank()) completion += 10;
            if ((profile.getGithubUrl() != null && !profile.getGithubUrl().isBlank()) ||
                (profile.getLinkedinUrl() != null && !profile.getLinkedinUrl().isBlank())) completion += 10;
        }

        if (educationCount > 0) completion += 15;
        if (skillCount > 0) completion += 10;
        if (projectCount > 0) completion += 10;
        if (achievementCount > 0) completion += 10;

        if (completion > 100) completion = 100;

        String name = profile != null ? profile.getFullName() : "User";
        String welcomeMessage = "Welcome back, " + name + "!";

        DashboardResponse response = new DashboardResponse();
        response.setWelcomeMessage(welcomeMessage);
        response.setProfileCompletionPercentage(completion);
        response.setTotalEducation(educationCount);
        response.setTotalSkills(skillCount);
        response.setTotalProjects(projectCount);
        response.setTotalAchievements(achievementCount);
        response.setPortfolioSlug(profile != null ? profile.getPortfolioSlug() : "");
        response.setProfile(profile != null ? ProfileResponse.fromEntity(profile) : null);

        return response;
    }
}
