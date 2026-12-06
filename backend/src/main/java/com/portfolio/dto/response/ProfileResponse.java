package com.portfolio.dto.response;

import com.portfolio.entity.Profile;

public class ProfileResponse {

    private Long id;
    private Long userId;
    private String email;
    private String fullName;
    private String headline;
    private String bio;
    private String phone;
    private String location;
    private String profilePhoto;
    private String githubUrl;
    private String linkedinUrl;
    private String portfolioSlug;

    public ProfileResponse() {}

    public static ProfileResponse fromEntity(Profile profile) {
        ProfileResponse res = new ProfileResponse();
        res.setId(profile.getId());
        if (profile.getUser() != null) {
            res.setUserId(profile.getUser().getId());
            res.setEmail(profile.getUser().getEmail());
        }
        res.setFullName(profile.getFullName());
        res.setHeadline(profile.getHeadline());
        res.setBio(profile.getBio());
        res.setPhone(profile.getPhone());
        res.setLocation(profile.getLocation());
        res.setProfilePhoto(profile.getProfilePhoto());
        res.setGithubUrl(profile.getGithubUrl());
        res.setLinkedinUrl(profile.getLinkedinUrl());
        res.setPortfolioSlug(profile.getPortfolioSlug());
        return res;
    }

    public Long getId() { return id; }
    public void setId(Long id) { this.id = id; }

    public Long getUserId() { return userId; }
    public void setUserId(Long userId) { this.userId = userId; }

    public String getEmail() { return email; }
    public void setEmail(String email) { this.email = email; }

    public String getFullName() { return fullName; }
    public void setFullName(String fullName) { this.fullName = fullName; }

    public String getHeadline() { return headline; }
    public void setHeadline(String headline) { this.headline = headline; }

    public String getBio() { return bio; }
    public void setBio(String bio) { this.bio = bio; }

    public String getPhone() { return phone; }
    public void setPhone(String phone) { this.phone = phone; }

    public String getLocation() { return location; }
    public void setLocation(String location) { this.location = location; }

    public String getProfilePhoto() { return profilePhoto; }
    public void setProfilePhoto(String profilePhoto) { this.profilePhoto = profilePhoto; }

    public String getGithubUrl() { return githubUrl; }
    public void setGithubUrl(String githubUrl) { this.githubUrl = githubUrl; }

    public String getLinkedinUrl() { return linkedinUrl; }
    public void setLinkedinUrl(String linkedinUrl) { this.linkedinUrl = linkedinUrl; }

    public String getPortfolioSlug() { return portfolioSlug; }
    public void setPortfolioSlug(String portfolioSlug) { this.portfolioSlug = portfolioSlug; }
}
