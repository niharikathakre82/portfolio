package com.portfolio.controller;

import com.portfolio.config.UserPrincipal;
import com.portfolio.dto.request.AchievementRequest;
import com.portfolio.dto.response.ApiResponse;
import com.portfolio.entity.Achievement;
import com.portfolio.service.AchievementService;
import jakarta.validation.Valid;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.security.core.annotation.AuthenticationPrincipal;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/achievements")
@CrossOrigin(origins = "*", maxAge = 3600)
public class AchievementController {

    private final AchievementService achievementService;

    public AchievementController(AchievementService achievementService) {
        this.achievementService = achievementService;
    }

    @GetMapping
    public ResponseEntity<ApiResponse<List<Achievement>>> getAchievements(
            @AuthenticationPrincipal UserPrincipal currentUser) {
        List<Achievement> list = achievementService.getAchievementsByUserId(currentUser.getId());
        return ResponseEntity.ok(ApiResponse.success("Achievements retrieved successfully", list));
    }

    @PostMapping
    public ResponseEntity<ApiResponse<Achievement>> addAchievement(
            @AuthenticationPrincipal UserPrincipal currentUser,
            @Valid @RequestBody AchievementRequest request) {
        Achievement achievement = achievementService.addAchievement(currentUser.getId(), request);
        return ResponseEntity.status(HttpStatus.CREATED)
                .body(ApiResponse.success("Achievement added successfully", achievement));
    }

    @PutMapping("/{id}")
    public ResponseEntity<ApiResponse<Achievement>> updateAchievement(
            @AuthenticationPrincipal UserPrincipal currentUser,
            @PathVariable Long id,
            @Valid @RequestBody AchievementRequest request) {
        Achievement achievement = achievementService.updateAchievement(currentUser.getId(), id, request);
        return ResponseEntity.ok(ApiResponse.success("Achievement updated successfully", achievement));
    }

    @DeleteMapping("/{id}")
    public ResponseEntity<ApiResponse<Void>> deleteAchievement(
            @AuthenticationPrincipal UserPrincipal currentUser,
            @PathVariable Long id) {
        achievementService.deleteAchievement(currentUser.getId(), id);
        return ResponseEntity.ok(ApiResponse.success("Achievement deleted successfully"));
    }
}
