package com.portfolio.controller;

import com.portfolio.config.UserPrincipal;
import com.portfolio.dto.request.SkillRequest;
import com.portfolio.dto.response.ApiResponse;
import com.portfolio.entity.Skill;
import com.portfolio.service.SkillService;
import jakarta.validation.Valid;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.security.core.annotation.AuthenticationPrincipal;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/skills")
@CrossOrigin(origins = "*", maxAge = 3600)
public class SkillController {

    private final SkillService skillService;

    public SkillController(SkillService skillService) {
        this.skillService = skillService;
    }

    @GetMapping
    public ResponseEntity<ApiResponse<List<Skill>>> getSkills(
            @AuthenticationPrincipal UserPrincipal currentUser) {
        List<Skill> skills = skillService.getSkillsByUserId(currentUser.getId());
        return ResponseEntity.ok(ApiResponse.success("Skills retrieved successfully", skills));
    }

    @PostMapping
    public ResponseEntity<ApiResponse<Skill>> addSkill(
            @AuthenticationPrincipal UserPrincipal currentUser,
            @Valid @RequestBody SkillRequest request) {
        Skill skill = skillService.addSkill(currentUser.getId(), request);
        return ResponseEntity.status(HttpStatus.CREATED)
                .body(ApiResponse.success("Skill added successfully", skill));
    }

    @PutMapping("/{id}")
    public ResponseEntity<ApiResponse<Skill>> updateSkill(
            @AuthenticationPrincipal UserPrincipal currentUser,
            @PathVariable Long id,
            @Valid @RequestBody SkillRequest request) {
        Skill skill = skillService.updateSkill(currentUser.getId(), id, request);
        return ResponseEntity.ok(ApiResponse.success("Skill updated successfully", skill));
    }

    @DeleteMapping("/{id}")
    public ResponseEntity<ApiResponse<Void>> deleteSkill(
            @AuthenticationPrincipal UserPrincipal currentUser,
            @PathVariable Long id) {
        skillService.deleteSkill(currentUser.getId(), id);
        return ResponseEntity.ok(ApiResponse.success("Skill deleted successfully"));
    }
}
