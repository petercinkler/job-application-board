package com.jobboard.service;

import com.jobboard.dto.ApplicationDto;
import com.jobboard.entity.Application;
import com.jobboard.entity.Company;
import com.jobboard.entity.Job;
import com.jobboard.entity.User;
import com.jobboard.repository.ApplicationRepository;
import com.jobboard.repository.CompanyRepository;
import com.jobboard.repository.JobRepository;
import com.jobboard.repository.UserRepository;
import org.springframework.stereotype.Service;

import java.util.List;
import java.util.stream.Collectors;

@Service
public class ApplicationService {
    
    private final ApplicationRepository applicationRepository;
    private final UserRepository userRepository;
    private final CompanyRepository companyRepository;
    private final JobRepository jobRepository;
    
    public ApplicationService(ApplicationRepository applicationRepository,
                              UserRepository userRepository,
                              CompanyRepository companyRepository,
                              JobRepository jobRepository) {
        this.applicationRepository = applicationRepository;
        this.userRepository = userRepository;
        this.companyRepository = companyRepository;
        this.jobRepository = jobRepository;
    }
    
    public List<ApplicationDto> getAllApplications(Long userId) {
        List<Application> applications = applicationRepository.findByUserId(userId);
        return applications.stream()
                .map(this::convertToDto)
                .collect(Collectors.toList());
    }
    
    public ApplicationDto getApplication(Long id) {
        Application application = applicationRepository.findById(id)
                .orElseThrow(() -> new RuntimeException("Application not found"));
        return convertToDto(application);
    }
    
    public ApplicationDto createApplication(ApplicationDto applicationDto, Long userId) {
        User user = userRepository.findById(userId)
                .orElseThrow(() -> new RuntimeException("User not found"));
        
        Application application = new Application(user, null, null);
        application.setStatus(applicationDto.getStatus());
        application.setNotes(applicationDto.getNotes());
        
        Application saved = applicationRepository.save(application);
        return convertToDto(saved);
    }
    
    public ApplicationDto updateApplication(Long id, ApplicationDto applicationDto) {
        Application application = applicationRepository.findById(id)
                .orElseThrow(() -> new RuntimeException("Application not found"));
        
        application.setStatus(applicationDto.getStatus());
        application.setNotes(applicationDto.getNotes());
        
        Application updated = applicationRepository.save(application);
        return convertToDto(updated);
    }
    
    public void deleteApplication(Long id) {
        applicationRepository.deleteById(id);
    }
    
    private ApplicationDto convertToDto(Application application) {
        ApplicationDto dto = new ApplicationDto();
        dto.setId(application.getId());
        dto.setUserId(application.getUser().getId());
        dto.setStatus(application.getStatus());
        dto.setAppliedAt(application.getAppliedAt());
        dto.setNotes(application.getNotes());
        dto.setCreatedAt(application.getCreatedAt());
        dto.setUpdatedAt(application.getUpdatedAt());
        
        Company company = application.getCompany();
        if (company != null) {
            dto.setCompanyName(company.getName());
            dto.setLocation(company.getLocation());
        }
        
        Job job = application.getJob();
        if (job != null) {
            dto.setJobTitle(job.getTitle());
            dto.setLocation(job.getLocation());
        }
        
        return dto;
    }
}
