package com.portfolio.dto.response;

public class DashboardResponse {

    private String welcomeMessage;
    private int profileCompletionPercentage;
    private long totalSkills;
    private long totalProjects;
    private long totalEducation;
    private long totalAchievements;
    private String portfolioSlug;
    private ProfileResponse profile;

    public DashboardResponse() {}

    public String getWelcomeMessage() { return welcomeMessage; }
    public void setWelcomeMessage(String welcomeMessage) { this.welcomeMessage = welcomeMessage; }

    public int getProfileCompletionPercentage() { return profileCompletionPercentage; }
    public void setProfileCompletionPercentage(int profileCompletionPercentage) { this.profileCompletionPercentage = profileCompletionPercentage; }

    public long getTotalSkills() { return totalSkills; }
    public void setTotalSkills(long totalSkills) { this.totalSkills = totalSkills; }

    public long getTotalProjects() { return totalProjects; }
    public void setTotalProjects(long totalProjects) { this.totalProjects = totalProjects; }

    public long getTotalEducation() { return totalEducation; }
    public void setTotalEducation(long totalEducation) { this.totalEducation = totalEducation; }

    public long getTotalAchievements() { return totalAchievements; }
    public void setTotalAchievements(long totalAchievements) { this.totalAchievements = totalAchievements; }

    public String getPortfolioSlug() { return portfolioSlug; }
    public void setPortfolioSlug(String portfolioSlug) { this.portfolioSlug = portfolioSlug; }

    public ProfileResponse getProfile() { return profile; }
    public void setProfile(ProfileResponse profile) { this.profile = profile; }
}
