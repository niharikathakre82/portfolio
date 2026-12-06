package com.portfolio.service;

import com.portfolio.dto.request.EducationRequest;
import com.portfolio.entity.Education;
import com.portfolio.entity.User;
import com.portfolio.exception.ResourceNotFoundException;
import com.portfolio.repository.EducationRepository;
import com.portfolio.repository.UserRepository;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.util.List;

@Service
public class EducationService {

    private final EducationRepository educationRepository;
    private final UserRepository userRepository;

    public EducationService(EducationRepository educationRepository, UserRepository userRepository) {
        this.educationRepository = educationRepository;
        this.userRepository = userRepository;
    }

    @Transactional(readOnly = true)
    public List<Education> getEducationsByUserId(Long userId) {
        return educationRepository.findByUserIdOrderByStartYearDesc(userId);
    }

    @Transactional
    public Education addEducation(Long userId, EducationRequest request) {
        User user = userRepository.findById(userId)
                .orElseThrow(() -> new ResourceNotFoundException("User not found"));

        Education education = new Education();
        education.setUser(user);
        education.setInstitution(request.getInstitution());
        education.setDegree(request.getDegree());
        education.setFieldOfStudy(request.getFieldOfStudy());
        education.setStartYear(request.getStartYear());
        education.setEndYear(request.getEndYear());
        education.setGrade(request.getGrade());

        return educationRepository.save(education);
    }

    @Transactional
    public Education updateEducation(Long userId, Long id, EducationRequest request) {
        Education education = educationRepository.findByIdAndUserId(id, userId)
                .orElseThrow(() -> new ResourceNotFoundException("Education record not found with id: " + id));

        education.setInstitution(request.getInstitution());
        education.setDegree(request.getDegree());
        education.setFieldOfStudy(request.getFieldOfStudy());
        education.setStartYear(request.getStartYear());
        education.setEndYear(request.getEndYear());
        education.setGrade(request.getGrade());

        return educationRepository.save(education);
    }

    @Transactional
    public void deleteEducation(Long userId, Long id) {
        Education education = educationRepository.findByIdAndUserId(id, userId)
                .orElseThrow(() -> new ResourceNotFoundException("Education record not found with id: " + id));
        educationRepository.delete(education);
    }
}
