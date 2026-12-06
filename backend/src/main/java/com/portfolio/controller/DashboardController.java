package com.portfolio.controller;

import com.portfolio.config.UserPrincipal;
import com.portfolio.dto.response.ApiResponse;
import com.portfolio.dto.response.DashboardResponse;
import com.portfolio.service.DashboardService;
import org.springframework.http.ResponseEntity;
import org.springframework.security.core.annotation.AuthenticationPrincipal;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/api/dashboard")
@CrossOrigin(origins = "*", maxAge = 3600)
public class DashboardController {

    private final DashboardService dashboardService;

    public DashboardController(DashboardService dashboardService) {
        this.dashboardService = dashboardService;
    }

    @GetMapping
    public ResponseEntity<ApiResponse<DashboardResponse>> getDashboard(
            @AuthenticationPrincipal UserPrincipal currentUser) {
        DashboardResponse dashboardData = dashboardService.getDashboardData(currentUser.getId());
        return ResponseEntity.ok(ApiResponse.success("Dashboard data retrieved successfully", dashboardData));
    }
}
