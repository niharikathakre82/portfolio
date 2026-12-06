package com.portfolio.dto.response;

import com.portfolio.entity.Achievement;
import com.portfolio.entity.Education;
import com.portfolio.entity.Project;
import com.portfolio.entity.Skill;

import java.util.List;

public class PublicPortfolioResponse {

    private ProfileResponse profile;
    private List<Education> education;
    private List<Skill> skills;
    private List<Project> projects;
    private List<Achievement> achievements;

    public PublicPortfolioResponse() {}

    public PublicPortfolioResponse(ProfileResponse profile, List<Education> education, List<Skill> skills, List<Project> projects, List<Achievement> achievements) {
        this.profile = profile;
        this.education = education;
        this.skills = skills;
        this.projects = projects;
        this.achievements = achievements;
    }

    public ProfileResponse getProfile() { return profile; }
    public void setProfile(ProfileResponse profile) { this.profile = profile; }

    public List<Education> getEducation() { return education; }
    public void setEducation(List<Education> education) { this.education = education; }

    public List<Skill> getSkills() { return skills; }
    public void setSkills(List<Skill> skills) { this.skills = skills; }

    public List<Project> getProjects() { return projects; }
    public void setProjects(List<Project> projects) { this.projects = projects; }

    public List<Achievement> getAchievements() { return achievements; }
    public void setAchievements(List<Achievement> achievements) { this.achievements = achievements; }
}
