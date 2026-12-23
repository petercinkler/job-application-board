package com.jobboard.controller;

import com.jobboard.dto.ApplicationDto;
import com.jobboard.service.ApplicationService;
import jakarta.validation.Valid;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/applications")
public class ApplicationController {
    
    private final ApplicationService applicationService;
    
    public ApplicationController(ApplicationService applicationService) {
        this.applicationService = applicationService;
    }
    
    @GetMapping
    public ResponseEntity<List<ApplicationDto>> getAllApplications(@RequestParam Long userId) {
        List<ApplicationDto> applications = applicationService.getAllApplications(userId);
        return ResponseEntity.ok(applications);
    }
    
    @GetMapping("/{id}")
    public ResponseEntity<ApplicationDto> getApplication(@PathVariable Long id) {
        ApplicationDto application = applicationService.getApplication(id);
        return ResponseEntity.ok(application);
    }
    
    @PostMapping
    public ResponseEntity<ApplicationDto> createApplication(
            @Valid @RequestBody ApplicationDto applicationDto,
            @RequestParam Long userId) {
        ApplicationDto application = applicationService.createApplication(applicationDto, userId);
        return ResponseEntity.status(201).body(application);
    }
    
    @PutMapping("/{id}")
    public ResponseEntity<ApplicationDto> updateApplication(
            @PathVariable Long id,
            @Valid @RequestBody ApplicationDto applicationDto) {
        ApplicationDto application = applicationService.updateApplication(id, applicationDto);
        return ResponseEntity.ok(application);
    }
    
    @DeleteMapping("/{id}")
    public ResponseEntity<Void> deleteApplication(@PathVariable Long id) {
        applicationService.deleteApplication(id);
        return ResponseEntity.noContent().build();
    }
}
