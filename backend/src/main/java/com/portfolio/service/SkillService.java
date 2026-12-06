package com.portfolio.service;

import com.portfolio.dto.request.SkillRequest;
import com.portfolio.entity.Skill;
import com.portfolio.entity.User;
import com.portfolio.exception.ResourceNotFoundException;
import com.portfolio.repository.SkillRepository;
import com.portfolio.repository.UserRepository;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.util.List;

@Service
public class SkillService {

    private final SkillRepository skillRepository;
    private final UserRepository userRepository;

    public SkillService(SkillRepository skillRepository, UserRepository userRepository) {
        this.skillRepository = skillRepository;
        this.userRepository = userRepository;
    }

    @Transactional(readOnly = true)
    public List<Skill> getSkillsByUserId(Long userId) {
        return skillRepository.findByUserIdOrderByNameAsc(userId);
    }

    @Transactional
    public Skill addSkill(Long userId, SkillRequest request) {
        User user = userRepository.findById(userId)
                .orElseThrow(() -> new ResourceNotFoundException("User not found"));

        Skill skill = new Skill();
        skill.setUser(user);
        skill.setName(request.getName().trim());
        skill.setCategory(request.getCategory() != null ? request.getCategory().toUpperCase() : "TECHNICAL");
        skill.setProficiency(request.getProficiency() != null ? request.getProficiency().toUpperCase() : "INTERMEDIATE");

        return skillRepository.save(skill);
    }

    @Transactional
    public Skill updateSkill(Long userId, Long id, SkillRequest request) {
        Skill skill = skillRepository.findByIdAndUserId(id, userId)
                .orElseThrow(() -> new ResourceNotFoundException("Skill not found with id: " + id));

        skill.setName(request.getName().trim());
        skill.setCategory(request.getCategory() != null ? request.getCategory().toUpperCase() : "TECHNICAL");
        skill.setProficiency(request.getProficiency() != null ? request.getProficiency().toUpperCase() : "INTERMEDIATE");

        return skillRepository.save(skill);
    }

    @Transactional
    public void deleteSkill(Long userId, Long id) {
        Skill skill = skillRepository.findByIdAndUserId(id, userId)
                .orElseThrow(() -> new ResourceNotFoundException("Skill not found with id: " + id));
        skillRepository.delete(skill);
    }
}
