package com.portfolio.dto.response;

public class AuthResponse {

    private String token;
    private String tokenType = "Bearer";
    private Long id;
    private String email;
    private String fullName;
    private String portfolioSlug;

    public AuthResponse() {}

    public AuthResponse(String token, Long id, String email, String fullName, String portfolioSlug) {
        this.token = token;
        this.id = id;
        this.email = email;
        this.fullName = fullName;
        this.portfolioSlug = portfolioSlug;
    }

    public String getToken() { return token; }
    public void setToken(String token) { this.token = token; }

    public String getTokenType() { return tokenType; }
    public void setTokenType(String tokenType) { this.tokenType = tokenType; }

    public Long getId() { return id; }
    public void setId(Long id) { this.id = id; }

    public String getEmail() { return email; }
    public void setEmail(String email) { this.email = email; }

    public String getFullName() { return fullName; }
    public void setFullName(String fullName) { this.fullName = fullName; }

    public String getPortfolioSlug() { return portfolioSlug; }
    public void setPortfolioSlug(String portfolioSlug) { this.portfolioSlug = portfolioSlug; }
}
