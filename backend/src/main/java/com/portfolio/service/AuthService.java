package com.portfolio.service;

import com.portfolio.config.JwtTokenProvider;
import com.portfolio.config.UserPrincipal;
import com.portfolio.dto.request.AuthRequest;
import com.portfolio.dto.request.RegisterRequest;
import com.portfolio.dto.response.AuthResponse;
import com.portfolio.entity.Profile;
import com.portfolio.entity.User;
import com.portfolio.exception.BadRequestException;
import com.portfolio.repository.ProfileRepository;
import com.portfolio.repository.UserRepository;
import org.springframework.security.authentication.AuthenticationManager;
import org.springframework.security.authentication.UsernamePasswordAuthenticationToken;
import org.springframework.security.core.Authentication;
import org.springframework.security.core.context.SecurityContextHolder;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.text.Normalizer;
import java.util.Locale;

@Service
public class AuthService {

    private final UserRepository userRepository;
    private final ProfileRepository profileRepository;
    private final PasswordEncoder passwordEncoder;
    private final AuthenticationManager authenticationManager;
    private final JwtTokenProvider tokenProvider;

    public AuthService(UserRepository userRepository,
                       ProfileRepository profileRepository,
                       PasswordEncoder passwordEncoder,
                       AuthenticationManager authenticationManager,
                       JwtTokenProvider tokenProvider) {
        this.userRepository = userRepository;
        this.profileRepository = profileRepository;
        this.passwordEncoder = passwordEncoder;
        this.authenticationManager = authenticationManager;
        this.tokenProvider = tokenProvider;
    }

    @Transactional
    public AuthResponse register(RegisterRequest request) {
        String cleanEmail = request.getEmail().trim().toLowerCase(Locale.ROOT);

        if (userRepository.existsByEmail(cleanEmail)) {
            throw new BadRequestException("An account with this email address already exists.");
        }

        // Determine portfolio slug
        String slug = request.getPortfolioSlug();
        if (slug == null || slug.trim().isEmpty()) {
            slug = slugify(request.getFullName());
        } else {
            slug = slugify(slug);
        }

        // Ensure unique slug
        String originalSlug = slug;
        int counter = 1;
        while (profileRepository.existsByPortfolioSlug(slug)) {
            slug = originalSlug + "-" + counter;
            counter++;
        }

        // Create User
        User user = new User();
        user.setEmail(cleanEmail);
        user.setPassword(passwordEncoder.encode(request.getPassword()));
        user.setRole("ROLE_USER");
        user.setEnabled(true);
        User savedUser = userRepository.save(user);

        // Create Profile
        Profile profile = new Profile();
        profile.setUser(savedUser);
        profile.setFullName(request.getFullName().trim());
        profile.setPortfolioSlug(slug);
        profile.setHeadline("Software Developer | PortfolioHub Member");
        profileRepository.save(profile);

        // Generate Token
        String token = tokenProvider.generateTokenFromUsernameAndId(savedUser.getEmail(), savedUser.getId());

        return new AuthResponse(token, savedUser.getId(), savedUser.getEmail(), profile.getFullName(), profile.getPortfolioSlug());
    }

    public AuthResponse login(AuthRequest request) {
        String cleanEmail = request.getEmail().trim().toLowerCase(Locale.ROOT);

        Authentication authentication = authenticationManager.authenticate(
                new UsernamePasswordAuthenticationToken(cleanEmail, request.getPassword())
        );

        SecurityContextHolder.getContext().setAuthentication(authentication);
        UserPrincipal userPrincipal = (UserPrincipal) authentication.getPrincipal();

        String token = tokenProvider.generateToken(authentication);

        Profile profile = profileRepository.findByUserId(userPrincipal.getId()).orElse(null);
        String fullName = profile != null ? profile.getFullName() : userPrincipal.getUsername();
        String slug = profile != null ? profile.getPortfolioSlug() : "";

        return new AuthResponse(token, userPrincipal.getId(), userPrincipal.getUsername(), fullName, slug);
    }

    public static String slugify(String input) {
        if (input == null || input.trim().isEmpty()) {
            return "user-" + System.currentTimeMillis() % 10000;
        }
        String nowhitespace = input.trim().replaceAll("\\s+", "-");
        String normalized = Normalizer.normalize(nowhitespace, Normalizer.Form.NFD);
        String slug = normalized.replaceAll("[^\\w-]", "").toLowerCase(Locale.ROOT);
        return slug.replaceAll("-{2,}", "-");
    }
}
