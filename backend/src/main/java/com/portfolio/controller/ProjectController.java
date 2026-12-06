package com.portfolio.controller;

import com.portfolio.config.UserPrincipal;
import com.portfolio.dto.request.ProjectRequest;
import com.portfolio.dto.response.ApiResponse;
import com.portfolio.entity.Project;
import com.portfolio.service.ProjectService;
import jakarta.validation.Valid;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.security.core.annotation.AuthenticationPrincipal;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/projects")
@CrossOrigin(origins = "*", maxAge = 3600)
public class ProjectController {

    private final ProjectService projectService;

    public ProjectController(ProjectService projectService) {
        this.projectService = projectService;
    }

    @GetMapping
    public ResponseEntity<ApiResponse<List<Project>>> getProjects(
            @AuthenticationPrincipal UserPrincipal currentUser) {
        List<Project> list = projectService.getProjectsByUserId(currentUser.getId());
        return ResponseEntity.ok(ApiResponse.success("Projects retrieved successfully", list));
    }

    @PostMapping
    public ResponseEntity<ApiResponse<Project>> addProject(
            @AuthenticationPrincipal UserPrincipal currentUser,
            @Valid @RequestBody ProjectRequest request) {
        Project project = projectService.addProject(currentUser.getId(), request);
        return ResponseEntity.status(HttpStatus.CREATED)
                .body(ApiResponse.success("Project added successfully", project));
    }

    @PutMapping("/{id}")
    public ResponseEntity<ApiResponse<Project>> updateProject(
            @AuthenticationPrincipal UserPrincipal currentUser,
            @PathVariable Long id,
            @Valid @RequestBody ProjectRequest request) {
        Project project = projectService.updateProject(currentUser.getId(), id, request);
        return ResponseEntity.ok(ApiResponse.success("Project updated successfully", project));
    }

    @DeleteMapping("/{id}")
    public ResponseEntity<ApiResponse<Void>> deleteProject(
            @AuthenticationPrincipal UserPrincipal currentUser,
            @PathVariable Long id) {
        projectService.deleteProject(currentUser.getId(), id);
        return ResponseEntity.ok(ApiResponse.success("Project deleted successfully"));
    }
}
