package com.portfolio.service;

import com.portfolio.dto.response.ProfileResponse;
import com.portfolio.dto.response.PublicPortfolioResponse;
import com.portfolio.entity.*;
import com.portfolio.exception.ResourceNotFoundException;
import com.portfolio.repository.*;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.util.List;

@Service
public class PublicPortfolioService {

    private final ProfileRepository profileRepository;
    private final EducationRepository educationRepository;
    private final SkillRepository skillRepository;
    private final ProjectRepository projectRepository;
    private final AchievementRepository achievementRepository;

    public PublicPortfolioService(ProfileRepository profileRepository,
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
    public PublicPortfolioResponse getPublicPortfolioBySlug(String slug) {
        Profile profile = profileRepository.findByPortfolioSlug(slug)
                .orElseThrow(() -> new ResourceNotFoundException("No portfolio found with slug: " + slug));

        Long userId = profile.getUser().getId();

        List<Education> educationList = educationRepository.findByUserIdOrderByStartYearDesc(userId);
        List<Skill> skillsList = skillRepository.findByUserIdOrderByNameAsc(userId);
        List<Project> projectsList = projectRepository.findByUserIdOrderByCreatedAtDesc(userId);
        List<Achievement> achievementsList = achievementRepository.findByUserIdOrderByAchievementDateDesc(userId);

        ProfileResponse profileResponse = ProfileResponse.fromEntity(profile);

        return new PublicPortfolioResponse(profileResponse, educationList, skillsList, projectsList, achievementsList);
    }
}
