package com.portfolio.controller;

import com.portfolio.config.UserPrincipal;
import com.portfolio.dto.request.EducationRequest;
import com.portfolio.dto.response.ApiResponse;
import com.portfolio.entity.Education;
import com.portfolio.service.EducationService;
import jakarta.validation.Valid;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.security.core.annotation.AuthenticationPrincipal;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/education")
@CrossOrigin(origins = "*", maxAge = 3600)
public class EducationController {

    private final EducationService educationService;

    public EducationController(EducationService educationService) {
        this.educationService = educationService;
    }

    @GetMapping
    public ResponseEntity<ApiResponse<List<Education>>> getEducations(
            @AuthenticationPrincipal UserPrincipal currentUser) {
        List<Education> list = educationService.getEducationsByUserId(currentUser.getId());
        return ResponseEntity.ok(ApiResponse.success("Education records retrieved successfully", list));
    }

    @PostMapping
    public ResponseEntity<ApiResponse<Education>> addEducation(
            @AuthenticationPrincipal UserPrincipal currentUser,
            @Valid @RequestBody EducationRequest request) {
        Education education = educationService.addEducation(currentUser.getId(), request);
        return ResponseEntity.status(HttpStatus.CREATED)
                .body(ApiResponse.success("Education record added successfully", education));
    }

    @PutMapping("/{id}")
    public ResponseEntity<ApiResponse<Education>> updateEducation(
            @AuthenticationPrincipal UserPrincipal currentUser,
            @PathVariable Long id,
            @Valid @RequestBody EducationRequest request) {
        Education education = educationService.updateEducation(currentUser.getId(), id, request);
        return ResponseEntity.ok(ApiResponse.success("Education record updated successfully", education));
    }

    @DeleteMapping("/{id}")
    public ResponseEntity<ApiResponse<Void>> deleteEducation(
            @AuthenticationPrincipal UserPrincipal currentUser,
            @PathVariable Long id) {
        educationService.deleteEducation(currentUser.getId(), id);
        return ResponseEntity.ok(ApiResponse.success("Education record deleted successfully"));
    }
}
