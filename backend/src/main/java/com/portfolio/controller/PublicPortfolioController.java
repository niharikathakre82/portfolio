package com.portfolio.controller;

import com.portfolio.dto.response.ApiResponse;
import com.portfolio.dto.response.PublicPortfolioResponse;
import com.portfolio.service.PublicPortfolioService;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/api/public/portfolio")
@CrossOrigin(origins = "*", maxAge = 3600)
public class PublicPortfolioController {

    private final PublicPortfolioService publicPortfolioService;

    public PublicPortfolioController(PublicPortfolioService publicPortfolioService) {
        this.publicPortfolioService = publicPortfolioService;
    }

    @GetMapping("/{slug}")
    public ResponseEntity<ApiResponse<PublicPortfolioResponse>> getPortfolio(@PathVariable String slug) {
        PublicPortfolioResponse portfolio = publicPortfolioService.getPublicPortfolioBySlug(slug);
        return ResponseEntity.ok(ApiResponse.success("Portfolio retrieved successfully", portfolio));
    }
}
